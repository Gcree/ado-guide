var D0=Object.create;var Yf=Object.defineProperty;var N0=Object.getOwnPropertyDescriptor;var U0=Object.getOwnPropertyNames;var F0=Object.getPrototypeOf,O0=Object.prototype.hasOwnProperty;var B0=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var z0=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of U0(t))!O0.call(i,s)&&s!==e&&Yf(i,s,{get:()=>t[s],enumerable:!(n=N0(t,s))||n.enumerable});return i};var k0=(i,t,e)=>(e=i!=null?D0(F0(i)):{},z0(t||!i||!i.__esModule?Yf(e,"default",{value:i,enumerable:!0}):e,i));var um=B0((hm,th)=>{(function(i,t){typeof th=="object"&&th.exports?th.exports=t():i.ADO_DIRECTOR=t()})(typeof globalThis<"u"?globalThis:hm,function(){"use strict";var i={call:1,clap:1,offbeat:1,jump:1,wave:1,gesture:1},t={tunnel:0,kaleido:1,lasers:2,burst:3,eq:4},e={m:"flow"},n={m:"crowd"},s={m:"chart"},r={m:"lyric"},o=function(g){return{m:"vj",vj:g}},a={standby:{wall:e,strip:e,panel:e,riser:e,box:e},idle:{wall:e,strip:e,panel:e,riser:o(4),box:e},intro:{wall:o(1),strip:e,panel:o(4),riser:o(0),box:e},lyric:{wall:r,strip:e,panel:e,riser:r,box:e},lyric2:{wall:o(1),strip:e,panel:e,riser:r,box:e},calm:{wall:e,strip:e,panel:e,riser:r,box:e},sing:{wall:n,strip:o(4),panel:o(1),riser:r,box:e},chart:{wall:s,strip:o(4),panel:o(2),riser:s,box:o(3)},climax:{wall:n,strip:o(3),panel:o(3),riser:o(3),box:o(3)},gap:{wall:o(0),strip:o(4),panel:o(2),riser:o(4),box:e},outro:{wall:n,strip:e,panel:o(1),riser:o(4),box:e}},l=["wall","strip","panel","riser","box"],c=function(g,_){return(g%_+_)%_},h=function(g){var _=Math.imul((g|0)^2654435769,2246822507);return _^=_>>>13,_=Math.imul(_,3266489909),(_^_>>>16)>>>0};function f(g){if(!g)return"";if(g.listen)return"listen";var _=g.acts&&g.acts.length?g.acts[0]:"";return _==="clap"&&g.call&&String(g.call).indexOf("\u53CD\u62CD")>=0?"offbeat":_}function u(g,_,v){var M=g.lines[_],I=g.lines[_+1];return M.dur!=null?M.t+M.dur:I?Math.min(I.t,M.t+10):Math.min(v,M.t+6)}function d(g){return g.beat?{P:60/g.beat[0],b0:+g.beat[1]||0,bars:!!g.beat[2]}:null}function p(g){return function(_){if(!g)return _;var v=Math.round((_-g.b0)/g.P),M=g.b0+v*g.P;if(g.bars){var I=Math.round((_-g.b0)/(4*g.P))*4,E=g.b0+I*g.P;Math.abs(E-_)<=.75*g.P&&(M=E)}return Math.max(0,M)}}function y(g,_){var v=d(g),M=[];return _=_||1e9,g.lines.forEach(function(I,E){var N=f(I);if(i[N]){var O=u(g,E,_),Z=M.length;if(v&&(N==="clap"||N==="offbeat"||N==="jump"||N==="wave"))for(var D=Math.ceil((I.t-v.b0)/v.P-.3),X=Math.floor((O-.05-v.b0)/v.P),B=D;B<=X&&M.length-Z<64;B++)N==="offbeat"&&c(B,2)!==1||N==="wave"&&c(B,2)!==0||M.push({t:v.b0+B*v.P,kind:N,len:0,label:"",line:E,first:M.length===Z});M.length===Z&&M.push({t:I.t,kind:N,len:Math.max(0,Math.min(O-I.t,6)),label:N==="call"?String(I.call||""):"",line:E,first:!0})}}),M.sort(function(I,E){return I.t-E.t})}function x(g,_){_=_||{};var v=g.lines||[],M=v.length,I=d(g),E=p(I),N=M?u(g,M-1,1/0):0,O=_.dur>0?_.dur:M?N+6:60,Z=function(Tt){return I?Tt*I.P:Tt*.5},D=I?Math.min(3,Math.max(1.5,Z(4))):2,X=I?Math.max(3,Z(8)):3.5,B=I?Math.max(6,Z(16)):8,j=[];v.forEach(function(Tt,Vt){var qt=f(Tt),L=u(g,Vt,O);i[qt]?j.push({t0:Math.max(0,Tt.t-D),t1:L+.3,type:"chart",pri:3,line:Vt}):j.push({t0:Tt.t,t1:L,type:qt==="sing"?"sing":qt==="listen"||g.ballad?"calm":"lyric",pri:qt==="sing"?2:1,line:Vt})}),g.climax!=null&&g.climax<O&&j.push({t0:g.climax,t1:Math.min(O,g.climax+Math.max(4,Z(8))),type:"climax",pri:4,line:-1});var gt=[0,O];j.forEach(function(Tt){gt.push(Math.min(O,Math.max(0,Tt.t0)),Math.min(O,Math.max(0,Tt.t1)))}),gt.sort(function(Tt,Vt){return Tt-Vt});for(var st=M?v[0].t:O,k=[],R=0;R<gt.length-1;R++){var ht=gt[R],ut=gt[R+1];if(!(ut-ht<.001)){var J=(ht+ut)/2,et=null;j.forEach(function(Tt){J>=Tt.t0&&J<Tt.t1&&(!et||Tt.pri>et.pri||Tt.pri===et.pri&&Tt.t0>et.t0)&&(et=Tt)});var at=et?et.type:J<st?"intro":J>=N?"outro":"gap";k.push({t0:ht,t1:ut,type:at,line:et?et.line:-1,starts:et&&et.type!=="chart"&&et.type!=="climax"&&Math.abs(ht-v[et.line].t)<.001?[ht]:[]})}}var It=Math.max(2.5,Z(4)),Q=[];k.forEach(function(Tt){var Vt=Q[Q.length-1];if(Vt&&Vt.type===Tt.type){Vt.t1=Tt.t1,Vt.starts=Vt.starts.concat(Tt.starts);return}Q.push({t0:Tt.t0,t1:Tt.t1,type:Tt.type,line:Tt.line,starts:Tt.starts.slice()})});var Lt=function(Tt){return Tt.type==="chart"||Tt.type==="climax"};for(R=1;R<Q.length-1;R++)!Lt(Q[R])&&Q[R-1].type==="chart"&&Q[R+1].type==="chart"&&Q[R].t1-Q[R].t0<It&&(Q[R-1].t1=Q[R+1].t1,Q.splice(R,2),R--);var Ht=function(Tt){return Tt&&(Tt.type==="lyric"||Tt.type==="calm"||Tt.type==="sing")};for(R=0;R<Q.length;R++){var wt=Q[R];wt.type!=="gap"||wt.t1-wt.t0>=X||(Ht(Q[R-1])?(Q[R-1].t1=wt.t1,Q.splice(R,1),R--):Ht(Q[R+1])&&(Q[R+1].t0=wt.t0,Q.splice(R,1),R--))}for(R=1;R<Q.length;R++)Q[R].type===Q[R-1].type&&Q[R].type!=="climax"&&(Q[R-1].t1=Q[R].t1,Q[R-1].starts=Q[R-1].starts.concat(Q[R].starts),Q.splice(R,1),R--);for(var Zt=0,Xt=!0;Xt&&Zt<200;Zt++){for(Xt=!1,R=0;R<Q.length;R++){var Ut=Q[R];if(!(Lt(Ut)||Ut.t1-Ut.t0>=X||Q.length===1)){var Kt=Q[R-1],ae=Q[R+1];Kt&&!Lt(Kt)?(Kt.t1=Ut.t1,Kt.starts=Kt.starts.concat(Ut.starts)):ae&&!Lt(ae)?(ae.t0=Ut.t0,ae.starts=Ut.starts.concat(ae.starts)):Kt?Kt.t1=Ut.t1:ae.t0=Ut.t0,Q.splice(R,1),Xt=!0;break}}for(R=1;R<Q.length;R++)Q[R].type===Q[R-1].type&&Q[R].type!=="climax"&&(Q[R-1].t1=Q[R].t1,Q[R-1].starts=Q[R-1].starts.concat(Q[R].starts),Q.splice(R,1),R--,Xt=!0)}for(R=1;R<Q.length;R++){var _e=E(Q[R].t0);_e>Q[R-1].t0+.2&&_e<Q[R].t1-.2?(Q[R-1].t1=_e,Q[R].t0=_e):Q[R].t0=Q[R-1].t1}var Qt=[];Q.forEach(function(Tt){if(Lt(Tt)||Tt.t1-Tt.t0<=B){Qt.push(ue(Tt,Tt.t0,Tt.t1,0));return}for(var Vt=Tt.starts.map(E).filter(function(Et){return Et>Tt.t0+X-.001&&Et<Tt.t1-X+.001}),qt=Tt.t0,L=0;Tt.t1-qt>B;){var T=Vt.filter(function(Et){return Et>=qt+X-.001&&Et<=qt+B+.001}),nt=T.length?T[T.length-1]:E(qt+B);if(nt<=qt+.5||Tt.t1-nt<X*.75)break;Qt.push(ue(Tt,qt,nt,L++)),qt=nt}Qt.push(ue(Tt,qt,Tt.t1,L))});function ue(Tt,Vt,qt,L){return{t0:Vt,t1:qt,type:Tt.type,line:Tt.line,part:L}}var ce=0,ye="",Ce=["pan","push","low"],Ae=[t.tunnel,t.lasers,t.eq,t.kaleido];Qt.forEach(function(Tt,Vt){var qt,L,T="",nt=(ce>>1)%2,Et;if(Tt.type==="chart")qt=L={m:"chart"};else if(Tt.type==="climax"){var Ct=j.some(function(At){return At.type==="chart"&&At.t0<Tt.t1&&At.t1>Tt.t0});qt={m:"crowd"},L=Ct?{m:"chart"}:{m:"vj",vj:t.burst},T="crane"}else if(Tt.type==="sing")Et={m:"crowd"},T=Tt.part%2?"pan":"crane",qt=nt?Et:{m:"lyric"},L=nt?{m:"lyric"}:Et,ce++;else if(Tt.type==="lyric"||Tt.type==="calm")Et=ce%2?{m:"vj",vj:Tt.type==="calm"?t.kaleido:Ae[(ce>>1)%4]}:{m:"crowd"},qt=nt?Et:{m:"lyric"},L=nt?{m:"lyric"}:Et,ce++;else if(Tt.type==="outro")qt={m:"crowd"},L={m:"vj",vj:t.eq},T="crane",Tt.part%2&&(qt={m:"vj",vj:t.kaleido},L={m:"crowd"},T="pan");else{var kt=Tt.type==="intro"?Tt.part%2?t.tunnel:t.kaleido:Tt.part%2?t.lasers:t.eq;qt=Tt.part%2?{m:"crowd"}:{m:"vj",vj:kt},L=Tt.part%2?{m:"vj",vj:kt}:{m:"crowd"}}(qt.m==="crowd"||L.m==="crowd")&&!T&&(T=Ce[h(Vt*31+ce)%3],T===ye&&(T=Ce[(Ce.indexOf(T)+1)%3])),T&&(ye=T);var Gt=Qt[Vt-1];Tt.tr=Gt?Tt.type==="climax"?"flash":Tt.type==="chart"?"glitch":Gt.type==="chart"||Gt.type==="climax"?"wipe":Tt.type==="calm"||g.ballad?"fade":ce%4===3?"wipe":"cut":"cut",Tt.L=qt,Tt.R=L,Tt.cam=T,Tt.looks=a[Tt.type==="lyric"&&(ce>>1)%2?"lyric2":Tt.type]||a.idle});var q=[],Se=Math.min(20,O*.15),Me=function(Tt){var Vt={sing:3,outro:2,gap:1.5,lyric:1,calm:1,intro:.5}[Tt.type]||0,qt=(Tt.t0+Tt.t1)/2/O;return Vt+(qt>.3&&qt<.75?1:0)+Math.min(1,(Tt.t1-Tt.t0)/B)*.5},zt=Qt.map(function(Tt,Vt){return{s:Tt,idx:Vt}}).filter(function(Tt){var Vt=Tt.s;return Vt.type!=="climax"&&(Vt.L.m==="crowd"||Vt.R.m==="crowd")&&Vt.t1-Vt.t0>=Math.min(X,4)&&Vt.t0>=Se}).sort(function(Tt,Vt){return Me(Vt.s)-Me(Tt.s)||Tt.s.t0-Vt.s.t0});if(zt[0]&&q.push(zt[0].idx),O>150){var Ot=zt.filter(function(Tt){return Math.abs(Tt.s.t0-zt[0].s.t0)>=60})[0];Ot&&q.push(Ot.idx)}return q.forEach(function(Tt){Qt[Tt].cam="you"}),{dur:O,segs:Qt,you:q.sort(function(Tt,Vt){return Tt-Vt})}}function m(g,_){var v=g.segs,M=0,I=v.length-1;if(!v.length)return-1;if(_<v[0].t0)return 0;for(;M<I;){var E=M+I+1>>1;v[E].t0<=_?M=E:I=E-1}return M}var b=[{L:{m:"crowd"},R:{m:"vj",vj:t.kaleido},cam:"pan",tr:"cut"},{L:{m:"vj",vj:t.lasers},R:{m:"crowd"},cam:"low",tr:"wipe"},{L:{m:"crowd"},R:{m:"vj",vj:t.tunnel},cam:"crane",tr:"cut"},{L:{m:"vj",vj:t.eq},R:{m:"crowd"},cam:"push",tr:"glitch"}];function w(g){var _=Math.floor(g/8),v=b[c(_,b.length)];return{key:_,t0:_*8,t1:_*8+8,type:"idle",L:v.L,R:v.R,cam:v.cam,tr:v.tr,line:-1,looks:a.idle}}function S(){return{key:"standby",t0:0,t1:1/0,type:"standby",L:o(1),R:o(1),cam:"",tr:"fade",line:-1,looks:a.standby}}return{POP:i,VJ:t,LOOK:a,ROLES:l,lineEnd:u,kindOf:f,notes:y,plan:x,at:m,idle:w,standby:S}})});var Us={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Fs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Dd=0,hu=1,Nd=2;var da=1,Ud=2,Zr=3,Xn=0,Yn=1,Xe=2,fs=0,Kr=1,tn=2,uu=3,fu=4,Fd=5;var nr=100,Od=101,Bd=102,zd=103,kd=104,Gd=200,Vd=201,Hd=202,Wd=203,du=204,pu=205,Xd=206,Yd=207,qd=208,Zd=209,Kd=210,$d=211,Jd=212,jd=213,Qd=214,bl=0,wl=1,Tl=2,Lr=3,Al=4,El=5,Cl=6,Rl=7,sc=0,tp=1,ep=2,Zi=0,mu=1,gu=2,xu=3,pa=4,vu=5,_u=6,yu=7;var Mu=300,ir=301,$r=302,rc=303,oc=304,Mi=1e3,Xi=1001,Pl=1002,Vn=1003,np=1004;var ma=1005;var Hn=1006,ac=1007;var ds=1008;var ri=1009,Su=1010,bu=1011,Jr=1012,lc=1013,zi=1014,Ai=1015,ki=1016,cc=1017,hc=1018,sr=1020,wu=35902,Tu=35899,Au=1021,Eu=1022,Gi=1023,cs=1026,ps=1027,uc=1028,fc=1029,Os=1030,dc=1031;var pc=1033,ga=33776,xa=33777,va=33778,_a=33779,mc=35840,gc=35841,xc=35842,vc=35843,_c=36196,yc=37492,Mc=37496,Sc=37488,bc=37489,ya=37490,wc=37491,Tc=37808,Ac=37809,Ec=37810,Cc=37811,Rc=37812,Pc=37813,Ic=37814,Lc=37815,Dc=37816,Nc=37817,Uc=37818,Fc=37819,Oc=37820,Bc=37821,zc=36492,kc=36494,Gc=36495,Vc=36283,Hc=36284,Ma=36285,Wc=36286;var Uo=2300,Il=2301,Ml=2302,Jh=2303,jh=2400,Qh=2401,tu=2402;var ip=3200;var jr=0,sp=1,ms="",Ze="srgb",Fo="srgb-linear",Oo="linear",rn="srgb";var Sl=7680;var rp=519,op=512,ap=513,lp=514,Cu=515,cp=516,hp=517,Ru=518,Pu=519,Iu=35044;var Lu="300 es",yi=2e3,Dr=2001;function G0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function V0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Bo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function up(){let i=Bo("canvas");return i.style.display="block",i}var qf={},Nr=null;function zo(...i){let t="THREE."+i.shift();Nr?Nr("log",t,...i):console.log(t,...i)}function fp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ee(...i){i=fp(i);let t="THREE."+i.shift();if(Nr)Nr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Re(...i){i=fp(i);let t="THREE."+i.shift();if(Nr)Nr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Po(...i){let t=i.join(" ");t in qf||(qf[t]=!0,Ee(...i))}function dp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var pp={[bl]:bl,[Tl]:Cl,[Al]:Al,[Lr]:El,[wl]:wl,[Cl]:Tl,[Rl]:Rl,[El]:Lr},Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zf=1234567,Io=Math.PI/180,Ur=180/Math.PI;function gs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]+"-"+Jn[t&255]+Jn[t>>8&255]+"-"+Jn[t>>16&15|64]+Jn[t>>24&255]+"-"+Jn[e&63|128]+Jn[e>>8&255]+"-"+Jn[e>>16&255]+Jn[e>>24&255]+Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]).toLowerCase()}function Ue(i,t,e){return Math.max(t,Math.min(e,i))}function Du(i,t){return(i%t+t)%t}function H0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function W0(i,t,e){return i!==t?(e-i)/(t-i):0}function Lo(i,t,e){return(1-e)*i+e*t}function X0(i,t,e,n){return Lo(i,t,1-Math.exp(-e*n))}function Y0(i,t=1){return t-Math.abs(Du(i,t*2)-t)}function q0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Z0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function K0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function $0(i,t){return i+Math.random()*(t-i)}function J0(i){return i*(.5-Math.random())}function j0(i){i!==void 0&&(Zf=i);let t=Zf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Q0(i){return i*Io}function tg(i){return i*Ur}function eg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ng(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Nu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ig(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:Ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uu(i,t){if(t.constructor===Float32Array)return i;let e=Xc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Fu(i,t){if(t.constructor===Float32Array)return i;let e=Xc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var gn={DEG2RAD:Io,RAD2DEG:Ur,generateUUID:gs,clamp:Ue,euclideanModulo:Du,mapLinear:H0,inverseLerp:W0,lerp:Lo,damp:X0,pingpong:Y0,smoothstep:q0,smootherstep:Z0,randInt:K0,randFloat:$0,randFloatSpread:J0,seededRandom:j0,degToRad:Q0,radToDeg:tg,isPowerOfTwo:eg,ceilPowerOfTwo:ng,floorPowerOfTwo:Nu,setQuaternionFromProperEuler:ig,normalize:Fu,denormalize:Uu},Vu=class Vu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vu.prototype.isVector2=!0;var te=Vu,Sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(f!==y||l!==u||c!==d||h!==p){let x=l*u+c*d+h*p+f*y;x<0&&(u=-u,d=-d,p=-p,y=-y,x=-x);let m=1-a;if(x<.9995){let b=Math.acos(x),w=Math.sin(b);m=Math.sin(m*b)/w,a=Math.sin(a*b)/w,l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+y*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+y*a;let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Ee("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hu=class Hu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this.z=Ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this.z=Ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Eh.copy(this).projectOnVector(t),this.sub(Eh)}reflect(t){return this.sub(Eh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hu.prototype.isVector3=!0;var H=Hu,Eh=new H,Kf=new Sn,Wu=class Wu{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],y=s[0],x=s[3],m=s[6],b=s[1],w=s[4],S=s[7],g=s[2],_=s[5],v=s[8];return r[0]=o*y+a*b+l*g,r[3]=o*x+a*w+l*_,r[6]=o*m+a*S+l*v,r[1]=c*y+h*b+f*g,r[4]=c*x+h*w+f*_,r[7]=c*m+h*S+f*v,r[2]=u*y+d*b+p*g,r[5]=u*x+d*w+p*_,r[8]=u*m+d*S+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=f*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Po("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ch.makeScale(t,e)),this}rotate(t){return Po("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ch.makeRotation(-t)),this}translate(t,e){return Po("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ch.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Wu.prototype.isMatrix3=!0;var Ie=Wu,Ch=new Ie,$f=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jf=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sg(){let i={enabled:!0,workingColorSpace:Fo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===rn&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===rn&&(s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?Oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fo]:{primaries:t,whitePoint:n,transfer:Oo,toXYZ:$f,fromXYZ:Jf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:rn,toXYZ:$f,fromXYZ:Jf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),i}var Ge=sg();function ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fr,Ll=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fr===void 0&&(fr=Bo("canvas")),fr.width=t.width,fr.height=t.height;let s=fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=fr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Bo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ls(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ls(e[n]/255)*255):e[n]=ls(e[n]);return{data:e,width:t.width,height:t.height}}else return Ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rg=0,Fr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Rh(s[o].image)):r.push(Rh(s[o]))}else r=Rh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Rh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ll.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ee("Texture: Unable to serialize Texture."),{})}var og=0,Ph=new H,Wn=class i extends Bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Xi,s=Xi,r=Hn,o=ds,a=Gi,l=ri,c=i.DEFAULT_ANISOTROPY,h=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=gs(),this.name="",this.source=new Fr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ph).x}get height(){return this.source.getSize(Ph).y}get depth(){return this.source.getSize(Ph).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mi:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case Pl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mi:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case Pl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Mu;Wn.DEFAULT_ANISOTROPY=1;var Xu=class Xu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],y=l[2],x=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(p+x)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,S=(d+1)/2,g=(m+1)/2,_=(h+u)/4,v=(f+y)/4,M=(p+x)/4;return w>S&&w>g?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=_/n,r=v/n):S>g?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=_/s,r=M/s):g<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(g),n=v/r,s=M/r),this.set(n,s,r,e),this}let b=Math.sqrt((x-p)*(x-p)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(x-p)/b,this.y=(f-y)/b,this.z=(u-h)/b,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this.z=Ue(this.z,t.z,e.z),this.w=Ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this.z=Ue(this.z,t,e),this.w=Ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xu.prototype.isVector4=!0;var je=Xu,Dl=class extends Bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new je(0,0,t,e),this.scissorTest=!1,this.viewport=new je(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Wn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends Dl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ko=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nl=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ic=class ic{constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,p,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,y,x)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,y,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=y,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ic().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/dr.setFromMatrixColumn(t,0).length(),r=1/dr.setFromMatrixColumn(t,1).length(),o=1/dr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,y=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-y*c,e[9]=-a*l,e[2]=y-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,y=c*f;e[0]=u+y*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=y+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,y=c*f;e[0]=u-y*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,y=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+y,e[1]=l*f,e[5]=y*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,y=a*c;e[0]=l*h,e[4]=y-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-y*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,y=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+y,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ag,t,lg)}lookAt(t,e,n){let s=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),As.crossVectors(n,ui),As.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),As.crossVectors(n,ui)),As.normalize(),qa.crossVectors(ui,As),s[0]=As.x,s[4]=qa.x,s[8]=ui.x,s[1]=As.y,s[5]=qa.y,s[9]=ui.y,s[2]=As.z,s[6]=qa.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],y=n[6],x=n[10],m=n[14],b=n[3],w=n[7],S=n[11],g=n[15],_=s[0],v=s[4],M=s[8],I=s[12],E=s[1],N=s[5],O=s[9],Z=s[13],D=s[2],X=s[6],B=s[10],j=s[14],gt=s[3],st=s[7],k=s[11],R=s[15];return r[0]=o*_+a*E+l*D+c*gt,r[4]=o*v+a*N+l*X+c*st,r[8]=o*M+a*O+l*B+c*k,r[12]=o*I+a*Z+l*j+c*R,r[1]=h*_+f*E+u*D+d*gt,r[5]=h*v+f*N+u*X+d*st,r[9]=h*M+f*O+u*B+d*k,r[13]=h*I+f*Z+u*j+d*R,r[2]=p*_+y*E+x*D+m*gt,r[6]=p*v+y*N+x*X+m*st,r[10]=p*M+y*O+x*B+m*k,r[14]=p*I+y*Z+x*j+m*R,r[3]=b*_+w*E+S*D+g*gt,r[7]=b*v+w*N+S*X+g*st,r[11]=b*M+w*O+S*B+g*k,r[15]=b*I+w*Z+S*j+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],y=t[7],x=t[11],m=t[15],b=l*d-c*u,w=a*d-c*f,S=a*u-l*f,g=o*d-c*h,_=o*u-l*h,v=o*f-a*h;return e*(y*b-x*w+m*S)-n*(p*b-x*g+m*_)+s*(p*w-y*g+m*v)-r*(p*S-y*_+x*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],y=t[13],x=t[14],m=t[15],b=e*a-n*o,w=e*l-s*o,S=e*c-r*o,g=n*l-s*a,_=n*c-r*a,v=s*c-r*l,M=h*y-f*p,I=h*x-u*p,E=h*m-d*p,N=f*x-u*y,O=f*m-d*y,Z=u*m-d*x,D=b*Z-w*O+S*N+g*E-_*I+v*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/D;return t[0]=(a*Z-l*O+c*N)*X,t[1]=(s*O-n*Z-r*N)*X,t[2]=(y*v-x*_+m*g)*X,t[3]=(u*_-f*v-d*g)*X,t[4]=(l*E-o*Z-c*I)*X,t[5]=(e*Z-s*E+r*I)*X,t[6]=(x*S-p*v-m*w)*X,t[7]=(h*v-u*S+d*w)*X,t[8]=(o*O-a*E+c*M)*X,t[9]=(n*E-e*O-r*M)*X,t[10]=(p*_-y*S+m*b)*X,t[11]=(f*S-h*_-d*b)*X,t[12]=(a*I-o*N-l*M)*X,t[13]=(e*N-n*I+s*M)*X,t[14]=(y*w-p*g-x*b)*X,t[15]=(h*g-f*w+u*b)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,y=o*h,x=o*f,m=a*f,b=l*c,w=l*h,S=l*f,g=n.x,_=n.y,v=n.z;return s[0]=(1-(y+m))*g,s[1]=(d+S)*g,s[2]=(p-w)*g,s[3]=0,s[4]=(d-S)*_,s[5]=(1-(u+m))*_,s[6]=(x+b)*_,s[7]=0,s[8]=(p+w)*v,s[9]=(x-b)*v,s[10]=(1-(u+y))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=dr.set(s[0],s[1],s[2]).length(),a=dr.set(s[4],s[5],s[6]).length(),l=dr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ui.copy(this);let c=1/o,h=1/a,f=1/l;return Ui.elements[0]*=c,Ui.elements[1]*=c,Ui.elements[2]*=c,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=f,Ui.elements[9]*=f,Ui.elements[10]*=f,e.setFromRotationMatrix(Ui),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=yi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,y;if(l)p=r/(o-r),y=o*r/(o-r);else if(a===yi)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Dr)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=yi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,y;if(l)p=1/(o-r),y=o/(o-r);else if(a===yi)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===Dr)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ic.prototype.isMatrix4=!0;var Pe=ic,dr=new H,Ui=new Pe,ag=new H(0,0,0),lg=new H(1,1,1),As=new H,qa=new H,ui=new H,jf=new Pe,Qf=new Sn,Si=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ue(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qf.setFromEuler(this),this.setFromQuaternion(Qf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cg=0,td=new H,pr=new Sn,ns=new Pe,Za=new H,yo=new H,hg=new H,ug=new Sn,ed=new H(1,0,0),nd=new H(0,1,0),id=new H(0,0,1),sd={type:"added"},fg={type:"removed"},mr={type:"childadded",child:null},Ih={type:"childremoved",child:null},ln=class i extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new Si,n=new Sn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Ie}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.multiply(pr),this}rotateOnWorldAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.premultiply(pr),this}rotateX(t){return this.rotateOnAxis(ed,t)}rotateY(t){return this.rotateOnAxis(nd,t)}rotateZ(t){return this.rotateOnAxis(id,t)}translateOnAxis(t,e){return td.copy(t).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ed,t)}translateY(t){return this.translateOnAxis(nd,t)}translateZ(t){return this.translateOnAxis(id,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Za.copy(t):Za.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(yo,Za,this.up):ns.lookAt(Za,yo,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(ns),this.quaternion.premultiply(pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sd),mr.child=t,this.dispatchEvent(mr),mr.child=null):Re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fg),Ih.child=t,this.dispatchEvent(Ih),Ih.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sd),mr.child=t,this.dispatchEvent(mr),mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,t,hg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,ug,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ln.DEFAULT_UP=new H(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},dg={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let x=e.getJointPose(y,n),m=this._getHandJoint(c,y);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},mp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Es={h:0,s:0,l:0},Ka={h:0,s:0,l:0};function Lh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ge.workingColorSpace){if(t=Du(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Lh(o,r,t+1/3),this.g=Lh(o,r,t),this.b=Lh(o,r,t-1/3)}return Ge.colorSpaceToWorking(this,s),this}setStyle(t,e=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&Ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=mp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return Ge.workingToColorSpace(jn.copy(this),t),Math.round(Ue(jn.r*255,0,255))*65536+Math.round(Ue(jn.g*255,0,255))*256+Math.round(Ue(jn.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ge.workingColorSpace){Ge.workingToColorSpace(jn.copy(this),e);let n=jn.r,s=jn.g,r=jn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ge.workingColorSpace){return Ge.workingToColorSpace(jn.copy(this),e),t.r=jn.r,t.g=jn.g,t.b=jn.b,t}getStyle(t=Ze){Ge.workingToColorSpace(jn.copy(this),t);let e=jn.r,n=jn.g,s=jn.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Es),this.setHSL(Es.h+t,Es.s+e,Es.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Es),t.getHSL(Ka);let n=Lo(Es.h,Ka.h,e),s=Lo(Es.s,Ka.s,e),r=Lo(Es.l,Ka.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jn=new Yt;Yt.NAMES=mp;var Go=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vo=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fi=new H,is=new H,Dh=new H,ss=new H,gr=new H,xr=new H,rd=new H,Nh=new H,Uh=new H,Fh=new H,Oh=new je,Bh=new je,zh=new je,as=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fi.subVectors(t,e),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fi.subVectors(s,e),is.subVectors(n,e),Dh.subVectors(t,e);let o=Fi.dot(Fi),a=Fi.dot(is),l=Fi.dot(Dh),c=is.dot(is),h=is.dot(Dh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ss.x),l.addScaledVector(o,ss.y),l.addScaledVector(a,ss.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Oh.setScalar(0),Bh.setScalar(0),zh.setScalar(0),Oh.fromBufferAttribute(t,e),Bh.fromBufferAttribute(t,n),zh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Oh,r.x),o.addScaledVector(Bh,r.y),o.addScaledVector(zh,r.z),o}static isFrontFacing(t,e,n,s){return Fi.subVectors(n,e),is.subVectors(t,e),Fi.cross(is).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Fi.cross(is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;gr.subVectors(s,n),xr.subVectors(r,n),Nh.subVectors(t,n);let l=gr.dot(Nh),c=xr.dot(Nh);if(l<=0&&c<=0)return e.copy(n);Uh.subVectors(t,s);let h=gr.dot(Uh),f=xr.dot(Uh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(gr,o);Fh.subVectors(t,r);let d=gr.dot(Fh),p=xr.dot(Fh);if(p>=0&&d<=p)return e.copy(r);let y=d*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(xr,a);let x=h*p-d*f;if(x<=0&&f-h>=0&&d-p>=0)return rd.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(rd,a);let m=1/(x+y+u);return o=y*m,a=u*m,e.copy(n).addScaledVector(gr,o).addScaledVector(xr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Oi):Oi.fromBufferAttribute(r,o),Oi.applyMatrix4(t.matrixWorld),this.expandByPoint(Oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$a.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$a.copy(n.boundingBox)),$a.applyMatrix4(t.matrixWorld),this.union($a)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Oi),Oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Mo),Ja.subVectors(this.max,Mo),vr.subVectors(t.a,Mo),_r.subVectors(t.b,Mo),yr.subVectors(t.c,Mo),Cs.subVectors(_r,vr),Rs.subVectors(yr,_r),Zs.subVectors(vr,yr);let e=[0,-Cs.z,Cs.y,0,-Rs.z,Rs.y,0,-Zs.z,Zs.y,Cs.z,0,-Cs.x,Rs.z,0,-Rs.x,Zs.z,0,-Zs.x,-Cs.y,Cs.x,0,-Rs.y,Rs.x,0,-Zs.y,Zs.x,0];return!kh(e,vr,_r,yr,Ja)||(e=[1,0,0,0,1,0,0,0,1],!kh(e,vr,_r,yr,Ja))?!1:(ja.crossVectors(Cs,Rs),e=[ja.x,ja.y,ja.z],kh(e,vr,_r,yr,Ja))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rs=[new H,new H,new H,new H,new H,new H,new H,new H],Oi=new H,$a=new Yi,vr=new H,_r=new H,yr=new H,Cs=new H,Rs=new H,Zs=new H,Mo=new H,Ja=new H,ja=new H,Ks=new H;function kh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ks.fromArray(i,r);let a=s.x*Math.abs(Ks.x)+s.y*Math.abs(Ks.y)+s.z*Math.abs(Ks.z),l=t.dot(Ks),c=e.dot(Ks),h=n.dot(Ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var En=new H,Qa=new te,pg=0,Cn=class extends Bi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Iu,this.updateRanges=[],this.gpuType=Ai,this.version=0,this._normalizationScale=t!==void 0?Xc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qa.fromBufferAttribute(this,e),Qa.applyMatrix3(t),this.setXY(e,Qa.x,Qa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix3(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Uu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fu(t,this.array)}};var Ho=class extends Cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wo=class extends Cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ve=class extends Cn{constructor(t,e,n){super(new Float32Array(t),e,n)}},mg=new Yi,So=new H,Gh=new H,hs=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):mg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;So.subVectors(t,this.center);let e=So.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(So,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(So.copy(t.center).add(Gh)),this.expandByPoint(So.copy(t.center).sub(Gh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gg=0,_i=new Pe,Vh=new ln,Mr=new H,fi=new Yi,bo=new Yi,Gn=new H,dn=class i extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(G0(t)?Wo:Ho)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return _i.makeRotationFromQuaternion(t),this.applyMatrix4(_i),this}rotateX(t){return _i.makeRotationX(t),this.applyMatrix4(_i),this}rotateY(t){return _i.makeRotationY(t),this.applyMatrix4(_i),this}rotateZ(t){return _i.makeRotationZ(t),this.applyMatrix4(_i),this}translate(t,e,n){return _i.makeTranslation(t,e,n),this.applyMatrix4(_i),this}scale(t,e,n){return _i.makeScale(t,e,n),this.applyMatrix4(_i),this}lookAt(t){return Vh.lookAt(t),Vh.updateMatrix(),this.applyMatrix4(Vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Gn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Gn),Gn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Gn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];bo.setFromBufferAttribute(a),this.morphTargetsRelative?(Gn.addVectors(fi.min,bo.min),fi.expandByPoint(Gn),Gn.addVectors(fi.max,bo.max),fi.expandByPoint(Gn)):(fi.expandByPoint(bo.min),fi.expandByPoint(bo.max))}fi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Gn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Gn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Gn.fromBufferAttribute(a,c),l&&(Mr.fromBufferAttribute(t,c),Gn.add(Mr)),s=Math.max(s,n.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new H,l[I]=new H;let h=new H,f=new H,u=new H,d=new te,p=new te,y=new te,x=new H,m=new H;function b(I,E,N){c[I]=c[E]=c[N]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,N),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,E),y.fromBufferAttribute(r,N),f.sub(h),u.sub(h),p.sub(d),y.sub(d);let O=1/(p.x*y.y-y.x*p.y);isFinite(O)&&(x.copy(f).multiplyScalar(y.y).addScaledVector(u,-p.y).multiplyScalar(O),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-y.x).multiplyScalar(O),a[I].add(x),a[E].add(x),a[N].add(x),l[I].add(m),l[E].add(m),l[N].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,E=w.length;I<E;++I){let N=w[I],O=N.start,Z=N.count;for(let D=O,X=O+Z;D<X;D+=3)b(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let S=new H,g=new H,_=new H,v=new H;function M(I){_.fromBufferAttribute(s,I),v.copy(_);let E=a[I];S.copy(E),S.sub(_.multiplyScalar(_.dot(E))).normalize(),g.crossVectors(v,E);let O=g.dot(l[I])<0?-1:1;o.setXYZW(I,S.x,S.y,S.z,O)}for(let I=0,E=n.count;I<E;++I)c[I]&&M(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,f=new H;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),y=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,x),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Gn.fromBufferAttribute(t,e),Gn.normalize(),t.setXYZ(e,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let y=0,x=l.length;y<x;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new Cn(u,h,f)}if(this.index===null)return Ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ul=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Iu,this.updateRanges=[],this.version=0,this.uuid=gs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=od(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=od(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function od(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=gs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ei=new H,Xo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Xc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ei.fromBufferAttribute(this,e),ei.applyMatrix4(t),this.setXYZ(e,ei.x,ei.y,ei.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ei.fromBufferAttribute(this,e),ei.applyNormalMatrix(t),this.setXYZ(e,ei.x,ei.y,ei.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ei.fromBufferAttribute(this,e),ei.transformDirection(t),this.setXYZ(e,ei.x,ei.y,ei.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){zo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Cn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){zo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Uu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fu(t,this.data.array)}},Hh=new H,xg=new H,vg=new Ie,di=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Hh.subVectors(n,e).cross(xg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Hh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vg.getNormalMatrix(t),s=this.coplanarPoint(Hh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},_g=0,bi=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=Kr,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=du,this.blendDst=pu,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sl,this.stencilZFail=Sl,this.stencilZPass=Sl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new di().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new te().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new te().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},pi=class extends bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Sr,wo=new H,br=new H,wr=new H,Tr=new te,To=new te,gp=new Pe,tl=new H,Ao=new H,el=new H,ad=new te,Wh=new te,ld=new te,wi=class extends ln{constructor(t=new pi){if(super(),this.isSprite=!0,this.type="Sprite",Sr===void 0){Sr=new dn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ul(e,5);Sr.setIndex([0,1,2,0,2,3]),Sr.setAttribute("position",new Xo(n,3,0,!1)),Sr.setAttribute("uv",new Xo(n,2,3,!1))}this.geometry=Sr,this.material=t,this.center=new te(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Re('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),br.setFromMatrixScale(this.matrixWorld),gp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),wr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&br.multiplyScalar(-wr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;nl(tl.set(-.5,-.5,0),wr,o,br,s,r),nl(Ao.set(.5,-.5,0),wr,o,br,s,r),nl(el.set(.5,.5,0),wr,o,br,s,r),ad.set(0,0),Wh.set(1,0),ld.set(1,1);let a=t.ray.intersectTriangle(tl,Ao,el,!1,wo);if(a===null&&(nl(Ao.set(-.5,.5,0),wr,o,br,s,r),Wh.set(0,1),a=t.ray.intersectTriangle(tl,el,Ao,!1,wo),a===null))return;let l=t.ray.origin.distanceTo(wo);l<t.near||l>t.far||e.push({distance:l,point:wo.clone(),uv:as.getInterpolation(wo,tl,Ao,el,ad,Wh,ld,new te),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function nl(i,t,e,n,s,r){Tr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(To.x=r*Tr.x-s*Tr.y,To.y=s*Tr.x+r*Tr.y):To.copy(Tr),i.copy(t),i.x+=To.x,i.y+=To.y,i.applyMatrix4(gp)}var os=new H,Xh=new H,il=new H,sl=new H,Is=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(os.copy(this.origin).addScaledVector(this.direction,e),os.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xh.copy(t).add(e).multiplyScalar(.5),il.copy(e).sub(t).normalize(),sl.copy(this.origin).sub(Xh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(il),a=sl.dot(this.direction),l=-sl.dot(il),c=sl.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let y=1/h;f*=y,u*=y,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Xh).addScaledVector(il,u),d}intersectSphere(t,e){if(t.radius<0)return null;os.subVectors(t.center,this.origin);let n=os.dot(this.direction),s=os.dot(os)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,os)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,p=e.x-o.x,y=e.y-o.y,x=e.z-o.z,m=n.x-o.x,b=n.y-o.y,w=n.z-o.z,S=Math.abs(l),g=Math.abs(c),_=Math.abs(h),v,M,I,E,N,O,Z,D,X,B,j,gt;if(S>=g&&S>=_?(I=l,O=f,X=p,gt=m,l>=0?(v=c,M=h,E=u,N=d,Z=y,D=x,B=b,j=w):(v=h,M=c,E=d,N=u,Z=x,D=y,B=w,j=b)):g>=_?(I=c,O=u,X=y,gt=b,c>=0?(v=h,M=l,E=d,N=f,Z=x,D=p,B=w,j=m):(v=l,M=h,E=f,N=d,Z=p,D=x,B=m,j=w)):(I=h,O=d,X=x,gt=w,h>=0?(v=l,M=c,E=f,N=u,Z=p,D=y,B=m,j=b):(v=c,M=l,E=u,N=f,Z=y,D=p,B=b,j=m)),I===0)return null;let st=v/I,k=M/I,R=1/I,ht=E-st*O,ut=N-k*O,J=Z-st*X,et=D-k*X,at=B-st*gt,It=j-k*gt,Q=at*et-It*J,Lt=ht*It-ut*at,Ht=J*ut-et*ht;if(s){if(Q<0||Lt<0||Ht<0)return null}else if((Q<0||Lt<0||Ht<0)&&(Q>0||Lt>0||Ht>0))return null;let wt=Q+Lt+Ht;if(wt===0)return null;let Zt=R*(Q*O+Lt*X+Ht*gt);return(wt>0?Zt<0:Zt>0)?null:this.at(Zt/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},cd=new Pe,$s=new Is,rl=new hs,hd=new H,ol=new H,al=new H,ll=new H,Yh=new H,cl=new H,ud=new H,hl=new H,oe=class extends ln{constructor(t=new dn,e=new We){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){cl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Yh.fromBufferAttribute(f,t),o?cl.addScaledVector(Yh,h):cl.addScaledVector(Yh.sub(e),h))}e.add(cl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(r),$s.copy(t.ray).recast(t.near),!(rl.containsPoint($s.origin)===!1&&($s.intersectSphere(rl,hd)===null||$s.origin.distanceToSquared(hd)>(t.far-t.near)**2))&&(cd.copy(r).invert(),$s.copy(t.ray).applyMatrix4(cd),!(n.boundingBox!==null&&$s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$s)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=u.length;p<y;p++){let x=u[p],m=o[x.materialIndex],b=Math.max(x.start,d.start),w=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let S=b,g=w;S<g;S+=3){let _=a.getX(S),v=a.getX(S+1),M=a.getX(S+2);s=ul(this,m,t,n,c,h,f,_,v,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let x=p,m=y;x<m;x+=3){let b=a.getX(x),w=a.getX(x+1),S=a.getX(x+2);s=ul(this,o,t,n,c,h,f,b,w,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=u.length;p<y;p++){let x=u[p],m=o[x.materialIndex],b=Math.max(x.start,d.start),w=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let S=b,g=w;S<g;S+=3){let _=S,v=S+1,M=S+2;s=ul(this,m,t,n,c,h,f,_,v,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let x=p,m=y;x<m;x+=3){let b=x,w=x+1,S=x+2;s=ul(this,o,t,n,c,h,f,b,w,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function yg(i,t,e,n,s,r,o,a){let l;if(t.side===Yn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Xn,a),l===null)return null;hl.copy(a),hl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(hl);return c<e.near||c>e.far?null:{distance:c,point:hl.clone(),object:i}}function ul(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ol),i.getVertexPosition(l,al),i.getVertexPosition(c,ll);let h=yg(i,t,e,n,ol,al,ll,ud);if(h){let f=new H;as.getBarycoord(ud,ol,al,ll,f),s&&(h.uv=as.getInterpolatedAttribute(s,a,l,c,f,new te)),r&&(h.uv1=as.getInterpolatedAttribute(r,a,l,c,f,new te)),o&&(h.normal=as.getInterpolatedAttribute(o,a,l,c,f,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new H,materialIndex:0};as.getNormal(ol,al,ll,u.normal),h.face=u,h.barycoord=f}return h}var js=class extends Wn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Vn,h=Vn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qe=class extends Cn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ar=new Pe,fd=new Pe,fl=[],dd=new Yi,Mg=new Pe,Eo=new oe,Co=new hs,bn=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qe(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ar),dd.copy(t.boundingBox).applyMatrix4(Ar),this.boundingBox.union(dd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ar),Co.copy(t.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(Co)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Eo.geometry=this.geometry,Eo.material=this.material,Eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(n),t.ray.intersectsSphere(Co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ar),fd.multiplyMatrices(n,Ar),Eo.matrixWorld=fd,Eo.raycast(t,fl);for(let o=0,a=fl.length;o<a;o++){let l=fl[o];l.instanceId=r,l.object=this,e.push(l)}fl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Qe(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new js(new Float32Array(s*this.count),s,this.count,uc,Ai));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Js=new hs,Sg=new te(.5,.5),dl=new H,qi=class{constructor(t=new di,e=new di,n=new di,s=new di,r=new di,o=new di){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],y=r[9],x=r[10],m=r[11],b=r[12],w=r[13],S=r[14],g=r[15];if(s[0].setComponents(c-o,d-h,m-p,g-b).normalize(),s[1].setComponents(c+o,d+h,m+p,g+b).normalize(),s[2].setComponents(c+a,d+f,m+y,g+w).normalize(),s[3].setComponents(c-a,d-f,m-y,g-w).normalize(),n)s[4].setComponents(l,u,x,S).normalize(),s[5].setComponents(c-l,d-u,m-x,g-S).normalize();else if(s[4].setComponents(c-l,d-u,m-x,g-S).normalize(),e===yi)s[5].setComponents(c+l,d+u,m+x,g+S).normalize();else if(e===Dr)s[5].setComponents(l,u,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){Js.center.set(0,0,0);let e=Sg.distanceTo(t.center);return Js.radius=.7071067811865476+e,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(dl.x=s.normal.x>0?t.max.x:t.min.x,dl.y=s.normal.y>0?t.max.y:t.min.y,dl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(dl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pd=new Pe,Fl=class i{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];pd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qi),n[s].setFromProjectionMatrix(pd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new qi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var zr=class extends bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},md=new Pe,eu=new Is,pl=new hs,ml=new H,Qs=class extends ln{constructor(t=new dn,e=new zr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pl.copy(n.boundingSphere),pl.applyMatrix4(s),pl.radius+=r,t.ray.intersectsSphere(pl)===!1)return;md.copy(s).invert(),eu.copy(t.ray).applyMatrix4(md);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,y=d;p<y;p++){let x=c.getX(p);ml.fromBufferAttribute(f,x),gd(ml,x,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,y=d;p<y;p++)ml.fromBufferAttribute(f,p),gd(ml,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gd(i,t,e,n,s,r,o){let a=eu.distanceSqToPoint(i);if(a<e){let l=new H;eu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Yo=class extends Wn{constructor(t=[],e=ir,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cn=class extends Wn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var us=class extends Wn{constructor(t,e,n=zi,s,r,o,a=Vn,l=Vn,c,h=cs,f=1){if(h!==cs&&h!==ps)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qo=class extends us{constructor(t,e=zi,n=ir,s,r,o=Vn,a=Vn,l,c=cs){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Zo=class extends Wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ke=class i extends dn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(f,2));function p(y,x,m,b,w,S,g,_,v,M,I){let E=S/v,N=g/M,O=S/2,Z=g/2,D=_/2,X=v+1,B=M+1,j=0,gt=0,st=new H;for(let k=0;k<B;k++){let R=k*N-Z;for(let ht=0;ht<X;ht++){let ut=ht*E-O;st[y]=ut*b,st[x]=R*w,st[m]=D,c.push(st.x,st.y,st.z),st[y]=0,st[x]=0,st[m]=_>0?1:-1,h.push(st.x,st.y,st.z),f.push(ht/v),f.push(1-k/M),j+=1}}for(let k=0;k<M;k++)for(let R=0;R<v;R++){let ht=u+R+X*k,ut=u+R+X*(k+1),J=u+(R+1)+X*(k+1),et=u+(R+1)+X*k;l.push(ht,ut,et),l.push(ut,J,et),gt+=6}a.addGroup(d,gt,I),d+=gt,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var hn=class i extends dn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,y=[],x=n/2,m=0;b(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Ve(f,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(d,2));function b(){let S=new H,g=new H,_=0,v=(e-t)/n;for(let M=0;M<=r;M++){let I=[],E=M/r,N=E*(e-t)+t;for(let O=0;O<=s;O++){let Z=O/s,D=Z*l+a,X=Math.sin(D),B=Math.cos(D);g.x=N*X,g.y=-E*n+x,g.z=N*B,f.push(g.x,g.y,g.z),S.set(X,v,B).normalize(),u.push(S.x,S.y,S.z),d.push(Z,1-E),I.push(p++)}y.push(I)}for(let M=0;M<s;M++)for(let I=0;I<r;I++){let E=y[I][M],N=y[I+1][M],O=y[I+1][M+1],Z=y[I][M+1];(t>0||I!==0)&&(h.push(E,N,Z),_+=3),(e>0||I!==r-1)&&(h.push(N,O,Z),_+=3)}c.addGroup(m,_,0),m+=_}function w(S){let g=p,_=new te,v=new H,M=0,I=S===!0?t:e,E=S===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,x*E,0),u.push(0,E,0),d.push(.5,.5),p++;let N=p;for(let O=0;O<=s;O++){let D=O/s*l+a,X=Math.cos(D),B=Math.sin(D);v.x=I*B,v.y=x*E,v.z=I*X,f.push(v.x,v.y,v.z),u.push(0,E,0),_.x=X*.5+.5,_.y=B*.5*E+.5,d.push(_.x,_.y),p++}for(let O=0;O<s;O++){let Z=g+O,D=N+O;S===!0?h.push(D,D+1,Z):h.push(D+1,D,Z),M+=3}c.addGroup(m,M,S===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ko=class i extends hn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new te:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],o=[],a=new H,l=new Pe;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ue(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ue(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},kr=class extends mi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new te){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ol=class extends kr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ou(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var xd=new H,vd=new H,qh=new Ou,Zh=new Ou,Kh=new Ou,Bl=class extends mi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(vd.subVectors(s[0],s[1]).add(s[0]),c=vd);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(xd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),x<1e-4&&(x=y),qh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,y,x),Zh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,y,x),Kh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,y,x)}else this.curveType==="catmullrom"&&(qh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Zh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Kh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(qh.calc(l),Zh.calc(l),Kh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function _d(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function bg(i,t){let e=1-i;return e*e*t}function wg(i,t){return 2*(1-i)*i*t}function Tg(i,t){return i*i*t}function Do(i,t,e,n){return bg(i,t)+wg(i,e)+Tg(i,n)}function Ag(i,t){let e=1-i;return e*e*e*t}function Eg(i,t){let e=1-i;return 3*e*e*i*t}function Cg(i,t){return 3*(1-i)*i*i*t}function Rg(i,t){return i*i*i*t}function No(i,t,e,n,s){return Ag(i,t)+Eg(i,e)+Cg(i,n)+Rg(i,s)}var $o=class extends mi{constructor(t=new te,e=new te,n=new te,s=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new te){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(No(t,s.x,r.x,o.x,a.x),No(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zl=class extends mi{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(No(t,s.x,r.x,o.x,a.x),No(t,s.y,r.y,o.y,a.y),No(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jo=class extends mi{constructor(t=new te,e=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new te){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new te){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kl=class extends mi{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends mi{constructor(t=new te,e=new te,n=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new te){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Do(t,s.x,r.x,o.x),Do(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gl=class extends mi{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Do(t,s.x,r.x,o.x),Do(t,s.y,r.y,o.y),Do(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new te){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(_d(a,l.x,c.x,h.x,f.x),_d(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new te().fromArray(s))}return this}},yd=Object.freeze({__proto__:null,ArcCurve:Ol,CatmullRomCurve3:Bl,CubicBezierCurve:$o,CubicBezierCurve3:zl,EllipseCurve:kr,LineCurve:Jo,LineCurve3:kl,QuadraticBezierCurve:jo,QuadraticBezierCurve3:Gl,SplineCurve:Qo}),Vl=class extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yd[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new yd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ta=class extends Vl{constructor(t){super(),this.type="Path",this.currentPoint=new te,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Jo(this.currentPoint.clone(),new te(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new jo(this.currentPoint.clone(),new te(t,e),new te(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new $o(this.currentPoint.clone(),new te(t,e),new te(n,s),new te(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Qo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new kr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gr=class extends ta{constructor(t){super(t),this.uuid=gs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ta().fromJSON(s))}return this}};function Pg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=xp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Ug(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return ea(r,o,e,a,l,c,0),o}function xp(i,t,e,n,s){let r;if(s===Yg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Md(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Md(o/n|0,i[o],i[o+1],r);return r&&Vr(r,r.next)&&(ia(r),r=r.next),r}function tr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Vr(e,e.next)||Mn(e.prev,e,e.next)===0)){if(ia(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ea(i,t,e,n,s,r,o){if(!i)return;!o&&r&&kg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Lg(i,n,s,r):Ig(i)){t.push(l.i,i.i,c.i),ia(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Dg(tr(i),t),ea(i,t,e,n,s,r,2)):o===2&&Ng(i,t,e,n,s,r):ea(tr(i),t,e,n,s,r,1);break}}}function Ig(i){let t=i.prev,e=i,n=i.next;if(Mn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Ro(s,a,r,l,o,c,p.x,p.y)&&Mn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Lg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Mn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),p=Math.min(h,f,u),y=Math.max(a,l,c),x=Math.max(h,f,u),m=nu(d,p,t,e,n),b=nu(y,x,t,e,n),w=i.prevZ,S=i.nextZ;for(;w&&w.z>=m&&S&&S.z<=b;){if(w.x>=d&&w.x<=y&&w.y>=p&&w.y<=x&&w!==s&&w!==o&&Ro(a,h,l,f,c,u,w.x,w.y)&&Mn(w.prev,w,w.next)>=0||(w=w.prevZ,S.x>=d&&S.x<=y&&S.y>=p&&S.y<=x&&S!==s&&S!==o&&Ro(a,h,l,f,c,u,S.x,S.y)&&Mn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;w&&w.z>=m;){if(w.x>=d&&w.x<=y&&w.y>=p&&w.y<=x&&w!==s&&w!==o&&Ro(a,h,l,f,c,u,w.x,w.y)&&Mn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;S&&S.z<=b;){if(S.x>=d&&S.x<=y&&S.y>=p&&S.y<=x&&S!==s&&S!==o&&Ro(a,h,l,f,c,u,S.x,S.y)&&Mn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Dg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Vr(n,s)&&_p(n,e,e.next,s)&&na(n,s)&&na(s,n)&&(t.push(n.i,e.i,s.i),ia(e),ia(e.next),e=i=s),e=e.next}while(e!==i);return tr(e)}function Ng(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Hg(o,a)){let l=yp(o,a);o=tr(o,o.next),l=tr(l,l.next),ea(o,t,e,n,s,r,0),ea(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ug(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=xp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Vg(c))}s.sort(Fg);for(let r=0;r<s.length;r++)e=Og(s[r],e);return e}function Fg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Og(i,t){let e=Bg(i,t);if(!e)return t;let n=yp(e,i);return tr(n,n.next),tr(e,e.next)}function Bg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Vr(i,e))return e;do{if(Vr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&vp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);na(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&zg(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function zg(i,t){return Mn(i.prev,i,t.prev)<0&&Mn(t.next,i,i.next)<0}function kg(i,t,e,n){let s=i;do s.z===0&&(s.z=nu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Gg(s)}function Gg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function nu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Vg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function vp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ro(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&vp(i,t,e,n,s,r,o,a)}function Hg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Wg(i,t)&&(na(i,t)&&na(t,i)&&Xg(i,t)&&(Mn(i.prev,i,t.prev)||Mn(i,t.prev,t))||Vr(i,t)&&Mn(i.prev,i,i.next)>0&&Mn(t.prev,t,t.next)>0)}function Mn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Vr(i,t){return i.x===t.x&&i.y===t.y}function _p(i,t,e,n){let s=xl(Mn(i,t,e)),r=xl(Mn(i,t,n)),o=xl(Mn(e,n,i)),a=xl(Mn(e,n,t));return!!(s!==r&&o!==a||s===0&&gl(i,e,t)||r===0&&gl(i,n,t)||o===0&&gl(e,i,n)||a===0&&gl(e,t,n))}function gl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function xl(i){return i>0?1:i<0?-1:0}function Wg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&_p(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function na(i,t){return Mn(i.prev,i,i.next)<0?Mn(i,t,i.next)>=0&&Mn(i,i.prev,t)>=0:Mn(i,t,i.prev)<0||Mn(i,i.next,t)<0}function Xg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function yp(i,t){let e=iu(i.i,i.x,i.y),n=iu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Md(i,t,e,n){let s=iu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ia(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function iu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var su=class{static triangulate(t,e,n=2){return Pg(t,e,n)}},Ir=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Sd(t),bd(n,t);let o=t.length;e.forEach(Sd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,bd(n,e[l]);let a=su.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Sd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function bd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ne=class i extends dn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],y=[],x=[];for(let m=0;m<h;m++){let b=m*u-o;for(let w=0;w<c;w++){let S=w*f-r;p.push(S,-b,0),y.push(0,0,1),x.push(w/a),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){let w=b+c*m,S=b+c*(m+1),g=b+1+c*(m+1),_=b+1+c*m;d.push(w,S,_),d.push(S,g,_)}this.setIndex(d),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(y,3)),this.setAttribute("uv",new Ve(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var sa=class i extends dn{constructor(t=new Gr([new te(0,.5),new te(-.5,-.5),new te(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(r,3)),this.setAttribute("uv",new Ve(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,p=u.holes;Ir.isClockWise(d)===!1&&(d=d.reverse());for(let x=0,m=p.length;x<m;x++){let b=p[x];Ir.isClockWise(b)===!0&&(p[x]=b.reverse())}let y=Ir.triangulateShape(d,p);for(let x=0,m=p.length;x<m;x++){let b=p[x];d=d.concat(b)}for(let x=0,m=d.length;x<m;x++){let b=d[x];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let x=0,m=y.length;x<m;x++){let b=y[x],w=b[0]+f,S=b[1]+f,g=b[2]+f;n.push(w,S,g),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return qg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function qg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ra=class i extends dn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new H,u=new H,d=[],p=[],y=[],x=[];for(let m=0;m<=n;m++){let b=[],w=m/n,S=o+w*a,g=t*Math.cos(S),_=Math.sqrt(t*t-g*g),v=0;m===0&&o===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){let I=M/e,E=s+I*r;f.x=-_*Math.cos(E),f.y=g,f.z=_*Math.sin(E),p.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),x.push(I+v,1-w),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<e;b++){let w=h[m][b+1],S=h[m][b],g=h[m+1][b],_=h[m+1][b+1];(m!==0||o>0)&&d.push(w,S,_),(m!==n-1||l<Math.PI)&&d.push(S,g,_)}this.setIndex(d),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(y,3)),this.setAttribute("uv",new Ve(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function rr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(wd(s))s.isRenderTargetTexture?(Ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(wd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Qn(i){let t={};for(let e=0;e<i.length;e++){let n=rr(i[e]);for(let s in n)t[s]=n[s]}return t}function wd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ge.workingColorSpace}var Mp={clone:rr,merge:Qn},Kg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kg,this.fragmentShader=$g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=Zg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new te().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new je().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Hl=class extends Fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dn=class extends bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jr,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var un=class extends bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jr,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=sc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wl=class extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xl=class extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},er=class extends bi{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Yt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jr,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Er(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function vl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jh,endingEnd:jh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qh:r=t,a=2*e-n;break;case tu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qh:o=t,l=2*n-e;break;case tu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),y=p*p,x=y*p,m=-u*x+2*u*y-u*p,b=(1+u)*x+(-1.5-2*u)*y+(-.5+u)*p+1,w=(-1-d)*x+(1.5+d)*y+.5*p,S=d*x-d*y;for(let g=0;g!==a;++g)r[g]=m*o[h+g]+b*o[c+g]+w*o[l+g]+S*o[f+g];return r}},ql=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Zl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Kl=class extends Ls{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),y=1-p;for(let x=0;x!==a;++x)r[x]=o[c+x]*y+o[l+x]*p;return r}let u=a*2,d=t-1;for(let p=0;p!==a;++p){let y=o[c+p],x=o[l+p],m=d*u+p*2,b=f[m],w=f[m+1],S=t*u+p*2,g=h[S],_=h[S+1],v=jg(n,e,b,g,s);r[p]=Sp(v,y,w,_,x)}return r}};function Sp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Jg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function jg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Sp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Jg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var gi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Er(e,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Er(t.times,Array),values:Er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),vl(t.settings)&&(n.settings={inTangents:Er(t.settings.inTangents,Array),outTangents:Er(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Kl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Uo:e=this.InterpolantFactoryMethodDiscrete;break;case Il:e=this.InterpolantFactoryMethodLinear;break;case Ml:e=this.InterpolantFactoryMethodSmooth;break;case Jh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Uo;case this.InterpolantFactoryMethodLinear:return Il;case this.InterpolantFactoryMethodSmooth:return Ml;case this.InterpolantFactoryMethodBezier:return Jh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;vl(this.settings)&&(Td(this.settings.inTangents,t),Td(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;vl(this.settings)&&(Ad(this.settings.inTangents,t),Ad(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Re("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Re("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Re("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&V0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Re("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ml,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let y=e[f+p];if(y!==e[u+p]||y!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,vl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Td(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ad(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Il;var Ds=class extends gi{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Uo;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}};$l.prototype.ValueTypeName="color";var Jl=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}};Jl.prototype.ValueTypeName="number";var jl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Sn.slerpFlat(r,0,o,c-a,o,c,l);return r}},oa=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new jl(this.times,this.values,this.getValueSize(),t)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends gi{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Uo;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}};Ql.prototype.ValueTypeName="vector";var tc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bp=new tc,ec=class{constructor(t){this.manager=t!==void 0?t:bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ec.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hr=class extends ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},aa=class extends Hr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},$h=new Pe,Ed=new H,Cd=new H,la=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ed.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ed),Cd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){$h.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix($h,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Dr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply($h)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_l=new H,yl=new Sn,Wi=new H,ca=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_l,yl,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_l,yl,Wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(_l,yl,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_l,yl,Wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ps=new H,Rd=new te,Pd=new te,Ln=class extends ca{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z)}getViewSize(t,e){return this.getViewBounds(t,Rd,Pd),e.subVectors(Pd,Rd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Io*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ru=class extends la{constructor(){super(new Ln(90,1,.5,500)),this.isPointLightShadow=!0}},Wr=class extends Hr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ru}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ha=class extends ca{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ou=class extends la{constructor(){super(new ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xr=class extends Hr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new ou}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ti=class extends dn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Cr=-90,Rr=1,Yr=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ln(Cr,Rr,t,e);s.layers=this.layers,this.add(s);let r=new Ln(Cr,Rr,t,e);r.layers=this.layers,this.add(r);let o=new Ln(Cr,Rr,t,e);o.layers=this.layers,this.add(o);let a=new Ln(Cr,Rr,t,e);a.layers=this.layers,this.add(a);let l=new Ln(Cr,Rr,t,e);l.layers=this.layers,this.add(l);let c=new Ln(Cr,Rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},nc=class extends Ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var zu="\\[\\]\\.:\\/",Qg=new RegExp("["+zu+"]","g"),ku="[^"+zu+"]",tx="[^"+zu.replace("\\.","")+"]",ex=/((?:WC+[\/:])*)/.source.replace("WC",ku),nx=/(WCOD+)?/.source.replace("WCOD",tx),ix=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),sx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),rx=new RegExp("^"+ex+nx+ix+sx+"$"),ox=["material","materials","bones","map"],au=class{constructor(t,e,n){let s=n||fn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},fn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qg,"")}static parseTrackName(t){let e=rx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ox.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fn.Composite=au;fn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fn.prototype.GetterByBindingType=[fn.prototype._getValue_direct,fn.prototype._getValue_array,fn.prototype._getValue_arrayElement,fn.prototype._getValue_toArray];fn.prototype.SetterByBindingTypeAndVersioning=[[fn.prototype._setValue_direct,fn.prototype._setValue_direct_setNeedsUpdate,fn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_array,fn.prototype._setValue_array_setNeedsUpdate,fn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_arrayElement,fn.prototype._setValue_arrayElement_setNeedsUpdate,fn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_fromArray,fn.prototype._setValue_fromArray_setNeedsUpdate,fn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ub=new Float32Array(1);var Id=new Pe,ua=class{constructor(t,e,n=0,s=1/0){this.ray=new Is(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Re("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Id.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Id),this}intersectObject(t,e=!0,n=[]){return lu(t,this,n,e),n.sort(Ld),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)lu(t[s],this,n,e);return n.sort(Ld),n}};function Ld(i,t){return i.distance-t.distance}function lu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)lu(r[o],t,e,!0)}}var qr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ue(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ue(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Yu=class Yu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Yu.prototype.isMatrix2=!0;var cu=Yu;var fa=class extends Bi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Gu(i,t,e,n){let s=ax(n);switch(e){case Au:return i*t;case uc:return i*t/s.components*s.byteLength;case fc:return i*t/s.components*s.byteLength;case Os:return i*t*2/s.components*s.byteLength;case dc:return i*t*2/s.components*s.byteLength;case Eu:return i*t*3/s.components*s.byteLength;case Gi:return i*t*4/s.components*s.byteLength;case pc:return i*t*4/s.components*s.byteLength;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case va:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:case vc:return Math.max(i,16)*Math.max(t,8)/4;case mc:case xc:return Math.max(i,8)*Math.max(t,8)/2;case _c:case yc:case Sc:case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mc:case ya:case wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zc:case kc:case Gc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vc:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ma:case Wc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ax(i){switch(i){case ri:case Su:return{byteLength:1,components:1};case Jr:case bu:case ki:return{byteLength:2,components:1};case cc:case hc:return{byteLength:2,components:4};case zi:case lc:case Ai:return{byteLength:4,components:1};case wu:case Tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Xp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function cx(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],y=f[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++u,f[u]=y)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let y=f[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var hx=`#ifdef USE_ALPHAHASH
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
}`,Oe={alphahash_fragment:hx,alphahash_pars_fragment:ux,alphamap_fragment:fx,alphamap_pars_fragment:dx,alphatest_fragment:px,alphatest_pars_fragment:mx,aomap_fragment:gx,aomap_pars_fragment:xx,batching_pars_vertex:vx,batching_vertex:_x,begin_vertex:yx,beginnormal_vertex:Mx,bsdfs:Sx,iridescence_fragment:bx,bumpmap_pars_fragment:wx,clipping_planes_fragment:Tx,clipping_planes_pars_fragment:Ax,clipping_planes_pars_vertex:Ex,clipping_planes_vertex:Cx,color_fragment:Rx,color_pars_fragment:Px,color_pars_vertex:Ix,color_vertex:Lx,common:Dx,defaultnormal_vertex:Nx,displacementmap_pars_vertex:Ux,displacementmap_vertex:Fx,emissivemap_fragment:Ox,emissivemap_pars_fragment:Bx,colorspace_fragment:zx,colorspace_pars_fragment:kx,envmap_fragment:Gx,envmap_common_pars_fragment:Vx,envmap_pars_fragment:Hx,envmap_pars_vertex:Wx,envmap_physical_pars_fragment:ev,envmap_vertex:Xx,fog_vertex:Yx,fog_pars_vertex:qx,fog_fragment:Zx,fog_pars_fragment:Kx,gradientmap_pars_fragment:$x,lightmap_pars_fragment:Jx,lights_lambert_fragment:jx,lights_lambert_pars_fragment:Qx,lights_pars_begin:tv,lights_toon_fragment:nv,lights_toon_pars_fragment:iv,lights_phong_fragment:sv,lights_phong_pars_fragment:rv,lights_physical_fragment:ov,lights_physical_pars_fragment:av,lights_fragment_begin:lv,lights_fragment_maps:cv,lights_fragment_end:hv,lightprobes_pars_fragment:uv,logdepthbuf_fragment:fv,logdepthbuf_pars_fragment:dv,logdepthbuf_pars_vertex:pv,logdepthbuf_vertex:mv,map_fragment:gv,map_pars_fragment:xv,map_particle_fragment:vv,map_particle_pars_fragment:_v,metalnessmap_fragment:yv,metalnessmap_pars_fragment:Mv,morphinstance_vertex:Sv,morphcolor_vertex:bv,morphnormal_vertex:wv,morphtarget_pars_vertex:Tv,morphtarget_vertex:Av,normal_fragment_begin:Ev,normal_fragment_maps:Cv,normal_pars_fragment:Rv,normal_pars_vertex:Pv,normal_vertex:Iv,normalmap_pars_fragment:Lv,clearcoat_normal_fragment_begin:Dv,clearcoat_normal_fragment_maps:Nv,clearcoat_pars_fragment:Uv,iridescence_pars_fragment:Fv,opaque_fragment:Ov,packing:Bv,premultiplied_alpha_fragment:zv,project_vertex:kv,dithering_fragment:Gv,dithering_pars_fragment:Vv,roughnessmap_fragment:Hv,roughnessmap_pars_fragment:Wv,shadowmap_pars_fragment:Xv,shadowmap_pars_vertex:Yv,shadowmap_vertex:qv,shadowmask_pars_fragment:Zv,skinbase_vertex:Kv,skinning_pars_vertex:$v,skinning_vertex:Jv,skinnormal_vertex:jv,specularmap_fragment:Qv,specularmap_pars_fragment:t_,tonemapping_fragment:e_,tonemapping_pars_fragment:n_,transmission_fragment:i_,transmission_pars_fragment:s_,uv_pars_fragment:r_,uv_pars_vertex:o_,uv_vertex:a_,worldpos_vertex:l_,background_vert:c_,background_frag:h_,backgroundCube_vert:u_,backgroundCube_frag:f_,cube_vert:d_,cube_frag:p_,depth_vert:m_,depth_frag:g_,distance_vert:x_,distance_frag:v_,equirect_vert:__,equirect_frag:y_,linedashed_vert:M_,linedashed_frag:S_,meshbasic_vert:b_,meshbasic_frag:w_,meshlambert_vert:T_,meshlambert_frag:A_,meshmatcap_vert:E_,meshmatcap_frag:C_,meshnormal_vert:R_,meshnormal_frag:P_,meshphong_vert:I_,meshphong_frag:L_,meshphysical_vert:D_,meshphysical_frag:N_,meshtoon_vert:U_,meshtoon_frag:F_,points_vert:O_,points_frag:B_,shadow_vert:z_,shadow_frag:k_,sprite_vert:G_,sprite_frag:V_},re={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},$i={basic:{uniforms:Qn([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Qn([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Qn([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Qn([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Qn([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Qn([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Qn([re.points,re.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Qn([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Qn([re.common,re.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Qn([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Qn([re.sprite,re.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distance:{uniforms:Qn([re.common,re.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distance_vert,fragmentShader:Oe.distance_frag},shadow:{uniforms:Qn([re.lights,re.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};$i.physical={uniforms:Qn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var Yc={r:0,b:0,g:0},H_=new Pe,Yp=new Ie;Yp.set(-1,0,0,0,1,0,0,0,1);function W_(i,t,e,n,s,r){let o=new Yt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let S=b.backgroundBlurriness>0;w=t.get(w,S)}return w}function p(b){let w=!1,S=d(b);S===null?x(o,a):S&&S.isColor&&(x(S,1),w=!0);let g=i.xr.getEnvironmentBlendMode();g==="additive"?e.buffers.color.setClear(0,0,0,1,r):g==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(b,w){let S=d(w);S&&S.isCubeTexture?(c===void 0&&(c=new oe(new ke(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:rr($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(g,_,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(H_.makeRotationFromEuler(w.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yp),c.material.toneMapped=Ge.getTransfer(S.colorSpace)!==rn,(h!==S||f!==S.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,f=S.version,u=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new oe(new Ne(2,2),new Fe({name:"BackgroundMaterial",uniforms:rr($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ge.getTransfer(S.colorSpace)!==rn,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,f=S.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function x(b,w){b.getRGB(Yc,Bu(i)),e.buffers.color.setClear(Yc.r,Yc.g,Yc.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,w=1){o.set(b),a=w,x(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,x(o,a)},render:p,addToRenderList:y,dispose:m}}function X_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(N,O,Z,D,X){let B=!1,j=f(N,D,Z,O);r!==j&&(r=j,c(r.object)),B=d(N,D,Z,X),B&&p(N,D,Z,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,S(N,O,Z,D),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,O,Z,D){let X=D.wireframe===!0,B=n[O.id];B===void 0&&(B={},n[O.id]=B);let j=N.isInstancedMesh===!0?N.id:0,gt=B[j];gt===void 0&&(gt={},B[j]=gt);let st=gt[Z.id];st===void 0&&(st={},gt[Z.id]=st);let k=st[X];return k===void 0&&(k=u(l()),st[X]=k),k}function u(N){let O=[],Z=[],D=[];for(let X=0;X<e;X++)O[X]=0,Z[X]=0,D[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:Z,attributeDivisors:D,object:N,attributes:{},index:null}}function d(N,O,Z,D){let X=r.attributes,B=O.attributes,j=0,gt=Z.getAttributes();for(let st in gt)if(gt[st].location>=0){let R=X[st],ht=B[st];if(ht===void 0&&(st==="instanceMatrix"&&N.instanceMatrix&&(ht=N.instanceMatrix),st==="instanceColor"&&N.instanceColor&&(ht=N.instanceColor)),R===void 0||R.attribute!==ht||ht&&R.data!==ht.data)return!0;j++}return r.attributesNum!==j||r.index!==D}function p(N,O,Z,D){let X={},B=O.attributes,j=0,gt=Z.getAttributes();for(let st in gt)if(gt[st].location>=0){let R=B[st];R===void 0&&(st==="instanceMatrix"&&N.instanceMatrix&&(R=N.instanceMatrix),st==="instanceColor"&&N.instanceColor&&(R=N.instanceColor));let ht={};ht.attribute=R,R&&R.data&&(ht.data=R.data),X[st]=ht,j++}r.attributes=X,r.attributesNum=j,r.index=D}function y(){let N=r.newAttributes;for(let O=0,Z=N.length;O<Z;O++)N[O]=0}function x(N){m(N,0)}function m(N,O){let Z=r.newAttributes,D=r.enabledAttributes,X=r.attributeDivisors;Z[N]=1,D[N]===0&&(i.enableVertexAttribArray(N),D[N]=1),X[N]!==O&&(i.vertexAttribDivisor(N,O),X[N]=O)}function b(){let N=r.newAttributes,O=r.enabledAttributes;for(let Z=0,D=O.length;Z<D;Z++)O[Z]!==N[Z]&&(i.disableVertexAttribArray(Z),O[Z]=0)}function w(N,O,Z,D,X,B,j){j===!0?i.vertexAttribIPointer(N,O,Z,X,B):i.vertexAttribPointer(N,O,Z,D,X,B)}function S(N,O,Z,D){y();let X=D.attributes,B=Z.getAttributes(),j=O.defaultAttributeValues;for(let gt in B){let st=B[gt];if(st.location>=0){let k=X[gt];if(k===void 0&&(gt==="instanceMatrix"&&N.instanceMatrix&&(k=N.instanceMatrix),gt==="instanceColor"&&N.instanceColor&&(k=N.instanceColor)),k!==void 0){let R=k.normalized,ht=k.itemSize,ut=t.get(k);if(ut===void 0)continue;let J=ut.buffer,et=ut.type,at=ut.bytesPerElement,It=et===i.INT||et===i.UNSIGNED_INT||k.gpuType===lc;if(k.isInterleavedBufferAttribute){let Q=k.data,Lt=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,Ht=k.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let wt=0;wt<st.locationSize;wt++)m(st.location+wt,Q.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let wt=0;wt<st.locationSize;wt++)x(st.location+wt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let wt=0;wt<st.locationSize;wt++)w(st.location+wt,ht/st.locationSize,et,R,Lt*at,(Ht+ht/st.locationSize*wt)*at,It)}else{if(k.isInstancedBufferAttribute){for(let Q=0;Q<st.locationSize;Q++)m(st.location+Q,k.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Q=0;Q<st.locationSize;Q++)x(st.location+Q);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Q=0;Q<st.locationSize;Q++)w(st.location+Q,ht/st.locationSize,et,R,ht*at,ht/st.locationSize*Q*at,It)}}else if(j!==void 0){let R=j[gt];if(R!==void 0)switch(R.length){case 2:i.vertexAttrib2fv(st.location,R);break;case 3:i.vertexAttrib3fv(st.location,R);break;case 4:i.vertexAttrib4fv(st.location,R);break;default:i.vertexAttrib1fv(st.location,R)}}}}b()}function g(){I();for(let N in n){let O=n[N];for(let Z in O){let D=O[Z];for(let X in D){let B=D[X];for(let j in B)h(B[j].object),delete B[j];delete D[X]}}delete n[N]}}function _(N){if(n[N.id]===void 0)return;let O=n[N.id];for(let Z in O){let D=O[Z];for(let X in D){let B=D[X];for(let j in B)h(B[j].object),delete B[j];delete D[X]}}delete n[N.id]}function v(N){for(let O in n){let Z=n[O];for(let D in Z){let X=Z[D];if(X[N.id]===void 0)continue;let B=X[N.id];for(let j in B)h(B[j].object),delete B[j];delete X[N.id]}}}function M(N){for(let O in n){let Z=n[O],D=N.isInstancedMesh===!0?N.id:0,X=Z[D];if(X!==void 0){for(let B in X){let j=X[B];for(let gt in j)h(j[gt].object),delete j[gt];delete X[B]}delete Z[D],Object.keys(Z).length===0&&delete n[O]}}}function I(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:E,dispose:g,releaseStatesOfGeometry:_,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:x,disableUnusedAttributes:b}}function Y_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function q_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Gi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let M=v===ki&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ri&&v!==Ai&&!M&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),g=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:S,maxSamples:g,samples:_}}function Z_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new di,a=new Ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,y=f.clipIntersection,x=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!x)r?h(null):c();else{let b=r?0:n,w=b*4,S=m.clippingState||null;l.value=S,S=h(p,u,w,d);for(let g=0;g!==w;++g)S[g]=e[g];m.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let y=f!==null?f.length:0,x=null;if(y!==0){if(x=l.value,p!==!0||x===null){let m=d+y*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(x===null||x.length<m)&&(x=new Float32Array(m));for(let w=0,S=d;w!==y;++w,S+=4)o.copy(f[w]).applyMatrix4(b,a),o.normal.toArray(x,S),x[S+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,x}}var wa=class extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Yo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ke(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yn,blending:fs});r.uniforms.tEquirect.value=e;let o=new oe(s,r),a=e.minFilter;return e.minFilter===ds&&(e.minFilter=Hn),new Yr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},wp=256,K_=3,$_=20,qp=256,Zp=16,J_=3,j_=new H,Q_=new Yt,Zc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Yr(1,10,null),this._boxMesh=new oe(new ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=j_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Q_));let x=new Yr(n,s,h);return x.position.copy(a),x.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ep(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ap(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(wp,Nu(t))}_fromTexture(t,e){t.mapping===ir||t.mapping===$r?this._setSize(t.image.length===0?wp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Tp(t,!1,!1),n=Math.log2(t)-K_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ir||t.mapping===$r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ep()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ap()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ty(),this._integrationMaterial=ey());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Zp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-J_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(qp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ny());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Tp(i,t,e){return new wa(i,{minFilter:ds,generateMipmaps:t,type:ki,colorSpace:Fo,depthBuffer:e})}function Ta(i,t,e){return new Fe({name:i,uniforms:t,vertexShader:Oe.cube_vert,fragmentShader:e,side:Yn,blending:fs,depthTest:!1,depthWrite:!1})}function ty(){return Ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qp}u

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
	`)}function ey(){return Ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zp}},`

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
	`)}function Ap(){return Ta("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ep(){return Ta("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function iy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===rc||d===oc)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let y=new wa(p.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===rc||d===oc,y=d===ir||d===$r;if(p||y){let x=e.get(u),m=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Zc(i)),x=p?n.fromEquirectangular(u,x):n.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),x.texture;if(x!==void 0)return x.texture;{let b=u.image;return p&&b&&b.height>0||y&&b&&l(b)?(n===null&&(n=new Zc(i)),x=p?n.fromEquirectangular(u):n.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),u.addEventListener("dispose",h),x.texture):null}}}return u}function a(u,d){return d===rc?u.mapping=ir:d===oc&&(u.mapping=$r),u}function l(u){let d=0,p=6;for(let y=0;y<p;y++)u[y]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function sy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Po("WebGLRenderer: "+n+" extension not supported."),s}}}function ry(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let x in y)t.update(y[x],i.ARRAY_BUFFER)}function f(p){let y=p.index,x=p.attributes.position,m=0;if(x===void 0)return;let b=y!==null?y.array.length:x.array.length/3-1,w=x.count>=65535?Wo:Ho,S=new w(Math.ceil(b/3)*6,1),g=S.array;if(y!==null){let v=y.array;m=y.version;for(let M=0,I=0;M<b;M+=3){let E=v[M+0],N=v[M+1],O=v[M+2];g[I++]=E,g[I++]=N,g[I++]=N,g[I++]=O,g[I++]=O,g[I++]=E}}else{m=x.version;for(let v=0,M=0;v<b;v+=3){let I=v+0,E=v+1,N=v+2;g[M++]=I,g[M++]=E,g[M++]=E,g[M++]=N,g[M++]=N,g[M++]=I}}S.version=m;let _=r.get(p);_&&t.remove(_),r.set(p,S)}function u(p){let y=r.get(p);if(y){let x=p.index;x!==null&&y.version<x.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function oy(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let y=0;for(let x=0;x<d;x++)y+=u[x];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ay(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Re("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ly(i,t,e){let n=new WeakMap,s=new je;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let I=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],w=0;d===!0&&(w=1),p===!0&&(w=2),y===!0&&(w=3);let S=a.attributes.position.count*w,g=1;S>t.maxTextureSize&&(g=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let _=new Float32Array(S*g*4*f),v=new ko(_,S,g,f);v.type=Ai,v.needsUpdate=!0;let M=w*4;for(let E=0;E<f;E++){let N=x[E],O=m[E],Z=b[E],D=S*g*4*E;for(let X=0;X<N.count;X++){let B=X*M;d===!0&&(s.fromBufferAttribute(N,X),_[D+B+0]=s.x,_[D+B+1]=s.y,_[D+B+2]=s.z,_[D+B+3]=0),p===!0&&(s.fromBufferAttribute(O,X),_[D+B+4]=s.x,_[D+B+5]=s.y,_[D+B+6]=s.z,_[D+B+7]=0),y===!0&&(s.fromBufferAttribute(Z,X),_[D+B+8]=s.x,_[D+B+9]=s.y,_[D+B+10]=s.z,_[D+B+11]=Z.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new te(S,g)},n.set(a,u),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function cy(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var hy={[mu]:"LINEAR_TONE_MAPPING",[gu]:"REINHARD_TONE_MAPPING",[xu]:"CINEON_TONE_MAPPING",[pa]:"ACES_FILMIC_TONE_MAPPING",[_u]:"AGX_TONE_MAPPING",[yu]:"NEUTRAL_TONE_MAPPING",[vu]:"CUSTOM_TONE_MAPPING"};function uy(i,t,e,n,s,r){let o=new ni(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new dn;h.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let f=new Hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new oe(h,f),d=new ha(-1,1,1,-1,0,1),p=null,y=null,x=!1,m,b=null,w=[],S=!1;this.setSize=function(g,_){o.setSize(g,_),a!==null&&a.setSize(g,_),l!==null&&l.setSize(g,_);for(let v=0;v<w.length;v++){let M=w[v];M.setSize&&M.setSize(g,_)}},this.setEffects=function(g){w=g,S=w.length>0&&w[0].isRenderPass===!0;let _=o.width,v=o.height;w.length>0&&a===null&&(a=new ni(_,v,{type:ki,depthBuffer:!1,stencilBuffer:!1}),l=new ni(_,v,{type:ki,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&w.some(I=>I.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new us(_,v),r===!0&&(c.format=ps,c.type=sr)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let I=0;I<w.length;I++){let E=w[I];E.setSize&&E.setSize(_,v),M&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(g,_){if(x||g.toneMapping===Zi&&w.length===0)return!1;if(b=_,_!==null){let v=_.width,M=_.height;(o.width!==v||o.height!==M)&&this.setSize(v,M)}return S===!1&&g.setRenderTarget(o),m=g.toneMapping,g.toneMapping=Zi,!0},this.hasRenderPass=function(){return S},this.end=function(g,_){g.toneMapping=m,x=!0;let v=o,M=a;for(let I=0;I<w.length;I++){let E=w[I];E.enabled!==!1&&(E.render(g,M,v,_),E.needsSwap!==!1&&(v=M,M=M===a?l:a))}if(p!==g.outputColorSpace||y!==g.toneMapping){p=g.outputColorSpace,y=g.toneMapping,f.defines={},Ge.getTransfer(p)===rn&&(f.defines.SRGB_TRANSFER="");let I=hy[y];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,g.setRenderTarget(b),g.render(u,d),b=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Kp=new Wn,$p=new us(1,1),Jp=new qo(1),jp=new ko,Qp=new Nl,tm=new Yo,Cp=[],Rp=[],Pp=new Float32Array(16),Ip=new Float32Array(9),Lp=new Float32Array(4);function to(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Cp[s];if(r===void 0&&(r=new Float32Array(s),Cp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Un(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $c(i,t){let e=Rp[t];e===void 0&&(e=new Int32Array(t),Rp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function fy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Nn(e,t))return;i.uniform2fv(this.addr,t),Un(e,t)}}function py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Nn(e,t))return;i.uniform3fv(this.addr,t),Un(e,t)}}function my(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Nn(e,t))return;i.uniform4fv(this.addr,t),Un(e,t)}}function gy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Un(e,t)}else{if(Nn(e,n))return;Lp.set(n),i.uniformMatrix2fv(this.addr,!1,Lp),Un(e,n)}}function xy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Un(e,t)}else{if(Nn(e,n))return;Ip.set(n),i.uniformMatrix3fv(this.addr,!1,Ip),Un(e,n)}}function vy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Un(e,t)}else{if(Nn(e,n))return;Pp.set(n),i.uniformMatrix4fv(this.addr,!1,Pp),Un(e,n)}}function _y(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Nn(e,t))return;i.uniform2iv(this.addr,t),Un(e,t)}}function My(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Nn(e,t))return;i.uniform3iv(this.addr,t),Un(e,t)}}function Sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Nn(e,t))return;i.uniform4iv(this.addr,t),Un(e,t)}}function by(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function wy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Nn(e,t))return;i.uniform2uiv(this.addr,t),Un(e,t)}}function Ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Nn(e,t))return;i.uniform3uiv(this.addr,t),Un(e,t)}}function Ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Nn(e,t))return;i.uniform4uiv(this.addr,t),Un(e,t)}}function Jc(i){return i.version===0&&(i.compareFunction=Pu,i.needsUpdate=!0),i}function Ey(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Jc($p):r=Kp,e.setTexture2D(t||r,s)}function Cy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qp,s)}function Ry(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Jc(Jp):r=tm,e.setTextureCube(t||r,s)}function Py(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jp,s)}function Iy(i){switch(i){case 5126:return fy;case 35664:return dy;case 35665:return py;case 35666:return my;case 35674:return gy;case 35675:return xy;case 35676:return vy;case 5124:case 35670:return _y;case 35667:case 35671:return yy;case 35668:case 35672:return My;case 35669:case 35673:return Sy;case 5125:return by;case 36294:return wy;case 36295:return Ty;case 36296:return Ay;case 35678:case 36198:case 36298:case 36306:case 35682:return Ey;case 35679:case 36299:case 36307:return Cy;case 35680:case 36300:case 36308:case 36293:return Ry;case 36289:case 36303:case 36311:case 36292:return Py}}function Ly(i,t){i.uniform1fv(this.addr,t)}function Dy(i,t){let e=to(t,this.size,2);i.uniform2fv(this.addr,e)}function Ny(i,t){let e=to(t,this.size,3);i.uniform3fv(this.addr,e)}function Uy(i,t){let e=to(t,this.size,4);i.uniform4fv(this.addr,e)}function Fy(i,t){let e=to(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Oy(i,t){let e=to(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function By(i,t){let e=to(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function zy(i,t){i.uniform1iv(this.addr,t)}function ky(i,t){i.uniform2iv(this.addr,t)}function Gy(i,t){i.uniform3iv(this.addr,t)}function Vy(i,t){i.uniform4iv(this.addr,t)}function Hy(i,t){i.uniform1uiv(this.addr,t)}function Wy(i,t){i.uniform2uiv(this.addr,t)}function Xy(i,t){i.uniform3uiv(this.addr,t)}function Yy(i,t){i.uniform4uiv(this.addr,t)}function qy(i,t,e){let n=this.cache,s=t.length,r=$c(e,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Jc($p):o=Kp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Zy(i,t,e){let n=this.cache,s=t.length,r=$c(e,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qp,r[o])}function Ky(i,t,e){let n=this.cache,s=t.length,r=$c(e,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Jc(Jp):o=tm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function $y(i,t,e){let n=this.cache,s=t.length,r=$c(e,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||jp,r[o])}function Jy(i){switch(i){case 5126:return Ly;case 35664:return Dy;case 35665:return Ny;case 35666:return Uy;case 35674:return Fy;case 35675:return Oy;case 35676:return By;case 5124:case 35670:return zy;case 35667:case 35671:return ky;case 35668:case 35672:return Gy;case 35669:case 35673:return Vy;case 5125:return Hy;case 36294:return Wy;case 36295:return Xy;case 36296:return Yy;case 35678:case 36198:case 36298:case 36306:case 35682:return qy;case 35679:case 36299:case 36307:return Zy;case 35680:case 36300:case 36308:case 36293:return Ky;case 36289:case 36303:case 36311:case 36292:return $y}}var Ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Iy(e.type)}},$u=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jy(e.type)}},Ju=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},qu=/(\w+)(\])?(\[|\.)?/g;function Dp(i,t){i.seq.push(t),i.map[t.id]=t}function jy(i,t,e){let n=i.name,s=n.length;for(qu.lastIndex=0;;){let r=qu.exec(n),o=qu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Dp(e,c===void 0?new Ku(a,i,t):new $u(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Ju(a),Dp(e,f)),e=f}}}var Qr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);jy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Np(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Qy=37297,t1=0;function e1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Up=new Ie;function n1(i){Ge._getMatrix(Up,Ge.workingColorSpace,i);let t=`mat3( ${Up.elements.map(e=>e.toFixed(4))} )`;switch(Ge.getTransfer(i)){case Oo:return[t,"LinearTransferOETF"];case rn:return[t,"sRGBTransferOETF"];default:return Ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+e1(i.getShaderSource(t),a)}else return r}function i1(i,t){let e=n1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var s1={[mu]:"Linear",[gu]:"Reinhard",[xu]:"Cineon",[pa]:"ACESFilmic",[_u]:"AgX",[yu]:"Neutral",[vu]:"Custom"};function r1(i,t){let e=s1[t];return e===void 0?(Ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qc=new H;function o1(){Ge.getLuminanceCoefficients(qc);let i=qc.x.toFixed(4),t=qc.y.toFixed(4),e=qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function l1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function c1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ba(i){return i!==""}function Op(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ju(i){return i.replace(h1,u1)}function u1(i,t){let e=Oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ju(e)}var f1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zp(i){return i.replace(f1,d1)}function d1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var p1={[da]:"SHADOWMAP_TYPE_PCF",[Zr]:"SHADOWMAP_TYPE_VSM"};function m1(i){return p1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var g1={[$r]:"ENVMAP_MODE_REFRACTION"};function x1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":g1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var v1={[sc]:"ENVMAP_BLENDING_MULTIPLY",[tp]:"ENVMAP_BLENDING_MIX",[ep]:"ENVMAP_BLENDING_ADD"};function _1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":v1[i.combine]||"ENVMAP_BLENDING_NONE"}function y1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=m1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=x1(e),f=_1(e),u=a1(e),d=l1(r),p=s.createProgram(),y,x,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ba).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ba).join(`
`),x.length>0&&(x+=`
`)):(y=[kp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),x=[kp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?Oe.tonemapping_pars_fragment:"",e.toneMapping!==Zi?r1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,i1("linearToOutputTexel",e.outputColorSpace),o1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ba).join(`
`)),o=ju(o),o=Op(o,e),o=Bp(o,e),a=ju(a),a=Op(a,e),a=Bp(a,e),o=zp(o),a=zp(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",e.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let b=m+y+o,w=m+x+a,S=Np(s,s.VERTEX_SHADER,b),g=Np(s,s.FRAGMENT_SHADER,w);s.attachShader(p,S),s.attachShader(p,g),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function _(E){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(S)||"",Z=s.getShaderInfoLog(g)||"",D=N.trim(),X=O.trim(),B=Z.trim(),j=!0,gt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,g);else{let st=Fp(s,S,"vertex"),k=Fp(s,g,"fragment");Re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+st+`
`+k)}else D!==""?Ee("WebGLProgram: Program Info Log:",D):(X===""||B==="")&&(gt=!1);gt&&(E.diagnostics={runnable:j,programLog:D,vertexShader:{log:X,prefix:y},fragmentShader:{log:B,prefix:x}})}s.deleteShader(S),s.deleteShader(g),v=new Qr(s,p),M=c1(s,p)}let v;this.getUniforms=function(){return v===void 0&&_(this),v};let M;this.getAttributes=function(){return M===void 0&&_(this),M};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,Qy)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=t1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=g,this}var M1=0,Qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new tf(t),e.set(t,n)),n}},tf=class{constructor(t){this.id=M1++,this.code=t,this.usedTimes=0}};function S1(i){return i===Os||i===ya||i===Ma}function b1(i,t,e,n,s,r){let o=new Or,a=new Qu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,M,I,E,N,O){let Z=E.fog,D=N.geometry,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,j=t.get(v.envMap||X,B),gt=u[v.type],st=n.precision;v.precision!==null&&(st=n.getMaxPrecision(v.precision),st!==v.precision&&Ee("WebGLProgram.getParameters:",v.precision,"not supported, using",st,"instead."));let k=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,R=k!==void 0?k.length:0,ht=0;D.morphAttributes.position!==void 0&&(ht=1),D.morphAttributes.normal!==void 0&&(ht=2),D.morphAttributes.color!==void 0&&(ht=3);let ut,J,et,at;if(gt){let z=$i[gt];ut=z.vertexShader,J=z.fragmentShader}else{ut=v.vertexShader,J=v.fragmentShader;let z=a.getVertexShaderStage(v),ct=a.getFragmentShaderStage(v);a.update(v,z,ct),et=z.id,at=ct.id}let It=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),Lt=N.isInstancedMesh===!0,Ht=N.isBatchedMesh===!0,wt=!!v.map,Zt=!!v.matcap,Xt=!!j,Ut=Xt&&j.isPMREMTexture===!0,Kt=!!v.aoMap,ae=!!v.lightMap,_e=!!v.bumpMap&&v.wireframe===!1,Qt=!!v.normalMap,ue=!!v.displacementMap,ce=!!v.emissiveMap,ye=!!v.metalnessMap,Ce=!!v.roughnessMap,Ae=v.anisotropy>0,q=v.clearcoat>0,Se=v.diffuseRoughness>0,Me=v.dispersion>0,zt=v.retroreflectivity>0,Ot=v.iridescence>0,Tt=v.sheen>0,Vt=v.transmission>0,qt=Ae&&!!v.anisotropyMap,L=q&&!!v.clearcoatMap,T=q&&!!v.clearcoatNormalMap,nt=q&&!!v.clearcoatRoughnessMap,Et=Se&&!!v.diffuseRoughnessMap,Ct=Ot&&!!v.iridescenceMap,kt=Ot&&!!v.iridescenceThicknessMap,Gt=Tt&&!!v.sheenColorMap,At=Tt&&!!v.sheenRoughnessMap,Rt=!!v.specularMap,Wt=!!v.specularColorMap,Y=!!v.specularIntensityMap,Pt=Vt&&!!v.transmissionMap,$=Vt&&!!v.thicknessMap,P=!!v.gradientMap,F=!!v.alphaMap,W=v.alphaTest>0,pt=!!v.alphaHash,ot=!!v.extensions,rt=Zi;v.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(rt=i.toneMapping);let xt=Ut?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,G={shaderID:gt,shaderType:v.type,shaderName:v.name,vertexShader:ut,fragmentShader:J,defines:v.defines,customVertexShaderID:et,customFragmentShaderID:at,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:st,batching:Ht,batchingColor:Ht&&N._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&N.instanceColor!==null,instancingMorph:Lt&&N.morphTexture!==null,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:Ge.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:wt,matcap:Zt,envMap:Xt,envMapMode:Xt&&j.mapping,envMapPMREM:Ut,envMapMaxLod:Ut?xt.length-1:null,envMapSize:Ut?xt[0].width:null,aoMap:Kt,lightMap:ae,bumpMap:_e,normalMap:Qt,displacementMap:ue,emissiveMap:ce,normalMapObjectSpace:Qt&&v.normalMapType===sp,normalMapTangentSpace:Qt&&v.normalMapType===jr,packedNormalMap:Qt&&v.normalMapType===jr&&S1(v.normalMap.format),metalnessMap:ye,roughnessMap:Ce,anisotropy:Ae,anisotropyMap:qt,clearcoat:q,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:nt,diffuseRoughness:Se,diffuseRoughnessMap:Et,dispersion:Me,retroreflection:zt,iridescence:Ot,iridescenceMap:Ct,iridescenceThicknessMap:kt,sheen:Tt,sheenColorMap:Gt,sheenRoughnessMap:At,specularMap:Rt,specularColorMap:Wt,specularIntensityMap:Y,transmission:Vt,transmissionMap:Pt,thicknessMap:$,gradientMap:P,opaque:v.transparent===!1&&v.blending===Kr&&v.alphaToCoverage===!1,alphaMap:F,alphaTest:W,alphaHash:pt,combine:v.combine,mapUv:wt&&d(v.map.channel),aoMapUv:Kt&&d(v.aoMap.channel),lightMapUv:ae&&d(v.lightMap.channel),bumpMapUv:_e&&d(v.bumpMap.channel),normalMapUv:Qt&&d(v.normalMap.channel),displacementMapUv:ue&&d(v.displacementMap.channel),emissiveMapUv:ce&&d(v.emissiveMap.channel),metalnessMapUv:ye&&d(v.metalnessMap.channel),roughnessMapUv:Ce&&d(v.roughnessMap.channel),anisotropyMapUv:qt&&d(v.anisotropyMap.channel),clearcoatMapUv:L&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Et&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:Ct&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:At&&d(v.sheenRoughnessMap.channel),specularMapUv:Rt&&d(v.specularMap.channel),specularColorMapUv:Wt&&d(v.specularColorMap.channel),specularIntensityMapUv:Y&&d(v.specularIntensityMap.channel),transmissionMapUv:Pt&&d(v.transmissionMap.channel),thicknessMapUv:$&&d(v.thicknessMap.channel),alphaMapUv:F&&d(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Qt||Ae),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(wt||F),fog:!!Z,useFog:v.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&Qt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Q,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:R,morphTextureStride:ht,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:O.filter(z=>z.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:wt&&v.map.isVideoTexture===!0&&Ge.getTransfer(v.map.colorSpace)===rn,decodeVideoTextureEmissive:ce&&v.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(v.emissiveMap.colorSpace)===rn,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Xe,flipSided:v.side===Yn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ot&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&v.extensions.multiDraw===!0||Ht)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return G.vertexUv1s=l.has(1),G.vertexUv2s=l.has(2),G.vertexUv3s=l.has(3),l.clear(),G}function y(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)M.push(I),M.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(x(M,v),m(M,v),M.push(i.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function x(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function m(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function b(v){let M=u[v.type],I;if(M){let E=$i[M];I=Mp.clone(E.uniforms)}else I=v.uniforms;return I}function w(v,M){let I=h.get(M);return I!==void 0?++I.usedTimes:(I=new y1(i,M,v,s),c.push(I),h.set(M,I)),I}function S(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function g(v){a.remove(v)}function _(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:b,acquireProgram:w,releaseProgram:S,releaseShaderCache:g,programs:c,dispose:_}}function w1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function T1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Gp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,y,x,m){let b=i[t];return b===void 0?(b={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:x,group:m},i[t]=b):(b.id=u.id,b.object=u,b.geometry=d,b.material=p,b.materialVariant=o(u),b.groupOrder=y,b.renderOrder=u.renderOrder,b.z=x,b.group=m),t++,b}function l(u,d,p,y,x,m,b){b.reversedDepth===!0&&(x=-x);let w=a(u,d,p,y,x,m);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):e.push(w)}function c(u,d,p,y,x,m){let b=a(u,d,p,y,x,m);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,d){e.length>1&&e.sort(u||T1),n.length>1&&n.sort(d||Gp),s.length>1&&s.sort(d||Gp)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function A1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Vp,i.set(n,[o])):s>=r.length?(o=new Vp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function E1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Yt};break;case"SpotLight":e={position:new H,direction:new H,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function C1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var R1=0;function P1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function I1(i){let t=new E1,e=C1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new Pe,o=new Pe;function a(c){let h=0,f=0,u=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let d=0,p=0,y=0,x=0,m=0,b=0,w=0,S=0,g=0,_=0,v=0,M=0,I=0,E=0;c.sort(P1);for(let O=0,Z=c.length;O<Z;O++){let D=c[O],X=D.color,B=D.intensity,j=D.distance,gt=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Os?gt=D.shadow.map.texture:gt=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=X.r*B,f+=X.g*B,u+=X.b*B;else if(D.isLightProbe){for(let st=0;st<9;st++)n.probe[st].addScaledVector(D.sh.coefficients[st],B);E++}else if(D.isSunLight){let st=t.get(D);if(st.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let k=D.shadow,R=e.get(D);R.shadowIntensity=k.intensity,R.shadowBias=k.bias,R.shadowNormalBias=k.normalBias,R.shadowRadius=k.radius,R.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[p]=R,n.sunShadowMap[p]=gt;let ht=k.getViewportCount();for(let ut=0;ut<ht;ut++)n.sunShadowMatrix[y+ut]=k.getMatrix(ut),n.sunShadowCascade[y+ut]=k._cascadeData[ut];y+=ht,p++}n.sun[d]=st,d++}else if(D.isDirectionalLight){let st=t.get(D);if(st.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let k=D.shadow,R=e.get(D);R.shadowIntensity=k.intensity,R.shadowBias=k.bias,R.shadowNormalBias=k.normalBias,R.shadowRadius=k.radius,R.shadowMapSize=k.mapSize,n.directionalShadow[x]=R,n.directionalShadowMap[x]=gt,n.directionalShadowMatrix[x]=D.shadow.matrix,g++}n.directional[x]=st,x++}else if(D.isSpotLight){let st=t.get(D);st.position.setFromMatrixPosition(D.matrixWorld),st.color.copy(X).multiplyScalar(B),st.distance=j,st.coneCos=Math.cos(D.angle),st.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),st.decay=D.decay,n.spot[b]=st;let k=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,k.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[b]=k.matrix,D.castShadow){let R=e.get(D);R.shadowIntensity=k.intensity,R.shadowBias=k.bias,R.shadowNormalBias=k.normalBias,R.shadowRadius=k.radius,R.shadowMapSize=k.mapSize,n.spotShadow[b]=R,n.spotShadowMap[b]=gt,v++}b++}else if(D.isRectAreaLight){let st=t.get(D);st.color.copy(X).multiplyScalar(B),st.halfWidth.set(D.width*.5,0,0),st.halfHeight.set(0,D.height*.5,0),n.rectArea[w]=st,w++}else if(D.isPointLight){let st=t.get(D);if(st.color.copy(D.color).multiplyScalar(D.intensity),st.distance=D.distance,st.decay=D.decay,D.castShadow){let k=D.shadow,R=e.get(D);R.shadowIntensity=k.intensity,R.shadowBias=k.bias,R.shadowNormalBias=k.normalBias,R.shadowRadius=k.radius,R.shadowMapSize=k.mapSize,R.shadowCameraNear=k.camera.near,R.shadowCameraFar=k.camera.far,n.pointShadow[m]=R,n.pointShadowMap[m]=gt,n.pointShadowMatrix[m]=D.shadow.matrix,_++}n.point[m]=st,m++}else if(D.isHemisphereLight){let st=t.get(D);st.skyColor.copy(D.color).multiplyScalar(B),st.groundColor.copy(D.groundColor).multiplyScalar(B),n.hemi[S]=st,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=re.LTC_FLOAT_1,n.rectAreaLTC2=re.LTC_FLOAT_2):(n.rectAreaLTC1=re.LTC_HALF_1,n.rectAreaLTC2=re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let N=n.hash;(N.sunLength!==d||N.directionalLength!==x||N.pointLength!==m||N.spotLength!==b||N.rectAreaLength!==w||N.hemiLength!==S||N.numSunShadows!==p||N.numDirectionalShadows!==g||N.numPointShadows!==_||N.numSpotShadows!==v||N.numSpotMaps!==M||N.numLightProbes!==E)&&(n.sun.length=d,n.directional.length=x,n.spot.length=b,n.rectArea.length=w,n.point.length=m,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.directionalShadowMatrix.length=g,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=E,N.sunLength=d,N.directionalLength=x,N.pointLength=m,N.spotLength=b,N.rectAreaLength=w,N.hemiLength=S,N.numSunShadows=p,N.numDirectionalShadows=g,N.numPointShadows=_,N.numSpotShadows=v,N.numSpotMaps=M,N.numLightProbes=E,n.version=R1++)}function l(c,h){let f=0,u=0,d=0,p=0,y=0,x=0,m=h.matrixWorldInverse;for(let b=0,w=c.length;b<w;b++){let S=c[b];if(S.isSunLight){let g=n.sun[f];g.direction.setFromMatrixPosition(S.matrixWorld),g.direction.transformDirection(m),f++}else if(S.isDirectionalLight){let g=n.directional[u];g.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),u++}else if(S.isSpotLight){let g=n.spot[p];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let g=n.rectArea[y];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),g.halfWidth.set(S.width*.5,0,0),g.halfHeight.set(0,S.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),y++}else if(S.isPointLight){let g=n.point[d];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let g=n.hemi[x];g.direction.setFromMatrixPosition(S.matrixWorld),g.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Hp(i){let t=new I1(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function L1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Hp(i),t.set(s,[a])):r>=o.length?(a=new Hp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var D1=`void main() {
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
}`,U1=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],F1=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Wp=new Pe,Sa=new H,Zu=new H;function O1(i,t,e){let n=new qi,s=new te,r=new te,o=new je,a=new Wl,l=new Xl,c={},h=e.maxTextureSize,f={[Xn]:Yn,[Yn]:Xn,[Xe]:Xe},u=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:D1,fragmentShader:N1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new dn;p.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new oe(p,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=da;let m=this.type;this.render=function(_,v,M){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||_.length===0)return;this.type===Ud&&(Ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=da);let I=i.getRenderTarget(),E=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),O=i.state;O.setBlending(fs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let Z=m!==this.type;Z&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(X=>X.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,X=_.length;D<X;D++){let B=_[D],j=B.shadow;if(j===void 0){Ee("WebGLShadowMap:",B,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let gt=j.getFrameExtents();s.multiply(gt),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/gt.x),s.x=r.x*gt.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/gt.y),s.y=r.y*gt.y,j.mapSize.y=r.y));let st=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=st,j.map===null||Z===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===Zr){if(B.isPointLight){Ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new ni(s.x,s.y,{format:Os,type:ki,minFilter:Hn,magFilter:Hn,generateMipmaps:!1}),j.map.texture.name=B.name+".shadowMap",j.map.depthTexture=new us(s.x,s.y,Ai),j.map.depthTexture.name=B.name+".shadowMapDepth",j.map.depthTexture.format=cs,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Vn,j.map.depthTexture.magFilter=Vn}else B.isPointLight?(j.map=new wa(s.x),j.map.depthTexture=new qo(s.x,zi)):(j.map=new ni(s.x,s.y),j.map.depthTexture=new us(s.x,s.y,zi)),j.map.depthTexture.name=B.name+".shadowMap",j.map.depthTexture.format=cs,this.type===da?(j.map.depthTexture.compareFunction=st?Ru:Cu,j.map.depthTexture.minFilter=Hn,j.map.depthTexture.magFilter=Hn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Vn,j.map.depthTexture.magFilter=Vn);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let k=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();B.isPointLight!==!0&&j.updateMatrices(B,M);let R=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:M.layers;for(let ht=0;ht<k;ht++){let ut=j.getCamera(ht);if(B.isPointLight){let J=j.camera,et=j.matrix,at=B.distance||J.far;at!==J.far&&(J.far=at,J.updateProjectionMatrix()),Sa.setFromMatrixPosition(B.matrixWorld),J.position.copy(Sa),Zu.copy(J.position),Zu.add(U1[ht]),J.up.copy(F1[ht]),J.lookAt(Zu),J.updateMatrixWorld(),et.makeTranslation(-Sa.x,-Sa.y,-Sa.z),Wp.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),j._frustum.setFromProjectionMatrix(Wp,J.coordinateSystem,J.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,ht),i.clear();else{ht===0&&(i.setRenderTarget(j.map),i.clear());let J=j.getViewport(ht);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),O.viewport(o)}n=j.getFrustum(ht),S(v,M,ut,B,R,this.type)}j.isPointLightShadow!==!0&&this.type===Zr&&b(j,M),j.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(I,E,N)};function b(_,v){let M=t.update(y);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null?_.mapPass=new ni(s.x,s.y,{format:Os,type:ki}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),u.uniforms.shadow_pass.value=_.map.depthTexture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(v,null,M,u,y,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(v,null,M,d,y,null)}function w(_,v,M,I){let E=null,N=M.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(N!==void 0)E=N;else if(E=M.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=E.uuid,Z=v.uuid,D=c[O];D===void 0&&(D={},c[O]=D);let X=D[Z];X===void 0&&(X=E.clone(),D[Z]=X,v.addEventListener("dispose",g)),E=X}if(E.visible=v.visible,E.wireframe=v.wireframe,I===Zr?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:f[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let O=i.properties.get(E);O.light=M}return E}function S(_,v,M,I,E,N){if(_.visible===!1)return;if(_.layers.test(E)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&N===Zr)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,_.matrixWorld);let D=t.update(_),X=_.material;if(Array.isArray(X)){let B=D.groups;for(let j=0,gt=B.length;j<gt;j++){let st=B[j],k=X[st.materialIndex];if(k&&k.visible){let R=w(_,k,I,N);_.onBeforeShadow(i,_,v,M,D,R,st),i.renderBufferDirect(M,null,D,R,_,st),_.onAfterShadow(i,_,v,M,D,R,st)}}}else if(X.visible){let B=w(_,X,I,N);_.onBeforeShadow(i,_,v,M,D,B,null),i.renderBufferDirect(M,null,D,B,_,null),_.onAfterShadow(i,_,v,M,D,B,null)}}let Z=_.children;for(let D=0,X=Z.length;D<X;D++)S(Z[D],v,M,I,E,N)}function g(_){_.target.removeEventListener("dispose",g);for(let M in c){let I=c[M],E=_.target.uuid;E in I&&(I[E].dispose(),delete I[E])}}}function B1(i,t){function e(){let Y=!1,Pt=new je,$=null,P=new je(0,0,0,0);return{setMask:function(F){$!==F&&!Y&&(i.colorMask(F,F,F,F),$=F)},setLocked:function(F){Y=F},setClear:function(F,W,pt,ot,rt){rt===!0&&(F*=ot,W*=ot,pt*=ot),Pt.set(F,W,pt,ot),P.equals(Pt)===!1&&(i.clearColor(F,W,pt,ot),P.copy(Pt))},reset:function(){Y=!1,$=null,P.set(-1,0,0,0)}}}function n(){let Y=!1,Pt=!1,$=null,P=null,F=null;return{setReversed:function(W){if(Pt!==W){let pt=t.get("EXT_clip_control");W?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),Pt=W;let ot=F;F=null,this.setClear(ot)}},getReversed:function(){return Pt},setTest:function(W){W?Q(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(W){$!==W&&!Y&&(i.depthMask(W),$=W)},setFunc:function(W){if(Pt&&(W=pp[W]),P!==W){switch(W){case bl:i.depthFunc(i.NEVER);break;case wl:i.depthFunc(i.ALWAYS);break;case Tl:i.depthFunc(i.LESS);break;case Lr:i.depthFunc(i.LEQUAL);break;case Al:i.depthFunc(i.EQUAL);break;case El:i.depthFunc(i.GEQUAL);break;case Cl:i.depthFunc(i.GREATER);break;case Rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}P=W}},setLocked:function(W){Y=W},setClear:function(W){F!==W&&(F=W,Pt&&(W=1-W),i.clearDepth(W))},reset:function(){Y=!1,$=null,P=null,F=null,Pt=!1}}}function s(){let Y=!1,Pt=null,$=null,P=null,F=null,W=null,pt=null,ot=null,rt=null;return{setTest:function(xt){Y||(xt?Q(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(xt){Pt!==xt&&!Y&&(i.stencilMask(xt),Pt=xt)},setFunc:function(xt,G,z){($!==xt||P!==G||F!==z)&&(i.stencilFunc(xt,G,z),$=xt,P=G,F=z)},setOp:function(xt,G,z){(W!==xt||pt!==G||ot!==z)&&(i.stencilOp(xt,G,z),W=xt,pt=G,ot=z)},setLocked:function(xt){Y=xt},setClear:function(xt){rt!==xt&&(i.clearStencil(xt),rt=xt)},reset:function(){Y=!1,Pt=null,$=null,P=null,F=null,W=null,pt=null,ot=null,rt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],y=null,x=!1,m=null,b=null,w=null,S=null,g=null,_=null,v=null,M=new Yt(0,0,0),I=0,E=!1,N=null,O=null,Z=null,D=null,X=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,gt=0,st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(gt=parseFloat(/^WebGL (\d)/.exec(st)[1]),j=gt>=1):st.indexOf("OpenGL ES")!==-1&&(gt=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),j=gt>=2);let k=null,R={},ht=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),J=new je().fromArray(ht),et=new je().fromArray(ut);function at(Y,Pt,$,P){let F=new Uint8Array(4),W=i.createTexture();i.bindTexture(Y,W),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pt=0;pt<$;pt++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Pt,0,i.RGBA,1,1,P,0,i.RGBA,i.UNSIGNED_BYTE,F):i.texImage2D(Pt+pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,F);return W}let It={};It[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(Lr),_e(!1),Qt(hu),Q(i.CULL_FACE),Kt(fs);function Q(Y){h[Y]!==!0&&(i.enable(Y),h[Y]=!0)}function Lt(Y){h[Y]!==!1&&(i.disable(Y),h[Y]=!1)}function Ht(Y,Pt){return u[Y]!==Pt?(i.bindFramebuffer(Y,Pt),u[Y]=Pt,Y===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Pt),Y===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Pt),!0):!1}function wt(Y,Pt){let $=p,P=!1;if(Y){$=d.get(Pt),$===void 0&&($=[],d.set(Pt,$));let F=Y.textures;if($.length!==F.length||$[0]!==i.COLOR_ATTACHMENT0){for(let W=0,pt=F.length;W<pt;W++)$[W]=i.COLOR_ATTACHMENT0+W;$.length=F.length,P=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,P=!0);P&&i.drawBuffers($)}function Zt(Y){return y!==Y?(i.useProgram(Y),y=Y,!0):!1}let Xt={[nr]:i.FUNC_ADD,[Od]:i.FUNC_SUBTRACT,[Bd]:i.FUNC_REVERSE_SUBTRACT};Xt[zd]=i.MIN,Xt[kd]=i.MAX;let Ut={[Gd]:i.ZERO,[Vd]:i.ONE,[Hd]:i.SRC_COLOR,[du]:i.SRC_ALPHA,[Kd]:i.SRC_ALPHA_SATURATE,[qd]:i.DST_COLOR,[Xd]:i.DST_ALPHA,[Wd]:i.ONE_MINUS_SRC_COLOR,[pu]:i.ONE_MINUS_SRC_ALPHA,[Zd]:i.ONE_MINUS_DST_COLOR,[Yd]:i.ONE_MINUS_DST_ALPHA,[$d]:i.CONSTANT_COLOR,[Jd]:i.ONE_MINUS_CONSTANT_COLOR,[jd]:i.CONSTANT_ALPHA,[Qd]:i.ONE_MINUS_CONSTANT_ALPHA};function Kt(Y,Pt,$,P,F,W,pt,ot,rt,xt){if(Y===fs){x===!0&&(Lt(i.BLEND),x=!1);return}if(x===!1&&(Q(i.BLEND),x=!0),Y!==Fd){if(Y!==m||xt!==E){if((b!==nr||g!==nr)&&(i.blendEquation(i.FUNC_ADD),b=nr,g=nr),xt)switch(Y){case Kr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tn:i.blendFunc(i.ONE,i.ONE);break;case uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Re("WebGLState: Invalid blending: ",Y);break}else switch(Y){case Kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uu:Re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fu:Re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Re("WebGLState: Invalid blending: ",Y);break}w=null,S=null,_=null,v=null,M.set(0,0,0),I=0,m=Y,E=xt}return}F=F||Pt,W=W||$,pt=pt||P,(Pt!==b||F!==g)&&(i.blendEquationSeparate(Xt[Pt],Xt[F]),b=Pt,g=F),($!==w||P!==S||W!==_||pt!==v)&&(i.blendFuncSeparate(Ut[$],Ut[P],Ut[W],Ut[pt]),w=$,S=P,_=W,v=pt),(ot.equals(M)===!1||rt!==I)&&(i.blendColor(ot.r,ot.g,ot.b,rt),M.copy(ot),I=rt),m=Y,E=!1}function ae(Y,Pt){Y.side===Xe?Lt(i.CULL_FACE):Q(i.CULL_FACE);let $=Y.side===Yn;Pt&&($=!$),_e($),Y.blending===Kr&&Y.transparent===!1?Kt(fs):Kt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let P=Y.stencilWrite;a.setTest(P),P&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),ce(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(Y){N!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),N=Y)}function Qt(Y){Y!==Dd?(Q(i.CULL_FACE),Y!==O&&(Y===hu?i.cullFace(i.BACK):Y===Nd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),O=Y}function ue(Y){Y!==Z&&(j&&i.lineWidth(Y),Z=Y)}function ce(Y,Pt,$){Y?(Q(i.POLYGON_OFFSET_FILL),(D!==Pt||X!==$)&&(D=Pt,X=$,o.getReversed()&&(Pt=-Pt,$=-$),i.polygonOffset(Pt,$))):Lt(i.POLYGON_OFFSET_FILL)}function ye(Y){Y?Q(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function Ce(Y){Y===void 0&&(Y=i.TEXTURE0+B-1),k!==Y&&(i.activeTexture(Y),k=Y)}function Ae(Y,Pt,$){$===void 0&&(k===null?$=i.TEXTURE0+B-1:$=k);let P=R[$];P===void 0&&(P={type:void 0,texture:void 0},R[$]=P),(P.type!==Y||P.texture!==Pt)&&(k!==$&&(i.activeTexture($),k=$),i.bindTexture(Y,Pt||It[Y]),P.type=Y,P.texture=Pt)}function q(){let Y=R[k];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function Se(){try{i.compressedTexImage2D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function zt(){try{i.texSubImage2D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function Ot(){try{i.texSubImage3D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function Tt(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function Vt(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function qt(){try{i.texStorage2D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function L(){try{i.texStorage3D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function T(){try{i.texImage2D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function nt(){try{i.texImage3D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function Et(Y){return f[Y]!==void 0?f[Y]:i.getParameter(Y)}function Ct(Y,Pt){f[Y]!==Pt&&(i.pixelStorei(Y,Pt),f[Y]=Pt)}function kt(Y){J.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),J.copy(Y))}function Gt(Y){et.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),et.copy(Y))}function At(Y,Pt){let $=c.get(Pt);$===void 0&&($=new WeakMap,c.set(Pt,$));let P=$.get(Y);P===void 0&&(P=i.getUniformBlockIndex(Pt,Y.name),i.uniformBlockBinding(Pt,P,P),$.set(Y,P))}function Rt(Y,Pt,$){let F=c.get(Pt).get(Y);l[F]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,F,$),l[F]=$)}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},k=null,R={},u={},l={},d=new WeakMap,p=[],y=null,x=!1,m=null,b=null,w=null,S=null,g=null,_=null,v=null,M=new Yt(0,0,0),I=0,E=!1,N=null,O=null,Z=null,D=null,X=null,J.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:Lt,bindFramebuffer:Ht,drawBuffers:wt,useProgram:Zt,setBlending:Kt,setMaterial:ae,setFlipSided:_e,setCullFace:Qt,setLineWidth:ue,setPolygonOffset:ce,setScissorTest:ye,activeTexture:Ce,bindTexture:Ae,unbindTexture:q,compressedTexImage2D:Se,compressedTexImage3D:Me,texImage2D:T,texImage3D:nt,pixelStorei:Ct,getParameter:Et,updateUBOMapping:At,uniformBlockBinding:Rt,texStorage2D:qt,texStorage3D:L,texSubImage2D:zt,texSubImage3D:Ot,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Vt,scissor:kt,viewport:Gt,reset:Wt}}function z1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,y=new FinalizationRegistry(L=>p.delete(L)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,T){return x?new OffscreenCanvas(L,T):Bo("canvas")}function b(L,T,nt){let Et=1,Ct=qt(L);if((Ct.width>nt||Ct.height>nt)&&(Et=nt/Math.max(Ct.width,Ct.height)),Et<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let kt=Math.floor(Et*Ct.width),Gt=Math.floor(Et*Ct.height);u===void 0&&(u=m(kt,Gt));let At=T?m(kt,Gt):u;return At.width=kt,At.height=Gt,At.getContext("2d").drawImage(L,0,0,kt,Gt),Ee("WebGLRenderer: Texture has been resized from ("+Ct.width+"x"+Ct.height+") to ("+kt+"x"+Gt+")."),At}else return"data"in L&&Ee("WebGLRenderer: Image in DataTexture is too big ("+Ct.width+"x"+Ct.height+")."),L;return L}function w(L){return L.generateMipmaps}function S(L){i.generateMipmap(L)}function g(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(L,T,nt,Et,Ct,kt=!1){if(L!==null){if(i[L]!==void 0)return i[L];Ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Gt;Et&&(Gt=t.get("EXT_texture_norm16"),Gt||Ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let At=T;if(T===i.RED&&(nt===i.FLOAT&&(At=i.R32F),nt===i.HALF_FLOAT&&(At=i.R16F),nt===i.UNSIGNED_BYTE&&(At=i.R8),nt===i.UNSIGNED_SHORT&&Gt&&(At=Gt.R16_EXT),nt===i.SHORT&&Gt&&(At=Gt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(At=i.R8UI),nt===i.UNSIGNED_SHORT&&(At=i.R16UI),nt===i.UNSIGNED_INT&&(At=i.R32UI),nt===i.BYTE&&(At=i.R8I),nt===i.SHORT&&(At=i.R16I),nt===i.INT&&(At=i.R32I)),T===i.RG&&(nt===i.FLOAT&&(At=i.RG32F),nt===i.HALF_FLOAT&&(At=i.RG16F),nt===i.UNSIGNED_BYTE&&(At=i.RG8),nt===i.UNSIGNED_SHORT&&Gt&&(At=Gt.RG16_EXT),nt===i.SHORT&&Gt&&(At=Gt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&(At=i.RG8UI),nt===i.UNSIGNED_SHORT&&(At=i.RG16UI),nt===i.UNSIGNED_INT&&(At=i.RG32UI),nt===i.BYTE&&(At=i.RG8I),nt===i.SHORT&&(At=i.RG16I),nt===i.INT&&(At=i.RG32I)),T===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&(At=i.RGB8UI),nt===i.UNSIGNED_SHORT&&(At=i.RGB16UI),nt===i.UNSIGNED_INT&&(At=i.RGB32UI),nt===i.BYTE&&(At=i.RGB8I),nt===i.SHORT&&(At=i.RGB16I),nt===i.INT&&(At=i.RGB32I)),T===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&(At=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&(At=i.RGBA16UI),nt===i.UNSIGNED_INT&&(At=i.RGBA32UI),nt===i.BYTE&&(At=i.RGBA8I),nt===i.SHORT&&(At=i.RGBA16I),nt===i.INT&&(At=i.RGBA32I)),T===i.RGB&&(nt===i.UNSIGNED_SHORT&&Gt&&(At=Gt.RGB16_EXT),nt===i.SHORT&&Gt&&(At=Gt.RGB16_SNORM_EXT),nt===i.UNSIGNED_INT_5_9_9_9_REV&&(At=i.RGB9_E5),nt===i.UNSIGNED_INT_10F_11F_11F_REV&&(At=i.R11F_G11F_B10F)),T===i.RGBA){let Rt=kt?Oo:Ge.getTransfer(Ct);nt===i.FLOAT&&(At=i.RGBA32F),nt===i.HALF_FLOAT&&(At=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(At=Rt===rn?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT&&Gt&&(At=Gt.RGBA16_EXT),nt===i.SHORT&&Gt&&(At=Gt.RGBA16_SNORM_EXT),nt===i.UNSIGNED_SHORT_4_4_4_4&&(At=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(At=i.RGB5_A1)}return(At===i.R16F||At===i.R32F||At===i.RG16F||At===i.RG32F||At===i.RGBA16F||At===i.RGBA32F)&&t.get("EXT_color_buffer_float"),At}function v(L,T){let nt;return L?T===null||T===zi||T===sr?nt=i.DEPTH24_STENCIL8:T===Ai?nt=i.DEPTH32F_STENCIL8:T===Jr&&(nt=i.DEPTH24_STENCIL8,Ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===zi||T===sr?nt=i.DEPTH_COMPONENT24:T===Ai?nt=i.DEPTH_COMPONENT32F:T===Jr&&(nt=i.DEPTH_COMPONENT16),nt}function M(L,T){return w(L)===!0||L.isFramebufferTexture&&L.minFilter!==Vn&&L.minFilter!==Hn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function I(L){let T=new WeakRef(L);n.get(L).__ref=T,p.add(T),y.register(L,T,T)}function E(L){let T=n.get(L).__ref;T!==void 0&&(p.delete(T),y.unregister(T))}function N(L){Z(L.target)}function O(L){D(L.target)}function Z(L){L.removeEventListener("dispose",N),E(L),B(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function D(L){L.removeEventListener("dispose",O),E(L),gt(L)}function X(){for(let L of p){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):Z(T))}p.clear(),f.clear()}function B(L){let T=n.get(L);if(T.__webglInit===void 0)return;let nt=L.source,Et=d.get(nt);if(Et){let Ct=Et[T.__cacheKey];Ct.usedTimes--,Ct.usedTimes===0&&j(L),Object.keys(Et).length===0&&d.delete(nt)}n.remove(L)}function j(L){let T=n.get(L);i.deleteTexture(T.__webglTexture);let nt=L.source,Et=d.get(nt);delete Et[T.__cacheKey],o.memory.textures--}function gt(L){let T=n.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let nt=L.depthTexture;if(nt&&nt.renderTarget===L&&Z(nt),L.isWebGLCubeRenderTarget)for(let Ct=0;Ct<6;Ct++){if(Array.isArray(T.__webglFramebuffer[Ct]))for(let kt=0;kt<T.__webglFramebuffer[Ct].length;kt++)i.deleteFramebuffer(T.__webglFramebuffer[Ct][kt]);else i.deleteFramebuffer(T.__webglFramebuffer[Ct]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Ct])}else{if(Array.isArray(T.__webglFramebuffer))for(let Ct=0;Ct<T.__webglFramebuffer.length;Ct++)i.deleteFramebuffer(T.__webglFramebuffer[Ct]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Ct=0;Ct<T.__webglColorRenderbuffer.length;Ct++)T.__webglColorRenderbuffer[Ct]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Ct]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Et=L.textures;for(let Ct=0,kt=Et.length;Ct<kt;Ct++){let Gt=n.get(Et[Ct]);Gt.__webglTexture&&(i.deleteTexture(Gt.__webglTexture),o.memory.textures--),n.remove(Et[Ct])}n.remove(L)}let st=0;function k(){st=0}function R(){return st}function ht(L){st=L}function ut(){let L=st;return L>=s.maxTextures&&Ee("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),st+=1,L}function J(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function et(L,T){let nt=n.get(L);if(L.isVideoTexture&&Tt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&nt.__version!==L.version){let Et=L.image;if(Et===null)Ee("WebGLRenderer: Texture marked for update but no image data found.");else if(Et.complete===!1)Ee("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(nt,L,T);return}}else L.isExternalTexture&&(nt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+T)}function at(L,T){let nt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&nt.__version!==L.version){ae(nt,L,T);return}else L.isExternalTexture&&(nt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+T)}function It(L,T){let nt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&nt.__version!==L.version){ae(nt,L,T);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+T)}function Q(L,T){let nt=n.get(L);if(L.version>0&&nt.__version!==L.version){_e(nt,L,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+T)}let Lt={[Mi]:i.REPEAT,[Xi]:i.CLAMP_TO_EDGE,[Pl]:i.MIRRORED_REPEAT},Ht={[Vn]:i.NEAREST,[np]:i.NEAREST_MIPMAP_NEAREST,[ma]:i.NEAREST_MIPMAP_LINEAR,[Hn]:i.LINEAR,[ac]:i.LINEAR_MIPMAP_NEAREST,[ds]:i.LINEAR_MIPMAP_LINEAR},wt={[op]:i.NEVER,[Pu]:i.ALWAYS,[ap]:i.LESS,[Cu]:i.LEQUAL,[lp]:i.EQUAL,[Ru]:i.GEQUAL,[cp]:i.GREATER,[hp]:i.NOTEQUAL};function Zt(L,T){if(T.type===Ai&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Hn||T.magFilter===ac||T.magFilter===ma||T.magFilter===ds||T.minFilter===Hn||T.minFilter===ac||T.minFilter===ma||T.minFilter===ds)&&Ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Lt[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Lt[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Lt[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Ht[T.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Ht[T.minFilter]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,wt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Vn||T.minFilter!==ma&&T.minFilter!==ds||T.type===Ai&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Xt(L,T){let nt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",N),I(T));let Et=T.source,Ct=d.get(Et);Ct===void 0&&(Ct={},d.set(Et,Ct));let kt=J(T);if(kt!==L.__cacheKey){Ct[kt]===void 0&&(Ct[kt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),Ct[kt].usedTimes++;let Gt=Ct[L.__cacheKey];Gt!==void 0&&(Ct[L.__cacheKey].usedTimes--,Gt.usedTimes===0&&j(T)),L.__cacheKey=kt,L.__webglTexture=Ct[kt].texture}return nt}function Ut(L,T,nt){return Math.floor(Math.floor(L/nt)/T)}function Kt(L,T,nt,Et){let kt=L.updateRanges;if(kt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,nt,Et,T.data);else{kt.sort((Y,Pt)=>Y.start-Pt.start);let Gt=0;for(let Y=1;Y<kt.length;Y++){let Pt=kt[Gt],$=kt[Y],P=Pt.start+Pt.count,F=Ut($.start,T.width,4),W=Ut(Pt.start,T.width,4);$.start<=P+1&&F===W&&Ut($.start+$.count-1,T.width,4)===F?Pt.count=Math.max(Pt.count,$.start+$.count-Pt.start):(++Gt,kt[Gt]=$)}kt.length=Gt+1;let At=e.getParameter(i.UNPACK_ROW_LENGTH),Rt=e.getParameter(i.UNPACK_SKIP_PIXELS),Wt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Y=0,Pt=kt.length;Y<Pt;Y++){let $=kt[Y],P=Math.floor($.start/4),F=Math.ceil($.count/4),W=P%T.width,pt=Math.floor(P/T.width),ot=F,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,W),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt),e.texSubImage2D(i.TEXTURE_2D,0,W,pt,ot,rt,nt,Et,T.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,At),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Wt)}}function ae(L,T,nt){let Et=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Et=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Et=i.TEXTURE_3D);let Ct=Xt(L,T),kt=T.source;e.bindTexture(Et,L.__webglTexture,i.TEXTURE0+nt);let Gt=n.get(kt);if(kt.version!==Gt.__version||Ct===!0){if(e.activeTexture(i.TEXTURE0+nt),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let rt=Ge.getPrimaries(Ge.workingColorSpace),xt=T.colorSpace===ms?null:Ge.getPrimaries(T.colorSpace),G=T.colorSpace===ms||rt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,G)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let Rt=b(T.image,!1,s.maxTextureSize);Rt=Vt(T,Rt);let Wt=r.convert(T.format,T.colorSpace),Y=r.convert(T.type),Pt=_(T.internalFormat,Wt,Y,T.normalized,T.colorSpace,T.isVideoTexture);Zt(Et,T);let $,P=T.mipmaps,F=T.isVideoTexture!==!0,W=Gt.__version===void 0||Ct===!0,pt=kt.dataReady,ot=M(T,Rt);if(T.isDepthTexture)Pt=v(T.format===ps,T.type),W&&(F?e.texStorage2D(i.TEXTURE_2D,1,Pt,Rt.width,Rt.height):e.texImage2D(i.TEXTURE_2D,0,Pt,Rt.width,Rt.height,0,Wt,Y,null));else if(T.isDataTexture)if(P.length>0){F&&W&&e.texStorage2D(i.TEXTURE_2D,ot,Pt,P[0].width,P[0].height);for(let rt=0,xt=P.length;rt<xt;rt++)$=P[rt],F?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,Wt,Y,$.data):e.texImage2D(i.TEXTURE_2D,rt,Pt,$.width,$.height,0,Wt,Y,$.data);T.generateMipmaps=!1}else F?(W&&e.texStorage2D(i.TEXTURE_2D,ot,Pt,Rt.width,Rt.height),pt&&Kt(T,Rt,Wt,Y)):e.texImage2D(i.TEXTURE_2D,0,Pt,Rt.width,Rt.height,0,Wt,Y,Rt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){F&&W&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,Pt,P[0].width,P[0].height,Rt.depth);for(let rt=0,xt=P.length;rt<xt;rt++)if($=P[rt],T.format!==Gi)if(Wt!==null)if(F){if(pt)if(T.layerUpdates.size>0){let G=Gu($.width,$.height,T.format,T.type);for(let z of T.layerUpdates){let ct=$.data.subarray(z*G/$.data.BYTES_PER_ELEMENT,(z+1)*G/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,z,$.width,$.height,1,Wt,ct)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,Rt.depth,Wt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,Pt,$.width,$.height,Rt.depth,0,$.data,0,0);else Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,Rt.depth,Wt,Y,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,Pt,$.width,$.height,Rt.depth,0,Wt,Y,$.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{F&&W&&e.texStorage2D(i.TEXTURE_2D,ot,Pt,P[0].width,P[0].height);for(let rt=0,xt=P.length;rt<xt;rt++)$=P[rt],T.format!==Gi?Wt!==null?F?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,Wt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,Pt,$.width,$.height,0,$.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,Wt,Y,$.data):e.texImage2D(i.TEXTURE_2D,rt,Pt,$.width,$.height,0,Wt,Y,$.data)}else if(T.isDataArrayTexture)if(F){if(W&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,Pt,Rt.width,Rt.height,Rt.depth),pt)if(T.layerUpdates.size>0){let rt=Gu(Rt.width,Rt.height,T.format,T.type);for(let xt of T.layerUpdates){let G=Rt.data.subarray(xt*rt/Rt.data.BYTES_PER_ELEMENT,(xt+1)*rt/Rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,Rt.width,Rt.height,1,Wt,Y,G)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Rt.width,Rt.height,Rt.depth,Wt,Y,Rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Pt,Rt.width,Rt.height,Rt.depth,0,Wt,Y,Rt.data);else if(T.isData3DTexture)F?(W&&e.texStorage3D(i.TEXTURE_3D,ot,Pt,Rt.width,Rt.height,Rt.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Rt.width,Rt.height,Rt.depth,Wt,Y,Rt.data)):e.texImage3D(i.TEXTURE_3D,0,Pt,Rt.width,Rt.height,Rt.depth,0,Wt,Y,Rt.data);else if(T.isFramebufferTexture){if(W)if(F)e.texStorage2D(i.TEXTURE_2D,ot,Pt,Rt.width,Rt.height);else{let rt=Rt.width,xt=Rt.height;for(let G=0;G<ot;G++)e.texImage2D(i.TEXTURE_2D,G,Pt,rt,xt,0,Wt,Y,null),rt>>=1,xt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let rt=i.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),Rt.parentNode!==rt){rt.appendChild(Rt),f.add(T),rt.onpaint=xt=>{let G=xt.changedElements;for(let z of f)G.includes(z.image)&&(z.needsUpdate=!0)},rt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Rt);else{let G=i.RGBA,z=i.RGBA,ct=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,G,z,ct,Rt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(P.length>0){if(F&&W){let rt=qt(P[0]);e.texStorage2D(i.TEXTURE_2D,ot,Pt,rt.width,rt.height)}for(let rt=0,xt=P.length;rt<xt;rt++)$=P[rt],F?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Wt,Y,$):e.texImage2D(i.TEXTURE_2D,rt,Pt,Wt,Y,$);T.generateMipmaps=!1}else if(F){if(W){let rt=qt(Rt);e.texStorage2D(i.TEXTURE_2D,ot,Pt,rt.width,rt.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Wt,Y,Rt)}else e.texImage2D(i.TEXTURE_2D,0,Pt,Wt,Y,Rt);w(T)&&T.mipmapsAutoUpdate===!0&&S(Et),Gt.__version=kt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function _e(L,T,nt){if(T.image.length!==6)return;let Et=Xt(L,T),Ct=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+nt);let kt=n.get(Ct);if(Ct.version!==kt.__version||Et===!0){e.activeTexture(i.TEXTURE0+nt);let Gt=Ge.getPrimaries(Ge.workingColorSpace),At=T.colorSpace===ms?null:Ge.getPrimaries(T.colorSpace),Rt=T.colorSpace===ms||Gt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let Wt=T.isCompressedTexture||T.image[0].isCompressedTexture,Y=T.image[0]&&T.image[0].isDataTexture,Pt=[];for(let z=0;z<6;z++)!Wt&&!Y?Pt[z]=b(T.image[z],!0,s.maxCubemapSize):Pt[z]=Y?T.image[z].image:T.image[z],Pt[z]=Vt(T,Pt[z]);let $=Pt[0],P=r.convert(T.format,T.colorSpace),F=r.convert(T.type),W=_(T.internalFormat,P,F,T.normalized,T.colorSpace),pt=T.isVideoTexture!==!0,ot=kt.__version===void 0||Et===!0,rt=Ct.dataReady,xt=M(T,$);Zt(i.TEXTURE_CUBE_MAP,T);let G;if(T.isDepthTexture){if(W=v(T.format===ps,T.type),ot)if(pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,W,$.width,$.height);else for(let z=0;z<6;z++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,W,$.width,$.height,0,P,F,null)}else if(Wt){pt&&ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,W,$.width,$.height);for(let z=0;z<6;z++){G=Pt[z].mipmaps;for(let ct=0;ct<G.length;ct++){let bt=G[ct];T.format!==Gi?P!==null?pt?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,ct,0,0,bt.width,bt.height,P,bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,ct,W,bt.width,bt.height,0,bt.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,ct,0,0,bt.width,bt.height,P,F,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,ct,W,bt.width,bt.height,0,P,F,bt.data)}}}else{if(G=T.mipmaps,pt&&ot){G.length>0&&xt++;let z=qt(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,W,z.width,z.height)}for(let z=0;z<6;z++)if(Y){pt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,Pt[z].width,Pt[z].height,P,F,Pt[z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,W,Pt[z].width,Pt[z].height,0,P,F,Pt[z].data);for(let ct=0;ct<G.length;ct++){let Dt=G[ct].image[z].image;pt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,ct+1,0,0,Dt.width,Dt.height,P,F,Dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,ct+1,W,Dt.width,Dt.height,0,P,F,Dt.data)}}else{pt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,P,F,Pt[z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,W,P,F,Pt[z]);for(let ct=0;ct<G.length;ct++){let bt=G[ct];pt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,ct+1,0,0,P,F,bt.image[z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,ct+1,W,P,F,bt.image[z])}}}w(T)&&T.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),kt.__version=Ct.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Qt(L,T,nt,Et,Ct,kt){let Gt=r.convert(nt.format,nt.colorSpace),At=r.convert(nt.type),Rt=_(nt.internalFormat,Gt,At,nt.normalized,nt.colorSpace),Wt=n.get(T),Y=n.get(nt);if(Y.__renderTarget=T,!Wt.__hasExternalTextures){let Pt=Math.max(1,T.width>>kt),$=Math.max(1,T.height>>kt);Ct===i.TEXTURE_3D||Ct===i.TEXTURE_2D_ARRAY?e.texImage3D(Ct,kt,Rt,Pt,$,T.depth,0,Gt,At,null):e.texImage2D(Ct,kt,Rt,Pt,$,0,Gt,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Ot(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,Ct,Y.__webglTexture,0,zt(T)):(Ct===i.TEXTURE_2D||Ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Et,Ct,Y.__webglTexture,kt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(L,T,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){let Et=T.depthTexture,Ct=Et&&Et.isDepthTexture?Et.type:null,kt=v(T.stencilBuffer,Ct),Gt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ot(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(T),kt,T.width,T.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(T),kt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,kt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Gt,i.RENDERBUFFER,L)}else{let Et=T.textures;for(let Ct=0;Ct<Et.length;Ct++){let kt=Et[Ct],Gt=r.convert(kt.format,kt.colorSpace),At=r.convert(kt.type),Rt=_(kt.internalFormat,Gt,At,kt.normalized,kt.colorSpace);Ot(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(T),Rt,T.width,T.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(T),Rt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ce(L,T,nt){let Et=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Ct=n.get(T.depthTexture);Ct.__renderTarget=T;let kt=Et?T.depthTexture.image[0]:T.depthTexture.image;(!Ct.__webglTexture||kt.width!==T.width||kt.height!==T.height)&&(kt.width=T.width,kt.height=T.height,T.depthTexture.needsUpdate=!0),Et?Q(T.depthTexture,0):et(T.depthTexture,0);let Gt=Ct.__webglTexture,At=zt(T),Rt=Et?i.TEXTURE_CUBE_MAP_POSITIVE_X+nt:i.TEXTURE_2D,Wt=T.depthTexture.format===ps?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===cs)Ot(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Wt,Rt,Gt,0,At):i.framebufferTexture2D(i.FRAMEBUFFER,Wt,Rt,Gt,0);else if(T.depthTexture.format===ps)Ot(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Wt,Rt,Gt,0,At):i.framebufferTexture2D(i.FRAMEBUFFER,Wt,Rt,Gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ye(L){let T=n.get(L),nt=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let Et=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Et){let Ct=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Et.removeEventListener("dispose",Ct)};Et.addEventListener("dispose",Ct),T.__depthDisposeCallback=Ct}T.__boundDepthTexture=Et}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(nt)for(let Et=0;Et<6;Et++)ce(T.__webglFramebuffer[Et],L,Et);else L.texture.mipmaps.length>0?ce(T.__webglFramebuffer[0],L,0):ce(T.__webglFramebuffer,L,0);else if(nt){T.__webglDepthbuffer=[];for(let Et=0;Et<6;Et++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Et]),T.__webglDepthbuffer[Et]===void 0)T.__webglDepthbuffer[Et]=i.createRenderbuffer(),ue(T.__webglDepthbuffer[Et],L,!1);else{let Ct=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=T.__webglDepthbuffer[Et];i.bindRenderbuffer(i.RENDERBUFFER,kt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,kt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ue(T.__webglDepthbuffer,L,!1);else{let Ct=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,kt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,kt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(L,T,nt){let Et=n.get(L);T!==void 0&&Qt(Et.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&ye(L)}function Ae(L){let T=L.texture,nt=n.get(L),Et=n.get(T);L.addEventListener("dispose",O),I(L);let Ct=L.textures,kt=L.isWebGLCubeRenderTarget===!0,Gt=Ct.length>1;if(Gt||(Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture()),Et.__version=T.version,o.memory.textures++),kt){nt.__webglFramebuffer=[];for(let At=0;At<6;At++)if(T.mipmaps.length>0){nt.__webglFramebuffer[At]=[];for(let Rt=0;Rt<T.mipmaps.length;Rt++)nt.__webglFramebuffer[At][Rt]=i.createFramebuffer()}else nt.__webglFramebuffer[At]=i.createFramebuffer()}else{if(T.mipmaps.length>0){nt.__webglFramebuffer=[];for(let At=0;At<T.mipmaps.length;At++)nt.__webglFramebuffer[At]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(Gt)for(let At=0,Rt=Ct.length;At<Rt;At++){let Wt=n.get(Ct[At]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Ot(L)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let At=0;At<Ct.length;At++){let Rt=Ct[At];nt.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[At]);let Wt=r.convert(Rt.format,Rt.colorSpace),Y=r.convert(Rt.type),Pt=_(Rt.internalFormat,Wt,Y,Rt.normalized,Rt.colorSpace,L.isXRRenderTarget===!0),$=zt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,Pt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,nt.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(nt.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(kt){e.bindTexture(i.TEXTURE_CUBE_MAP,Et.__webglTexture),Zt(i.TEXTURE_CUBE_MAP,T);for(let At=0;At<6;At++)if(T.mipmaps.length>0)for(let Rt=0;Rt<T.mipmaps.length;Rt++)Qt(nt.__webglFramebuffer[At][Rt],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Rt);else Qt(nt.__webglFramebuffer[At],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);w(T)?S(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Gt){for(let At=0,Rt=Ct.length;At<Rt;At++){let Wt=Ct[At],Y=n.get(Wt),Pt=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Pt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Pt,Y.__webglTexture),Zt(Pt,Wt),Qt(nt.__webglFramebuffer,L,Wt,i.COLOR_ATTACHMENT0+At,Pt,0),w(Wt)&&S(Pt)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(At=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,Et.__webglTexture),Zt(At,T),T.mipmaps.length>0)for(let Rt=0;Rt<T.mipmaps.length;Rt++)Qt(nt.__webglFramebuffer[Rt],L,T,i.COLOR_ATTACHMENT0,At,Rt);else Qt(nt.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,At,0);w(T)?S(At):T.mipmaps.length>0&&i.texParameteri(At,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&ye(L)}function q(L){let T=L.textures;for(let nt=0,Et=T.length;nt<Et;nt++){let Ct=T[nt];if(w(Ct)&&Ct.mipmapsAutoUpdate===!0){let kt=g(L),Gt=n.get(Ct).__webglTexture;e.bindTexture(kt,Gt),S(kt),e.unbindTexture()}}}let Se=[];function Me(L){if(L.samples>0){if(Ot(L)===!1){let T=L.textures,nt=L.width,Et=L.height,Ct=i.COLOR_BUFFER_BIT,kt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=n.get(L),At=T.length>1;if(At)for(let Wt=0;Wt<T.length;Wt++)e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let Wt=0;Wt<T.length;Wt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Ct|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Ct|=i.STENCIL_BUFFER_BIT)),At){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[Wt]);let Y=n.get(T[Wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Y,0)}i.blitFramebuffer(0,0,nt,Et,0,0,nt,Et,Ct,i.NEAREST),l===!0&&(Se.length=0,Se.push(i.COLOR_ATTACHMENT0+Wt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Se.push(kt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Se))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let Wt=0;Wt<T.length;Wt++){e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[Wt]);let Y=n.get(T[Wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,Y,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function zt(L){return Math.min(s.maxSamples,L.samples)}function Ot(L){let T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Tt(L){let T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Vt(L,T){let nt=L.colorSpace,Et=L.format,Ct=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||nt!==Fo&&nt!==ms&&(Ge.getTransfer(nt)===rn?(Et!==Gi||Ct!==ri)&&Ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Re("WebGLTextures: Unsupported texture color space:",nt)),T}function qt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ut,this.resetTextureUnits=k,this.getTextureUnits=R,this.setTextureUnits=ht,this.setTexture2D=et,this.setTexture2DArray=at,this.setTexture3D=It,this.setTextureCube=Q,this.rebindTextures=Ce,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=Qt,this.useMultisampledRTT=Ot,this.dispose=X}function k1(i,t){function e(n,s=ms){let r,o=Ge.getTransfer(s);if(n===ri)return i.UNSIGNED_BYTE;if(n===cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Su)return i.BYTE;if(n===bu)return i.SHORT;if(n===Jr)return i.UNSIGNED_SHORT;if(n===lc)return i.INT;if(n===zi)return i.UNSIGNED_INT;if(n===Ai)return i.FLOAT;if(n===ki)return i.HALF_FLOAT;if(n===Au)return i.ALPHA;if(n===Eu)return i.RGB;if(n===Gi)return i.RGBA;if(n===cs)return i.DEPTH_COMPONENT;if(n===ps)return i.DEPTH_STENCIL;if(n===uc)return i.RED;if(n===fc)return i.RED_INTEGER;if(n===Os)return i.RG;if(n===dc)return i.RG_INTEGER;if(n===pc)return i.RGBA_INTEGER;if(n===ga||n===xa||n===va||n===_a)if(o===rn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mc||n===gc||n===xc||n===vc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_c||n===yc||n===Mc||n===Sc||n===bc||n===ya||n===wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_c||n===yc)return o===rn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sc)return r.COMPRESSED_R11_EAC;if(n===bc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ya)return r.COMPRESSED_RG11_EAC;if(n===wc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Tc||n===Ac||n===Ec||n===Cc||n===Rc||n===Pc||n===Ic||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===Bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ac)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ec)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ic)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zc||n===kc||n===Gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zc)return o===rn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vc||n===Hc||n===Ma||n===Wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var G1=`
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

}`,ef=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Zo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fe({vertexShader:G1,fragmentShader:V1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Ne(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nf=class extends Bi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,y=typeof XRWebGLBinding<"u",x=new ef,m={},b=e.getContextAttributes(),w=null,S=null,g=[],_=[],v=new te,M=null,I=null,E=new Ln;E.viewport=new je;let N=new Ln;N.viewport=new je;let O=[E,N],Z=new nc,D=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let et=g[J];return et===void 0&&(et=new Br,g[J]=et),et.getTargetRaySpace()},this.getControllerGrip=function(J){let et=g[J];return et===void 0&&(et=new Br,g[J]=et),et.getGripSpace()},this.getHand=function(J){let et=g[J];return et===void 0&&(et=new Br,g[J]=et),et.getHandSpace()};function B(J){let et=_.indexOf(J.inputSource);if(et===-1)return;let at=g[et];at!==void 0&&(at.update(J.inputSource,J.frame,c||o),at.dispatchEvent({type:J.type,data:J.inputSource}))}function j(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",gt);for(let J=0;J<g.length;J++){let et=_[J];et!==null&&(_[J]=null,g[J].disconnect(et))}D=null,X=null,x.reset();for(let J in m)delete m[J];if(t.setRenderTarget(w),d=null,u=null,f=null,s=null,S=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),I!==null){let J=I.camera;J.fov=I.fov,J.zoom=I.zoom,J.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",j),s.addEventListener("inputsourceschange",gt),b.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,It=null,Q=null;b.depth&&(Q=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=b.stencil?ps:cs,It=b.stencil?sr:zi);let Lt={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new ni(u.textureWidth,u.textureHeight,{format:Gi,type:ri,depthTexture:new us(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let at={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new ni(d.framebufferWidth,d.framebufferHeight,{format:Gi,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ut.setContext(s),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function gt(J){for(let et=0;et<J.removed.length;et++){let at=J.removed[et],It=_.indexOf(at);It>=0&&(_[It]=null,g[It].disconnect(at))}for(let et=0;et<J.added.length;et++){let at=J.added[et],It=_.indexOf(at);if(It===-1){for(let Lt=0;Lt<g.length;Lt++)if(Lt>=_.length){_.push(at),It=Lt;break}else if(_[Lt]===null){_[Lt]=at,It=Lt;break}if(It===-1)break}let Q=g[It];Q&&Q.connect(at)}}function st(J,et){et===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(et.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let et=J.near,at=J.far;x.texture!==null&&(x.depthNear>0&&(et=x.depthNear),x.depthFar>0&&(at=x.depthFar)),Z.near=N.near=E.near=et,Z.far=N.far=E.far=at,(D!==Z.near||X!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),D=Z.near,X=Z.far),Z.layers.mask=J.layers.mask|6,E.layers.mask=Z.layers.mask&-5,N.layers.mask=Z.layers.mask&-3;let It=J.parent,Q=Z.cameras;st(Z,It);for(let Lt=0;Lt<Q.length;Lt++)st(Q[Lt],It);Z.projectionMatrix.copy(E.projectionMatrix),Z.projectionMatrixInverse.copy(E.projectionMatrixInverse),I===null&&J.isPerspectiveCamera&&(I={camera:J,fov:J.fov,zoom:J.zoom}),k(J,Z,It)};function k(J,et,at){at===null?J.matrix.copy(et.matrixWorld):(J.matrix.copy(at.matrixWorld),J.matrix.invert(),J.matrix.multiply(et.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(et.projectionMatrix),J.projectionMatrixInverse.copy(et.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ur*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(Z)},this.getCameraTexture=function(J){return m[J]};let R=null;function ht(J,et){if(h=et.getViewerPose(c||o),p=et,h!==null){let at=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let It=!1;at.length!==Z.cameras.length&&(Z.cameras.length=0,It=!0);for(let wt=0;wt<at.length;wt++){let Zt=at[wt],Xt=null;if(d!==null)Xt=d.getViewport(Zt);else{let Kt=f.getViewSubImage(u,Zt);Xt=Kt.viewport,wt===0&&(t.setRenderTargetTextures(S,Kt.colorTexture,Kt.depthStencilTexture),t.setRenderTarget(S))}let Ut=O[wt];Ut===void 0&&(Ut=new Ln,Ut.layers.enable(wt),Ut.viewport=new je,O[wt]=Ut),Ut.matrix.fromArray(Zt.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(Zt.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),wt===0&&(Z.matrix.copy(Ut.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),It===!0&&Z.cameras.push(Ut)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let wt=f.getDepthInformation(at[0]);wt&&wt.isValid&&wt.texture&&x.init(wt,s.renderState)}if(Q&&Q.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let wt=0;wt<at.length;wt++){let Zt=at[wt].camera;if(Zt){let Xt=m[Zt];Xt||(Xt=new Zo,m[Zt]=Xt);let Ut=f.getCameraImage(Zt);Xt.sourceTexture=Ut}}}}for(let at=0;at<g.length;at++){let It=_[at],Q=g[at];It!==null&&Q!==void 0&&Q.update(It,et,c||o)}R&&R(J,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),p=null}let ut=new Xp;ut.setAnimationLoop(ht),this.setAnimationLoop=function(J){R=J},this.dispose=function(){}}},H1=new Pe,em=new Ie;em.set(-1,0,0,0,1,0,0,0,1);function W1(i,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,Bu(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,b,w,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),f(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),u(x,m),m.isMeshPhysicalMaterial&&d(x,m,S)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),y(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?l(x,m,b,w):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Yn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Yn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let b=t.get(m),w=b.envMap,S=b.envMapRotation;w&&(x.envMap.value=w,x.envMapRotation.value.setFromMatrix4(H1.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(em),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,b,w){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*b,x.scale.value=w*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function f(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function u(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,b){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function y(x,m){let b=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function X1(i,t,e,n){let s={},r={};function o(b,w){let S=w.program;n.uniformBlockBinding(b,S,s[b.id])}function a(b,w){let S=s[b.id];S===void 0&&(p(b),S=l(b),s[b.id]=S,b.addEventListener("dispose",x));let g=w.program;n.updateUBOMapping(b,g);let _=t.render.frame;r[b.id]!==_&&(c(b),r[b.id]=_)}function l(b){let w=i.createBuffer(),S=b.__size,g=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,g),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(b){let w=s[b.id],S=b.uniforms,g=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let _=0,v=S.length;_<v;_++){let M=S[_];if(Array.isArray(M))for(let I=0,E=M.length;I<E;I++)h(M[I],_,I,g);else h(M,_,0,g)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,w,S,g){if(u(b,w,S,g)===!0){let _=b.__offset,v=b.value;if(Array.isArray(v)){let M=0;for(let I=0;I<v.length;I++){let E=v[I],N=y(E,!0);f(E,b.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,b.__data)}}function f(b,w,S){typeof b=="number"||typeof b=="boolean"?w[S]=b:b.isMatrix3?(w[S]=b.elements[0],w[S+1]=b.elements[1],w[S+2]=b.elements[2],w[S+3]=0,w[S+4]=b.elements[3],w[S+5]=b.elements[4],w[S+6]=b.elements[5],w[S+7]=0,w[S+8]=b.elements[6],w[S+9]=b.elements[7],w[S+10]=b.elements[8],w[S+11]=0):ArrayBuffer.isView(b)?w.set(b.subarray(0,w.length-S),S):b.toArray(w,S)}function u(b,w,S,g){let _=b.value,v=w+"_"+S;if(Array.isArray(_)){g[v]===void 0&&(g[v]=[]);let M=g[v],I=!1;for(let E=0;E<_.length;E++)d(_[E],M,E)===!0&&(I=!0);return I}return d(_,g,v)}function d(b,w,S){if(w[S]===void 0)return typeof b=="number"||typeof b=="boolean"?w[S]=b:ArrayBuffer.isView(b)?w[S]=b.slice():w[S]=b.clone(),!0;{let g=w[S];if(typeof b=="number"||typeof b=="boolean"){if(g!==b)return w[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(g.equals(b)===!1)return g.copy(b),!0}}return!1}function p(b){let w=b.uniforms,S=0,g=16;for(let v=0,M=w.length;v<M;v++){let I=Array.isArray(w[v])?w[v]:[w[v]];for(let E=0,N=I.length;E<N;E++){let O=I[E],Z=Array.isArray(O.value)?O.value:[O.value],D=Array.isArray(w[v])||Array.isArray(O.value),X=S;for(let j=0,gt=Z.length;j<gt;j++){let st=Z[j],k=y(st,D),R=S%g,ht=R%k.boundary,ut=R+ht;S+=ht,ut!==0&&g-ut<k.storage&&(S+=g-ut),j===0&&(X=S),S+=k.storage}let B=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new B((S-X)/Float32Array.BYTES_PER_ELEMENT),O.__offset=X}}let _=S%g;return _>0&&(S+=g-_),b.__size=S,b.__cache={},this}function y(b,w){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?Ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):Ee("WebGLRenderer: Unsupported uniform value type.",b),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function x(b){let w=b.target;w.removeEventListener("dispose",x),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:m}}var Y1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function q1(){return Ki===null&&(Ki=new js(Y1,16,16,Os,ki),Ki.name="DFG_LUT",Ki.minFilter=Hn,Ki.magFilter=Hn,Ki.wrapS=Xi,Ki.wrapT=Xi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var Kc=class{constructor(t={}){let{canvas:e=up(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ri}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=d,x=new Set([pc,dc,fc]),m=new Set([ri,zi,Jr,sr,cc,hc]),b=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},g=null,_=null,v=[],M=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,N=!1,O=null,Z=null,D=null,X=null;this._outputColorSpace=Ze;let B=0,j=0,gt=null,st=-1,k=null,R=new je,ht=new je,ut=null,J=new Yt(0),et=0,at=e.width,It=e.height,Q=1,Lt=null,Ht=null,wt=new je(0,0,at,It),Zt=new je(0,0,at,It),Xt=!1,Ut=new qi,Kt=new Fl,ae=!1,_e=!1,Qt=new Pe,ue=new H,ce=new je,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function Ae(){return gt===null?Q:1}let q=n;function Se(A,K){return e.getContext(A,K)}let Me,zt,Ot,Tt,Vt,qt,L,T,nt,Et,Ct,kt,Gt,At,Rt,Wt,Y,Pt,$,P,F,W,pt;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",G,!1),e.addEventListener("webglcontextcreationerror",z,!1),q===null){let K="webgl2";if(q=Se(K,A),q===null)throw Se(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(A){throw e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",G,!1),e.removeEventListener("webglcontextcreationerror",z,!1),Re("WebGLRenderer: "+A.message),A}function ot(){Me=new sy(q),Me.init(),F=new k1(q,Me),zt=new q_(q,Me,t,F),Ot=new B1(q,Me),zt.reversedDepthBuffer&&u&&Ot.buffers.depth.setReversed(!0),Z=q.createFramebuffer(),D=q.createFramebuffer(),X=q.createFramebuffer(),Tt=new ay(q),Vt=new w1,qt=new z1(q,Me,Ot,Vt,zt,F,Tt),L=new iy(E),T=new cx(q),W=new X_(q,T),nt=new ry(q,T,Tt,W),Et=new cy(q,nt,T,W,Tt),Pt=new ly(q,zt,qt),Rt=new Z_(Vt),Ct=new b1(E,L,Me,zt,W,Rt),kt=new W1(E,Vt),Gt=new A1,At=new L1(Me),Y=new W_(E,L,Ot,Et,p,l),Wt=new O1(E,Et,zt),pt=new X1(q,Tt,zt,Ot),$=new Y_(q,Me,Tt),P=new oy(q,Me,Tt),Tt.programs=Ct.programs,E.capabilities=zt,E.extensions=Me,E.properties=Vt,E.renderLists=Gt,E.shadowMap=Wt,E.state=Ot,E.info=Tt}y!==ri&&(I=new uy(y,e.width,e.height,a,s,r));let rt=new nf(E,q);this.xr=rt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let A=Me.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Me.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(A){A!==void 0&&(Q=A,this.setSize(at,It,!1))},this.getSize=function(A){return A.set(at,It)},this.setSize=function(A,K,_t=!0){if(rt.isPresenting){Ee("WebGLRenderer: Can't change size while VR device is presenting.");return}at=A,It=K,e.width=Math.floor(A*Q),e.height=Math.floor(K*Q),_t===!0&&(e.style.width=A+"px",e.style.height=K+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,K)},this.getDrawingBufferSize=function(A){return A.set(at*Q,It*Q).floor()},this.setDrawingBufferSize=function(A,K,_t){at=A,It=K,Q=_t,e.width=Math.floor(A*_t),e.height=Math.floor(K*_t),this.setViewport(0,0,A,K)},this.setEffects=function(A){if(y===ri){Re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let K=0;K<A.length;K++)if(A[K].isOutputPass===!0){Ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(wt)},this.setViewport=function(A,K,_t,dt){A.isVector4?wt.set(A.x,A.y,A.z,A.w):wt.set(A,K,_t,dt),Ot.viewport(R.copy(wt).multiplyScalar(Ae()).round())},this.getScissor=function(A){return A.copy(Zt)},this.setScissor=function(A,K,_t,dt){A.isVector4?Zt.set(A.x,A.y,A.z,A.w):Zt.set(A,K,_t,dt),Ot.scissor(ht.copy(Zt).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(A){Ot.setScissorTest(Xt=A)},this.setOpaqueSort=function(A){Lt=A},this.setTransparentSort=function(A){Ht=A},this.getClearColor=function(A){return A.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor(...arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha(...arguments)},this.clear=function(A=!0,K=!0,_t=!0){let dt=0;if(A){let mt=!1;if(gt!==null){let $t=gt.texture.format;mt=x.has($t)}if(mt){let $t=gt.texture.type,he=m.has($t),Jt=Y.getClearColor(),se=Y.getClearAlpha(),ve=Jt.r,Te=Jt.g,Le=Jt.b;he?(b[0]=ve,b[1]=Te,b[2]=Le,b[3]=se,q.clearBufferuiv(q.COLOR,0,b)):(w[0]=ve,w[1]=Te,w[2]=Le,w[3]=se,q.clearBufferiv(q.COLOR,0,w))}else dt|=q.COLOR_BUFFER_BIT}K&&(dt|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_t&&(dt|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),dt!==0&&q.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",G,!1),e.removeEventListener("webglcontextcreationerror",z,!1),Y.dispose(),Gt.dispose(),At.dispose(),qt.dispose(),Vt.dispose(),L.dispose(),Et.dispose(),nt.dispose(),W.dispose(),pt.dispose(),Ct.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Mt),rt.removeEventListener("sessionend",St),tt.stop()};function xt(A){A.preventDefault(),zo("WebGLRenderer: Context Lost."),N=!0}function G(){zo("WebGLRenderer: Context Restored."),N=!1;let A=Tt.autoReset,K=Wt.enabled,_t=Wt.autoUpdate,dt=Wt.needsUpdate,mt=Wt.type;ot(),Tt.autoReset=A,Wt.enabled=K,Wt.autoUpdate=_t,Wt.needsUpdate=dt,Wt.type=mt}function z(A){Re("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ct(A){let K=A.target;K.removeEventListener("dispose",ct),bt(K)}function bt(A){Dt(A),Vt.remove(A)}function Dt(A){let K=Vt.get(A).programs;K!==void 0&&(K.forEach(function(_t){Ct.releaseProgram(_t)}),A.isShaderMaterial&&Ct.releaseShaderCache(A))}this.renderBufferDirect=function(A,K,_t,dt,mt,$t){K===null&&(K=ye);let he=mt.isMesh&&mt.matrixWorld.determinantAffine()<0,Jt=Je(A,K,_t,dt,mt);Ot.setMaterial(dt,he);let se=_t.index,ve=1;if(dt.wireframe===!0){if(se=nt.getWireframeAttribute(_t),se===void 0)return;ve=2}let Te=_t.drawRange,Le=_t.attributes.position,me=Te.start*ve,Be=(Te.start+Te.count)*ve;$t!==null&&(me=Math.max(me,$t.start*ve),Be=Math.min(Be,($t.start+$t.count)*ve)),se!==null?(me=Math.max(me,0),Be=Math.min(Be,se.count)):Le!=null&&(me=Math.max(me,0),Be=Math.min(Be,Le.count));let xn=Be-me;if(xn<0||xn===1/0)return;W.setup(mt,dt,Jt,_t,se);let qe,nn=$;if(se!==null&&(qe=T.get(se),nn=P,nn.setIndex(qe)),mt.isMesh)dt.wireframe===!0?(Ot.setLineWidth(dt.wireframeLinewidth*Ae()),nn.setMode(q.LINES)):nn.setMode(q.TRIANGLES);else if(mt.isLine){let On=dt.linewidth;On===void 0&&(On=1),Ot.setLineWidth(On*Ae()),mt.isLineSegments?nn.setMode(q.LINES):mt.isLineLoop?nn.setMode(q.LINE_LOOP):nn.setMode(q.LINE_STRIP)}else mt.isPoints?nn.setMode(q.POINTS):mt.isSprite&&nn.setMode(q.TRIANGLES);if(mt.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))nn.renderMultiDraw(mt._multiDrawStarts,mt._multiDrawCounts,mt._multiDrawCount);else{let On=mt._multiDrawStarts,pe=mt._multiDrawCounts,Rn=mt._multiDrawCount,He=se?T.get(se).bytesPerElement:1,Ji=Vt.get(dt).currentProgram.getUniforms();for(let Bn=0;Bn<Rn;Bn++)Ji.setValue(q,"_gl_DrawID",Bn),nn.render(On[Bn]/He,pe[Bn])}else if(mt.isInstancedMesh)nn.renderInstances(me,xn,mt.count);else if(_t.isInstancedBufferGeometry){let On=_t._maxInstanceCount!==void 0?_t._maxInstanceCount:1/0,pe=Math.min(_t.instanceCount,On);nn.renderInstances(me,xn,pe)}else nn.render(me,xn)};function Nt(A,K,_t,dt){O!==null&&A.isNodeMaterial&&O.setObject(dt,A),ae===!0&&Rt.setState(A,_t,!1),A.transparent===!0&&A.side===Xe&&A.forceSinglePass===!1?(A.side=Yn,A.needsUpdate=!0,de(A,K,dt),A.side=Xn,A.needsUpdate=!0,de(A,K,dt),A.side=Xe):de(A,K,dt)}this.compile=function(A,K,_t=null){_t===null&&(_t=A),O!==null&&O.renderStart(A,K,_t),_=At.get(_t),_.init(K),M.push(_),_t.traverseVisible(function(mt){mt.isLight&&mt.layers.test(K.layers)&&(_.pushLight(mt),mt.castShadow&&_.pushShadow(mt))}),A!==_t&&A.traverseVisible(function(mt){mt.isLight&&mt.layers.test(K.layers)&&(_.pushLight(mt),mt.castShadow&&_.pushShadow(mt))}),_.setupLights(),O!==null&&O.updateLights(_.state.lightsArray),_e=this.localClippingEnabled,ae=Rt.init(this.clippingPlanes,_e),ae===!0&&Rt.setGlobalState(this.clippingPlanes,K),O!==null&&Wt.render(_.state.shadowsArray,_t,K);let dt=new Set;return A.traverse(function(mt){if(!(mt.isMesh||mt.isPoints||mt.isLine||mt.isSprite))return;let $t=mt.material;if($t)if(Array.isArray($t))for(let he=0;he<$t.length;he++){let Jt=$t[he];Nt(Jt,_t,K,mt),dt.add(Jt)}else Nt($t,_t,K,mt),dt.add($t)}),_=M.pop(),O!==null&&O.renderEnd(),dt},this.compileAsync=function(A,K,_t=null){let dt=this.compile(A,K,_t);return new Promise(mt=>{function $t(){if(dt.forEach(function(he){let se=Vt.get(he).currentProgram;(se===void 0||se.isReady())&&dt.delete(he)}),dt.size===0){mt(A);return}setTimeout($t,10)}Me.get("KHR_parallel_shader_compile")!==null?$t():setTimeout($t,10)})};let it=null;function U(A){it&&it(A)}function Mt(){tt.stop()}function St(){tt.start()}let tt=new Xp;tt.setAnimationLoop(U),typeof self<"u"&&tt.setContext(self),this.setAnimationLoop=function(A){it=A,rt.setAnimationLoop(A),A===null?tt.stop():tt.start()},rt.addEventListener("sessionstart",Mt),rt.addEventListener("sessionend",St),this.render=function(A,K){if(K!==void 0&&K.isCamera!==!0){Re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(A,K);let _t=rt.enabled===!0&&rt.isPresenting===!0,dt=I!==null&&(gt===null||_t)&&I.begin(E,gt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(K),K=rt.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,K,gt),_=At.get(A,M.length),_.init(K),_.state.textureUnits=qt.getTextureUnits(),M.push(_),Qt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?Kt.setFromArrayCamera(K):Ut.setFromProjectionMatrix(Qt,yi,K.reversedDepth),_e=this.localClippingEnabled,ae=Rt.init(this.clippingPlanes,_e),g=Gt.get(A,v.length),g.init(),v.push(g),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let he=E.xr.getDepthSensingMesh();he!==null&&Ft(he,K,-1/0,E.sortObjects)}Ft(A,K,0,E.sortObjects),g.finish(),O!==null&&O.updateLights(_.state.lightsArray),E.sortObjects===!0&&g.sort(Lt,Ht),Ce=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Ce&&Y.addToRenderList(g,A),this.info.autoReset===!0&&this.info.reset(),ae===!0&&Rt.beginShadows();let mt=_.state.shadowsArray;if(Wt.render(mt,A,K),ae===!0&&Rt.endShadows(),(dt&&I.hasRenderPass())===!1){let he=g.opaque,Jt=g.transmissive;if(_.setupLights(),K.isArrayCamera){let se=K.cameras;if(Jt.length>0)for(let ve=0,Te=se.length;ve<Te;ve++){let Le=se[ve];le(he,Jt,A,Le)}Ce&&Y.render(A);for(let ve=0,Te=se.length;ve<Te;ve++){let Le=se[ve];ee(g,A,Le,Le.viewport)}}else Jt.length>0&&le(he,Jt,A,K),Ce&&Y.render(A),ee(g,A,K)}gt!==null&&j===0&&(qt.updateMultisampleRenderTarget(gt),qt.updateRenderTargetMipmap(gt)),dt&&I.end(E),A.isScene===!0&&A.onAfterRender(E,A,K),W.resetDefaultState(),st=-1,k=null,M.pop(),M.length>0?(_=M[M.length-1],qt.setTextureUnits(_.state.textureUnits),ae===!0&&Rt.setGlobalState(E.clippingPlanes,_.state.camera)):_=null,v.pop(),v.length>0?g=v[v.length-1]:g=null,O!==null&&O.renderEnd()};function Ft(A,K,_t,dt){if(A.visible===!1)return;if(A.layers.test(K.layers)){if(A.isGroup)_t=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(K);else if(A.isLight)_.pushLight(A),A.castShadow&&_.pushShadow(A);else if(A.isSprite){let he=K.isArrayCamera?Kt:Ut;if(!A.frustumCulled||A.intersectsFrustum(he)){dt&&ce.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Qt);let Jt=Et.update(A),se=A.material;se.visible&&g.push(A,Jt,se,_t,ce.z,null,K)}}else if(A.isMesh||A.isLine||A.isPoints){let he=K.isArrayCamera?Kt:Ut;if(!A.frustumCulled||A.intersectsFrustum(he)){let Jt=Et.update(A),se=A.material;if(dt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ce.copy(A.boundingSphere.center)):(Jt.boundingSphere===null&&Jt.computeBoundingSphere(),ce.copy(Jt.boundingSphere.center)),ce.applyMatrix4(A.matrixWorld).applyMatrix4(Qt)),Array.isArray(se)){let ve=Jt.groups;for(let Te=0,Le=ve.length;Te<Le;Te++){let me=ve[Te],Be=se[me.materialIndex];Be&&Be.visible&&g.push(A,Jt,Be,_t,ce.z,me,K)}}else se.visible&&g.push(A,Jt,se,_t,ce.z,null,K)}}}let $t=A.children;for(let he=0,Jt=$t.length;he<Jt;he++)Ft($t[he],K,_t,dt)}function ee(A,K,_t,dt){let{opaque:mt,transmissive:$t,transparent:he}=A;_.setupLightsView(_t),ae===!0&&Rt.setGlobalState(E.clippingPlanes,_t),dt&&Ot.viewport(R.copy(dt)),mt.length>0&&ne(mt,K,_t),$t.length>0&&ne($t,K,_t),he.length>0&&ne(he,K,_t),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function le(A,K,_t,dt){if((_t.isScene===!0?_t.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[dt.id]===void 0){let me=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[dt.id]=new ni(1,1,{generateMipmaps:!0,type:me?ki:ri,minFilter:ds,samples:Math.max(4,zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ge.workingColorSpace})}let $t=_.state.transmissionRenderTarget[dt.id],he=dt.viewport||R;$t.setSize(he.z*E.transmissionResolutionScale,he.w*E.transmissionResolutionScale);let Jt=E.getRenderTarget(),se=E.getActiveCubeFace(),ve=E.getActiveMipmapLevel();E.setRenderTarget($t),E.getClearColor(J),et=E.getClearAlpha(),et<1&&E.setClearColor(16777215,.5),E.clear(),Ce&&Y.render(_t);let Te=E.toneMapping;E.toneMapping=Zi;let Le=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),_.setupLightsView(dt),ae===!0&&Rt.setGlobalState(E.clippingPlanes,dt),ne(A,_t,dt),qt.updateMultisampleRenderTarget($t),qt.updateRenderTargetMipmap($t),Me.has("WEBGL_multisampled_render_to_texture")===!1){let me=!1;for(let Be=0,xn=K.length;Be<xn;Be++){let qe=K[Be],{object:nn,geometry:On,material:pe,group:Rn}=qe;if(pe.side===Xe&&nn.layers.test(dt.layers)){let He=pe.side;pe.side=Yn,pe.needsUpdate=!0,jt(nn,_t,dt,On,pe,Rn),pe.side=He,pe.needsUpdate=!0,me=!0}}me===!0&&(qt.updateMultisampleRenderTarget($t),qt.updateRenderTargetMipmap($t))}E.setRenderTarget(Jt,se,ve),E.setClearColor(J,et),Le!==void 0&&(dt.viewport=Le),E.toneMapping=Te}function ne(A,K,_t){let dt=K.isScene===!0?K.overrideMaterial:null;for(let mt=0,$t=A.length;mt<$t;mt++){let he=A[mt],{object:Jt,geometry:se,group:ve}=he,Te=he.material;Te.allowOverride===!0&&dt!==null&&(Te=dt),Jt.layers.test(_t.layers)&&jt(Jt,K,_t,se,Te,ve)}}function jt(A,K,_t,dt,mt,$t){O!==null&&mt.isNodeMaterial&&O.setObject(A,mt),A.onBeforeRender(E,K,_t,dt,mt,$t),A.modelViewMatrix.multiplyMatrices(_t.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),mt.onBeforeRender(E,K,_t,dt,A,$t),mt.transparent===!0&&mt.side===Xe&&mt.forceSinglePass===!1?(mt.side=Yn,mt.needsUpdate=!0,E.renderBufferDirect(_t,K,dt,mt,A,$t),mt.side=Xn,mt.needsUpdate=!0,E.renderBufferDirect(_t,K,dt,mt,A,$t),mt.side=Xe):E.renderBufferDirect(_t,K,dt,mt,A,$t),A.onAfterRender(E,K,_t,dt,mt,$t)}function ie(A){let K=0;for(let _t of A)_t.texture!==null&&K++;return K}function de(A,K,_t){K.isScene!==!0&&(K=ye);let dt=Vt.get(A),mt=_.state.lights,$t=_.state.shadowsArray,he=mt.state.version,Jt=Ct.getParameters(A,mt.state,$t,K,_t,_.state.lightProbeGridArray),se=Ct.getProgramCacheKey(Jt),ve=dt.programs;dt.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?K.environment:null,dt.fog=K.fog;let Te=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;dt.envMap=L.get(A.envMap||dt.environment,Te),dt.envMapRotation=dt.environment!==null&&A.envMap===null?K.environmentRotation:A.envMapRotation,ve===void 0&&(A.addEventListener("dispose",ct),ve=new Map,dt.programs=ve,dt.programVariants=new Map);let Le=ve.get(se);if(Le!==void 0){if(dt.currentProgram===Le&&dt.lightsStateVersion===he)return Ye(A,Jt),Le}else Jt.uniforms=Ct.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,_t,Jt),A.onBeforeCompile(Jt,E),Le=Ct.acquireProgram(Jt,se),ve.set(se,Le),dt.uniforms=Jt.uniforms;let me=dt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(me.clippingPlanes=Rt.uniform),Ye(A,Jt),dt.needsLights=wn(A),dt.lightsStateVersion=he,dt.needsLights&&(me.ambientLightColor.value=mt.state.ambient,me.lightProbe.value=mt.state.probe,me.sunLights.value=mt.state.sun,me.sunLightShadows.value=mt.state.sunShadow,me.directionalLights.value=mt.state.directional,me.directionalLightShadows.value=mt.state.directionalShadow,me.spotLights.value=mt.state.spot,me.spotLightShadows.value=mt.state.spotShadow,me.rectAreaLights.value=mt.state.rectArea,me.ltc_1.value=mt.state.rectAreaLTC1,me.ltc_2.value=mt.state.rectAreaLTC2,me.pointLights.value=mt.state.point,me.pointLightShadows.value=mt.state.pointShadow,me.hemisphereLights.value=mt.state.hemi,me.sunShadowMatrix.value=mt.state.sunShadowMatrix,me.sunShadowCascade.value=mt.state.sunShadowCascade,me.directionalShadowMatrix.value=mt.state.directionalShadowMatrix,me.spotLightMatrix.value=mt.state.spotLightMatrix,me.spotLightMap.value=mt.state.spotLightMap,me.pointShadowMatrix.value=mt.state.pointShadowMatrix),dt.numLightProbeGrids=ie(_.state.lightProbeGridArray),dt.currentProgram=Le,dt.uniformsList=null,Le}function fe(A,K,_t,dt,mt){let $t=Vt.get(A),he=$t.currentProgram.id+","+dt+","+mt,Jt=$t.programVariants.get(he);return Jt===void 0?(Jt=de(A,K,_t),$t.programVariants.set(he,Jt)):($t.currentProgram=Jt,$t.uniformsList=null,$t.outputColorSpace=dt,$t.toneMapping=mt),Jt}function ge(A){if(A.uniformsList===null){let K=A.currentProgram.getUniforms();A.uniformsList=Qr.seqWithValue(K.seq,A.uniforms)}return A.uniformsList}function Ye(A,K){let _t=Vt.get(A);_t.outputColorSpace=K.outputColorSpace,_t.batching=K.batching,_t.batchingColor=K.batchingColor,_t.instancing=K.instancing,_t.instancingColor=K.instancingColor,_t.instancingMorph=K.instancingMorph,_t.skinning=K.skinning,_t.morphTargets=K.morphTargets,_t.morphNormals=K.morphNormals,_t.morphColors=K.morphColors,_t.morphTargetsCount=K.morphTargetsCount,_t.numClippingPlanes=K.numClippingPlanes,_t.numIntersection=K.numClipIntersection,_t.vertexAlphas=K.vertexAlphas,_t.vertexTangents=K.vertexTangents,_t.toneMapping=K.toneMapping}function Je(A,K,_t,dt,mt){K.isScene!==!0&&(K=ye),qt.resetTextureUnits();let $t=K.fog,he=dt.isMeshStandardMaterial||dt.isMeshLambertMaterial||dt.isMeshPhongMaterial?K.environment:null,Jt=gt===null?E.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Ge.workingColorSpace,se=dt.isMeshStandardMaterial||dt.isMeshLambertMaterial&&!dt.envMap||dt.isMeshPhongMaterial&&!dt.envMap,ve=L.get(dt.envMap||he,se),Te=dt.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,Le=!!_t.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),me=!!_t.morphAttributes.position,Be=!!_t.morphAttributes.normal,xn=!!_t.morphAttributes.color,qe=Zi;dt.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(qe=E.toneMapping);let nn=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,On=nn!==void 0?nn.length:0,pe=Vt.get(dt),Rn=_.state.lights;if(ae===!0&&(_e===!0||A!==k)){let Ke=A===k&&dt.id===st;Rt.setState(dt,A,Ke)}let He=!1,Ji=!1;dt.version===pe.__version?pe.needsLights&&pe.lightsStateVersion!==Rn.state.version||mt.isBatchedMesh&&pe.batching===!1||!mt.isBatchedMesh&&pe.batching===!0||mt.isBatchedMesh&&pe.batchingColor===!0&&mt._colorsTexture===null||mt.isBatchedMesh&&pe.batchingColor===!1&&mt._colorsTexture!==null||mt.isInstancedMesh&&pe.instancing===!1||!mt.isInstancedMesh&&pe.instancing===!0||mt.isSkinnedMesh&&pe.skinning===!1||!mt.isSkinnedMesh&&pe.skinning===!0||mt.isInstancedMesh&&pe.instancingColor===!0&&mt.instanceColor===null||mt.isInstancedMesh&&pe.instancingColor===!1&&mt.instanceColor!==null||mt.isInstancedMesh&&pe.instancingMorph===!0&&mt.morphTexture===null||mt.isInstancedMesh&&pe.instancingMorph===!1&&mt.morphTexture!==null||pe.envMap!==ve||dt.fog===!0&&pe.fog!==$t||pe.numClippingPlanes!==void 0&&(pe.numClippingPlanes!==Rt.numPlanes||pe.numIntersection!==Rt.numIntersection)||pe.vertexAlphas!==Te||pe.vertexTangents!==Le||pe.morphTargets!==me||pe.morphNormals!==Be||pe.morphColors!==xn||pe.morphTargetsCount!==On||pe.numLightProbeGrids!==ie(_.state.lightProbeGridArray)?He=!0:(pe.outputColorSpace!==Jt||pe.toneMapping!==qe)&&(Ji=!0):(He=!0,pe.__version=dt.version);let Bn=pe.currentProgram;(He===!0||Ji===!0)&&(Bn=Ji===!0?fe(dt,K,mt,Jt,qe):de(dt,K,mt),O&&dt.isNodeMaterial&&O.onUpdateProgram(dt,Bn,pe));let ar=!1,ii=!1,ji=!1,ze=Bn.getUniforms(),Tn=pe.uniforms;if(Ot.useProgram(Bn.program)&&(ar=!0,ii=!0,ji=!0),dt.id!==st&&(st=dt.id,ii=!0),ar||k!==A){Ot.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ze.setValue(q,"projectionMatrix",A.projectionMatrix),ze.setValue(q,"viewMatrix",A.matrixWorldInverse);let vn=ze.map.cameraPosition;vn!==void 0&&vn.setValue(q,ue.setFromMatrixPosition(A.matrixWorld)),zt.logarithmicDepthBuffer&&ze.setValue(q,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&ze.setValue(q,"isOrthographic",A.isOrthographicCamera===!0),k!==A&&(k=A,ii=!0,ji=!0)}if(pe.needsLights&&(Rn.state.sunShadowMap.length>0&&ze.setValue(q,"sunShadowMap",Rn.state.sunShadowMap,qt),Rn.state.directionalShadowMap.length>0&&ze.setValue(q,"directionalShadowMap",Rn.state.directionalShadowMap,qt),Rn.state.spotShadowMap.length>0&&ze.setValue(q,"spotShadowMap",Rn.state.spotShadowMap,qt),Rn.state.pointShadowMap.length>0&&ze.setValue(q,"pointShadowMap",Rn.state.pointShadowMap,qt)),mt.isSkinnedMesh){ze.setOptional(q,mt,"bindMatrix"),ze.setOptional(q,mt,"bindMatrixInverse");let Ke=mt.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),ze.setValue(q,"boneTexture",Ke.boneTexture,qt))}mt.isBatchedMesh&&(ze.setOptional(q,mt,"batchingTexture"),ze.setValue(q,"batchingTexture",mt._matricesTexture,qt),ze.setOptional(q,mt,"batchingIdTexture"),ze.setValue(q,"batchingIdTexture",mt._indirectTexture,qt),ze.setOptional(q,mt,"batchingColorTexture"),mt._colorsTexture!==null&&ze.setValue(q,"batchingColorTexture",mt._colorsTexture,qt));let zn=_t.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&Pt.update(mt,_t,Bn),(ii||pe.receiveShadow!==mt.receiveShadow)&&(pe.receiveShadow=mt.receiveShadow,ze.setValue(q,"receiveShadow",mt.receiveShadow)),(dt.isMeshStandardMaterial||dt.isMeshLambertMaterial||dt.isMeshPhongMaterial)&&dt.envMap===null&&K.environment!==null&&(Tn.envMapIntensity.value=K.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=q1()),ii){if(ze.setValue(q,"toneMappingExposure",E.toneMappingExposure),pe.needsLights&&be(Tn,ji),$t&&dt.fog===!0&&kt.refreshFogUniforms(Tn,$t),kt.refreshMaterialUniforms(Tn,dt,Q,It,_.state.transmissionRenderTarget[A.id]),pe.needsLights&&pe.numLightProbeGrids>0){let Ke=S,vn=0;for(let Zn of _.state.lightProbeGridArray)Zn.texture!==null&&(Ke.textures[vn]=Zn.texture,Ke.min[vn]=Zn.boundingBox.min,Ke.max[vn]=Zn.boundingBox.max,Ke.resolution[vn]=Zn.resolution,vn++);for(let Zn in Ke)Ke[Zn].length=vn;Tn.probesSH.value=Ke.textures,Tn.probesMin.value=Ke.min,Tn.probesMax.value=Ke.max,Tn.probesResolution.value=Ke.resolution}Qr.upload(q,ge(pe),Tn,qt)}if(dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(Qr.upload(q,ge(pe),Tn,qt),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&ze.setValue(q,"center",mt.center),ze.setValue(q,"modelViewMatrix",mt.modelViewMatrix),ze.setValue(q,"normalMatrix",mt.normalMatrix),ze.setValue(q,"modelMatrix",mt.matrixWorld),dt.uniformsGroups!==void 0){let Ke=dt.uniformsGroups;for(let vn=0,Zn=Ke.length;vn<Zn;vn++){let lr=Ke[vn];pt.update(lr,Bn),pt.bind(lr,Bn)}}return Bn}function be(A,K){A.ambientLightColor.needsUpdate=K,A.lightProbe.needsUpdate=K,A.sunLights.needsUpdate=K,A.sunLightShadows.needsUpdate=K,A.directionalLights.needsUpdate=K,A.directionalLightShadows.needsUpdate=K,A.pointLights.needsUpdate=K,A.pointLightShadows.needsUpdate=K,A.spotLights.needsUpdate=K,A.spotLightShadows.needsUpdate=K,A.rectAreaLights.needsUpdate=K,A.hemisphereLights.needsUpdate=K}function wn(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return gt},this.setRenderTargetTextures=function(A,K,_t){let dt=Vt.get(A);dt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),Vt.get(A.texture).__webglTexture=K,Vt.get(A.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:_t,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,K){let _t=Vt.get(A);_t.__webglFramebuffer=K,_t.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(A,K=0,_t=0){gt=A,B=K,j=_t;let dt=null,mt=!1,$t=!1;if(A){let Jt=Vt.get(A);if(Jt.__useDefaultFramebuffer!==void 0){Ot.bindFramebuffer(q.FRAMEBUFFER,Jt.__webglFramebuffer),R.copy(A.viewport),ht.copy(A.scissor),ut=A.scissorTest,Ot.viewport(R),Ot.scissor(ht),Ot.setScissorTest(ut),st=-1;return}else if(Jt.__webglFramebuffer===void 0)qt.setupRenderTarget(A);else if(Jt.__hasExternalTextures)qt.rebindTextures(A,Vt.get(A.texture).__webglTexture,Vt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Te=A.depthTexture;if(Jt.__boundDepthTexture!==Te){if(Te!==null&&Vt.has(Te)&&(A.width!==Te.image.width||A.height!==Te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(A)}}let se=A.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&($t=!0);let ve=Vt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ve[K])?dt=ve[K][_t]:dt=ve[K],mt=!0):A.samples>0&&qt.useMultisampledRTT(A)===!1?dt=Vt.get(A).__webglMultisampledFramebuffer:Array.isArray(ve)?dt=ve[_t]:dt=ve,R.copy(A.viewport),ht.copy(A.scissor),ut=A.scissorTest}else R.copy(wt).multiplyScalar(Q).floor(),ht.copy(Zt).multiplyScalar(Q).floor(),ut=Xt;if(_t!==0&&(dt=Z),Ot.bindFramebuffer(q.FRAMEBUFFER,dt)&&Ot.drawBuffers(A,dt),Ot.viewport(R),Ot.scissor(ht),Ot.setScissorTest(ut),mt){let Jt=Vt.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+K,Jt.__webglTexture,_t)}else if($t){let Jt=K;for(let se=0;se<A.textures.length;se++){let ve=Vt.get(A.textures[se]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+se,ve.__webglTexture,_t,Jt)}}else if(A!==null&&_t!==0){let Jt=Vt.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Jt.__webglTexture,_t)}st=-1};function qn(A){let K=Vt.get(A);return(K.__readFormat!==A.format||K.__readType!==A.type)&&(K.__readFormat=A.format,K.__readType=A.type,K.__formatReadable=zt.textureFormatReadable(A.format),K.__typeReadable=zt.textureTypeReadable(A.type)),K}this.readRenderTargetPixels=function(A,K,_t,dt,mt,$t,he,Jt=0){if(!(A&&A.isWebGLRenderTarget)){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=Vt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&he!==void 0&&(se=se[he],Array.isArray(se)&&(se=se[0])),se){Ot.bindFramebuffer(q.FRAMEBUFFER,se);try{let ve=A.textures[Jt],Te=ve.format,Le=ve.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Jt);let me=qn(ve);if(me.__formatReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=A.width-dt&&_t>=0&&_t<=A.height-mt&&q.readPixels(K,_t,dt,mt,F.convert(Te),F.convert(Le),$t)}finally{let ve=gt!==null?Vt.get(gt).__webglFramebuffer:null;Ot.bindFramebuffer(q.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(A,K,_t,dt,mt,$t,he,Jt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=Vt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&he!==void 0&&(se=se[he],Array.isArray(se)&&(se=se[0])),se)if(K>=0&&K<=A.width-dt&&_t>=0&&_t<=A.height-mt){Ot.bindFramebuffer(q.FRAMEBUFFER,se);let ve=A.textures[Jt],Te=ve.format,Le=ve.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Jt);let me=qn(ve);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Be),q.bufferData(q.PIXEL_PACK_BUFFER,$t.byteLength,q.STREAM_READ),q.readPixels(K,_t,dt,mt,F.convert(Te),F.convert(Le),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let xn=gt!==null?Vt.get(gt).__webglFramebuffer:null;Ot.bindFramebuffer(q.FRAMEBUFFER,xn);let qe=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await dp(q,qe,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Be),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,$t),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Be),q.deleteSync(qe),$t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,K=null,_t=0){let dt=Math.pow(2,-_t),mt=Math.floor(A.image.width*dt),$t=Math.floor(A.image.height*dt),he=K!==null?K.x:0,Jt=K!==null?K.y:0;qt.setTexture2D(A,0),q.copyTexSubImage2D(q.TEXTURE_2D,_t,0,0,he,Jt,mt,$t),Ot.unbindTexture()},this.copyTextureToTexture=function(A,K,_t=null,dt=null,mt=0,$t=0){let he,Jt,se,ve,Te,Le,me,Be,xn,qe=A.isCompressedTexture?A.mipmaps[$t]:A.image;if(_t!==null)he=_t.max.x-_t.min.x,Jt=_t.max.y-_t.min.y,se=_t.isBox3?_t.max.z-_t.min.z:1,ve=_t.min.x,Te=_t.min.y,Le=_t.isBox3?_t.min.z:0;else{let ze=Math.pow(2,-mt);he=Math.floor(qe.width*ze),Jt=Math.floor(qe.height*ze),A.isDataArrayTexture?se=qe.depth:A.isData3DTexture?se=Math.floor(qe.depth*ze):se=1,ve=0,Te=0,Le=0}dt!==null?(me=dt.x,Be=dt.y,xn=dt.z):(me=0,Be=0,xn=0);let nn=F.convert(K.format),On=F.convert(K.type),pe;K.isData3DTexture?(qt.setTexture3D(K,0),pe=q.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(qt.setTexture2DArray(K,0),pe=q.TEXTURE_2D_ARRAY):(qt.setTexture2D(K,0),pe=q.TEXTURE_2D),Ot.activeTexture(q.TEXTURE0),Ot.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,K.flipY),Ot.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),Ot.pixelStorei(q.UNPACK_ALIGNMENT,K.unpackAlignment);let Rn=Ot.getParameter(q.UNPACK_ROW_LENGTH),He=Ot.getParameter(q.UNPACK_IMAGE_HEIGHT),Ji=Ot.getParameter(q.UNPACK_SKIP_PIXELS),Bn=Ot.getParameter(q.UNPACK_SKIP_ROWS),ar=Ot.getParameter(q.UNPACK_SKIP_IMAGES);Ot.pixelStorei(q.UNPACK_ROW_LENGTH,qe.width),Ot.pixelStorei(q.UNPACK_IMAGE_HEIGHT,qe.height),Ot.pixelStorei(q.UNPACK_SKIP_PIXELS,ve),Ot.pixelStorei(q.UNPACK_SKIP_ROWS,Te),Ot.pixelStorei(q.UNPACK_SKIP_IMAGES,Le);let ii=A.isDataArrayTexture||A.isData3DTexture,ji=K.isDataArrayTexture||K.isData3DTexture;if(A.isDepthTexture){let ze=Vt.get(A),Tn=Vt.get(K),zn=Vt.get(ze.__renderTarget),Ke=Vt.get(Tn.__renderTarget);Ot.bindFramebuffer(q.READ_FRAMEBUFFER,zn.__webglFramebuffer),Ot.bindFramebuffer(q.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let vn=0;vn<se;vn++)ii&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Vt.get(A).__webglTexture,mt,Le+vn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Vt.get(K).__webglTexture,$t,xn+vn)),q.blitFramebuffer(ve,Te,ve+he,Te+Jt,me,Be,me+he,Be+Jt,q.DEPTH_BUFFER_BIT,q.NEAREST);Ot.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(mt!==0||A.isRenderTargetTexture||Vt.has(A)){let ze=Vt.get(A),Tn=Vt.get(K);Ot.bindFramebuffer(q.READ_FRAMEBUFFER,D),Ot.bindFramebuffer(q.DRAW_FRAMEBUFFER,X);for(let zn=0;zn<se;zn++)ii?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ze.__webglTexture,mt,Le+zn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ze.__webglTexture,mt),ji?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Tn.__webglTexture,$t,xn+zn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Tn.__webglTexture,$t),mt!==0?q.blitFramebuffer(ve,Te,ve+he,Te+Jt,me,Be,me+he,Be+Jt,q.COLOR_BUFFER_BIT,q.NEAREST):ji?q.copyTexSubImage3D(pe,$t,me,Be,xn+zn,ve,Te,he,Jt):q.copyTexSubImage2D(pe,$t,me,Be,ve,Te,he,Jt);Ot.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else ji?A.isDataTexture||A.isData3DTexture?q.texSubImage3D(pe,$t,me,Be,xn,he,Jt,se,nn,On,qe.data):K.isCompressedArrayTexture?q.compressedTexSubImage3D(pe,$t,me,Be,xn,he,Jt,se,nn,qe.data):q.texSubImage3D(pe,$t,me,Be,xn,he,Jt,se,nn,On,qe):A.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,$t,me,Be,he,Jt,nn,On,qe.data):A.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,$t,me,Be,qe.width,qe.height,nn,qe.data):q.texSubImage2D(q.TEXTURE_2D,$t,me,Be,he,Jt,nn,On,qe);Ot.pixelStorei(q.UNPACK_ROW_LENGTH,Rn),Ot.pixelStorei(q.UNPACK_IMAGE_HEIGHT,He),Ot.pixelStorei(q.UNPACK_SKIP_PIXELS,Ji),Ot.pixelStorei(q.UNPACK_SKIP_ROWS,Bn),Ot.pixelStorei(q.UNPACK_SKIP_IMAGES,ar),$t===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&q.generateMipmap(pe),Ot.unbindTexture()},this.initRenderTarget=function(A){Vt.get(A).__webglFramebuffer===void 0&&qt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?qt.setTextureCube(A,0):A.isData3DTexture?qt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?qt.setTexture2DArray(A,0):qt.setTexture2D(A,0),Ot.unbindTexture()},this.resetState=function(){B=0,j=0,gt=null,Ot.reset(),W.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ge._getUnpackColorSpace()}};var nm={type:"change"},rf={type:"start"},sm={type:"end"},jc=new Is,im=new di,Z1=Math.cos(70*gn.DEG2RAD),Fn=new H,oi=2*Math.PI,en={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},sf=1e-6,Qc=class extends fa{constructor(t,e=null){super(t,e),this.state=en.NONE,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Us.ROTATE,MIDDLE:Us.DOLLY,RIGHT:Us.PAN},this.touches={ONE:Fs.ROTATE,TWO:Fs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new Sn,this._lastTargetPosition=new H,this._quat=new Sn().setFromUnitVectors(t.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qr,this._sphericalDelta=new qr,this._scale=1,this._panOffset=new H,this._rotateStart=new te,this._rotateEnd=new te,this._rotateDelta=new te,this._panStart=new te,this._panEnd=new te,this._panDelta=new te,this._dollyStart=new te,this._dollyEnd=new te,this._dollyDelta=new te,this._dollyDirection=new H,this._mouse=new te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$1.bind(this),this._onPointerDown=K1.bind(this),this._onPointerUp=J1.bind(this),this._onContextMenu=sM.bind(this),this._onMouseWheel=tM.bind(this),this._onKeyDown=eM.bind(this),this._onTouchStart=nM.bind(this),this._onTouchMove=iM.bind(this),this._onMouseDown=j1.bind(this),this._onMouseMove=Q1.bind(this),this._interceptControlDown=rM.bind(this),this._interceptControlUp=oM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=en.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(nm),this.update(),this.state=en.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Fn.copy(e).sub(this.target),Fn.applyQuaternion(this._quat),this._spherical.setFromVector3(Fn),this.autoRotate&&this.state===en.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=oi:n>Math.PI&&(n-=oi),s<-Math.PI?s+=oi:s>Math.PI&&(s-=oi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Fn.setFromSpherical(this._spherical),Fn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Fn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Fn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new H(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new H(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Fn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(jc.origin.copy(this.object.position),jc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(jc.direction))<Z1?this.object.lookAt(this.target):(im.setFromNormalAndCoplanarPoint(this.object.up,this.target),jc.intersectPlane(im,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>sf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>sf||this._lastTargetPosition.distanceToSquared(this.target)>sf?(this.dispatchEvent(nm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?oi/60*this.autoRotateSpeed*t:oi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Fn.setFromMatrixColumn(e,0),Fn.multiplyScalar(-t),this._panOffset.add(Fn)}_panUp(t,e){this.screenSpacePanning===!0?Fn.setFromMatrixColumn(e,1):(Fn.setFromMatrixColumn(e,0),Fn.crossVectors(this.object.up,Fn)),Fn.multiplyScalar(t),this._panOffset.add(Fn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Fn.copy(s).sub(this.target);let r=Fn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(oi*this._rotateDelta.x/e.clientHeight),this._rotateUp(oi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(oi*this._rotateDelta.x/e.clientHeight),this._rotateUp(oi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new te,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function K1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function $1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function J1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(sm),this.state=en.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function j1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Us.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=en.DOLLY;break;case Us.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=en.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=en.ROTATE}break;case Us.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=en.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=en.PAN}break;default:this.state=en.NONE}this.state!==en.NONE&&this.dispatchEvent(rf)}function Q1(i){switch(this.state){case en.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case en.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case en.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function tM(i){this.enabled===!1||this.enableZoom===!1||this.state!==en.NONE||(i.preventDefault(),this.dispatchEvent(rf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(sm))}function eM(i){this.enabled!==!1&&this._handleKeyDown(i)}function nM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Fs.ROTATE:if(this.enableRotate===!1){this.state=en.NONE;break}this._handleTouchStartRotate(i),this.state=en.TOUCH_ROTATE;break;case Fs.PAN:if(this.enablePan===!1){this.state=en.NONE;break}this._handleTouchStartPan(i),this.state=en.TOUCH_PAN;break;default:this.state=en.NONE}break;case 2:switch(this.touches.TWO){case Fs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=en.TOUCH_DOLLY_PAN;break;case Fs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=en.TOUCH_DOLLY_ROTATE;break;default:this.state=en.NONE}break;default:this.state=en.NONE}this.state!==en.NONE&&this.dispatchEvent(rf)}function iM(i){switch(this._trackPointer(i),this.state){case en.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case en.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case en.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case en.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=en.NONE}}function sM(i){this.enabled!==!1&&i.preventDefault()}function rM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function oM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ei=`
  uniform float uFog;
  float fogK(float d) { return exp(-uFog * uFog * d * d); }
`;function rm(){return{uTime:{value:0},uSwing:{value:0},uAmp:{value:.08},uHit:{value:0},uRaise:{value:0},uFog:{value:.018},uC1:{value:new Yt("#02b4f5")},uC2:{value:new Yt("#f8fafc")},uC3:{value:new Yt("#02b4f5")},uPal:{value:Array.from({length:8},()=>new Yt("#5d9dfe"))},uNCol:{value:1},uColIdx:{value:0},uBright:{value:1},uClap:{value:0},uClapPulse:{value:0},uJump:{value:0},uFireT:{value:-99},uFireK:{value:0},uCen:{value:[0,0]},uStand:{value:1},uHouse:{value:0},uSkipA:{value:[1e9,1e9,1e9]},uSkipB:{value:[1e9,1e9,1e9]}}}function om(i,t){let e=t&&t.length?t:["#02b4f5","#f8fafc"];return i.uC1.value.set(e[0]),i.uC2.value.set(e[1]||e[0]),i.uC3.value.set(e[2]||e[0]),i.uPal.value.forEach((n,s)=>n.set(e[s%e.length])),i.uNCol.value=Math.min(8,e.length),e}function am(i,t){i.uTime.value=t.t,i.uSwing.value=t.swing,i.uAmp.value=t.amp,i.uHit.value=t.hit,i.uRaise.value=t.raise,i.uColIdx.value=t.colIdx||0,i.uBright.value=t.bright==null?1:t.bright,i.uClap.value=t.clap||0,i.uClapPulse.value=t.clapPulse||0,i.uJump.value=t.jump||0}function lm(i){return new Fe({uniforms:{...i,uMono:{value:0}},vertexShader:"varying float vX; void main() { vX = position.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`})}function cm(i,t,e){return new Fe({uniforms:{...i,uN:{value:t},uSize:{value:e}},transparent:!0,depthWrite:!1,blending:tn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`})}var Bs=k0(um(),1),fm={flow:0,crowd:1,chart:2,lyric:3,vj:4},aM=["flow","crowd","chart","lyric","vj"],dm={cut:0,glitch:1,flash:2,wipe:3,fade:4},lM=[0,280,420,480,700],cM={call:0,clap:1,offbeat:2,jump:3,wave:4,gesture:5},eh=16,or='"Hiragino Sans", "Noto Sans JP", "PingFang TC", "Noto Sans TC", system-ui, sans-serif',hM=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,Aa=i=>{let t=Math.imul((i|0)^2654435769,2246822507);return t^=t>>>13,t=Math.imul(t,3266489909),((t^t>>>16)>>>0)/4294967296};function mm({renderer:i,scene:t,U:e,reduce:n=!1,mobile:s=!1,seats:r=[],stage:o}){let a=[],l=new js(new Uint8Array(4),1,1);l.needsUpdate=!0;let c={uLvl:{value:.22},uReduce:{value:n?1:0},uCrowd:{value:l},uCrowdAsp:{value:.56},uYou:{value:new je(.5,.5,0,0)},uYouTex:{value:l},uYouAsp:{value:3.2},uPopTex:{value:l},uPop:{value:0},uPopDim:{value:1},uNotes:{value:Array.from({length:eh},()=>new je(99,0,0,0))},uNoteN:{value:0},uSpan:{value:2.5},uBeatX:{value:-1},uBeatP:{value:.5},uIcons:{value:l}},h=pm(.6,!0,l),f=pm(5,!1,l),u=dM(G=>{c.uPopTex.value=G}),d=pM(G=>{c.uYouTex.value=G}),p=!1,y=!1;function x(){p||(p=!0,c.uIcons.value=mM())}function m(G,z,ct){let bt=ct.w/ct.h,Dt=bt<1?h:f,Nt=new Fe({uniforms:{...e,...c,uLyTex:Dt.u.tex,uLyG:Dt.u.g,uLyN:Dt.u.n,uLyS:Dt.u.s,uLyT:Dt.u.t,uFrame:{value:new je(0,0,1,1)},uGAsp:{value:bt},uAsp:{value:bt},uMirror:{value:0},uModeA:{value:0},uModeB:{value:0},uVjA:{value:0},uVjB:{value:0},uTr:{value:1},uTrType:{value:0},uScreen:{value:z==="side"||z==="wall"?1:0},uDots:{value:z==="side"?0:1},uSeed:{value:a.length*1.7}},vertexShader:xM,fragmentShader:vM});G.material=Nt,G.layers.set(2);let it={mesh:G,mat:Nt,role:z,typo:Dt,side:ct.side||(ct.x>.5?"R":"L"),w:ct.w,h:ct.h,x:ct.x,y:ct.y,group:ct.group||null,cur:{m:"flow"},from:{m:"flow"},trAt:-1e9,trDur:0,delay:0};return a.push(it),Nt}function b(){let G=new Map;for(let ct of a)ct.group&&(G.has(ct.group)||G.set(ct.group,[]),G.get(ct.group).push(ct));for(let ct of G.values()){let bt=Math.min(...ct.map(U=>U.x-U.w/2)),Dt=Math.max(...ct.map(U=>U.x+U.w/2)),Nt=Math.min(...ct.map(U=>U.y-U.h/2)),it=Math.max(...ct.map(U=>U.y+U.h/2));for(let U of ct)U.mat.uniforms.uFrame.value.set((U.x-U.w/2-bt)/(Dt-bt),(U.y-U.h/2-Nt)/(it-Nt),U.w/(Dt-bt),U.h/(it-Nt)),U.mat.uniforms.uGAsp.value=(Dt-bt)/(it-Nt)}for(let ct of a)ct.mat.uniforms.uMirror.value=!ct.group&&ct.x>.5?1:0,ct.delay=ct.role==="side"?0:Math.min(260,Math.abs(ct.x)*5);let z=a.find(ct=>ct.role==="side");c.uCrowdAsp.value=et.aspect=z?z.w/z.h:.6,et.updateProjectionMatrix()}let w=null,S=[],g=null,_={},v="",M="";function I(G){if(!G||!G.lines){w=null,S=[],g=null,Et=null;return}g={lines:G.lines,beat:G.beat||null,climax:G.climax!=null?+G.climax:null,ballad:!!G.ballad},w=Bs.default.plan(g,{dur:G.dur}),S=Bs.default.notes(g,w.dur);let z=g.beat?60/g.beat[0]:0;c.uSpan.value=z?Math.min(3.2,Math.max(1.6,4*z)):2.5,Et=null}function E(G){G=G||{},G.cues&&(_=G.cues),G.youTitle!=null&&(v=G.youTitle,y=!0),G.you!=null&&(M=G.you,y=!0),c.uYouAsp.value=d.asp,gt=""}let N="",O=0,Z=4,D="",X=null,B=!1,j=!1,gt="",st=!1,k="",R=-1e9;function ht(){if(!X||!B&&!j)return;let G=!1,z=!1;for(let ct=0;ct<a.length;ct++){let bt=a[ct];(bt.cur.m==="lyric"||bt.trDur&&bt.from.m==="lyric")&&(bt.typo===h?G=!0:z=!0)}B&&G&&(h.draw(X.text,X.sub,X.style),B=!1),j&&z&&(f.draw(X.text,X.sub,X.style),j=!1)}function ut(G){if(G&&G.line){let z=(G.idx!=null?G.idx:"")+"|"+G.line+"|"+(G.sub||"");if(z!==N){N=z,D=G.line.replace(/[(（][ぁ-ゖァ-ヺー・]+[)）]/g,"");let ct=g&&G.idx!=null&&g.lines[G.idx];O=ct?ct.t:0,Z=ct?Math.max(.8,Bs.default.lineEnd(g,G.idx,w?w.dur:1e9)-ct.t):4;let bt=g&&(g.ballad||Bs.default.kindOf(ct)==="listen"),Dt=n||bt?3:Math.floor(Aa((G.idx||0)*13+5)*3);X={text:D,sub:G.sub||"",style:Dt},B=!0,j=!0,ht()}}st=!!(G&&G.pop),st&&J(G.pop,G.popLabel||"",1)}function J(G,z,ct){let bt=G+"|"+z+"|"+ct;bt!==gt&&(gt=bt,k=G,u.draw(G,z),c.uPopDim.value=ct,ct>=1&&(R=performance.now()))}let et=new Ln(60,.6,.5,900);et.layers.set(0),et.layers.enable(3);let at=null,It=0,Q=0,Lt=0,Ht=-1e9,wt=0,Zt=0,Xt=16.7,Ut="",Kt=0,ae=8,_e=0,Qt=!1,ue=!1,ce=new H,ye=new H,Ce=new H,Ae=new H,q=new H,Se=o&&o.cage?new H(o.cage.x,o.cage.y,o.cage.z):new H(0,5,(o?o.front:-20)-8),Me=null,zt=null;function Ot(){return zt||(zt=new wi(new pi({map:gM(),color:"#ffd27a",transparent:!0,depthWrite:!1,blending:tn})),zt.layers.set(3),zt.visible=!!Me,zt.scale.set(2.2,2.2,1),Me&&zt.position.copy(Ae),t.add(zt),zt)}function Tt(G){Me=G||null,G&&Ae.set(G.x,G.y+1.25,G.z),zt&&(zt.visible=!!G,G&&zt.position.copy(Ae))}let Vt=r.length?Array.from({length:6},(G,z)=>r[Math.floor(Aa(z*97+11)*r.length)]):[];function qt(G,z,ct){let bt=o,Dt=(bt.front+bt.back)/2,Nt=bt.back-bt.front,it=bt.width,U=St=>hM(Math.min(1,Math.max(0,St))),Mt=60;if(G==="cageLow"){let St=_e>.5?1:-1,tt=U(z/Math.max(3.5,ct));ce.set(Se.x+St*(3.2-tt*1.4),Se.y-.6+tt*.4,Se.z+6.5-tt*1.2),ye.set(Se.x,Se.y+1.65,Se.z),Mt=40-6*tt}else if(G==="cageOrbit"){let St=_e>.5?1:-1,tt=St*(.42+z*.09),Ft=7.4;ce.set(Se.x+Math.sin(tt)*Ft,Se.y+1.4+Math.sin(z*.25)*.35,Se.z+Math.cos(tt)*Ft),ye.set(Se.x,Se.y+1.55,Se.z),Mt=38}else if(G==="bandLow"){let St=_e>.5?1:-1,tt=U(z/Math.max(4,ct));ce.set(St*(8.5-tt*5),bt.top+1.35,bt.front-.6),ye.set(-St*3.5,bt.top+1.9,Se.z+2.5),Mt=44}else if(G==="crane"){let St=U(z/3.5);ce.set(Math.sin(z*.12)*4,bt.top+3+(bt.truss+6-bt.top-3)*St,bt.front-1-4*St),ye.set(0,0,bt.front+Nt*(.35+.15*St)),Mt=72-8*St}else if(G==="low"){let St=_e>.5?1:-1;ce.set(St*(5+z*.4),1.25,bt.front+1.2),ye.set(-St*(2+z*.6),2.4,bt.front+Math.min(28,Nt*.4)),Mt=74}else if(G==="push"&&Vt.length){let St=Vt[Math.floor(_e*Vt.length)],tt=U(z/Math.max(4,ct));ce.set(St.x*.15,bt.top+2.6+tt*.5,bt.front+.5+3*tt),ye.set(St.x,St.y+1.2,St.z),Mt=46-18*tt}else{let St=Math.sin(_e*6.28+z*.16);ce.set(0,bt.top+2.4,bt.front+.6),ye.set(St*it*.32,2.5+Nt*.04,Dt),Mt=58}if(G==="you"&&Me){qt("pan",z,ct),q.copy(ye);let St=U((z-.6)/1.1),tt=U((z-1.2)/1.8),Ft=ce.distanceTo(Ae);return ye.lerpVectors(q,Ae,St),Mt=58+(2*Math.atan(3.5/Ft)*180/Math.PI-58)*tt,L=tt,Mt}return Mt}let L=0;function T(G,z,ct){let bt=Math.max(0,z-Kt);L=0;let Dt=qt(Ut,n?4:bt,ae);if(n||(ce.x+=Math.sin(G*.0011)*.05,ce.y+=Math.sin(G*.0017)*.04+ct*.04,ye.x+=Math.sin(G*7e-4)*.15),et.position.copy(ce),et.fov=Dt,et.updateProjectionMatrix(),et.lookAt(ye),Ut==="you"&&Me&&L>.05){(y||!d.ready())&&(y=!1,d.draw(v,M)),Ce.copy(Ae).project(et);let Nt=Ce.z<1&&Math.abs(Ce.x)<1.2&&Math.abs(Ce.y)<1.2;c.uYou.value.set((Ce.x+1)/2,(Ce.y+1)/2,L,Nt?1:0)}else c.uYou.value.w=0}let nt=["cageLow","cageOrbit","bandLow"],Et=null,Ct=null,kt=-1;function Gt(G,z){let ct=G.role==="side"?G.side==="R"?z.R:z.L:z.looks&&z.looks[G.role]||{m:"flow"};return!ue&&ct.m==="chart"&&(G.role==="side"?ct=G.side==="L"?{m:"crowd"}:{m:"vj",vj:0}:G.role==="wall"?ct={m:"vj",vj:2}:G.role==="riser"?ct={m:"vj",vj:0}:ct={m:"flow"}),ct}function At(G){if(!G)return"";if(!ue&&G.type==="chart")return nt[Math.floor(Aa(Math.round(G.t0*10)+17)*nt.length)];if(!ue&&G.cam&&G.cam!=="you"&&G.cam!=="crane"){let z=Aa(Math.round(G.t0*10)+29);if(z<.55)return nt[Math.floor(z/.55*nt.length)]}return G.cam||""}function Rt(G,z,ct){Ct=G;let bt=At(G);bt&&(Ut!==bt||Kt!==G.t0)&&(Ut=bt,Kt=G.t0,ae=G.t1-G.t0,_e=Aa(Math.round(G.t0*10)+3)),bt||(Ut="");let Dt=dm[G.tr]||0;n&&Dt&&(Dt=dm.fade);for(let Nt of a){let it=Gt(Nt,G);if(it.m===Nt.cur.m&&(it.vj||0)===(Nt.cur.vj||0))continue;Nt.from=Nt.cur,Nt.cur=it;let U=Nt.mat.uniforms;U.uModeA.value=fm[Nt.from.m],U.uVjA.value=Nt.from.vj||0,U.uModeB.value=fm[it.m],U.uVjB.value=it.vj||0,U.uTrType.value=Dt,Nt.trAt=z,Nt.trDur=lM[Dt],U.uTr.value=Nt.trDur?0:1}}function Wt(G){ue=!!G,ue&&x(),Et=null}function Y(G,z,ct,bt){let Dt=ct&&ct.t!=null?ct.t:G/1e3,Nt,it;bt?w&&ct?(kt=Bs.default.at(w,Dt),Nt=w.segs[kt],it="b"+kt):(Nt=Bs.default.idle(G/1e3),it="i"+Nt.key,kt=-1):(Nt=Bs.default.standby(),it="standby"),it!==Et&&(Et=it,Rt(Nt,G,Dt));for(let Ft of a){if(!Ft.trDur)continue;let ee=(G-Ft.trAt-Ft.delay)/Ft.trDur;Ft.mat.uniforms.uTr.value=Math.min(1,Math.max(0,ee)),ee>=1&&(Ft.trDur=0)}Qt=a.some(Ft=>Ft.cur.m==="crowd"||Ft.trDur&&Ft.from.m==="crowd"),Qt?(Ot(),T(G,w&&ct?Dt:G/1e3,ct&&ct.hit||0)):c.uYou.value.w=0;let U=g&&g.beat;c.uBeatX.value=U?(Dt-U[1])/(60/U[0]):-1,c.uBeatP.value=U?60/U[0]:.5;let Mt=0,St=null;if(S.length&&w&&ct){let Ft=0,ee=S.length;for(;Ft<ee;){let le=Ft+ee>>1;S[le].t+S[le].len<Dt-.35?Ft=le+1:ee=le}for(let le=Ft;le<S.length&&Mt<eh;le++){let ne=S[le];if(ne.t>Dt+c.uSpan.value*1.05)break;c.uNotes.value[Mt++].set(ne.t-Dt,cM[ne.kind]||0,ne.len,ne.first?1:0),!St&&ne.t>Dt&&(St=ne)}}c.uNoteN.value=Mt,!st&&St&&_[St.kind]&&J(St.kind==="call"&&St.label?St.label:_[St.kind],"NEXT",.55);let tt=st?1:St?.85:0;c.uPop.value+=(tt-c.uPop.value)*Math.min(1,z*(tt>c.uPop.value?12:5)),!n&&st&&(c.uPop.value=Math.max(c.uPop.value,1+.25*Math.max(0,1-(G-R)/300))),ht(),h.u.t.value.x=f.u.t.value.x=w&&ct?Dt-O:99,h.u.t.value.y=f.u.t.value.y=Z}let Pt=new qi,$=new Pe,P=new H,F=s?[160,240,360]:[160,240,360,480,640];function W(G,z,ct,bt){if(Xt+=((ct||16.7)-Xt)*.08,!Qt)return;$.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Pt.setFromProjectionMatrix($);let Dt=0;for(let U of a){if(U.cur.m!=="crowd"&&!(U.trDur&&U.from.m==="crowd"))continue;U.mesh.getWorldPosition(P),U.mesh.geometry.boundingSphere||U.mesh.geometry.computeBoundingSphere();let Mt=U.mesh.geometry.boundingSphere.radius*Math.max(U.mesh.scale.x,U.mesh.scale.y);if(!Pt.intersectsSphere({center:P,radius:Mt}))continue;let St=Math.max(1,G.position.distanceTo(P));Dt=Math.max(Dt,U.h/(2*St*Math.tan(G.fov*Math.PI/360))*z)}if(Dt<24)return;let Nt=F.find(U=>U>=Dt*1.1)||F[F.length-1];if(Nt!==Q&&(Q=Nt,Lt=bt),!at||Nt!==It&&bt-Lt>1e3){It=Nt;let U=Math.round(It*c.uCrowdAsp.value);at?at.setSize(U,It):(at=new ni(U,It,{minFilter:Hn,magFilter:Hn,depthBuffer:!0}),c.uCrowd.value=at.texture)}if(Zt=Xt<18?s?20:30:Xt<24?s?15:24:Xt<33?12:8,Dt<140&&(Zt=Math.min(Zt,15)),bt-Ht<1e3/Zt-2)return;Ht=bt;let it=i.getRenderTarget();i.setRenderTarget(at),i.render(t,et),i.setRenderTarget(it),wt++}function pt(G){c.uLvl.value=G}let ot=()=>c.uLvl.value;function rt(){let G=ct=>a.filter(bt=>bt.role===ct),z={};for(let ct of a)ct.role!=="side"&&!(ct.role in z)&&(z[ct.role]=ct.cur.m+(ct.cur.m==="vj"?ct.cur.vj:""));return{seg:kt,type:Ct?Ct.type:"",cam:Ut,chartMode:ue,side:G("side").map(ct=>ct.cur.m+(ct.cur.m==="vj"?ct.cur.vj:"")),roles:z,count:a.length,tr:a.map(ct=>+ct.mat.uniforms.uTr.value.toFixed(2)),you:c.uYou.value.w>0?+c.uYou.value.z.toFixed(2):0,crowd:{renders:wt,hz:Zt,res:at?[at.width,at.height]:null},notes:c.uNoteN.value,pop:k,popLvl:+c.uPop.value.toFixed(2),lyric:D,segs:w?w.segs.length:0,board:w?w.segs.map(ct=>[+ct.t0.toFixed(2),ct.type,ct.cam]):null}}function xt(){at&&(at.dispose(),at=null),h.dispose(),f.dispose(),u.dispose(),d.dispose(),p&&c.uIcons.value&&c.uIcons.value!==l&&(c.uIcons.value.dispose(),c.uIcons.value=l),l.dispose(),zt&&(zt.material.map&&zt.material.map.dispose(),zt.material.dispose(),t.remove(zt),zt=null);for(let G of a)G.mat.dispose()}return{add:m,finalize:b,setSong:I,setInfo:E,setLine:ut,setSeat:Tt,setLevel:pt,level:ot,setChartMode:Wt,update:Y,render:W,state:rt,dispose:xt,MODE_NAME:aM}}function Ea(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}var uM=new Set(Array.from("\u30FC\uFF0D\u2014\u2015\u301C\uFF5E\u2026\u2025\uFF08\uFF09()\u300C\u300D\u300E\u300F\u3010\u3011[]\u3008\u3009<>-~=\uFF1D")),fM=new Set(Array.from("\u3001\u3002\uFF0C\uFF0E,."));function pm(i,t,e){let n=t?600:1600,s=Math.round(n/i),r=null,o=null,a=null,l={tex:{value:e},g:{value:new je(1,1,0,0)},n:{value:new je(0,0,0,0)},s:{value:new H(n,s,t?1:0)},t:{value:new je(99,4,0,0)}};function c(){a||([r,o]=Ea(n,s),a=new cn(r),a.anisotropy=4,l.tex.value=a)}function h(d){let p=d.trim().split(/\s+/).filter(Boolean),y=Array.from(p.join("")),x=y.length;if(t){if(p.length>=2&&p.length<=4&&Math.max(...p.map(v=>Array.from(v).length))<=11)return p.map(v=>Array.from(v));let S=x<=7?1:x<=16?2:x<=27?3:4,g=Math.ceil(x/S),_=[];for(let v=0;v<x;v+=g)_.push(y.slice(v,v+g));return _}if(x<=12||p.length<2&&x<=16)return[y];let m=Math.ceil(x/2),b=0,w=1e9;for(let S=0;S<p.length-1;S++)b+=Array.from(p[S]).length,Math.abs(b-x/2)<w&&(w=Math.abs(b-x/2),m=b);return w>x*.25&&(m=Math.ceil(x/2)),[y.slice(0,m),y.slice(m)]}function f(d,p,y){c(),o.clearRect(0,0,n,s);let x=h(d).slice(0,4),m=x.reduce((_,v)=>_+v.length,0),b=Math.max(1,...x.map(_=>_.length)),w,S,g;if(t?(w=Math.min(s*.8/b,n*.9/(x.length*1.16),n*.42),S=w*1.16,g=s*.06):(w=Math.min(s*.66/x.length/1.1,n*.94/b),S=w*1.1,g=Math.max(s*.04,(s*.8-x.length*S)/2+(S-w)/2)),o.textAlign="center",o.textBaseline="middle",o.font=`800 ${Math.round(w*.86)}px ${or}`,o.fillStyle="#fff",x.forEach((_,v)=>_.forEach((M,I)=>{let E,N;t?(E=n/2+(x.length-1)/2*S-v*S,N=g+(I+.5)*w):(E=(n-_.length*w)/2+(I+.5)*w,N=g+v*S+w/2),o.save(),o.translate(E,N),t&&uM.has(M)&&o.rotate(Math.PI/2),t&&fM.has(M)&&o.translate(w*.3,-w*.3),o.fillText(M,0,w*.04),o.restore()})),p){let _=Math.round(t?n*.06:s*.11);for(;o.font=`700 ${_}px ${or}`,!(o.measureText(p).width<=n*.92||_<=14);)_-=2;o.fillStyle="rgba(226,232,240,.92)",o.fillText(p,n/2,t?s*.93:s*.91,n*.94)}l.g.value.set(w,S,g,x.length),l.n.value.set(x[0]?x[0].length:0,x[1]?x[1].length:0,x[2]?x[2].length:0,x[3]?x[3].length:0),l.t.value.z=y,l.t.value.w=m,a.needsUpdate=!0}function u(){a&&(a.dispose(),a=null)}return{u:l,draw:f,dispose:u}}function dM(i){let n=null,s=null,r=null;function o(l,c){r||([n,s]=Ea(1024,256),r=new cn(n),i&&i(r)),s.clearRect(0,0,1024,256),s.textAlign="center",s.textBaseline="middle";let h=150;for(;s.font=`900 ${h}px ${or}`,!(s.measureText(l).width<=1024*.94||h<=40);)h-=6;s.lineJoin="round",s.shadowColor="rgba(0,0,0,.9)",s.shadowBlur=18,s.lineWidth=h*.09,s.strokeStyle="rgba(2,3,8,.8)",s.strokeText(l,1024/2,256*.62),s.fillStyle="#fff",s.fillText(l,1024/2,256*.62),c&&(s.font=`800 46px ${or}`,s.fillStyle="#ffe08a",s.fillText(c,1024/2,256*.15)),s.shadowBlur=0,r.needsUpdate=!0}function a(){r&&(r.dispose(),r=null)}return{tex:r,draw:o,dispose:a}}function pM(i){let n=null,s=null,r=null;function o(l,c){r||([n,s]=Ea(640,200),r=new cn(n),r.colorSpace=Ze,i&&i(r)),s.clearRect(0,0,640,200),s.fillStyle="rgba(255,196,64,.95)";let h=40;s.beginPath(),s.moveTo(h,8),s.arcTo(632,8,632,192,h),s.arcTo(632,192,8,192,h),s.arcTo(8,192,8,8,h),s.arcTo(8,8,632,8,h),s.fill(),s.fillStyle="#1a1200",s.textAlign="center",s.textBaseline="middle",s.font=`900 78px ${or}`,s.fillText(l||"YOU",640/2,c?200*.38:200/2,640*.9),c&&(s.font=`700 44px ${or}`,s.fillText(c,640/2,200*.74,640*.9)),r.needsUpdate=!0}function a(){r&&(r.dispose(),r=null)}return{draw:o,ready:()=>!!r,asp:640/200,dispose:a}}function mM(){let[t,e]=Ea(768,128);e.textAlign="center",e.textBaseline="middle";let n=(r,o,a=78)=>{e.font=`${a}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`,e.fillText(r,o*128+128/2,128/2+4)};n("\u{1F4E3}",0),n("\u{1F44F}",1),n("\u{1F44F}",2,64),e.font=`900 30px ${or}`,e.fillStyle="#fff",e.fillText("2\xB74",256+128/2,128*.86),e.strokeStyle="#fff",e.lineWidth=13,e.lineCap="round",e.lineJoin="round";for(let r of[12,-18])e.beginPath(),e.moveTo(416,128/2+r+14),e.lineTo(448,128/2+r-14),e.lineTo(480,128/2+r+14),e.stroke();e.save(),e.translate(512+128/2,128/2+6),e.rotate(-.5),e.fillStyle="#fff",e.fillRect(-9,-44,18,62),e.fillStyle="#9aa3b2",e.fillRect(-11,18,22,26),e.restore(),e.lineWidth=7,e.beginPath(),e.arc(512+128/2,128*.95,52,Math.PI*1.2,Math.PI*1.8),e.stroke(),n("\u{1F64C}",5);let s=new cn(t);return s.colorSpace=Ze,s}function gM(){let[i,t]=Ea(128,128),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,220,140,.95)"),e.addColorStop(.5,"rgba(255,170,60,.35)"),e.addColorStop(1,"rgba(255,140,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new cn(i);return n.colorSpace=Ze,n}var xM=`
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
  uniform vec4 uNotes[${eh}]; uniform float uNoteN, uSpan, uBeatX, uBeatP; uniform sampler2D uIcons;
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
    for (int i = 0; i < ${eh}; i++) {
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
  }`;var _M=()=>{};function gm(i,t){let e=typeof t=="number"?Array.from({length:t},()=>({x:0,y:0,z:0,sx:1,sy:1})):t,n=e.length,s=new Ne(1,1);s.translate(0,.5,0);let r=new Float32Array(n);for(let u=0;u<n;u++)r[u]=u;s.setAttribute("aSeed",new Qe(r,1));let o=new Fe({uniforms:{...i},transparent:!0,depthWrite:!1,blending:tn,side:Xe,vertexShader:`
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
      }`}),a=new bn(s,o,Math.max(1,n));a.count=n;let l=new Pe,c=new H,h=new Sn,f=new H;for(let u=0;u<n;u++){let d=e[u];l.compose(c.set(d.x,d.y,d.z),h,f.set(d.sx,d.sy,1)),a.setMatrixAt(u,l)}return a.instanceMatrix.needsUpdate=!0,a.renderOrder=3,a.frustumCulled=!1,a.raycast=_M,a}function xm(i,t){let e=t>=0&&t<2.4?Math.min(1,t*6)*(1-Math.min(1,Math.max(0,(t-1)/1.3))):0;return i.uFireT.value=t,i.uFireK.value=e,t>=0&&t<2.4}var yM={truss:24,mh:30,up:22,follow:40},MM={truss:.3,mh:.4,up:.24,follow:.32},SM={truss:[.1,2.2],mh:[.04,.55],up:[.05,.9],follow:[.12,1.3]},bM={truss:.55,mh:.6,up:.4},wM=new Yt("#fff3df"),TM=new Yt("#eef2ff"),vm=()=>{};function _m(i,t,e,{scale:n=1}={}){let s=Object.fromEntries(Object.entries(yM).map(([R,ht])=>[R,ht*n])),r=[],o=[];for(let R of["truss","mh","up","follow"]){let ht=e[R]||0;for(let ut=0;ut<ht;ut++){let J=r.length,et=R!=="follow"?o.length:-1;et>=0&&o.push(J),r.push({position:new H,userData:{kind:R,i:ut,n:ht,side:ut%2?1:-1,ph:ut*1.7,col:ut%3,idx:J,lensIdx:et}})}}let a=r.length,l=o.length,c=new hn(1,1,1,28,1,!0);c.translate(0,-.5,0);let h=new Float32Array(a*4),f=new Float32Array(a*3),u=new Float32Array(a*2);for(let R=0;R<a;R++){let{kind:ht}=r[R].userData,[ut,J]=SM[ht];h[R*4]=ut,h[R*4+1]=J*n,h[R*4+2]=s[ht],h[R*4+3]=MM[ht],u[R*2]=s[ht],u[R*2+1]=.5}let d=new Qe(f,3),p=new Qe(u,2);c.setAttribute("aGeom",new Qe(h,4)),c.setAttribute("aCol",d),c.setAttribute("aDyn",p);let y=new Fe({uniforms:{...t},transparent:!0,depthWrite:!1,blending:tn,side:Xe,vertexShader:`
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
      }`}),x=new bn(c,y,Math.max(1,a));x.count=a,x.frustumCulled=!1,x.raycast=vm,a>0&&i.add(x);let m=new Ne(1,1),b=new Float32Array(Math.max(1,l)*3),w=new Float32Array(Math.max(1,l)),S=new Qe(b,3),g=new Qe(w,1);m.setAttribute("aCol",S),m.setAttribute("aI",g);let _=new Fe({transparent:!0,depthWrite:!1,blending:tn,vertexShader:`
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
      }`}),v=new bn(m,_,Math.max(1,l));v.count=l,v.renderOrder=3,v.frustumCulled=!1,v.raycast=vm,l>0&&i.add(v);let M=new H,I=new H,E=new Pe,N=new Sn,O=new H(1,1,1),Z=new Yt;function D(){let R=Math.sqrt(n);for(let ht=0;ht<l;ht++){let ut=r[o[ht]],{kind:J}=ut.userData,et=bM[J]*R;M.copy(ut.position).add(I.set(0,J==="truss"?-.3:0,.3)),E.compose(M,N,I.set(et,et,et)),v.setMatrixAt(ht,E)}l>0&&(v.instanceMatrix.needsUpdate=!0)}function X(R){for(let ht=0;ht<a;ht++){let{kind:ut,i:J,col:et,lensIdx:at}=r[ht].userData;ut==="follow"?Z.copy(wM):ut==="mh"&&J%3!==1?Z.copy(TM):Z.set(R[et%R.length]),f[ht*3]=Z.r,f[ht*3+1]=Z.g,f[ht*3+2]=Z.b,at>=0&&(b[at*3]=Z.r,b[at*3+1]=Z.g,b[at*3+2]=Z.b)}d.needsUpdate=!0,l>0&&(S.needsUpdate=!0)}let B=new H,j=new Sn,gt=new H(0,-1,0),st=new H;function k(R,{floorY:ht,follow:ut,fk:J=0}){for(let et=0;et<a;et++){let at=r[et],{kind:It,side:Q,ph:Lt,i:Ht,n:wt,lensIdx:Zt}=at.userData,Xt=s[It],Ut=.5;if(It==="truss"){let Kt=Q*(.15+.25*Math.sin(R.t*.31+Lt))+Math.sin(R.swing*Math.PI*.5+Lt)*.06,ae=.35+.35*(.5+.5*Math.sin(R.t*.23+Lt*1.3))+R.raise*.2;B.set(Math.sin(Kt)*Math.sin(ae),-Math.cos(ae),Math.cos(Kt)*Math.sin(ae)).normalize(),Xt=Math.min(1.4,(at.position.y-ht)/-B.y/s.truss)*s.truss,Ut=.55+R.hit*.6+R.raise*.5}else if(It==="mh"){let Kt=(Ht-(wt-1)/2)/((wt-1)/2),ae=Ht%2?1:-1,_e=.5+.5*Math.sin(R.t*.45+Math.floor(Ht/2)*.7),Qt=ae*(.16+.34*_e)+Kt*.12+Math.sin(R.swing*Math.PI+Ht)*.04,ue=.08+.14*(.5+.5*Math.sin(R.t*.3+Lt))+R.raise*.45;B.set(Math.sin(Qt),Math.cos(Qt)*Math.cos(ue),Math.sin(ue)).normalize(),Ut=.35+R.hit*1+R.raise*.45+J*.3}else if(It==="up"){let ae=(Ht-(wt-1)/2)/((wt-1)/2)*(.32+.18*Math.sin(R.t*.4))+Math.sin(R.swing*Math.PI+Ht*.4)*.1,_e=.12+R.raise*.4+.06*Math.sin(R.t*.5+Lt);B.set(Math.sin(ae),Math.cos(ae)*Math.cos(_e),Math.sin(_e)).normalize(),Ut=.45+R.hit*.9+R.raise*.4}else ut(at,R,st),B.subVectors(st,at.position),Xt=B.length(),B.normalize(),Ut=.7+R.raise*.3;j.setFromUnitVectors(gt,B),E.compose(at.position,j,O),x.setMatrixAt(et,E),u[et*2]=Xt,u[et*2+1]=Ut,Zt>=0&&(w[Zt]=Ut*(.3+.7*Math.max(0,B.z)))}x.instanceMatrix.needsUpdate=!0,p.needsUpdate=!0,l>0&&(g.needsUpdate=!0)}return{beams:r,beamMesh:x,lensMesh:v,placeLenses:D,setColors:X,update:k}}var ym=()=>{},AM=`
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
  }`;function PM({venue:i,seats:t=[],front:e,zBack:n}){let s=i&&i.floor&&i.floor.w?i.floor.w/2:48,r=i&&i.floor&&i.floor.d?i.floor.d/2:Math.abs(n||90),o=Math.max(0,r-s),a=1/0,l=0,c=!1;for(let S=0;S<t.length;S++){let g=t[S];if(g.kind!=="floor")continue;c=!0,g.z<a&&(a=g.z);let _=Math.max(-o,Math.min(o,g.z)),v=Math.hypot(g.x,g.z-_);v>l&&(l=v)}c||(l=s*.84,a=e+5);let h=Math.min(s-1.5,Math.max(l+1.5,(l+s)/2)),f=Math.min(a-2.2,(e+a)/2),u=Math.max(0,-o-f),d=Math.sqrt(Math.max(1,h*h-u*u)),p=Math.asin(Math.min(.95,u/h)),y=[],x=(S,g,_,v,M,I)=>{for(let E=0;E<I;E++){let N=v+(M-v)*(E/I);y.push([S+Math.cos(N)*_,g+Math.sin(N)*_])}};for(let S=0;S<24;S++)y.push([-d+2*d*S/24,f]);p>.01&&x(0,-o,h,-p,0,10);for(let S=0;S<24;S++)y.push([h,-o+2*o*S/24]);x(0,o,h,0,Math.PI,48);for(let S=0;S<24;S++)y.push([-h,o-2*o*S/24]);p>.01&&x(0,-o,h,Math.PI,Math.PI+p,10);let m=[0];for(let S=0;S<y.length;S++){let g=y[S],_=y[(S+1)%y.length];m.push(m[S]+Math.hypot(_[0]-g[0],_[1]-g[1]))}let b=m[y.length]||1;function w(S){let g=(S%1+1)%1*b,_=0,v=y.length;for(;v-_>1;){let O=_+v>>1;m[O]<=g?_=O:v=O}let M=y[_],I=y[(_+1)%y.length],E=m[_+1]-m[_]||1,N=(g-m[_])/E;return{x:M[0]+(I[0]-M[0])*N,z:M[1]+(I[1]-M[1])*N,yaw:Math.atan2(I[0]-M[0],I[1]-M[1])}}return{rx:h,zFront:f,total:b,at:w}}function IM({venue:i,front:t,zBack:e}){let n=Math.min(48,i.floor.w*.42),s=Math.min(54,(e-t)*.42),r=t+s+8;return{rx:n,rz:s,cz:r,at(o){let a=o*Math.PI*2;return{x:Math.sin(a)*n,y:22+Math.sin(a*2)*1.8,z:r-Math.cos(a)*s}}}}function Mm({scene:i,stage:t,U:e,st:n,mainScreen:s,cagePos:r,front:o,trussY:a,zBack:l,venue:c,seats:h=[],fxCfg:f={},mobile:u=!1,reduce:d=!1,silhouetteTex:p,glowTex:y}){let x=f||{},m=new mn;i.add(m);let b=new ln,w=null,S=0;if(x.splitScreen&&s){let{sc:Lt,pos:Ht}=s,wt=Lt.w/2+.15,Zt=new Dn({color:"#0b101d",roughness:.42,metalness:.55,emissive:"#152544",emissiveIntensity:.5}),Xt=new We({color:"#5fd4ff",transparent:!0,opacity:.8,blending:tn}),Ut=Kt=>{let ae=new mn,_e=new oe(new ke(wt,Lt.h+.2,.14),Zt);ae.add(_e);let Qt=new oe(new Ne(.18,Lt.h),Xt);return Qt.position.set(-Kt*(wt/2-.09),0,.09),ae.add(Qt),ae.position.set(Ht.x+Kt*(wt/2),Ht.y,Ht.z+.12),t.add(ae),{g:ae,side:Kt,x0:Ht.x+Kt*(wt/2),travel:wt+1.4}};w={list:[Ut(-1),Ut(1)],seamMat:Xt,doorMat:Zt}}let g={uWater:{value:0}},_=null,v=!1,M=0,I=0;function E(){if(v||!x.water)return;v=!0;let Lt=new Fe({uniforms:{...e,...g},transparent:!0,depthWrite:!1,blending:tn,side:Xe,vertexShader:AM,fragmentShader:EM}),Ht=new Ne(1,1);Ht.translate(0,.5,0);let wt=u?4:6;_=new bn(Ht,Lt,wt);for(let Zt=0;Zt<wt;Zt++){let Xt=(Zt+.5)/wt-.5;b.position.set(Xt*(n.w*.78),n.h,o-.45),b.rotation.set(0,0,0),b.scale.set(2.8,12.5,1),b.updateMatrix(),_.setMatrixAt(Zt,b.matrix)}_.instanceMatrix.needsUpdate=!0,_.visible=!1,_.frustumCulled=!1,_.raycast=ym,m.add(_)}let N={uI:{value:0}},O=null,Z=[],D=!1;function X(){if(D||!x.lasers)return;D=!0;let Lt=u?12:20,Ht=new hn(.035,.18,140,6,1,!0);Ht.translate(0,-70,0);let wt=new Float32Array(Lt);for(let Xt=0;Xt<Lt;Xt++){let Ut=Xt/(Lt-1)*2-1;wt[Xt]=Xt%2?1:0,Z.push({k:Ut,x:Ut*(n.w*.44),y:a-.2,z:r.z+1.5})}Ht.setAttribute("aAlt",new Qe(wt,1));let Zt=new Fe({uniforms:{...e,...N},transparent:!0,depthWrite:!1,blending:tn,side:Xe,vertexShader:CM,fragmentShader:RM});O=new bn(Ht,Zt,Lt),O.visible=!1,O.frustumCulled=!1,O.raycast=ym,m.add(O)}let B=null,j=!1,gt=!1,st=0,k=null,R=null,ht=null,ut=null,J=x.roam||"";function et(){if(!(j||!J)){if(j=!0,J==="balloon"){B=new mn,R=new Dn({color:"#dbeafe",emissive:"#38c6ff",emissiveIntensity:.7,roughness:.35,metalness:.15,transparent:!0,opacity:.92});let Lt=new oe(new ra(4.2,20,14),R);Lt.position.y=6.2,B.add(Lt),k=new wi(new pi({map:y,color:"#5fd4ff",transparent:!0,opacity:.5,blending:tn,depthWrite:!1})),k.scale.set(14,14,1),k.position.y=6.2,B.add(k);let Ht=new We({color:"#cbd5e1"});for(let[Xt,Ut]of[[-.85,-.85],[.85,-.85],[-.85,.85],[.85,.85]]){let Kt=new oe(new hn(.03,.03,3.2,4),Ht);Kt.position.set(Xt,2.5,Ut),B.add(Kt)}let wt=new oe(new ke(2.1,1.1,2.1),new Dn({color:"#1e293b",emissive:"#1e3a5f",emissiveIntensity:.5,roughness:.5}));wt.position.y=.55,B.add(wt);let Zt=new wi(new pi({map:p,transparent:!0,depthWrite:!1}));Zt.scale.set(1.25,2.1,1),Zt.position.set(0,1.55,0),B.add(Zt),B.visible=!1,i.add(B)}else if(J==="cart"){ht=PM({venue:c,seats:h,front:o,zBack:l}),B=new mn,R=new Dn({color:"#172033",emissive:"#38c6ff",emissiveIntensity:.55,roughness:.4,metalness:.5});let Lt=new oe(new ke(2.2,1.4,3.4),R);Lt.position.y=.7,B.add(Lt);let Ht=new oe(new ke(2.35,.16,3.55),new We({color:"#7dd3fc"}));Ht.position.y=1.42,B.add(Ht),k=new wi(new pi({map:y,color:"#5fd4ff",transparent:!0,opacity:.45,blending:tn,depthWrite:!1})),k.scale.set(8,8,1),k.position.y=2.4,B.add(k);let wt=new wi(new pi({map:p,transparent:!0,depthWrite:!1}));wt.scale.set(1.25,2.1,1),wt.position.set(0,2.45,0),B.add(wt),B.visible=!1,i.add(B)}}}function at(Lt){if(B){if(J==="balloon"){ut=ut||IM({venue:c,front:o,zBack:l});let Ht=ut.at(Lt);B.position.set(Ht.x,Ht.y,Ht.z)}else if(J==="cart"&&ht){let Ht=ht.at(Lt);B.position.set(Ht.x,.05,Ht.z),B.rotation.y=Ht.yaw}}}function It(Lt){return J?(gt=!!Lt,gt&&(et(),at(st)),gt):!1}function Q(Lt,Ht,wt,Zt){if(w){S+=((Ht?1:0)-S)*Math.min(1,Lt*(d?40:1.8));let Kt=S<.5?2*S*S:1-Math.pow(-2*S+2,2)/2;w.list.forEach(ae=>{ae.g.position.x=ae.x0+ae.side*ae.travel*Kt,ae.g.visible=S<.995}),w.seamMat.color.copy(e.uC1.value),w.seamMat.opacity=(1-Kt)*(.45+.45*(1-Zt))}let Xt=Ht||Zt<.98;if(x.water&&(Xt||M>.02)){E(),Xt&&e.uFireK.value>.1&&(I=Math.max(I,2.4)),I>0&&(I=Math.max(0,I-Lt));let Ut=Xt&&wt?Math.max(e.uFireK.value,I>0?Math.min(1,I*.8):0,wt.raise>.65?(wt.raise-.55)*1.6:0):0;M+=(Ut-M)*Math.min(1,Lt*(Ut>M?7:2.6)),g.uWater.value=M,_&&(_.visible=M>.02)}if(x.lasers&&(Xt||D)){Xt&&X();let Ut=Xt&&wt,Kt=wt&&wt.t||0,ae=wt&&wt.hit||0,_e=wt&&wt.raise||0,Qt=e.uFireK.value,ue=Ut?gn.clamp(.16+ae*.34+_e*.36+Qt*.45,0,.95):0;if(O&&(O.visible=ue>.04,N.uI.value=ue,O.visible)){b.scale.set(1,1,1);for(let ce=0;ce<Z.length;ce++){let ye=Z[ce],Ce=d?0:Math.sin(Kt*.9+ye.k*2.2)*.28,Ae=-Math.PI*.68-Math.cos(Kt*.55+Math.abs(ye.k)*1.6)*.16;b.position.set(ye.x,ye.y,ye.z),b.rotation.set(Ae,ye.k*.55+Ce,ye.k*.38),b.updateMatrix(),O.setMatrixAt(ce,b.matrix)}O.instanceMatrix.needsUpdate=!0}}if(J&&(gt||j)){let Ut=gt&&Xt;if(Ut&&et(),B&&(B.visible=Ut,Ut)){d||(st=(st+Lt/46)%1),at(st);let Kt=e.uC1.value;R&&R.emissive.copy(Kt),k&&k.material.color.copy(Kt)}}}return{update:Q,setRoam:It,triggerWater(){x.water&&(E(),I=2.4)},isRoam:()=>gt&&!!J,roamKind:()=>J,state:()=>({doors:w?+S.toFixed(2):null,water:x.water?+M.toFixed(2):null,lasers:O&&O.visible?Z.length:0,roam:gt&&J?J:null})}}var LM=`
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
  }`;function Sm({scene:i,camera:t,U:e,st:n,front:s,trussY:r,zBack:o,venue:a,mobile:l=!1,reduce:c=!1,glowTex:h}){let f=l?180:380,u=l?140:280,d=!1,p=null,y=null,x=null,m=[],b=null,w=null,S=null,g=null,_=null,v=null,M=null,I=l?1:2,E=99,N=0,O=-99,Z=new Yt,D=new Yt("#ffffff");function X(){d&&(p.visible=!c&&I>=1,y.setDrawRange(0,I>=2?f:Math.round(f*.55)),m[0].visible=I>=1,m[1].visible=I>=2,b.instanceCount=I>=2?u:Math.round(u*.6))}function B(){if(d)return;d=!0;let k=new mn;i.add(k);let R=a.floor.w,ht=Math.min(95,Math.abs(o-s)+18),ut=Math.max(16,r+4);y=new dn;let J=new Float32Array(f*3),et=new Float32Array(f*3),at=1337,It=()=>(at=at*16807%2147483647)/2147483647;for(let zt=0;zt<f;zt++)J[zt*3]=(It()-.5)*R*1.15,J[zt*3+1]=It()*ut,J[zt*3+2]=s-6+It()*ht,et[zt*3]=It(),et[zt*3+1]=It(),et[zt*3+2]=It();y.setAttribute("position",new Cn(J,3)),y.setAttribute("aSeed",new Cn(et,3)),x={uPR:{value:1},uSpan:{value:[R,ut]}};let Q=new Fe({uniforms:{...e,...x},transparent:!0,depthWrite:!1,blending:tn,vertexShader:LM,fragmentShader:DM});p=new Qs(y,Q),p.frustumCulled=!1,p.layers.set(2),k.add(p);let Lt=Math.min(R*.95,n.w*1.85),Ht=Math.min(36,Math.max(20,ht*.42)),wt=new Ne(Lt,Ht);for(let zt=0;zt<2;zt++){let Ot=new Fe({uniforms:{...e,uLayer:{value:zt}},transparent:!0,depthWrite:!1,blending:tn,side:Xe,vertexShader:NM,fragmentShader:UM}),Tt=new oe(wt,Ot);Tt.rotation.x=-Math.PI/2,Tt.position.set(0,n.h+.35+zt*1.75,s+Ht*.32-4),Tt.layers.set(2),k.add(Tt),m.push(Tt)}let Zt=new Ne(1,1);b=new Ti,b.index=Zt.index,b.attributes.position=Zt.attributes.position;let Xt=new Float32Array(u*3),Ut=new Float32Array(u*3),Kt=new Float32Array(u*4);for(let zt=0;zt<u;zt++){let Ot=zt%4-1.5;Xt[zt*3]=Ot*(n.w*.24)+(It()-.5)*1.4,Xt[zt*3+1]=n.h+.3,Xt[zt*3+2]=s-.3,Ut[zt*3]=Ot*3.8+(It()-.5)*14,Ut[zt*3+1]=14+It()*13,Ut[zt*3+2]=9+It()*24,Kt[zt*4]=It()*Math.PI*2,Kt[zt*4+1]=3.2+It()*5.5,Kt[zt*4+2]=It(),Kt[zt*4+3]=It()*.28}b.setAttribute("aOrigin",new Qe(Xt,3)),b.setAttribute("aVel",new Qe(Ut,3)),b.setAttribute("aMisc",new Qe(Kt,4)),b.instanceCount=u,w={uAge:{value:99}};let ae=new Fe({uniforms:{...e,...w},transparent:!0,depthWrite:!1,side:Xe,vertexShader:FM,fragmentShader:OM});S=new oe(b,ae),S.frustumCulled=!1,S.visible=!1,k.add(S);let _e=l?6:8,Qt=new Ne(2,2),ue=new Ti;ue.index=Qt.index,ue.attributes.position=Qt.attributes.position,ue.attributes.uv=Qt.attributes.uv;let ce=new Float32Array(_e*3),ye=new Float32Array(_e);for(let zt=0;zt<_e;zt++){let Ot=(zt+.5)/_e-.5;ce[zt*3]=Ot*(n.w*.88),ce[zt*3+1]=r-.45,ce[zt*3+2]=s-1.2,ye[zt]=zt*1.15}ue.setAttribute("aPos",new Qe(ce,3)),ue.setAttribute("aPhase",new Qe(ye,1)),ue.instanceCount=_e;let Ce=new Fe({uniforms:{...e,uSize:{value:Math.max(2,Math.min(3.6,n.w*.075))}},transparent:!0,depthWrite:!1,blending:tn,vertexShader:BM,fragmentShader:zM});g=new oe(ue,Ce),g.frustumCulled=!1,g.renderOrder=4,g.layers.set(2),k.add(g),_=new mn,_.visible=!1,_.layers.set(2);let Ae=new oe(new hn(.017,.015,.13,10),new Dn({color:"#151926",roughness:.55,metalness:.35}));Ae.position.y=.065;let q=new oe(new hn(.021,.018,.024,10),new Dn({color:"#94a3b8",roughness:.3,metalness:.8}));q.position.y=.135,v=new We({color:"#02b4f5",toneMapped:!1});let Se=new oe(new hn(.019,.018,.22,12),v);Se.position.y=.255,M=new We({map:h,color:"#02b4f5",transparent:!0,opacity:.52,blending:tn,depthWrite:!1,side:Xe});let Me=new oe(new Ne(.32,.44),M);Me.position.set(0,.255,-.01),_.add(Ae,q,Se,Me),_.traverse(zt=>{zt.layers.set(2),zt.renderOrder=8}),t.add(_),t.parent||i.add(t),X()}function j(){c||(B(),E=0,w.uAge.value=0,S.visible=!0)}function gt(){N=Math.min(1,N+.85)}function st(k,R,ht,{house:ut,mode:J,cmp:et,pr:at}){let It=R&&ut<.92;if(!d){if(!It&&E>=11)return;B()}x.uPR.value=at||1,N=Math.max(0,N-k*3.4),E<11?(E+=k,w.uAge.value=E,S.visible=E<10.6):S.visible=!1,g.visible=It&&!c,I>=1&&(m[0].visible=It,m[1].visible=It&&I>=2),p.visible=It&&!c&&I>=1,It&&ht&&(ht.fire||ht.raise>.88&&ht.hit>.72)&&(ht.t-O>15||E>10.5)&&(O=ht.t,j());let Q=It&&J==="seat"&&!et;if(_.visible=Q,Q&&ht){let Lt=c?0:Math.sin(ht.swing*Math.PI),Ht=ht.hit||0,wt=ht.raise||0,Zt=N*.11+wt*.04;_.position.set(.24-Lt*.018,-.34+Math.abs(Lt)*.038+Ht*.016+Zt,-.52),_.rotation.set(.18-Lt*.34-N*.45-wt*.14,-.14,.24-Lt*.18),Z.copy(e.uC1.value),v.color.copy(Z).lerp(D,.22+Ht*.25+N*.3),M.color.copy(Z),M.opacity=.42+Ht*.24+wt*.16+N*.28}}return{update:st,launchConfetti:j,pump:gt,setTier(k){I=Math.max(0,Math.min(2,k)),X()},state(){return{tier:I,confetti:d?S.visible:!1,blinders:d?g.visible:!1,penlight:d?_.visible:!1,haze:d?m.filter(k=>k.visible).length:0}}}}var of=new Ne(1,1);function af(i,t){let e=new Ti;return e.index=of.index,e.setAttribute("position",of.getAttribute("position")),e.setAttribute("uv",of.getAttribute("uv")),e.instanceCount=0,Object.entries(i).forEach(([n,s])=>e.setAttribute(n,new Qe(new Float32Array(t*s),s))),e}var bm=`
  uniform vec3 uPal[8];
  uniform float uNCol, uColIdx, uSwing, uJump, uClap, uClapPulse, uStand;
  vec3 palAt(float i) {
    int k = int(mod(i + .5, uNCol));
    vec3 c = uPal[0];
    for (int j = 1; j < 8; j++) if (j == k) c = uPal[j];
    return c;
  }
  float bounce(float ph) { return uJump * abs(sin((uSwing + ph * .12) * 3.14159265)); }
`,wm=`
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
`;function Tm(i,{billboard:t=!1,base:e=[.012,.014,.022],lit:n=null}={}){let s=o=>`vec3(${o.map(a=>a.toFixed(3)).join(", ")})`,r=t?`
        vec2 o = vec2(position.x * .62, position.y * .78 + .39) * aSeed.w;
        vec3 b = aBase + vec3(0.0, headTop() - .69 * aSeed.w, 0.0);
        vec3 w = b + billR(b) * o.x + vec3(0.0, o.y, 0.0);`:`
        vec3 w = aBase + vec3(position.x * .62, position.y * .78 + .39, 0.0) * aSeed.w;`;return new Fe({uniforms:i,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      varying vec2 vP; varying float vD; varying vec3 vCol; varying float vSeed; varying float vLit;
      ${bm}
      ${t?wm:""}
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
      }`})}function Am(i,{billboard:t=!1,near:e=[9,16]}={}){let n=t?`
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
      ${bm}
      ${t?wm:""}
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
      }`})}function eo(i,t,e){let n=i.shell.roof;if(n.open||n.profile==="flat")return n.y0;let s=i.shell.plan&&i.shell.plan.center||[0,0],r=t-s[0],o=e-s[1],a=r*r+o*o;if(n.profile==="cap"){let l=n.y0-n.edgeY;if(l>0&&n.edgeR>0){let c=(n.edgeR*n.edgeR+l*l)/(2*l);return n.y0-c+Math.sqrt(Math.max(0,c*c-Math.min(a,c*c)))}}return n.y0+(n.k||0)*a}var Em=(i,t)=>i*65536+t;function nh(){let i=new Map;return{add(t,e,n){let s=Em(Math.floor(t/4),Math.floor(e/4)),r=i.get(s);r?r.push(n):i.set(s,[n])},near(t,e,n,s){let r=Math.floor((t-n)/4),o=Math.floor((t+n)/4),a=Math.floor((e-n)/4),l=Math.floor((e+n)/4);for(let c=r;c<=o;c++)for(let h=a;h<=l;h++){let f=i.get(Em(c,h));if(f){for(let u=0;u<f.length;u++)if(s(f[u]))return!0}}return!1}}}var Cm=i=>`${i.block}|${i.yaw.toFixed(2)}`;function ih(i){let t=nh(),e=new Map;for(let g=0;g<i.length;g++){let _=i[g];if(t.add(_.x,_.z,_),_.kind==="floor")continue;let v=Cm(_),M=e.get(v);M||e.set(v,M=new Map);let I=M.get(_.row);I||M.set(_.row,I={block:_.block,row:_.row,y:_.y,yaw:_.yaw,ax:Math.cos(_.yaw),az:-Math.sin(_.yaw),nx:Math.sin(_.yaw),nz:Math.cos(_.yaw),t0:1/0,t1:-1/0,v:0,n:0});let E=_.x*I.ax+_.z*I.az;E<I.t0&&(I.t0=E),E>I.t1&&(I.t1=E),I.v+=_.x*I.nx+_.z*I.nz,I.n++}let n=[],s=[];for(let[g,_]of e){let v=[..._.values()].sort((I,E)=>I.y-E.y),M={key:g,rows:v};v.forEach((I,E)=>{I.v/=I.n,I.i=E,I.part=M,I.link=[null,null],I.grounded=!1,s.push(I)}),n.push(M)}let r=new Map;for(let g of s){let _=`${g.yaw.toFixed(2)}|${g.y.toFixed(1)}`,v=r.get(_);v?v.push(g):r.set(_,[g])}for(let g of s)g.inside=r.get(`${g.yaw.toFixed(2)}|${g.y.toFixed(1)}`).some(_=>_.part!==g.part&&Math.abs(_.v-g.v)<.25&&_.t0<g.t0&&_.t1>g.t1);for(let g of n)g.inside=g.rows.every(_=>_.inside);let o=(g,_,v=0)=>[g.ax*_+g.nx*(g.v+v),g.az*_+g.nz*(g.v+v)];function a(g,_,v,M,I,E){let N=Math.cos(v),O=-Math.sin(v),Z=Math.sin(v),D=Math.cos(v),X=-1/0;return t.near(g,_,Math.hypot(M,I)+.3,B=>{if(B.y>E-.4||B.y<=X)return!1;let j=B.x-g,gt=B.z-_;return Math.abs(j*N+gt*O)<M+.25&&Math.abs(j*Z+gt*D)<I+.25&&(X=B.y),!1}),X}function l(g,_,v,M,I,E,N){let O=Math.cos(v),Z=-Math.sin(v),D=Math.sin(v),X=Math.cos(v);return t.near(g,_,Math.hypot(M,I)+.3,B=>{if(B.y+2.1<=E||B.y>=N)return!1;let j=B.x-g,gt=B.z-_;return Math.abs(j*O+gt*Z)<M+.23&&Math.abs(j*D+gt*X)<I+.2})}let c=nh();for(let g of s){let _=Math.max(1,Math.ceil((g.t1-g.t0)/2));for(let v=0;v<=_;v++){let[M,I]=o(g,g.t0+(g.t1-g.t0)*v/_);c.add(M,I,{x:M,z:I,y:g.y})}}function h(g,_,v,M,I){let E=Math.cos(v),N=-Math.sin(v),O=Math.sin(v),Z=Math.cos(v),D=36,X=8;for(let B=X/2;B<D;B+=X){let j=g-O*B,gt=_-Z*B,st=Math.max(1,Math.ceil(M*2/X));for(let k=0;k<st;k++){let R=-M+(k+.5)*M*2/st;if(c.near(j+E*R,gt+N*R,X/2,ht=>{if(ht.y>I-.4)return!1;let ut=ht.x-g,J=ht.z-_;return Math.abs(ut*E+J*N)<M&&-(ut*O+J*Z)>.3}))return!0}}return!1}let f=g=>g.part.rows[0].y>=9;function u(g,_,v,M,I,E,N,O){if(a(g,_,v,M,I,E)===-1/0&&!h(g,_,v,M+(O?2.5:0),E))return{grounded:!0,h:E+.05};let D=a(g-Math.sin(v)*3,_-Math.cos(v)*3,v,M,I+3,E);return{grounded:!1,h:Math.min(E+.05,D===-1/0?2.2:Math.max(.35,N+.08,Math.min(2.2,E-D-2.1)))}}let d=[nh(),nh()];for(let g of s)g.end=[o(g,g.t0),o(g,g.t1)],d[0].add(g.end[0][0],g.end[0][1],g),d[1].add(g.end[1][0],g.end[1][1],g);function p(g,_){let[v,M]=g.end[_],I=_?1:-1,E=null,N=1/0;return d[1-_].near(v,M,11,O=>{if(O.part===g.part||Math.abs(O.y-g.y)>.36||O.nx*g.nx+O.nz*g.nz<.45)return!1;let Z=O.end[1-_][0]-v,D=O.end[1-_][1]-M,X=Math.hypot(Z,D),B=I*(Z*g.ax+D*g.az),j=Math.abs(Z*g.nx+D*g.nz);if(X>11||B<.25||j>.5+B*.6||X>9&&O.nx*g.nx+O.nz*g.nz>.995)return!1;let gt=X+Math.abs(O.y-g.y)*3;return gt<N&&(N=gt,E=O),!1}),E}let y=[],x=new Map;for(let g of s)x.set(g,p(g,0));for(let g of s){let _=p(g,1);if(!_||x.get(_)!==g)continue;let[v,M]=g.end[1],[I,E]=_.end[0],N=I-v,O=E-M,Z=Math.hypot(N,O),D=Math.atan2(-O,N),X=Math.min(g.y,_.y),B={a:g,b:_,x:(v+I)/2,z:(M+E)/2,yaw:D,ax:Math.cos(D),az:-Math.sin(D),nx:Math.sin(D),nz:Math.cos(D),dist:Z,y:X,grounded:!1,next:null,prev:null};Z>.7&&l(B.x,B.z,D,Z/2-.3,.2,X-.3,X-.01)||(g.link[1]=_.link[0]=B,y.push(B))}for(let g of y){let _=g.a.part.rows[g.a.i+1],v=g.b.part.rows[g.b.i+1],M=_&&_.link[1]||null;M&&M.b.part===g.b.part?(g.next=M,M.prev=g):v&&v.link[0]&&v.link[0].a.part===g.a.part&&(g.next=v.link[0],v.link[0].prev=g)}let m=(g,_)=>g.i===0&&g.y>_.y+.1;for(let g of s)g.open=[0,1].map(_=>{if(g.link[_])return!1;let[v,M]=g.end[_],I=_?1:-1;return!d.some(E=>E.near(v,M,2.2,N=>N.part!==g.part&&Math.abs(N.y-g.y)<=1.2&&!m(N,g)&&N.end.some(O=>{let Z=O[0]-v,D=O[1]-M,X=I*(Z*g.ax+D*g.az);return X>.3&&X<2.05&&Math.abs(Z*g.nx+D*g.nz)<.65})))});function b(g,_){let[v,M]=g.end[_],I=_?1:-1,E=1/0;for(let D of d)D.near(v,M,2.6,X=>{if(X.part===g.part||Math.abs(X.y-g.y)>7||m(X,g))return!1;for(let B of X.end){let j=B[0]-v,gt=B[1]-M,st=I*(j*g.ax+gt*g.az);st>.2&&st<2.6&&Math.abs(j*g.nx+gt*g.nz)<.7&&st<E&&(E=st)}return!1});let N=E<2.6?Math.max(0,E/2+.12-.35):0;if(N<.05)return 0;let[O,Z]=o(g,_?g.hi+N/2:g.lo-N/2);return l(O,Z,g.yaw,N/2,.3,g.y-.35,g.y-.01)?0:N}let w=[],S=(g,_,v,M,I,E,N)=>{let O=.375+I,Z=(.375-I)/2;w.push({x:_+g.nx*Z,y:E-N.h/2,z:v+g.nz*Z,yaw:g.yaw,w:M,h:N.h,d:O,grounded:N.grounded})};for(let g of s){let _=g.part.rows,v=_[g.i-1],M=_[g.i+1];g.lo=g.t0-.35,g.hi=g.t1+.35;let I=M?g.v-M.v:0,E=I>.575+.375-.03&&I<=1.35?I-.375+.03:.575;if(v&&v.v-g.v<1.35)for(let[X,B,j]of[[0,g.t0,v.t0],[1,g.t1,v.t1]]){let gt=X?j-B:B-j;if(gt<.3||gt>4)continue;let st=(B+j)/2+(X?.4:-.4),[k,R]=o(g,st);l(k,R,g.yaw,Math.max(.05,gt/2-.1),.4,g.y-.5,g.y-.01)||l(k,R,g.yaw,gt/2,.25,g.y-.01,g.y+.05)||(X?g.hi=j+.35:g.lo=j-.35)}g.link[0]||(g.lo-=b(g,0)),g.link[1]||(g.hi+=b(g,1));let N=g.hi-g.lo,[O,Z]=o(g,(g.lo+g.hi)/2),D=u(O,Z,g.yaw,N/2,.45,g.y,M?M.y-g.y:0,f(g));g.grounded=D.grounded,g.bottom=g.y-D.h,S(g,O,Z,N,E,g.y,D)}for(let g of y){if(g.dist<.72){g.grounded=g.a.grounded&&g.b.grounded,g.bottom=Math.max(g.a.bottom,g.b.bottom);continue}let _=.575;g.next&&(_=Math.max(_,Math.min(9,-((g.next.x-g.x)*g.nx+(g.next.z-g.z)*g.nz)-.375+.06)));let v=g.dist-.2,M=(.375-_)/2,I=(.375+_)/2;for(;v>.3&&l(g.x+g.nx*M,g.z+g.nz*M,g.yaw,v/2,I-.2,g.y-.35,g.y-.01);)v-=.2;if(v<=.3)continue;let E=u(g.x,g.z,g.yaw,v/2,.45,g.y,g.next?g.next.y-g.y:0,f(g.a));E.grounded&&!(g.a.grounded&&g.b.grounded)&&(E.grounded=!1,E.h=Math.max(.35,g.y-Math.max(g.a.bottom,g.b.bottom))),g.grounded=E.grounded,g.bottom=g.y-E.h,S(g,g.x,g.z,v,_,g.y-.004,E)}return{rows:s,parts:n,links:y,treads:w,at:o,rowOf:new Map(s.map(g=>[`${g.part.key}|${g.row}`,g]))}}function Rm(i){let t=new Map,e=[];for(let n of i){if(n.kind==="floor")continue;let s=`${Cm(n)}|${n.row}`,r=t.get(s);r?r.push(n):t.set(s,[n])}for(let n of t.values()){let s=n[0].yaw,r=Math.cos(s),o=-Math.sin(s),a=1/0,l=-1/0,c=0,h=0;for(let p of n){let y=p.x*r+p.z*o;a=Math.min(a,y),l=Math.max(l,y),c+=p.x,h+=p.z}let f=c/n.length,u=h/n.length,d=(a+l)/2-(f*r+u*o);e.push({x:f+r*d-Math.sin(s)*.1,y:n[0].y-2.2/2,z:u+o*d-Math.cos(s)*.1,yaw:s,w:l-a+.7,h:2.2,d:.95})}return e}var io=[0,23.5],sh=4,lf=()=>{};function VM(i){let t=i.pts,e=t.length,n=i.step,s=[];for(let r=0;r<e;r++){let o=t[Math.max(0,r-1)],a=t[Math.min(e-1,r+1)],l=a[0]-o[0],c=a[1]-o[1],h=Math.hypot(l,c)||1;l/=h,c/=h;let f=-c,u=l;f*(io[0]-t[r][0])+u*(io[1]-t[r][1])<0&&(f=-f,u=-u),s.push([f,u])}return{len:i.len,pose(r,o){let a=Math.max(0,Math.min(i.len,r)),l=Math.min(e-1.000001,a/n),c=Math.floor(l),h=l-c,f=t[c],u=t[Math.min(e-1,c+1)],d=s[c],p=s[Math.min(e-1,c+1)],y=d[0]+(p[0]-d[0])*h,x=d[1]+(p[1]-d[1])*h,m=Math.hypot(y,x)||1;return y/=m,x/=m,{x:f[0]+(u[0]-f[0])*h+y*o,z:f[1]+(u[1]-f[1])*h+x*o,nx:y,nz:x,yaw:Math.atan2(y,x)}}}}var rh=[4.89,4.89,6.62,10.29,13.45,16.55,19.62,22.09,23.96,26.15,27.17,28.21,30.1,30.58,31.83,32.7,32.55,32.55,32.55,32.64,32.45,32.35,32.35,32.33,32.4,32.3,32.34,32.38,32.41,32.45,32.45,32.52,32.58,31.9,31.32,30.8,30.41,29.9,29.1,29.4,29.45,29.4,29.22,30.05,30.47,30.88,31.39,32.04,32.57,32.46,32.45,32.44,32.39,32.33,32.28,32.3,32.38,32.38,32.35,32.35,32.42,32.48,32.55,32.55,32.55,32.68,31.72,30.53,29.99,28.07,27.12,26.03,23.8,22,19.38,16.33,13.23,10.03,6.33,4.88];function no(i){let t=Math.max(0,Math.min(rh.length-1.0001,i/4)),e=Math.floor(t),n=t-e;return rh[e]+(rh[e+1]-rh[e])*n}var HM=[[5.3,3.34],[6.46,3.34],[9,5.78],[12.46,8.83],[18.5,10.12],[25.5,11.44],[32.5,12.15]],WM=[[287.22,12.15],[294.5,11.39],[301,10.12],[307.24,8.83],[310.5,5.96],[313.24,3.34],[314.4,3.34]];function Pm(i,t){if(t<=i[0][0])return i[0][1];for(let e=0;e<i.length-1;e++){let[n,s]=i[e],[r,o]=i[e+1];if(t<=r)return s+(t-n)/(r-n)*(o-s)}return i[i.length-1][1]}function XM(i){return i<32.5?Pm(HM,i):i>287.22?Pm(WM,i):12.05}var YM=[[76.17,90.5,6],[90.5,104.4,10],[104.4,116.7,13],[116.7,129.4,15],[129.4,141.8,17],[141.8,178.1,18],[178.1,190.4,17],[190.4,203.1,15],[203.1,215.4,13],[215.4,229.3,10],[229.3,243.78,6]];function qM(i){let t=6;for(let[e,n,s]of YM)if(i>=e&&i<=n){t=s;break}return-27.26+(18-t)*.87-.65}function ZM(i){let t=Math.min(i-4.35,230.84-i);return t<12.8?5.8-t/12.8*3.8:t<22?2-(t-12.8)/9.2*2.2:-.25}function KM(i){let t=Math.min(i-37.95,197.57-i);return t<8.2?-8.2-t/8.2*4.6:-12.85}var Im=[24.62,28.51,31.61,33.88,37,42.78,45.32,47.84,53.84,56.34,62.03,65.48,67.92,70.87,75.22,77.37,242.29,244.42,248.83,251.78,254.21,257.59,263.35,265.86,271.84,274.4,276.94,282.68,285.85,288.11,291.93],$M=[53.35,60.45,67.55,74.65,81.75,88.85,95.95,103.05,110.15,117.25,124.35,131.45,138.55,145.65,152.75,159.85,166.95,174.05,181.15],JM=[53.6,61,68.1,75.7,82.2,89.4,96.6,103.4,110.7,117.2,123.7,131,138.1,145.4,152.4,159.4,165.9,173.3,180.9];function jM(i){let t={};for(let[k,R]of Object.entries(i.frames||{}))t[k]=VM(R);if(!t.IN2||!t.IN||!t.OUT||!t.OUTB||!t.C201||!t.C225)return null;let e=new ln;e.rotation.order="YXZ";let n=(k,R,ht,ut,J,et,at,It,Q=0)=>{e.position.set(R,ht,ut),e.rotation.set(Q,J,0),e.scale.set(et,at,It),e.updateMatrix(),k.push(e.matrix.clone())},s=[],r=[],o=[],a=[],l=[],c=[],h=[],f=[],u=[],d=[],p=[],y=[],x=[],m=[],b=[],w=(k,R,ht,ut,J)=>{let et=new Yt(J),at=x.length/3;for(let It of[k,R,ht,ut])x.push(It[0],It[1],It[2]),m.push(et.r,et.g,et.b);b.push(at,at+1,at+2,at,at+2,at+3)};function S({frame:k,u0:R,u1:ht,vFrontFn:ut,vBackFn:J,yOfV:et,ground:at,soffitThick:It=.85,rearTopY:Q,step:Lt=2,topCol:Ht="#5a5e66",wallCol:wt="#4a4e57",fasciaCol:Zt="#7d828c"}){let Xt=Math.max(2,Math.ceil((ht-R)/Lt)),Ut=[];for(let _e=0;_e<=Xt;_e++){let Qt=R+(ht-R)*_e/Xt,ue=ut(Qt),ce=J(Qt);if(ue<=ce+.3){Ut.push(null);continue}let ye=k.pose(Qt,ue),Ce=k.pose(Qt,ce),Ae=et(ue)-.16,q=et(ce)-.16,Se=at?0:Ae-It,Me=at?0:q-It;Ut.push({u:Qt,vf:ue,vb:ce,pf:ye,pb:Ce,yf:Ae,yb:q,yfBot:Se,ybBot:Me,ft:[ye.x,Ae,ye.z],fb:[ye.x,Se,ye.z],bt:[Ce.x,q,Ce.z],bb:[Ce.x,Me,Ce.z],rt:[Ce.x,Math.max(q+1.2,Q||q+2.4),Ce.z]})}for(let _e=0;_e<Ut.length-1;_e++){let Qt=Ut[_e],ue=Ut[_e+1];!Qt||!ue||(w(Qt.ft,ue.ft,ue.bt,Qt.bt,Ht),at||w(Qt.bb,ue.bb,ue.fb,Qt.fb,"#4e535d"),w(Qt.fb,ue.fb,ue.ft,Qt.ft,at?wt:Zt),w(ue.bb,Qt.bb,Qt.rt,ue.rt,wt),Math.abs(ue.vb-Qt.vb)>.6&&w(Qt.bb,ue.bb,ue.rt,Qt.rt,wt))}let Kt=Ut.find(Boolean),ae=Ut.slice().reverse().find(Boolean);Kt&&(w(Kt.fb,Kt.ft,Kt.bt,Kt.bb,wt),w(Kt.bb,Kt.bt,Kt.rt,[Kt.pb.x,Kt.ybBot,Kt.pb.z],wt)),ae&&w(ae.bt,ae.ft,ae.fb,ae.bb,wt)}function g({frame:k,u0:R,u1:ht,vFrontFn:ut,yOfV:J,ledgeH:et=.62,topH:at=1.14,bars:It=4,step:Q=2.6,withLedge:Lt=!0,wallDown:Ht=!1}){let wt=Math.max(1,Math.ceil((ht-R)/Q)),Zt=0;for(let Xt=0;Xt<wt;Xt++){let Ut=R+(ht-R)*Xt/wt,Kt=R+(ht-R)*(Xt+1)/wt,ae=ut(Ut),_e=ut(Kt),Qt=k.pose(Ut,ae),ue=k.pose(Kt,_e),ce=J(ae),ye=J(_e),Ce=ue.x-Qt.x,Ae=ue.z-Qt.z,q=ye-ce,Se=Math.hypot(Ce,Ae);if(Se<.05)continue;let Me=(Qt.x+ue.x)/2,zt=(Qt.z+ue.z)/2,Ot=(ce+ye)/2,Tt=-Ae/Se,Vt=Ce/Se;Tt*Qt.nx+Vt*Qt.nz<0&&(Tt=-Tt,Vt=-Vt);let qt=Math.atan2(Tt,Vt),L=Se+.06,T=Math.hypot(Se,q)+.05;if(Lt)if(Ht){let nt=Ot+et;n(a,Me,nt/2,zt,qt,L,nt,.28),n(o,Me,Ot+et+.04,zt,qt,L,.08,.32)}else n(r,Me,Ot+et/2-.06,zt,qt,L,et+.12,.22),n(o,Me,Ot+et+.03,zt,qt,L,.06,.25);if(It>0){let nt=et+.11;for(let Et=0;Et<It;Et++){let Ct=Ot+nt+Et*(at-nt)/Math.max(1,It-1),kt=Et===It-1?.032:.016;n(h,Me,Ct,zt,qt,T,kt,kt)}}else at>et+.05&&n(h,Me,Ot+at,zt,qt,T,.034,.034);if(Zt+=Se,Xt===0||Xt===wt-1||Zt>=1.8){Zt=0;let nt=Math.max(.14,at-et+.04);n(f,Qt.x,ce+et+nt/2-.02,Qt.z,qt,.038,nt,.038)}}}let _=(k,R,ht,ut,J,et,at,It,Q=4.5)=>{let Lt=Math.max(1,Math.ceil(Math.abs(ut-ht)/Q));for(let Ht=0;Ht<Lt;Ht++){let wt=ht+(ut-ht)*Ht/Lt,Zt=ht+(ut-ht)*(Ht+1)/Lt,Xt=R.pose(wt,J),Ut=R.pose(Zt,J),Kt=R.pose((wt+Zt)/2,J),ae=Math.hypot(Ut.x-Xt.x,Ut.z-Xt.z)+.08;n(k,Kt.x,et,Kt.z,Kt.yaw,ae,at,It)}},v=k=>.12+(Math.max(1,Math.min(38,38-(k-.35)/.855))-1)/37*(6.53-.12),M=k=>k>=79.8&&k<=128||k>=190.9&&k<=239.9?27.6:k>=128&&k<=140.6||k>=178.8&&k<=190.9?16.5:k>140.6&&k<178.8?28.4:no(k);S({frame:t.IN2,u0:6.26,u1:79.8,vFrontFn:no,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2}),S({frame:t.IN2,u0:79.8,u1:128,vFrontFn:()=>27.6,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2.5}),S({frame:t.IN2,u0:128,u1:140.6,vFrontFn:()=>16.5,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2}),S({frame:t.IN2,u0:140.6,u1:178.8,vFrontFn:()=>28.4,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2}),S({frame:t.IN2,u0:178.8,u1:190.9,vFrontFn:()=>16.5,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2}),S({frame:t.IN2,u0:190.9,u1:239.9,vFrontFn:()=>27.6,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2.5}),S({frame:t.IN2,u0:239.9,u1:313.44,vFrontFn:no,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2});let I=k=>{let R=[[0,1.3],[4.37,1.42],[11.06,1.59],[22.09,2.39],[29.7,2.91],[55.13,6.55]];if(k<=0)return R[0][1];for(let ht=0;ht<R.length-1;ht++)if(k<=R[ht+1][0])return R[ht][1]+(k-R[ht][0])/(R[ht+1][0]-R[ht][0])*(R[ht+1][1]-R[ht][1]);return R[R.length-1][1]};for(let k of[1,-1]){let R=[[k*38,29.09],[k*54.91,4.67],[k*72.9,-13.3]],ht=[0,29.7033,55.1308];for(let ut=0;ut<2;ut++){let J=R[ut],et=R[ut+1],at=ht[ut],It=ht[ut+1],Q=10;for(let Lt=0;Lt<Q;Lt++){let Ht=Lt/Q,wt=(Lt+1)/Q,Zt=(Ht+wt)/2,Xt=J[0]+(et[0]-J[0])*Ht,Ut=J[1]+(et[1]-J[1])*Ht,Kt=J[0]+(et[0]-J[0])*wt,ae=J[1]+(et[1]-J[1])*wt,_e=at+(It-at)*Zt,Qt=I(_e),ue=Kt-Xt,ce=ae-Ut,ye=Math.hypot(ue,ce)+.06,Ce=-ce/ye,Ae=ue/ye;Ce*(io[0]-(Xt+Kt)/2)+Ae*(io[1]-(Ut+ae)/2)<0&&(Ce=-Ce,Ae=-Ae);let q=Math.atan2(Ce,Ae),Se=(Xt+Kt)/2,Me=(Ut+ae)/2;n(a,Se,Qt/2,Me,q,ye,Qt,.34),n(o,Se,Qt+.04,Me,q,ye,.08,.38),_e>=20&&(n(h,Se,Qt+.24,Me,q,ye,.045,.045),Lt%2===0&&n(f,Xt,Qt+.14,Ut,q,.036,.22,.036))}}}g({frame:t.IN2,u0:62.1,u1:79.8,vFrontFn:no,yOfV:v,ledgeH:.9,topH:1.08,bars:0,wallDown:!0}),g({frame:t.IN2,u0:79.8,u1:128,vFrontFn:()=>27.6,yOfV:v,ledgeH:.85,topH:1.05,bars:0,wallDown:!0}),g({frame:t.IN2,u0:128,u1:140.6,vFrontFn:()=>16.5,yOfV:v,ledgeH:.9,topH:1.12,bars:0,wallDown:!0}),g({frame:t.IN2,u0:140.6,u1:178.8,vFrontFn:()=>28.4,yOfV:v,ledgeH:.9,topH:1.08,bars:0,wallDown:!0}),g({frame:t.IN2,u0:178.8,u1:190.9,vFrontFn:()=>16.5,yOfV:v,ledgeH:.9,topH:1.12,bars:0,wallDown:!0}),g({frame:t.IN2,u0:190.9,u1:239.9,vFrontFn:()=>27.6,yOfV:v,ledgeH:.85,topH:1.05,bars:0,wallDown:!0}),g({frame:t.IN2,u0:239.9,u1:257.5,vFrontFn:no,yOfV:v,ledgeH:.9,topH:1.08,bars:0,wallDown:!0});let E=k=>11.32+(Math.max(1,Math.min(19,19-(k- -4.005)/.845))-1)/18*(18.35-11.32),N=k=>XM(k)+.3;S({frame:t.IN2,u0:5.31,u1:314.39,vFrontFn:N,vBackFn:()=>-4.65,yOfV:E,ground:!1,soffitThick:.88,rearTopY:20.6,step:2.2}),g({frame:t.IN2,u0:5.31,u1:314.39,vFrontFn:N,yOfV:E,ledgeH:.56,topH:1.08,bars:4,step:2.8});let O=k=>15.62+(Math.max(12,Math.min(15,15-k/.845))-12)/3*(16.79-15.62);S({frame:t.C201,u0:.8,u1:8.9,vFrontFn:()=>3.35,vBackFn:()=>-.55,yOfV:O,ground:!1,soffitThick:.85,rearTopY:18.2,step:2}),g({frame:t.C201,u0:.8,u1:8.9,vFrontFn:()=>3.35,yOfV:O,ledgeH:.56,topH:1.08,bars:4,step:2}),S({frame:t.C225,u0:2.1,u1:10.2,vFrontFn:()=>3.35,vBackFn:()=>-.55,yOfV:O,ground:!1,soffitThick:.85,rearTopY:18.2,step:2}),g({frame:t.C225,u0:2.1,u1:10.2,vFrontFn:()=>3.35,yOfV:O,ledgeH:.56,topH:1.08,bars:4,step:2});let Z=k=>20.64+(Math.max(1,Math.min(8,8-(k- -4.01)/.87))-1)/7*(24.14-20.64);for(let[k,R]of[[61.8,113.4],[206.1,257.6]])S({frame:t.IN,u0:k,u1:R,vFrontFn:()=>3.12,vBackFn:()=>-4.65,yOfV:Z,ground:!1,soffitThick:.6,rearTopY:26.8,step:2.5}),g({frame:t.IN,u0:k,u1:R,vFrontFn:()=>3.12,yOfV:Z,ledgeH:.56,topH:1.08,bars:4,step:2.8});let D=k=>26.84+(Math.max(1,Math.min(7,7-(k- -9.74)/.87))-1)/6*(30.32-26.84);S({frame:t.IN,u0:59.58,u1:259.93,vFrontFn:()=>-3.38,vBackFn:()=>-10.5,yOfV:D,ground:!1,soffitThick:.85,rearTopY:32.8,step:2.5}),g({frame:t.IN,u0:59.58,u1:259.93,vFrontFn:()=>-3.38,yOfV:D,ledgeH:.56,topH:1.08,bars:4,step:2.8});let X=k=>33.11+(Math.max(1,Math.min(18,18-(k- -27.26)/.87))-1)/17*(42.49-33.11);S({frame:t.IN,u0:76.17,u1:243.78,vFrontFn:()=>-11.2,vBackFn:qM,yOfV:X,ground:!1,soffitThick:.9,rearTopY:48,step:2.4}),g({frame:t.IN,u0:76.17,u1:243.78,vFrontFn:()=>-11.2,yOfV:X,ledgeH:.56,topH:1.08,bars:4,step:2.8});let B=k=>2.83+(Math.max(1,Math.min(14,14-(k-.26)/.87))-1)/13*(6.73-2.83);S({frame:t.OUTB,u0:4.35,u1:230.84,vFrontFn:()=>11.75,vBackFn:ZM,yOfV:B,ground:!0,rearTopY:9.6,step:2.5}),g({frame:t.OUTB,u0:4.35,u1:230.84,vFrontFn:()=>11.75,yOfV:B,ledgeH:.9,topH:1.14,bars:0,step:3,wallDown:!0});let j=k=>9.5+(Math.max(1,Math.min(19,19-(k- -12.33)/.87))-1)/18*(18.77-9.5);S({frame:t.OUT,u0:37.95,u1:197.57,vFrontFn:()=>4.05,vBackFn:KM,yOfV:j,ground:!1,soffitThick:.85,rearTopY:24.1,step:2.5}),g({frame:t.OUT,u0:37.95,u1:197.57,vFrontFn:()=>4.05,yOfV:j,ledgeH:.5,topH:1.2,bars:4,step:3});let gt=[4.09,5.36,8.42,11.48,14.54,17.6,20.63];for(let k of[1,-1]){let R=k*72.39,ht=-19.12;n(s,R,10.325,ht,0,.32,20.65,.32);let ut=k>0?Math.PI*.25:-Math.PI*.25,J=R-k*.28,et=ht-.28,at=R-k*.54,It=ht-.54;n(s,at,12.36,It,ut,.06,16.54,.06);for(let Q of gt)n(s,J,Q,et,ut,.72,.08,.06);n(u,J,12.36,et,ut,.68,16.4,.02)}let st=null;for(let k=0;k<Im.length;k++){let R=Im[k],ht=no(R)+.12,ut=t.IN2.pose(R,ht);if(n(l,ut.x,3.02,ut.z,ut.yaw,.075,5.15,.075),k%2===0&&n(l,ut.x+ut.nx*.2,5.15,ut.z+ut.nz*.2,ut.yaw,.22,.58,.2),st&&Math.abs(R-st.u)<12){let J=(ut.x+st.x)/2,et=(ut.z+st.z)/2,at=Math.hypot(ut.x-st.x,ut.z-st.z),It=Math.atan2(ut.nx+st.nx,ut.nz+st.nz);n(l,J,5.58,et,It,at,.03,.03),n(y,J,3.25,et,It,at,4.6,.02)}st={u:R,x:ut.x,z:ut.z,nx:ut.nx,nz:ut.nz}}for(let[k,R]of[[79.8,128],[190.9,239.9]])_(a,t.IN2,k,R,32,.78,1.56,.34,4),_(o,t.IN2,k,R,32,1.58,.08,.38,4),_(l,t.IN2,k,R,29.8,.32,.64,4.2,5);for(let k of[128.05,140.55,178.85,190.85])for(let ht=0;ht<6;ht++){let ut=ht/6,J=(ht+1)/6,et=32.2-(ut+J)/2*15.6,at=1.48+(ut+J)/2*2.15,It=t.IN2.pose(k,et);n(a,It.x,at/2,It.z,It.yaw,.3,at,15.6/6+.08)}_(a,t.IN2,14,306,6.2,10.6,.28,12,5.5);for(let k=16;k<=304;k+=3.6){let R=t.IN2.pose(k,6.4);n(a,R.x,10.22,R.z,R.yaw,.46,.48,10.8)}for(let k=22;k<=298;k+=9.5){let R=t.IN2.pose(k,11.2);n(l,R.x,9.92,R.z,R.yaw,.5,.45,.95)}_(r,t.IN,113.4,206.1,-6.8,21.82,.34,7.1,5),_(r,t.IN,113.4,206.1,-6.8,26.42,.38,7.1,5),_(r,t.IN,113.4,206.1,-3.28,22.34,.68,.22,4.5),_(o,t.IN,113.4,206.1,-3.28,22.72,.08,.26,4.5),_(h,t.IN,113.4,206.1,-3.28,22.98,.05,.05,4.5),_(u,t.IN,113.4,206.1,-7.25,24.15,4.1,.08,4.5),_(l,t.IN,113.4,206.1,-10.3,24.15,4.3,.32,5.5),_(d,t.IN,115,204.5,-5.8,26.18,.12,.38,5);for(let k=0;k<=18;k++){let R=113.4+92.69999999999999*k/18,ht=t.IN.pose(R,-7.25);n(r,ht.x,24.15,ht.z,ht.yaw,.26,4.25,.42);let ut=t.IN.pose(R,-3.28);n(f,ut.x,22.84,ut.z,ut.yaw,.04,.28,.04)}_(r,t.OUT,22,212.5,-12.6,24.12,.72,9.6,6),_(l,t.OUT,38,197.5,-17.4,25.3,12.2,.45,7),_(u,t.OUT,38,197.5,-10,25.8,2.55,.08,6),_(r,t.OUT,37,191,-8.2,29.35,4.25,.65,6),_(o,t.OUT,37,191,-7.85,31.42,.24,.78,6);for(let k of $M){let R=t.OUT.pose(k,-15);n(r,R.x,21.75,R.z,R.yaw,.54,5.2,.54);let ht=t.OUT.pose(k,-12);n(d,ht.x,21.35,ht.z,ht.yaw,1.4,.14,.28)}for(let k of JM){let R=t.OUT.pose(k,-9.4);n(r,R.x,25.85,R.z,R.yaw,.42,2.85,.95)}for(let k of[1,-1]){let R=k*(50.2*Math.PI/180),ht=104.5,ut=io[0]+Math.sin(R)*ht,J=io[1]-Math.cos(R)*ht,et=Math.atan2(-Math.sin(R),Math.cos(R));n(r,ut,18.6,J,et,19.5,17.5,2.2),n(o,ut-Math.sin(R)*1.18,18.35,J+Math.cos(R)*1.18,et,20,.48,.55),n(o,ut-Math.sin(R)*1.18,23.85,J+Math.cos(R)*1.18,et,20,.48,.55),n(l,ut,31.1,J,et,14.2,7.5,1.4);for(let at of[-1,1]){let It=Math.cos(R)*(at*8.4),Q=Math.sin(R)*(at*8.4);n(r,ut+It,31.1,J+Q,et,2.8,7.5,2.2)}}return n(l,-71.39,20.1,-46.25,Math.atan2(.917,.4),5.9,19.3,4.5),_(p,t.IN2,32.3,287,12.46,11.25,.96,.14,5),_(p,t.IN,62,110,3.22,20.68,.88,.14,5),_(p,t.IN,209.5,257.5,3.22,20.68,.88,.14,5),_(p,t.IN,116.3,203.4,-3.12,22.34,.58,.12,5),_(c,t.OUTB,6,230,12.15,1.61,3.22,.36,5),_(s,t.OUTB,6,230,12.15,3.31,.18,.4,5),_(l,t.OUTB,103,133,.1,8.9,4.4,.42,6),{bowl:{pos:x,col:m,idx:b},yellow:s,concrete:r,ledge:o,soffit:a,darkMetal:l,greenPad:c,rails:h,posts:f,glass:u,warmGlow:d,ribbon:p,netMesh:y}}function Lm(i,t,e,n){let s=0;for(let l=0;l<e.length;l++)s+=e[l][1].length;if(!s)return null;let r=new bn(i,t,s),o=new Yt,a=0;for(let l=0;l<e.length;l++){o.set(e[l][0]);let c=e[l][1];for(let h=0;h<c.length;h++)r.setMatrixAt(a,c[h]),r.setColorAt(a,o),a++}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.raycast=lf,r.frustumCulled=!1,n!=null&&r.layers.set(n),r}function Ca(i,t,e,n){if(!e.length)return null;let s=new bn(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=lf,s.frustumCulled=!1,n!=null&&s.layers.set(n),s}function Dm({scene:i,venue:t}){let e=jM(t);if(!e)return null;let n=new dn;n.setAttribute("position",new Ve(e.bowl.pos,3)),n.setAttribute("color",new Ve(e.bowl.col,3)),n.setIndex(e.bowl.idx),n.computeVertexNormals();let s=new oe(n,new un({vertexColors:!0,side:Xe}));s.raycast=lf,s.frustumCulled=!1,i.add(s);let r=new ke(1,1,1),o=new ke(1,1,1),a=o.attributes.position,l=new Float32Array(a.count*3);for(let f=0;f<a.count;f++){let u=a.getY(f)>0?1.1:.5;l[f*3]=l[f*3+1]=l[f*3+2]=u}o.setAttribute("color",new Cn(l,3));let c=new un({vertexColors:!0}),h=[Lm(o,c,[["#d4cec0",e.concrete],["#ebe7de",e.ledge],["#6d7178",e.soffit],["#32363e",e.darkMetal],["#24362b",e.greenPad]]),Lm(o,c,[["#a8adb8",e.rails],["#7e8490",e.posts]],sh),Ca(r,new un({color:"#f2c21a",emissive:"#523e04",emissiveIntensity:.28}),e.yellow),Ca(r,new We({color:"#5e1c26"}),e.ribbon),Ca(r,new We({color:"#ffe3b8",transparent:!0,opacity:.65}),e.warmGlow,sh),Ca(r,new We({color:"#1c2a3d",transparent:!0,opacity:.52,depthWrite:!1,side:Xe}),e.glass,sh),Ca(r,new We({color:"#14181e",transparent:!0,opacity:.08,depthWrite:!1,side:Xe}),e.netMesh,sh)];for(let f of h)f&&i.add(f);return[s,...h]}var Nm=()=>{};function Ra(i,t,e,n=0){if(!e.length)return null;let s=new bn(i,t,e.length);s.raycast=Nm;for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.layers.set(n),s}function cf(i,t,e,n=0){let s=e.reduce((l,[,c])=>l+c.length,0);if(!s)return null;let r=new bn(i,t,s);r.raycast=Nm;let o=new Yt,a=0;for(let[l,c]of e){o.set(l);for(let h of c)r.setMatrixAt(a,h),r.setColorAt(a++,o)}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.layers.set(n),r}function QM(i){let t=i.floor||{w:54,d:76,chamfer:0};if(t.shape&&t.shape.length>=3)return t.shape;let e=t.w/2,n=t.d/2,s=t.chamfer||0;return s>.1?[[-e+s,-n],[e-s,-n],[e,-n+s],[e,n-s],[e-s,n],[-e+s,n],[-e,n-s],[-e,-n+s]]:[[-e,-n],[e,-n],[e,n],[-e,n]]}var tS=[1.15,1.55],xs=1440;function eS({venue:i,prod:t,seats:e,zStage:n}){if(!t||!n)return(y,x,m,b,w,S)=>S;let s=t.venues&&t.venues[i.id]||{},r=new Set(s.behind||[]),o=[],a=t.cage;a&&o.push([a.at[0],a.at[1]+1.5,n(a.at[2])]);let l=(Array.isArray(t.screens)?t.screens:[]).find(y=>y.feed==="penlight"),c=l?(s.screens&&s.screens[l.id]||{}).at||l.at:[0,10,1];o.push([c[0],c[1],n(c[2])]);let h=r.size?e.filter(y=>!r.has(y.block)):e,f=h.length,u=Math.PI*2,d=y=>Math.min(xs-1,Math.floor((y+Math.PI)/u*xs)),p=o.map(([y,x,m])=>{let b=new Uint16Array(f),w=new Uint32Array(xs+1),S=new Uint32Array(f);for(let _=0;_<f;_++)w[(b[_]=d(Math.atan2(h[_].x-y,h[_].z-m)))+1]++;for(let _=0;_<xs;_++)w[_+1]+=w[_];let g=w.slice();for(let _=0;_<f;_++)S[g[b[_]]++]=_;return{x:y,y:x,z:m,start:w,order:S}});return(y,x,m,b,w,S,g,_=1.2)=>{let v=Math.cos(m),M=-Math.sin(m),I=Math.sin(m),E=Math.cos(m),N=g-_,O=b+.02,Z=w+.02,D=S;for(let X of p){let B=(X.x-y)*v+(X.z-x)*M,j=(X.x-y)*I+(X.z-x)*E,gt=Math.atan2(y-X.x,x-X.z),st=0,k=0;for(let ut of[-O,O])for(let J of[-Z,Z]){let et=Math.atan2(y+v*ut+I*J-X.x,x+M*ut+E*J-X.z)-gt;et>Math.PI?et-=u:et<-Math.PI&&(et+=u),et<st&&(st=et),et>k&&(k=et)}let R=Math.floor((gt+st+Math.PI)/u*xs),ht=Math.floor((gt+k+Math.PI)/u*xs);for(let ut=R;ut<=ht;ut++){let J=(ut%xs+xs)%xs;for(let et=X.start[J];et<X.start[J+1];et++){let at=h[X.order[et]],It=(at.x-y)*v+(at.z-x)*M-B,Q=(at.x-y)*I+(at.z-x)*E-j,Lt=0,Ht=1;if(Math.abs(It)>1e-9){let wt=(-O-B)/It,Zt=(O-B)/It;Lt=Math.max(Lt,Math.min(wt,Zt)),Ht=Math.min(Ht,Math.max(wt,Zt))}else if(Math.abs(B)>O)continue;if(Math.abs(Q)>1e-9){let wt=(-Z-j)/Q,Zt=(Z-j)/Q;Lt=Math.max(Lt,Math.min(wt,Zt)),Ht=Math.min(Ht,Math.max(wt,Zt))}else if(Math.abs(j)>Z)continue;if(!(Lt>Ht))for(let wt of tS){let Zt=at.y+wt-X.y,Xt=X.y+Zt*Lt,Ut=X.y+Zt*Ht;if(!(Math.min(Xt,Ut)>g)){for(;Math.max(Xt,Ut)>=D;)if(D+=.5,D>N)return null}}}}}return D}}function nS({venue:i,prod:t,seats:e,zStage:n,big:s,bowl:r=null}){let a=(P,F)=>P*65536+F,l=new Map,c=new Map,h=0,f=1/0,u=1/0,d=-1/0,p=!1,y=new Set,x=new Set;for(let P=0;P<e.length;P++){let F=e[P],W=a(Math.floor(F.x/2),Math.floor(F.z/2)),pt=l.get(W);if(pt||(pt=[],l.set(W,pt)),pt.push(F),F.kind==="floor"){p=!0,F.z<u&&(u=F.z),F.z>d&&(d=F.z),y.add(Math.round(F.x*10)/10),x.add(Math.round(F.z*10)/10);continue}F.y>h&&(h=F.y),F.y<f&&(f=F.y);let ot=`${F.block}|${F.yaw.toFixed(2)}`,rt=c.get(ot);rt||(rt=new Map,c.set(ot,rt));let xt=rt.get(F.row);if(!xt){let z=F.yaw,ct=Math.cos(z),bt=-Math.sin(z);xt={rowNum:F.row,y:F.y,yaw:z,ax:ct,az:bt,nx:Math.sin(z),nz:Math.cos(z),ts:[],sx:0,sz:0,n:0},rt.set(F.row,xt)}let G=F.x*xt.ax+F.z*xt.az;xt.ts.push(G),xt.sx+=F.x,xt.sz+=F.z,xt.n++}function m(P,F,W,pt,ot,rt,xt){let G=Math.cos(W),z=-Math.sin(W),ct=Math.sin(W),bt=Math.cos(W),Dt=Math.hypot(pt,ot)+.35,Nt=Math.floor((P-Dt)/2),it=Math.floor((P+Dt)/2),U=Math.floor((F-Dt)/2),Mt=Math.floor((F+Dt)/2);for(let St=Nt;St<=it;St++)for(let tt=U;tt<=Mt;tt++){let Ft=l.get(a(St,tt));if(Ft)for(let ee=0;ee<Ft.length;ee++){let le=Ft[ee];if(le.y+2.1<=rt||le.y>=xt)continue;let ne=le.x-P,jt=le.z-F,ie=ne*G+jt*z,de=ne*ct+jt*bt;if(Math.abs(ie)<pt+.23&&Math.abs(de)<ot+.22)return!1}}return!0}let b=eS({venue:i,prod:t,seats:e,zStage:n});function w(P){let F=P.px+P.ax*(P.t1-P.mid+.23),W=P.pz+P.az*(P.t1-P.mid+.23),pt=F+P.ax*.6,ot=W+P.az*.6,rt=Math.floor((pt-1.6)/2),xt=Math.floor((pt+1.6)/2),G=Math.floor((ot-1.6)/2),z=Math.floor((ot+1.6)/2),ct=.85;for(let bt=rt;bt<=xt;bt++)for(let Dt=G;Dt<=z;Dt++){let Nt=l.get(a(bt,Dt));if(Nt)for(let it=0;it<Nt.length;it++){let U=Nt[it];if(Math.abs(U.y-P.y)>.8)continue;let Mt=U.x-F,St=U.z-W,tt=Mt*P.ax+St*P.az,Ft=Mt*P.nx+St*P.nz;if(tt>.05&&Math.abs(Ft)<.65){let ee=tt-.23;ee<ct&&(ct=ee)}}}return{eX:F,eZ:W,gap:Math.max(0,ct)}}let S=[];for(let P of c.values()){let F=[];for(let W of P.values()){W.ts.sort((ct,bt)=>ct-bt);let pt=W.ts[0],ot=W.ts[W.ts.length-1],rt=W.sx/W.n,xt=W.sz/W.n,G=rt*W.ax+xt*W.az,z=(pt+ot)/2;F.push({rowNum:W.rowNum,y:W.y,yaw:W.yaw,ax:W.ax,az:W.az,nx:W.nx,nz:W.nz,ts:W.ts,t0:pt,t1:ot,tc:G,mid:z,width:ot-pt,px:rt+W.ax*(z-G),pz:xt+W.az*(z-G)})}if(F.sort((W,pt)=>W.y-pt.y),F.length){let W=1/0,pt=-1/0;for(let ot of F)ot.t0<W&&(W=ot.t0),ot.t1>pt&&(pt=ot.t1);S.push({rows:F,partT0:W,partT1:pt,partMid:(W+pt)/2,partW:pt-W})}}let g=new ln;g.rotation.order="YXZ";let _=(P,F,W,pt,ot,rt,xt,G,z=0)=>{g.position.set(F,W,pt),g.rotation.set(z,ot,0),g.scale.set(rt,xt,G),g.updateMatrix(),P.push(g.matrix.clone())},v=[],M=[],I=[],E=[],N=[],O=[],Z=[],D=[],X=[],B=[],j=[],gt=[],st=[],k=[],R=[],ht=[],ut=[],J=[],et=[],at=[],It=[],Q=[],Lt=[],Ht=[],wt=[],Zt=i.shell||{walls:{x:57,z:62},roof:{y0:25,k:0}},Xt=Zt.roof||{y0:25,k:0},Ut=(P,F)=>eo(i,P,F),Kt=!!Xt.open,ae=Xt.y0?Xt.y0-3:h+14,_e=Math.min(ae,h+13),Qt=h<8?0:h*.65,ue=0,ce=Zt.canopy||{depth:28,outerY:_e,innerY:_e},ye=2.2,Ce=P=>{let F=P.rows[P.rows.length-1];return!S.some(W=>{let pt=W.rows[W.rows.length-1];if(pt.y<=F.y||pt.nx*F.nx+pt.nz*F.nz<.9)return!1;let ot=pt.px-F.px,rt=pt.pz-F.pz,xt=-(ot*F.nx+rt*F.nz),G=Math.abs(ot*F.ax+rt*F.az);return xt>1&&xt<40&&G<P.partW/2})},Ae=[],q=i.railStyle==="bars4",Se=i.id==="taipei-dome"&&!!i.frames;!Se&&!r&&(r=ih(e));function Me(P,F,W,pt,ot,rt,xt){if(q){if(xt>=8){if(rt<.4||!m(P,F,W,rt/2-.02,.12,xt,xt+.72))return;_(M,P,xt+.085,F,W,rt,.17,.2);for(let bt=0;bt<4;bt++){let Dt=xt+.25+bt*.44/3;_(E,P,Dt,F,W,rt,bt===3?.048:.026,bt===3?.048:.026)}let ct=Math.max(2,Math.round(rt/1.8)+1);for(let bt=0;bt<ct;bt++){let Dt=-rt/2+.08+(rt-.16)*bt/Math.max(1,ct-1);_(N,P+pt*Dt,xt+.43,F+ot*Dt,W,.04,.54,.04)}return}if(rt<.4||!m(P,F,W,rt/2-.02,.12,xt,xt+.65))return;_(v,P,xt+.225,F,W,rt,.45,.24),_(E,P,xt+.58,F,W,rt,.045,.045);let z=Math.max(2,Math.round(rt/2.2)+1);for(let ct=0;ct<z;ct++){let bt=-rt/2+.08+(rt-.16)*ct/Math.max(1,z-1);_(N,P+pt*bt,xt+.515,F+ot*bt,W,.036,.14,.036)}return}if(rt<.4||!m(P,F,W,rt/2-.02,.12,xt,xt+.55))return;_(I,P,xt+.23,F,W,rt,.46,.03),_(E,P,xt+.47,F,W,rt,.05,.05);let G=Math.max(2,Math.round(rt/2.2)+1);for(let z=0;z<G;z++){let ct=-rt/2+.08+(rt-.16)*z/Math.max(1,G-1);_(N,P+pt*ct,xt+.235,F+ot*ct,W,.045,.47,.045)}}function zt(P,F,W,pt,ot,rt,xt,G=!0){return Se?ot<.34||!m(P,W,pt.yaw,ot/2,.44,F-rt-.1,F+.35)?!1:(_(j,P+pt.nx*.2,F-rt*.55,W+pt.nz*.2,pt.yaw,ot,.22,.44),_(j,P-pt.nx*.2,F-rt*.12,W-pt.nz*.2,pt.yaw,ot,.22,.44),xt&&(_(gt,P+pt.nx*.41,F-rt*.44,W+pt.nz*.41,pt.yaw,ot-.06,.03,.04),_(gt,P+pt.nx*.01,F-rt*.01,W+pt.nz*.01,pt.yaw,ot-.06,.03,.04)),!0):ot<.34||!m(P,W,pt.yaw,ot/2,.38,F-rt-.1,F+.35)?!1:(G&&(G=m(P+pt.nx*.55,W+pt.nz*.55,pt.yaw,ot/2,.18,F-rt-.1,F)),_(j,P,F-.045,W,pt.yaw,ot,.12,.77),G&&_(j,P+pt.nx*.55,F-rt*.75-.03,W+pt.nz*.55,pt.yaw,ot,rt*.5+.06,.36),xt&&(_(gt,P+pt.nx*.37,F+.005,W+pt.nz*.37,pt.yaw,ot-.06,.03,.04),G&&_(gt,P+pt.nx*.72,F-rt*.5-.01,W+pt.nz*.72,pt.yaw,ot-.06,.03,.04)),!0)}let Ot=(P,F,W)=>({x:P.px+P.ax*(W-P.mid),z:P.pz+P.az*(W-P.mid)}),Tt=(P,F,W,pt,ot,rt)=>{let xt=[0];for(let G=.5;G<=rt-1.2;G+=.5)xt.push(G);for(let G of xt)if(m(P,F,W,pt,ot,G+.08,rt))return G;return null},Vt=i.floor||{w:54,d:76},qt=!Se&&!Kt&&f>=5&&f<=7?Vt.w/2+Vt.d/2-(Vt.chamfer||0):null,L=[];for(let P=0;P<=4;P++)for(let F=0;F<=4;F++)L.push([P*.25,F*.25]);L.sort((P,F)=>P[0]+P[1]-F[0]-F[1]||Math.max(...P)-Math.max(...F));function T(P,F,W,pt,ot){for(let[rt,xt]of L){let G=pt-rt-xt;if(G<.4)continue;let z=(rt-xt)/2,ct=F+P.ax*z,bt=W+P.az*z;if(ot(ct,bt,G))return{x:ct,z:bt,w:G}}return null}function nt(P,F,W,pt,ot,rt,xt=0,G=0,z=0){let bt=T(P,F,W,pt,(Ft,ee,le)=>m(Ft+P.nx*.5,ee+P.nz*.5,P.yaw,le/2-.02,.14,ot-.2,ot+1));if(!bt)return null;let{x:Dt,z:Nt,w:it}=bt,U=Dt+P.nx*.5,Mt=Nt+P.nz*.5,St=it/2,tt=null;if(ot<=6.5&&m(U,Mt,P.yaw,St-.02,.2,.2,ot-.1))_(v,U,(ot+.44)/2,Mt,P.yaw,it,ot+.44,.28),m(U,Mt,P.yaw,St-.02,.18,ot+.1,ot+.55)&&_(M,U,ot+.29,Mt,P.yaw,it,.32,.34);else{let Ft=U-P.nx*1.25,ee=Mt-P.nz*1.25,le=(jt,ie)=>m(U,Mt,P.yaw,St-.02,.14,ie,ot+1)&&m(Ft,ee,P.yaw,St-.02,1.35,ie,ot+.45)?jt:0,ne=ot>6.5&&le(2.2,ot-1.75)||ot>4&&le(1.5,ot-1.05)||.65;if(_(M,U,ot+.45-ne/2,Mt,P.yaw,it,ne,.24),ot>=4&&G!==null&&z!==null){let jt=rt?.26:.14,ie=Dt+P.nx*jt,de=Nt+P.nz*jt,fe=ot-.35;tt=Tt(ie,de,P.yaw,St-.05+xt,.24,fe),tt!==null&&(tt=Math.max(tt,G,z)),tt!==null&&(tt=b(ie,de,P.yaw,St,.22,tt,fe)),tt!==null&&fe-tt>=1.2?_(O,ie,tt+(fe-tt)/2,de,P.yaw,it,fe-tt,.44):tt=null}}return Me(U,Mt,P.yaw,P.ax,P.az,it,ot+.45),Ae.push({x:U,z:Mt,nx:P.nx,nz:P.nz,hw:St}),tt}function Et(P,F,W,pt,ot,rt,xt,G){for(let z=rt;z-ot>=.2;z-=Math.max(.3,(rt-ot)*.25)){let ct=(ot+z)/2,bt=(z-ot)/2,Dt=xt-G,Nt=T(P,F-P.nx*ct,W-P.nz*ct,pt,(it,U,Mt)=>m(it,U,P.yaw,Mt/2-.06,Math.max(.05,bt-.12),Dt+.05,xt+.25));if(Nt)return b(Nt.x,Nt.z,P.yaw,Nt.w/2,bt,Dt,xt,0)!==Dt?!1:(_(X,Nt.x,xt-G/2,Nt.z,P.yaw,Nt.w,G,bt*2),!0)}return!1}function Ct(P,F,W,pt,ot){let rt=1/0,xt=0,G=9,z=Math.hypot(pt/2,G/2),ct=F-P.nx*G/2,bt=W-P.nz*G/2;for(let Dt=Math.floor((ct-z)/2);Dt<=Math.floor((ct+z)/2);Dt++)for(let Nt=Math.floor((bt-z)/2);Nt<=Math.floor((bt+z)/2);Nt++){let it=l.get(a(Dt,Nt));if(it)for(let U=0;U<it.length;U++){let Mt=it[U];if(Mt.y<ot-.6||Mt.y>ot+7)continue;let St=Mt.x-F,tt=Mt.z-W,Ft=-(St*P.nx+tt*P.nz);Ft>.7&&Ft<rt&&Math.abs(St*P.ax+tt*P.az)<pt/2&&(rt=Ft,xt=Mt.y)}}return rt<G?{g:rt,y:xt}:null}function kt(P,F,W,pt,ot,rt=0){let xt=Math.max(0,ot+1.4-(Kt?4.5:6)),G=.8,z=Ct(P,F,W,pt,ot),ct=z&&z.y>ot-.1?Math.max(ot+.15,z.y+.44):1/0,bt=(Nt,it,U)=>{for(let Mt of[1.4,.9,.45,.15]){let St=Math.min(ot+Mt,ct),tt=xt;for(;tt<St-.6&&!(m(Nt,it,P.yaw,U/2-.04,.25,tt+.08,St+.2)&&(!rt||m(Nt,it,P.yaw,U/2+rt,.25,tt+.08,ot-1)));)tt+=.5;if(!(tt>=St-.6)&&(tt=b(Nt,it,P.yaw,U/2,.23,tt,St,.6),tt!==null))return _(B,Nt,(St+tt)/2,it,P.yaw,U,St-tt,.46),!0}return!1},Dt=!!T(P,F-P.nx*G,W-P.nz*G,pt,bt);return z?z.g>1.1&&Et(P,F,W,pt,.55,z.g-.38,ot+.05,.8):ot<h-1&&!Et(P,F,W,pt,.55,3.3,ot+.05,ot+.05)&&Et(P,F,W,pt,.55,3.3,ot+.05,.8),Dt}let Gt=(P,F,W,pt)=>{let ot=Math.max(1,Math.round((W-F)/7.5)),rt=(W-F)/ot;for(let xt=0;xt<ot;xt++){let[G,z]=r.at(P,F+(xt+.5)*rt);pt(G,z,rt,xt,ot)}return ot},At=(P,F)=>P.open[F],Rt=(P,F)=>F>0&&Math.abs((P[F].px-P[F-1].px)*P[F].nx+(P[F].pz-P[F-1].pz)*P[F].nz)<=1.35;function Wt(P){let F=P[0],W=P[P.length-1],pt=it=>P[it-1].v-P[it].v,ot=(it,U)=>U?it.hi-.35:it.lo+.35,rt=(it,U,Mt)=>Mt?it-U:U-it,xt=[F.t0,F.t1],G=[0,0];for(let it of[0,1]){let U=!1;for(let Mt=1;Mt<=Math.min(3,P.length-1);Mt++){U=U||pt(Mt)>1.35;let St=it?P[Mt].t1:P[Mt].t0;if(!U||F.link[it]||rt(St,xt[it],it)<2.5)continue;let tt=Math.min(St,xt[it]),Ft=Math.max(St,xt[it]),ee=F.v-P[Mt].v,le=!0;Gt(F,tt,Ft,(ne,jt,ie)=>{let de=ee/2-.1;le=le&&m(ne-F.nx*de,jt-F.nz*de,F.yaw,ie/2-.3,ee/2-.3,F.y-1.5,F.y+.4)}),le&&(Gt(F,tt,Ft,(ne,jt,ie)=>Et(F,ne,jt,ie+.04,-.4,ee-.35,F.y+.01,F.grounded?F.y:1.6)),xt[it]=St,G[it]=Mt);break}}if(qt)for(let it of[0,1]){let U=it?F.t1:F.t0,Mt=it?-.25:.25,St=jt=>{let[ie,de]=r.at(F,jt,.5);return Math.abs(ie)+Math.abs(de)>qt+.1};if(G[it]){for(;rt(xt[it],U,it)>.3&&St(xt[it]-Mt);)xt[it]+=Mt;continue}let tt=U;for(;Math.abs(tt-U)<1.6&&!St(tt);)tt-=Mt;if(tt===U||!St(tt))continue;let Ft=Math.min(tt,U)+(it?.44:-.21),ee=Math.max(tt,U)+(it?.21:-.44),[le,ne]=r.at(F,(Ft+ee)/2);ee-Ft>.3&&Et(F,le,ne,ee-Ft,-.4,3,F.y-.02,.8),xt[it]=tt}let z=xt[0]-.21,ct=xt[1]+.21,bt=[],Dt=Gt(F,z,ct,(it,U,Mt)=>bt.push(nt(F,it,U,Mt,F.y,F.grounded))),Nt=bt.filter(it=>it!==null);F.part.wallBot=F.y<4||!Nt.length?null:Math.max(...Nt);for(let it=0;it<=Dt;it++){if(it===Dt&&F.link[1]&&F.link[1].dist<4)continue;let U=[bt[it-1],bt[it]].filter(ee=>ee!=null);if(!U.length)continue;let[Mt,St]=r.at(F,z+(ct-z)*it/Dt,F.grounded?.32:.22),tt=F.y-.35,Ft=b(Mt,St,F.yaw,.26,.25,Math.max(...U),tt);Ft!==null&&tt-Ft>=1.2&&m(Mt,St,F.yaw,.28,.28,Ft+.08,tt)&&_(Z,Mt,Ft+(tt-Ft)/2,St,F.yaw,.52,tt-Ft,.5)}for(let it=1;it<P.length;it++){let U=P[it],Mt=P[it-1],St=pt(it);if(St>1.35){let tt=Math.min(Mt.lo,U.lo),Ft=Math.max(Mt.hi,U.hi);Gt(Mt,tt,Ft,(ee,le,ne)=>Et(Mt,ee,le,ne+.04,.5,St-.33,Mt.y+.01,Mt.grounded?Mt.y:1.6)),Gt(U,U.t0-.21,U.t1+.21,(ee,le,ne)=>{let jt=T(U,ee,le,ne,(ge,Ye,Je)=>m(ge+U.nx*.5,Ye+U.nz*.5,U.yaw,Je/2-.04,.14,U.y-.65,U.y+.95));if(!jt)return;let ie=jt.x+U.nx*.5,de=jt.z+U.nz*.5,fe=Math.min(U.y-.36,Mt.y);_(M,ie,(U.y+.46+fe)/2,de,U.yaw,jt.w,U.y+.46-fe,.22),Me(ie,de,U.yaw,U.ax,U.az,jt.w,U.y+.45)})}for(let tt of[0,1]){let Ft=tt?U.t1:U.t0,ee=ot(Mt,tt),le=rt(Ft,ee,tt),ne=tt?1:-1;if(le<=.35||Mt.link[tt]||St>1.35)continue;if(le<=1.3&&At(U,tt)&&At(Mt,tt)){let[fe,ge]=r.at(Mt,ee+ne*.42,.42),[Ye,Je]=r.at(U,Ft+ne*.42,.42),be=Math.hypot(Ye-fe,Je-ge),wn=ne*(ge-Je)/be,qn=ne*(Ye-fe)/be,A=Math.atan2(wn,qn),K=(fe+Ye)/2,_t=(ge+Je)/2,dt=U.y+.45,mt=Tt(K,_t,A,be/2-.1,.1,dt),$t=mt===null?U.y-.65:Math.max(mt,Mt.bottom);if(m(K,_t,A,be/2-.12,.08,$t+.08,dt+.5)){_(v,K,(dt+$t)/2,_t,A,be+.12,dt-$t,.2),Me(K,_t,A,Math.cos(A),-Math.sin(A),be,dt);let[he,Jt]=[K-wn*.28,_t-qn*.28],se=Math.max(.4,Mt.y-$t);m(he,Jt,A,be/2-.25,.05,Mt.y-se,Mt.y)&&_(X,he,Mt.y-.01-se/2,Jt,A,be,se,.44)}continue}let jt=tt?ee+.21:Ft-.21,ie=tt?Ft+.21:ee-.21;if(ie-jt<.4)continue;Gt(U,jt,ie,(fe,ge,Ye)=>nt(U,fe,ge,Ye,U.y,U.grounded));let de=it-1;for(;de>=0&&rt(Ft,ot(P[de],tt),tt)>.6;)de--;if(!(de<0&&!G[tt])&&de>=0){let fe=P[de],ge=fe.v-U.v;ge>1.35&&Gt(fe,jt,ie,(Ye,Je,be)=>Et(fe,Ye,Je,be,.5,ge-.33,fe.y+.01,fe.grounded?fe.y:1.6))}}}for(let it of[0,1]){let U=it?1:-1,Mt=null;for(let St=0;St<P.length;St++){let tt=P[St];if(!At(tt,it)){Mt=null;continue}let Ft=St+1<P.length&&pt(St+1)<=1.35?Math.max(.48,pt(St+1)-.42):.56,ee=it?tt.hi+.09:tt.lo-.09,le=(.46-Ft)/2,ne=(.46+Ft)/2,[jt,ie]=r.at(tt,ee,le),de=Tt(jt,ie,tt.yaw,.17,ne-.02,tt.y+.2),fe=de===null?tt.y-1:Math.max(de,tt.bottom),ge=be=>b(jt,ie,tt.yaw,.17,ne,fe,tt.y+be,0)===fe,Ye=ge(.25)?.25:ge(.01)?.01:-9,Je=tt.y+Ye-fe;if(Je<.3||!m(jt,ie,tt.yaw,.17,ne-.02,fe+.08,tt.y+.45)){Mt=null;continue}if(_(D,jt,fe+Je/2,ie,tt.yaw,.34,Je,ne*2),Mt&&Math.abs(Mt.t-ee)<.3&&Mt.i===St-1&&pt(St)<=1.35){let be=pt(St),wn=tt.y-Mt.r.y,[qn,A]=r.at(tt,ee,be/2);if(m(qn,A,tt.yaw,.03,be/2,tt.y-wn+.7,tt.y+.95)&&(_(E,qn,tt.y-wn/2+.88,A,tt.yaw,.045,.045,Math.hypot(be,wn)+.05,Math.atan2(wn,be)),St%2===0)){let[K,_t]=r.at(tt,ee);_(N,K,tt.y+.56,_t,tt.yaw,.04,.64,.04)}}Mt={t:ee,i:St,r:tt}}for(let St=1;St<P.length;St++){let tt=P[St-1];if(rt(ot(tt,it),ot(P[St],it),it)<2||tt.link[it])continue;let ee=ot(tt,it),le=ot(P[St],it);Gt(tt,Math.min(ee,le)+(it?.4:-.35),Math.max(ee,le)+(it?.35:-.4),(ne,jt,ie)=>kt(tt,ne,jt,ie,tt.y))}}Gt(W,W.lo-.15,W.hi+.15,(it,U,Mt)=>kt(W,it,U,Mt,W.y))}for(let P=0;P<S.length;P++){let F=S[P],{rows:W,partT0:pt,partT1:ot,partMid:rt,partW:xt}=F,G=W[0],z=W[W.length-1],ct=xt+.42,bt=Se?null:r.parts[P].rows;if(!Se)r.parts[P].inside||Wt(bt);else for(let it=0;it<W.length-1;it++){let U=W[it],Mt=W[it+1],St=-((Mt.px-U.px)*U.nx+(Mt.pz-U.pz)*U.nz);if(St<=1.35)continue;let tt=Ot(U,rt,rt),Ft=Ot(Mt,rt,rt),ee=St-.65;if(ee>.3){let jt=Math.max(1,Math.round((xt+.6)/7.5)),ie=(xt+.6)/jt,de=(tt.x+Ft.x)/2,fe=(tt.z+Ft.z)/2;for(let ge=0;ge<jt;ge++){let Ye=-(xt+.6)/2+(ge+.5)*ie,Je=de+U.ax*Ye,be=fe+U.az*Ye;if(m(Je,be,U.yaw,ie/2-.04,ee/2,U.y-1.55,U.y+.3)&&_(X,Je,U.y+.02-.8,be,U.yaw,ie,1.6,ee),it<=2){let wn=-((U.px-G.px)*U.nx+(U.pz-G.pz)*U.nz)+.8;if(wn>.7){let qn=Ot(G,rt,G.t0-.21+(ge+.5)*ie),A=qn.x-G.nx*(wn/2-.35),K=qn.z-G.nz*(wn/2-.35);m(A,K,G.yaw,ie/2-.08,wn/2,G.y-1.55,G.y+.4)&&_(X,A,G.y+.02-.8,K,G.yaw,ie,1.6,wn)}}}}let le=Math.max(1,Math.round((Mt.width+.42)/7.5)),ne=(Mt.width+.42)/le;for(let jt=0;jt<le;jt++){let ie=-(Mt.width+.42)/2+(jt+.5)*ne,de=Mt.px+Mt.ax*ie+Mt.nx*.5,fe=Mt.pz+Mt.az*ie+Mt.nz*.5;m(de,fe,Mt.yaw,ne/2-.04,.14,Mt.y-.65,Mt.y+.5)&&_(M,de,Mt.y+.05,fe,Mt.yaw,ne,.82,.22),Me(de,fe,Mt.yaw,Mt.ax,Mt.az,ne,Mt.y+.45)}}let Dt=[],Nt=[];for(let it=0;it<W.length;it++){let U=W[it],Mt=it>0?Math.max(.28,Math.min(.65,U.y-W[it-1].y)):.42,St=[];for(let ne=0;ne<U.ts.length-1;ne++){let jt=U.ts[ne+1]-U.ts[ne],ie=(U.ts[ne]+U.ts[ne+1])/2;if(jt>1.15&&jt<3.2){let de=Math.min(.88,jt-.54),fe=U.px+U.ax*(ie-U.mid),ge=U.pz+U.az*(ie-U.mid);zt(fe,U.y,ge,U,de,Mt,it%2===0,Rt(W,it))}else jt>=2.4&&jt<=12&&St.push({ri:it,tMid:ie,gap:jt,y:U.y,r:U})}for(let ne of St){let jt=null;for(let ie of Nt)if(Math.abs(ne.tMid-ie.tMid)<1.2&&Math.abs(ne.gap-ie.gap)<1.8){jt=ie;break}if(jt)jt.rows.push(ne),jt.tMid=(jt.tMid*(jt.rows.length-1)+ne.tMid)/jt.rows.length;else{let ie={tMid:ne.tMid,gap:ne.gap,rows:[ne]};Dt.push(ie),St._groups=St._groups||[]}ne._group=jt||Dt[Dt.length-1]}Nt=St.map(ne=>ne._group);let{eX:tt,eZ:Ft,gap:ee}=w(U),le=!Se&&At(bt[it],1)?0:Math.min(.76,ee-.08);if(le>=.34){let ne=tt+U.ax*(ee/2),jt=Ft+U.az*(ee/2),ie=Rt(W,it)&&(Se||!bt[it].link[1]||!!bt[it].link[1].prev);if(zt(ne,U.y,jt,U,le,Mt,it%2===0,ie)&&q&&U.y>=26&&le>=.5&&(it%2===0&&m(ne,jt,U.yaw,.05,.05,U.y,U.y+.92)&&_(N,ne,U.y+.45,jt,U.yaw,.036,.9,.036),it>0)){let fe=W[it-1],ge=Math.max(.7,Math.hypot((U.px-fe.px)*U.nx+(U.pz-fe.pz)*U.nz,.01)),Ye=Math.hypot(ge,Mt),Je=Math.atan2(Mt,ge),be=ne+U.nx*(ge/2),wn=jt+U.nz*(ge/2);m(be,wn,U.yaw,.05,ge/2-.05,U.y-Mt+.78,U.y+.95)&&_(E,be,U.y-Mt/2+.88,wn,U.yaw,.042,.042,Ye+.06,Je)}}}for(let it of Dt){if(it.rows.length<2)continue;let U=it.rows[0],Mt=it.rows[it.rows.length-1],St=U.r,tt=Mt.r,Ft=St.px+St.ax*(it.tMid-St.mid),ee=St.pz+St.az*(it.tMid-St.mid),le=tt.px+tt.ax*(it.tMid-tt.mid),ne=tt.pz+tt.az*(it.tMid-tt.mid);if(it.gap<=5.8){let jt=Math.min(it.gap-.85,2.8);if(jt>=1.2){let ie=le-tt.nx*.25,de=ne-tt.nz*.25;m(ie,de,tt.yaw,jt/2+.25,.7,tt.y-.1,tt.y+2.5)&&(_(st,ie,tt.y+1,de,tt.yaw,jt,2,1),_(M,ie,tt.y+2.15,de,tt.yaw,jt+.5,.28,1.15),_(R,ie+tt.nx*.62,tt.y+2.15,de+tt.nz*.62,tt.yaw,.52,.15,.06));for(let fe of[-1,1])for(let ge of it.rows){let Ye=ge.r.px+ge.r.ax*(it.tMid+fe*(jt/2+.15)-ge.r.mid),Je=ge.r.pz+ge.r.az*(it.tMid+fe*(jt/2+.15)-ge.r.mid);m(Ye,Je,ge.r.yaw,.08,.42,ge.y,ge.y+.95)&&_(N,Ye,ge.y+.42,Je,ge.r.yaw,.04,.84,.04)}}}else{let jt=Math.min(it.gap-1,8.2),ie=(Ft+le)/2,de=(ee+ne)/2,fe=Math.max(1.8,Math.hypot(le-Ft,ne-ee)+.5),ge=Math.max(2.2,tt.y-St.y+2);for(;jt>=3&&b(ie,de,tt.yaw,jt/2+.15,fe/2+.125,St.y,St.y+ge+.28)!==St.y;)jt-=.5;jt>=3&&m(ie,de,tt.yaw,jt/2,fe/2,St.y-.1,St.y+ge+.4)&&(_(O,ie,St.y+ge/2,de,tt.yaw,jt,ge,fe),_(M,ie,St.y+ge+.14,de,tt.yaw,jt+.3,.28,fe+.25),_(Ht,ie+tt.nx*(fe/2+.02),St.y+ge*.58,de+tt.nz*(fe/2+.02),tt.yaw,jt*.72,.22,.05))}}if(G.y>5&&G.width>9){let it=z.px-z.nx*1.35,U=z.pz-z.nz*1.35;m(it,U,z.yaw,1.5,.75,z.y-.2,z.y+2.6)&&(_(st,it,z.y+1.05,U,z.yaw,2.4,2.1,1.1),_(k,it,z.y+2.22,U,z.yaw,2.9,.32,1.3),_(R,z.px-z.nx*.66,z.y+2.22,z.pz-z.nz*.66,z.yaw,.52,.14,.06))}if(Kt&&z.y>=Qt&&Ce(F)){let it=Ot(z,rt,rt),[U,Mt]=Zt.plan&&Zt.plan.center||[0,0],St=ce.openDeg||0,tt=Math.abs(Math.atan2(it.x-U,-(it.z-Mt)))*180/Math.PI;if(St>0&&tt<St)continue;let{depth:Ft,outerY:ee,innerY:le}=ce,ne=Math.atan2(ee-le,Ft),jt=Math.hypot(Ft,ee-le),ie=(ee+le)/2,de=Ft/2-ye,fe=Ft-ye;if(ct>15||ue%2===0){let Ye=z.px-z.nx*ye,Je=z.pz-z.nz*ye;m(Ye,Je,z.yaw,.7,.8,0,ee)&&(_(ht,Ye,ee/2,Je,z.yaw,1.15,ee,1.35),_(ut,z.px+z.nx*de,ie+.35,z.pz+z.nz*de,z.yaw,.55,.75,jt,ne))}let ge=ct+2.6;_(J,it.x+z.nx*de,ie,it.z+z.nz*de,z.yaw,ge,1,jt,ne),_(et,it.x+z.nx*fe,le-.35,it.z+z.nz*fe,z.yaw,ge,.9,.45),ue++}}let Y=P=>P.i>0?0:P.part.wallBot;if(!Se)for(let P of r.links)P.dist<.76||(P.prev||nt(P,P.x,P.z,P.dist-.36,P.y,P.grounded,1.5,Y(P.a),Y(P.b)),P.next||kt(P,P.x,P.z,P.dist-.5,P.y,1.5));if(!Kt&&isFinite(f)&&f>=3&&f<=7){let P=QM(i),F=t&&t.stage,W=F&&n?n(F.setback)-.6:1e9,pt=F&&n?n(F.setback+F.d)+.6:-1e9,ot=F?F.w/2+.6:0,rt=(xt,G,z,ct)=>{for(let bt=0;bt<Ae.length;bt++){let Dt=Ae[bt];if(Dt.nx*z+Dt.nz*ct<.7)continue;let Nt=xt-Dt.x,it=G-Dt.z,U=Math.abs(Nt*Dt.nx+it*Dt.nz),Mt=Math.abs(Nt*-Dt.nz+it*Dt.nx);if(U<1.25&&Mt<Dt.hw+.3)return!0}return!1};for(let xt=0;xt<P.length;xt++){let G=P[xt],z=P[(xt+1)%P.length],ct=z[0]-G[0],bt=z[1]-G[1],Dt=Math.hypot(ct,bt);if(Dt<.5)continue;let Nt=ct/Dt,U=-(bt/Dt),Mt=Nt,St=(G[0]+z[0])/2,tt=(G[1]+z[1])/2;U*-St+Mt*-tt<0&&(U=-U,Mt=-Mt);let Ft=Math.atan2(U,Mt),ee=Math.max(1,Math.round(Dt/5)),le=Dt/ee;for(let ne=0;ne<ee;ne++){let jt=(ne+.5)/ee,ie=G[0]+ct*jt-U*.32,de=G[1]+bt*jt-Mt*.32;if(Math.abs(ie)<ot&&de>W&&de<pt||rt(ie,de,U,Mt)||!m(ie,de,Ft,le/2-.04,.24,.1,f+1))continue;let fe=f+.44;if(_(v,ie,fe/2,de,Ft,le+.25,fe,.28),_(M,ie,f+.29,de,Ft,le+.25,.32,.34),Me(ie,de,Ft,Math.cos(Ft),-Math.sin(Ft),le+.2,f+.45),Math.abs(U)>.3&&Math.abs(Mt)>.3){let Ye=ie-U*1.4,Je=de-Mt*1.4;m(Ye,Je,Ft,le/2,1.1,f-.6,f+.4)&&_(X,Ye,f-.35,Je,Ft,le+1.2,.8,2.4)}}}}if(qt){let P=Vt,F=Zt.walls,W=3,pt=P.chamfer||0,ot=Math.floor((F.x-P.w/2+pt)/W),rt=Math.floor((F.z-P.d/2+pt)/W),xt=f-.02;for(let G of[-1,1])for(let z of[-1,1])for(let ct=0;ct<ot;ct++)for(let bt=0;bt<rt;bt++){let Dt=F.x-(ct+.5)*W,Nt=F.z-(bt+.5)*W;Dt-W/2+Nt-W/2<qt+.6||m(G*Dt,z*Nt,0,W/2-.02,W/2-.02,xt-.7,xt+.2)&&_(X,G*Dt,xt-.4,z*Nt,0,W,.8,W)}}let Pt=!1;if(s>1.2&&h>12&&p){let P=[...y].sort((tt,Ft)=>tt-Ft),F=[...x].sort((tt,Ft)=>tt-Ft),W=[],pt=[];for(let tt=1;tt<P.length;tt++)P[tt]-P[tt-1]>=1.4&&W.push((P[tt]+P[tt-1])/2);for(let tt=1;tt<F.length;tt++)F[tt]-F[tt-1]>=2.2&&pt.push((F[tt]+F[tt-1])/2);let ot=(tt,Ft)=>tt.length?tt.reduce((ee,le)=>Math.abs(ee-Ft)<Math.abs(le-Ft)?ee:le):Ft,rt=(i.floor&&i.floor.d||160)/2,xt=ot(W,-20),G=ot(W,20),z=ot(pt,u+(d-u)*.48),ct=Math.min(d+3,rt-3.5),bt=[[xt,z],[G,z],[xt,ct],[G,ct]];for(let[tt,Ft]of bt)if(m(tt,Ft,0,.55,.55,-.5,5)){for(let ee of[-.36,.36])for(let le of[-.36,.36])_(at,tt+ee,7.25,Ft+le,0,.12,14.5,.12);for(let ee of[4.5,9,13.8])_(at,tt,ee,Ft,0,.92,.11,.92);for(let ee=0;ee<6;ee++)_(It,tt,11.2+ee*.46,Ft+.46,0,1,.38,.62,.18+ee*.03);_(Q,tt,14.75,Ft,0,.18,.18,.18)}let Dt=n&&t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh,Nt=Dt?Dt.at[0]:0,it=Dt?n(Dt.at[1]):Math.min(d+4.5,rt-3.5),U=Dt?Dt.w-.6:9,Mt=Dt?Dt.d-.4:5,St=Dt&&Dt.h||3;m(Nt,it,0,U/2+.2,Mt/2+.2,-.5,St+1)&&(Pt=!!Dt,_(Lt,Nt,St/2,it,0,U,St,Mt),_(Lt,Nt,St+.15,it,0,U+.6,.24,Mt+.4),_(Ht,Nt,Math.min(1.35,St*.55),it-(Dt?Mt/2-.1:1.6),0,Math.min(5.5,U*.72),.18,.35))}let $=t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh;if($&&n&&!Pt){let[P,F]=[$.at[0],n($.at[1])],{w:W,d:pt}=$;if(m(P,F,0,W/2,pt/2,-.5,1.4)){_(Lt,P,.08,F,0,W,.16,pt),_(Lt,P,.56,F-pt/2+.45,0,W*.86,.8,.7);for(let ot of[-1,1])_(Lt,P+ot*W*.36,.7,F+pt/2-.35,0,W*.2,1.08,.55);for(let ot of[-.28,0,.28])_(Lt,P+ot*W,1.12,F-pt/2+.4,0,.72,.34,.05),_(Ht,P+ot*W,1.12,F-pt/2+.44,0,.62,.26,.03)}}if(t&&t.stage&&!(t.stage.hang&&t.stage.hang.length)&&n){let P=t.stage,F=Array.isArray(t.screens)?t.screens:[],W=16;for(let bt of F)Math.abs(bt.at[0])-bt.w/2<P.w/2+2&&(W=Math.max(W,bt.at[1]+bt.h/2+1));Kt||(W=Math.min(W,Ut(0,n(P.setback+P.d))-2.2));let pt=n(P.setback+3),ot=n(P.setback+P.d-1.5),rt=(pt+ot)/2,xt=Math.max(2,Math.abs(ot-pt));_(wt,0,W+.3,ot,0,P.w+2,.45,.45);for(let bt of[-1,1]){let Dt=bt*(P.w*.38);if(_(wt,Dt,W+.3,rt,0,.42,.42,xt),!Kt){let Nt=Math.max(.5,Ut(Dt,ot)-(W+.5));_(wt,Dt,W+.5+Nt/2,ot,0,.09,Nt,.09)}}let G=Math.min(P.w*.44,(i.floor&&i.floor.w||54)*.36),z=ot-.3,ct=Math.min(W-.5,14.5*Math.max(1,s*.85));for(let bt of[-1,1]){let Dt=bt*G;if(!m(Dt,z,0,.85,.85,ct-5.2,ct+1))continue;_(wt,Dt,ct,z,0,1.35,.22,.95);let Nt=Math.max(.3,W-ct);_(wt,Dt,ct+Nt/2,z,0,.1,Nt,.1);for(let it=0;it<8;it++)_(It,Dt,ct-.45-it*.42,z+Math.pow(it,1.4)*.03,0,1.25,.34,.72,.08+it*.055)}}return{parapets:v,fascia:M,glassPanels:I,rails:E,posts:N,underWalls:O,pilasters:Z,sideCaps:D,concourses:X,rearWalls:B,stairs:j,strips:gt,vomTunnels:st,vomHeaders:k,vomSigns:R,cols:ht,trusses:ut,canopies:J,canopyLips:et,darkMetal:at,spkBoxes:It,beacons:Q,fohParts:Lt,fohGlow:Ht,stageRig:wt}}var oh=4;function Um({scene:i,venue:t,prod:e,seats:n,zStage:s,big:r,ceilingGroup:o=null,bowl:a=null}){let l=nS({venue:t,prod:e,seats:n,zStage:s,big:r,bowl:a}),c=new ke(1,1,1),h=new Ne(1,1,2,2);h.rotateX(Math.PI/2);{let g=h.attributes.position,_=new Float32Array(g.count*3);for(let v=0;v<g.count;v++){let M=g.getZ(v)+.5,I=Math.abs(g.getX(v))>.25?.9:1,E=(.68+.42*M)*I;_[v*3]=_[v*3+1]=_[v*3+2]=E}h.setAttribute("color",new Cn(_,3))}let f=new ke(1,1,1),u=f.attributes.position,d=new Float32Array(u.count*3);for(let g=0;g<u.count;g++){let _=u.getY(g)>0?1.12:.42;d[g*3]=d[g*3+1]=d[g*3+2]=_}f.setAttribute("color",new Cn(d,3));let p=new un({vertexColors:!0}),y=[cf(f,p,[["#585d68",l.parapets],["#8c9099",l.fascia],["#2c303a",l.underWalls],["#707580",l.pilasters],["#4a4f5a",l.sideCaps],["#545964",l.concourses],["#42464f",l.rearWalls],["#606570",l.vomHeaders],["#4c515c",l.cols],["#282c34",l.darkMetal],["#181b22",l.spkBoxes],["#242832",l.fohParts],["#565c68",l.stageRig]]),cf(f,p,[["#7c818c",l.stairs],["#a8adb8",l.rails],["#7e8490",l.posts]],oh),cf(c,new We({}),[["#0b0d12",l.vomTunnels],["#ef4444",l.beacons]]),Ra(c,new We({color:"#cfe0f2",transparent:!0,opacity:.2,depthWrite:!1}),l.glassPanels,oh),Ra(c,new We({color:"#38bdf8",transparent:!0,opacity:.72}),l.fohGlow)];for(let g of y)g&&i.add(g);let x=new We({color:"#247a58",toneMapped:!1}),m=Ra(c,x,l.vomSigns);m&&i.add(m);let b=new We({color:"#c8b078",transparent:!0,opacity:.25,toneMapped:!1}),w=Ra(c,b,l.strips,oh);w&&i.add(w),o||(o=new mn,i.add(o));let S=[[c,new un({color:"#5a606c"}),l.trusses],[h,new un({color:"#505766",vertexColors:!0,side:Xn}),l.canopies],[c,new un({color:"#3a3f4a"}),l.canopyLips]];for(let[g,_,v]of S){let M=Ra(g,_,v,oh);M&&o.add(M)}return t.id==="taipei-dome"&&t.frames&&Dm({scene:i,venue:t}),{ceilingGroup:o,stripsMat:w?b:null,exitMat:m?x:null}}var uf=1024,ff=1024,iS={half:84.39/2,r:36.5,lane:1.22},sS={"nissan-stadium":{lanes:9,pitch:[72,107],track:"#613b37",line:"#8c7673",outer:"#39443f",turf:["#27382a","#314633"]},"kaohsiung-national-stadium":{lanes:8,track:"#43566c",line:"#7b8b9d",outer:"#593d38",turf:["#2a3a25","#35482d"]}},rS={lanes:8,track:"#3d434e",line:"#525a68",outer:"#393e48",turf:["#25332a","#2f4035"]},oS={"tokyo-dome":53.5,"taipei-dome":53.5,"kyocera-dome-osaka":43.75},aS={"tokyo-dome":{turf:"#2a4434",warn:"#4c362d"},"taipei-dome":{turf:"#384327",warn:"#623f31"},"kyocera-dome-osaka":{turf:"#313f29",warn:"#5b322b"}},Pa=27.43,hf=1.4;function Fm({venue:i,seats:t,prod:e,zStage:n}){let s=i.floor,r=s.w/2,o=s.d/2,a=s.chamfer||0,l=s.shape||[[-r+a,-o],[r-a,-o],[r,-o+a],[r,o-a],[r-a,o],[-r+a,o],[-r,o-a],[-r,-o+a]],c=new Gr;l.forEach(([w,S],g)=>g?c.lineTo(w,-S):c.moveTo(w,-S));let h=new sa(c),f=h.attributes.position,u=h.attributes.uv,d=-r,p=r,y=-o,x=o;for(let w=0;w<f.count;w++)d=Math.min(d,f.getX(w)),p=Math.max(p,f.getX(w)),y=Math.min(y,f.getY(w)),x=Math.max(x,f.getY(w));for(let w=0;w<f.count;w++)u.setXY(w,(f.getX(w)-d)/(p-d),(f.getY(w)-y)/(x-y));let m=new Dn({color:"#c4c8d0",map:lS({venue:i,seats:t,prod:e,zStage:n,poly:l,x0:d,x1:p,y0:y,y1:x}),roughness:.88,metalness:.04}),b=new oe(h,m);return b.rotation.x=-Math.PI/2,b.raycast=()=>{},{mesh:b}}function lS({venue:i,seats:t,prod:e,zStage:n,poly:s,x0:r,x1:o,y0:a,y1:l}){let c=document.createElement("canvas");c.width=uf,c.height=ff;let h=c.getContext("2d"),f=uf/(o-r),u=ff/(l-a),d=D=>(D-r)*f,p=D=>(D+l)*u,y=-a,x=(D,X,B,j,gt)=>{h.fillStyle=D,h.fillRect(d(X),p(B),(j-X)*f,(gt-B)*u)},m=(D,X,B,j,gt)=>{let st=Math.max(1,Math.round(gt*f));h.fillStyle=D,h.fillRect(Math.round(d(X)-st/2),p(B),st,(j-B)*u)},b=(D,X,B,j,gt)=>{let st=Math.max(1,Math.round(gt*u));h.fillStyle=D,h.fillRect(d(B),Math.round(p(X)-st/2),(j-B)*f,st)},w=D=>{h.save(),h.setTransform(f,0,0,u,d(0),p(0)),D(),h.restore()},S=(D,X)=>w(()=>{h.beginPath(),s.forEach(([B,j],gt)=>gt?h.lineTo(B,j):h.moveTo(B,j)),h.closePath(),h.lineJoin="round",h.strokeStyle=D,h.lineWidth=X*2,h.stroke()}),g={g:h,x0:r,x1:o,zMin:-l,zMax:y,rect:x,vLine:m,hLine:b,inMetres:w,strokePoly:S},_=i.floor.d/2,v=e&&e.stage,M=v&&n?n(v.setback+v.d):-_,I=v?v.w:24,E=(t||[]).filter(D=>D.kind==="floor"),N=null;if(E.length){N={x0:1/0,x1:-1/0,z0:1/0,z1:-1/0};for(let D of E)N.x0=Math.min(N.x0,D.x),N.x1=Math.max(N.x1,D.x),N.z0=Math.min(N.z0,D.z),N.z1=Math.max(N.z1,D.z)}let O=cS(i);if(O==="hall"?fS(g):(O==="track"?dS(g,{...rS,...sS[i.id]}):mS(g,oS[i.id]??_*.78,aS[i.id]),N&&Om(g,"#3e414a",N.x0-hf,M,N.x1+hf,Math.min(y,N.z1+hf),!0)),uS(h),N){let D=Math.max(M+1.2,N.z0-.5);x("#262932",-I/2,M,I/2,D),b("#5a606e",D,-I/2,I/2,.12);let{x:X,w:B}=hS(E),j=M+1,gt=Math.min(y,N.z1+3);x("#282b33",X-B/2,j,X+B/2,gt);for(let st of[-1,1])m("#6e6a56",X+st*(B/2-.06),j,gt,.1)}let Z=new cn(c);return Z.colorSpace=Ze,Z.anisotropy=4,Z}function cS(i){let{plan:t,kind:e}=i.shell;return t?.shape==="track"?"track":i.id.includes("dome")||e==="dome"&&i.floor.w>110?"baseball":"hall"}function hS(i){let t=[...new Set(i.map(n=>n.x))].sort((n,s)=>n-s),e=null;for(let n=1;n<t.length;n++){let s=t[n]-t[n-1],r=(t[n]+t[n-1])/2;s>.9&&(!e||Math.abs(r)<Math.abs(e.x)-.01)&&(e={x:r,w:Math.min(.9,s-.5)})}return e||{x:0,w:.9}}function df(i,t){let e=Math.sin(i*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)}function uS(i){for(let t=0;t<9e3;t++)i.fillStyle=t%2?"rgba(255,255,255,.022)":"rgba(0,0,0,.06)",i.fillRect(Math.floor(df(t,1)*uf),Math.floor(df(t,2)*ff),1+(t%3===0),1)}function Om({rect:i,vLine:t,hLine:e},n,s,r,o,a,l){let h="rgba(12,14,20,.34)",f="rgba(12,14,20,.55)";i(n,s,r,o,a);let u=Math.ceil((o-s)/2),d=Math.ceil((a-r)/2);for(let p=0;p<u;p++)for(let y=0;y<d;y++){let x=df(p+1,y+1)-.5,m=s+p*2,b=r+y*2;i(x>0?`rgba(255,255,255,${(x*.07).toFixed(3)})`:`rgba(0,0,0,${(-x*.2).toFixed(3)})`,m,b,Math.min(o,m+2),Math.min(a,b+2))}for(let p=1;p<u;p++)t(p%4?h:f,s+p*2,r,a,.05);for(let p=1;p<d;p++)e(p%4?h:f,r+p*2,s,o,.05);if(l){for(let p of[s,o])t("#2c2f37",p,r,a,.3);e("#2c2f37",a,s,o,.3)}}function fS(i){Om(i,"#484b54",i.x0,i.zMin,i.x1,i.zMax,!1),i.strokePoly("#2e3139",.85),i.strokePoly("#42454e",.65)}function dS({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:o},{lanes:a,pitch:l,track:c,line:h,outer:f,turf:u}){let{half:d,r:p,lane:y}=iS,x=m=>{i.beginPath(),i.moveTo(-m,-d),i.arc(0,-d,m,Math.PI,Math.PI*2),i.lineTo(m,d),i.arc(0,d,m,0,Math.PI),i.closePath()};r(f,t,n,e,s),o(()=>{x(p+a*y),i.fillStyle=c,i.fill(),i.strokeStyle=h,i.lineWidth=.14;for(let w=0;w<=a;w++)x(p+w*y),i.stroke();x(p-.3),i.clip();let m=26,b=(d+p)*2/m;for(let w=0;w<m;w++)i.fillStyle=u[w%2?0:1],i.fillRect(-p,-d-p+w*b,p*2,b+.1);l&&(i.beginPath(),i.rect(-p,-d-p,p*2,(d+p)*2),pS(i,-l[0]/2,-l[1]/2,l[0],l[1],4),i.globalAlpha=.45,i.fillStyle="#2a392f",i.fill("evenodd"))})}function pS(i,t,e,n,s,r){i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function mS({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:o,strokePoly:a},l,{turf:c="#293832",warn:h="#3c3834"}={}){r(c,t,n,e,s);let f=6;for(let u=n,d=0;u<s;u+=f,d++)d%2&&r("rgba(0,0,0,.13)",t,u,e,Math.min(s,u+f));o(()=>{let u=Math.SQRT1_2;i.lineJoin="round",i.strokeStyle="rgba(195,205,215,0.10)",i.lineWidth=.3,i.beginPath(),i.moveTo(0,l),i.lineTo(Pa*u,l-Pa*u),i.lineTo(0,l-Pa*u*2),i.lineTo(-Pa*u,l-Pa*u),i.closePath(),i.stroke(),i.strokeStyle="rgba(195,205,215,0.22)",i.lineWidth=.22,i.beginPath(),i.moveTo(-130*u,l-130*u),i.lineTo(0,l),i.lineTo(130*u,l-130*u),i.stroke()}),a("#322f2c",4.7),a(h,4.5)}var pf=192,so=72,gS=.69,zm=6.5,Bm="system-ui, -apple-system, sans-serif";function xS(i){let e=new Map,n=(s,r)=>s*65536+r;for(let s of i){let r=n(Math.floor(s.x/2),Math.floor(s.z/2)),o=e.get(r);o?o.push(s):e.set(r,[s])}return function(r,o,a,l,c,h,f){let u=Math.cos(a),d=Math.sin(a),p=Math.hypot(l,c)+.35;for(let y=Math.floor((r-p)/2);y<=Math.floor((r+p)/2);y++)for(let x=Math.floor((o-p)/2);x<=Math.floor((o+p)/2);x++)for(let m of e.get(n(y,x))||[]){if(m.y+2.1<=h||m.y>=f)continue;let b=m.x-r,w=m.z-o;if(Math.abs(b*u-w*d)<l+.23&&Math.abs(b*d+w*u)<c+.22)return!1}return!0}}function vS(i){let t=new Map;for(let e of i){if(e.kind==="floor")continue;let n=`${e.block}|${e.yaw.toFixed(2)}`,s=t.get(n);s||(s={n:0,t0:1/0,t1:-1/0,rows:new Map},t.set(n,s));let r=s.rows.get(e.row);if(!r){let a=Math.sin(e.yaw),l=Math.cos(e.yaw);r={block:e.block,level:e.level,y:e.y,yaw:e.yaw,ax:l,az:-a,nx:a,nz:l,t0:1/0,t1:-1/0,sx:0,sz:0,n:0},s.rows.set(e.row,r)}let o=e.x*r.ax+e.z*r.az;r.t0=Math.min(r.t0,o),r.t1=Math.max(r.t1,o),r.sx+=e.x,r.sz+=e.z,r.n++,s.n++}return[...t.values()].map(({n:e,rows:n})=>{let s=[...n.values()].sort((a,l)=>a.y-l.y),r=1/0,o=-1/0;for(let a of s){r=Math.min(r,a.t0),o=Math.max(o,a.t1),a.width=a.t1-a.t0,a.mid=(a.t0+a.t1)/2;let l=a.sx/a.n,c=a.sz/a.n,h=a.mid-(l*a.ax+c*a.az);a.px=l+a.ax*h,a.pz=c+a.az*h}return{n:e,t0:r,t1:o,r0:s[0],rb:s[s.length-1]}})}function _S({r0:i,t0:t,t1:e},n,s){let r=e-t+.42,o=Math.max(1,Math.round(r/7.5)),a=r/o;for(let l=0;l<o;l++){let c=t-.21+(l+.5)*a-i.mid;if(Math.abs(c)>=(a+n)/2)continue;let h=i.px+i.ax*c+i.nx*.5,f=i.pz+i.az*c+i.nz*.5,u=a/2-.02;if(!(i.y<=zm&&s(h,f,i.yaw,u,.2,.2,i.y-.1))&&!s(h,f,i.yaw,u,.14,i.y-.2,i.y+1))return!1}return!0}function yS({seats:i,behind:t,big:e,openRoof:n}){let s=vS(i),r=xS(i),o=Math.sqrt(e),a=new Map;for(let l of s){let{n:c,r0:h}=l,{block:f,y:u,yaw:d,width:p}=h;if(t.has(f)||c<4||!(p>=2.2)||!(u>=.45))continue;let y=`${f}|${h.level}`,x=a.get(y);if(x&&x.width>=p)continue;let m=u<=zm,b=u+(m?.29:.12),w=Math.min(Math.max(1.15,p*.16),2.2*o),S=Math.min(m?.3:.62,.44*o);if(!_S(l,w,r))continue;let g=gS;for(let{rb:M,t0:I,t1:E}of s){let N=M.nx*h.nx+M.nz*h.nz;if(N<.96)continue;let O=(I+E)/2-M.mid,Z=M.px+M.ax*O-M.nx*.675-h.px,D=M.pz+M.az*O-M.nz*.675-h.pz,X=(Z*M.nx+D*M.nz)/N+Math.sqrt(Math.max(0,1-N*N))/N*w/2;if(X+.02<=g||X>1.2||Math.abs(Z*M.ax+D*M.az)>(E-I+1.02+w)/2)continue;let B=M.y+1.4,j=n?Math.min(4.5,M.y+1.2):Math.min(6,M.y+2.4);if(B<=b-S/2||B-j>=b+S/2)continue;let gt=E-I+1.02,st=Math.max(1,Math.round(gt/7.5)),k=gt/st;for(let R=0;R<st;R++){let ht=(R+.5)*k-gt/2;if(Math.abs(ht+Z*M.ax+D*M.az)>=(k+w)/2)continue;let ut=h.px+Z+M.ax*ht-M.nx*.175,J=h.pz+D+M.az*ht-M.nz*.175;if(r(ut,J,M.yaw,k/2-.04,.25,B-j,B+.2)){g=X+.02;break}}}let _=h.px+h.nx*g,v=h.pz+h.nz*g;r(_,v,d,w/2,.02,b-S/2,b+S/2)&&a.set(y,{block:f,yaw:d,width:p,x:_,y:b,z:v,w,h:S})}return[...a.values()]}function MS(i,t,e,n){let s=document.createElement("canvas");s.width=e*pf,s.height=n*so;let r=s.getContext("2d");r.textAlign="center",r.textBaseline="middle",i.forEach(({block:a,w:l,h:c},h)=>{let f=so*l/c;r.setTransform(pf/f,0,0,1,h%e*pf,Math.floor(h/e)*so),r.fillStyle="#171b24",r.fillRect(0,0,f,so),r.fillStyle="rgba(220,232,248,0.16)",r.fillRect(4,4,f-8,4),r.strokeStyle="#626c7e",r.lineWidth=3,r.strokeRect(2.5,2.5,f-5,so-5);let u=String(t&&t[a]||a),d=f-24,p=46;r.font=`700 ${p}px ${Bm}`;let y=r.measureText(u).width;y>d&&(p=Math.floor(p*d/y),r.font=`700 ${p}px ${Bm}`),r.fillStyle="#eef2f8",r.fillText(u,f/2,so/2+3)});let o=new cn(s);return o.colorSpace=Ze,o.anisotropy=4,o}function km({scene:i,venue:t,seats:e,behind:n=new Set,big:s=1,U:r}){let o=yS({seats:e,behind:n,big:s,openRoof:!!(t.shell&&t.shell.roof&&t.shell.roof.open)}),a=o.length;if(!a)return{mesh:null};let l=Math.ceil(Math.sqrt(a)),c=Math.ceil(a/l),h=new Float32Array(a*3),f=new Float32Array(a),u=new Float32Array(a*2),d=new Float32Array(a*2);o.forEach((b,w)=>{h.set([b.x,b.y,b.z],w*3),f[w]=b.yaw,u.set([b.w,b.h],w*2),d.set([w%l,Math.floor(w/l)],w*2)});let p=new Ne(1,1),y=new Ti;y.index=p.index,y.setAttribute("position",p.getAttribute("position")),y.setAttribute("uv",p.getAttribute("uv")),y.setAttribute("aPos",new Qe(h,3)),y.setAttribute("aYaw",new Qe(f,1)),y.setAttribute("aSize",new Qe(u,2)),y.setAttribute("aCell",new Qe(d,2)),y.instanceCount=a;let x=new Fe({uniforms:{uMap:{value:MS(o,t.names,l,c)},uGrid:{value:[l,c]},uHouse:r.uHouse},side:Xn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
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
      }`}),m=new oe(y,x);return m.layers.set(4),m.raycast=()=>{},m.frustumCulled=!1,i.add(m),{mesh:m}}var mf=()=>{},Vm=4,ro=.25,SS=new H(0,1,0),bS=new H(0,0,1);function Hm({scene:i,venue:t,roofY:e=(a,l)=>eo(t,a,l),big:n=1,mobile:s=!1,ceilingGroup:r,wallPanelTexture:o}){let a=t.shell||{},l=a.roof||{};if(l.open)return i.add(wS(n,s)),{lightsMat:null};let c=a.walls.x,h=a.walls.z,f=a.plan||{shape:"rect"},u=a.structure||{type:"none"},d=a.finish||{},p={wx:c,wz:h,roof:l,plan:f,struct:u,finish:d,big:n,center:f.center||[0,0],profile:l.profile||(l.k?"paraboloid":"flat"),depth:u.depth||2.4,yAt:e},y=TS(p,o());y.raycast=mf,i.add(y);let x=[],m=[];u.type==="trusses"?(p.profile==="flat"?DS:LS)(p,x,m):u.type==="trigrid"?NS(p,x,m):u.type==="crossed"?US(p,x,m):u.type==="rings"?BS(p,x,m):(oo(p,m,12,f.r*.35),oo(p,m,18,f.r*.68));let b=m.length?new We({color:"#fff4e0",transparent:!0,opacity:.92}):null,w=[ES(p),Gm(IS(),new un({color:u.color||"#626873"}),x),Gm(new hn(.5,.5,1,12),b,m)];for(let S of w)S&&(S.raycast=mf,S.layers.set(Vm),r.add(S));return{lightsMat:b}}function wS(i,t){let e=[],n=210*i;for(let o=0;o<(t?180:320);o++){let a=Math.sin(o*12.9898)*43758.5453,l=Math.sin(o*78.233)*43758.5453,c=(a-Math.floor(a))*Math.PI*2,h=.14+(l-Math.floor(l))*.42;e.push(Math.cos(c)*Math.cos(h)*n,Math.sin(h)*n+20,Math.sin(c)*Math.cos(h)*n)}let s=new dn;s.setAttribute("position",new Ve(e,3));let r=new Qs(s,new zr({color:"#cfdcf5",size:1.4*i,transparent:!0,opacity:.55,fog:!1}));return r.raycast=mf,r.layers.set(Vm),r}function TS({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:[o,a],profile:l,depth:c,yAt:h},f){let u=e.shape==="circle",d=e.r,p;u?p=Math.max(h(o,a),h(o+d,a),h(o,a+d))+1.5:(p=Math.max(h(i,t),h(0,0),h(i,0),h(0,t))+1.2,n.side==="above"&&(n.depth||l==="flat")&&(p=Math.max(p,r.y0+c+1.2))),f.repeat.set(u?Math.max(12,Math.round(2*Math.PI*d/14)):Math.max(6,Math.round(i/6)),Math.max(3,Math.round(p/8)));let y=new oe(u?new hn(d,d,p,64,1,!0):new ke(i*2,p,t*2),new Dn({color:u&&s.wall==="concrete"?"#56585e":"#4a4c52",map:f,roughness:.9,metalness:.05,side:Yn}));return y.position.set(u?o:0,p/2-.05,u?a:0),y}var AS={concrete:"#7a7e86",steel:"#454a54",membrane:"#d3dae4","super-ring":"#666b72",lattice:"#2b2e34"};function ES({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:o,profile:a,depth:l,yAt:c}){if(a==="cap"){let y=AS[s.roof]||"#646874",x=n.type==="rings",m=new un({color:y,vertexColors:!0,side:x?Xe:Xn}),b=CS(o,e.r+.5,c,x?(w,S,g)=>OS({plan:e,center:o,yAt:c},w,S,g):null);if(s.roof==="membrane"){let{pitch:w,offset:S}=Wm(e,n),g=b.attributes.position,_=[];for(let v=0;v<g.count;v++){let M=g.getX(v)-o[0],I=g.getZ(v)-o[1];_.push((M+I)*Math.SQRT1_2/w-S,(I-M)*Math.SQRT1_2/w-S)}b.setAttribute("uv",new Ve(_,2)),m.map=RS()}return new oe(b,m)}let h=a==="flat",f=h?2:28,u=new Ne(i*2,t*2,f,f);if(u.rotateX(Math.PI/2),h){let y=new oe(u,new un({color:"#42464e",side:Xn}));return y.position.y=r.y0+(n.side==="above"?l:0)+.15,y}let d=u.attributes.position;for(let y=0;y<d.count;y++)d.setY(y,c(d.getX(y),d.getZ(y))+ro);if(u.computeVertexNormals(),s.roof!=="timber-louver")return new oe(u,new un({color:"#42464e",side:Xn}));let p=PS();return p.repeat.set(Math.max(4,Math.round(i/14)),Math.max(4,Math.round(t/10))),new oe(u,new un({color:"#c4b4a0",map:p,side:Xn}))}function CS([i,t],e,n,s){let a=[],l=[],c=[],h=(d,p,y)=>{a.push(d,n(d,p)+ro,p);let x=1.05-.33*(y/10);l.push(x,x,x)};h(i,t,0);for(let d=1;d<=10;d++)for(let p=0;p<48;p++){let y=p/48*Math.PI*2,x=e*d/10;h(i+Math.cos(y)*x,t+Math.sin(y)*x,d)}let f=(d,p)=>d?1+(d-1)*48+p%48:0;for(let d=0;d<10;d++)for(let p=0;p<48;p++){let y=f(d,p),x=f(d+1,p),m=f(d+1,p+1),b=f(d,p+1);c.push(y,x,m),d&&c.push(y,m,b)}s&&s(a,l,c);let u=new dn;return u.setAttribute("position",new Ve(a,3)),u.setAttribute("color",new Ve(l,3)),u.setIndex(c),u.computeVertexNormals(),u}function RS(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createImageData(128,128);for(let r=0;r<128;r++)for(let o=0;o<128;o++){let a=Math.min(o,127-o)/64,l=Math.min(r,127-r)/(128/2),c=1-.17*Math.pow(1-a,4)-.17*Math.pow(1-l,4),h=Math.abs(o-128/2)<1||Math.abs(r-128/2)<1?.95:1,f=Math.round(255*c*h),u=(r*128+o)*4;n.data[u]=f,n.data[u+1]=f,n.data[u+2]=Math.round(f*.985),n.data[u+3]=255}e.putImageData(n,0,0);let s=new cn(t);return s.wrapS=s.wrapT=Mi,s.colorSpace=Ze,s.anisotropy=4,s}function PS(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#2d2722",t.fillRect(0,0,256,256);let e=[140,114,88],n=[164,136,106];for(let r=0;r<32;r++){let o=Math.sin((r+1)*12.9898)*43758.5453,a=o-Math.floor(o);t.fillStyle=`rgb(${e.map((l,c)=>Math.round(l+(n[c]-l)*a)).join(",")})`,t.fillRect(0,r*8+1,256,6)}t.fillStyle="#1e2026",t.globalAlpha=.5;for(let r of[0,126,254])t.fillRect(r,0,r===126?4:2,256);t.globalAlpha=1;let s=new cn(i);return s.wrapS=s.wrapT=Mi,s.colorSpace=Ze,s.anisotropy=4,s}function IS(){let i=new ke(1,1,1);return i.setIndex(Array.from(i.index.array).slice(0,24)),i.clearGroups(),i}function Gm(i,t,e){if(!e.length)return null;let n=new bn(i,t,e.length);return e.forEach((s,r)=>n.setMatrixAt(r,s)),n}function ai(i,t,e,n,s){let r=new H(...t),o=new H(...e),a=o.clone().sub(r),l=a.length();l<1e-4||(a.divideScalar(l),a.z<0&&a.negate(),i.push(new Pe().compose(r.add(o).multiplyScalar(.5),new Sn().setFromUnitVectors(bS,a),new H(n,s,l))))}function gf(i,t,e,n,s,r){let a=new H((t(e-.5,n)-t(e+.5,n))/1,1,(t(e,n-.5)-t(e,n+.5))/1).normalize();i.push(new Pe().compose(new H(e,t(e,n)+s,n),new Sn().setFromUnitVectors(SS,a),new H(r,.08,r)))}function oo({center:[i,t],yAt:e,big:n},s,r,o){for(let a=0;a<r;a++){let l=(a+.5)/r*Math.PI*2;gf(s,e,i+Math.cos(l)*o,t+Math.sin(l)*o,-.15,.9*n)}}function LS({wx:i,wz:t,struct:e,big:n,yAt:s},r,o){let a=e.count||22,l=8,c=i-.6;for(let h=0;h<a;h++){let f=-t+3+(t*2-6)*h/(a-1),u=(d,p)=>{let y=-c+c*2*d/l;return[y,s(y,f)+p,f]};for(let d=0;d<=l&&(ai(r,u(d,-.25),u(d,.9),.2,.2),d!==l);d++)ai(r,u(d,-.25),u(d+1,-.25),.34,.16),ai(r,u(d,.9),u(d+1,.9),.3,.16);if(h%3===1)for(let d=-2;d<=2;d++)gf(o,s,d/2*i*.74,f,-.32,.9*n)}}function DS({wx:i,wz:t,roof:e,struct:n,depth:s,big:r,yAt:o},a,l){let c=n.count||16,h=8,f=i-.5,u=.24,d=e.y0+u/2,p=e.y0+s;for(let y=0;y<c;y++){let x=-t+6+(t*2-12)*y/(c-1),m=(b,w)=>[-f+f*2*b/h,w,x];for(let b=0;b<=h&&(ai(a,m(b,d),m(b,p),.14,.14),b!==h);b++){ai(a,m(b,d),m(b+1,d),u,u),ai(a,m(b,p),m(b+1,p),u,u);let w=b%2===0;ai(a,m(b,w?d:p),m(b+1,w?p:d),.16,.16)}if(y%2===0)for(let b=0;b<6;b++)gf(l,o,i*(-.85+.34*b),x,-.04,1.1*r)}}function NS({plan:i,struct:t,center:[e,n],yAt:s,big:r},o,a){let l=t.rings||5,c=t.segments||24,h=i.r-.4,f=.2,u=(d,p)=>{let y=p/c*Math.PI*2,x=h*d/l,m=e+Math.cos(y)*x,b=n+Math.sin(y)*x;return[m,s(m,b)-.35,b]};for(let d=1;d<=l;d++)for(let p=0;p<c;p++){if(ai(o,u(d,p),u(d,p+1),f,f),ai(o,u(d-1,p),u(d,p),f,f),d===1)continue;let y=(d+p)%2;ai(o,u(d-1,p+y),u(d,p+1-y),f*.8,f*.8)}oo({center:[e,n],yAt:s,big:r},a,8,h*1.5/l),oo({center:[e,n],yAt:s,big:r},a,24,h*(l-1.5)/l)}function Wm(i,t){let e=Math.round(t.count/2),n=i.r*2/(e+1);return{n:e,pitch:n,offset:(e-1)/2%1}}function US({plan:i,struct:t,center:[e,n],yAt:s,big:r},o,a){let{n:l,pitch:c}=Wm(i,t),h=i.r-.4,f=t.thick,u=Math.SQRT1_2;for(let d=0;d<l;d++){let p=(d-(l-1)/2)*c,y=Math.sqrt(h*h-p*p),x=[-y];for(let m=0;m<l;m++){let b=(m-(l-1)/2)*c;Math.abs(b)<y-.5&&x.push(b)}x.push(y);for(let m of[1,-1]){let b=w=>{let S=e+(m>0?p-w:w-p)*u,g=n+(p+w)*u;return[S,s(S,g)+ro-f/2,g]};for(let w=1;w<x.length;w++)ai(o,b(x[w-1]),b(x[w]),f,f)}}oo({center:[e,n],yAt:(d,p)=>s(d,p)-f,big:r},a,36,i.r*.94)}var FS=[[.24,.3],[.3,.36],[.405,.465],[.465,.525],[.565,.63],[.63,.695]],Xm=.21,Ia=48;function OS({plan:i,center:[t,e],yAt:n},s,r,o){let a=u=>n(t+u,e),l=(u,d,p,y,x,m)=>{let b=s.length/3;for(let w=0;w<Ia;w++){let S=w/Ia*Math.PI*2,g=Math.cos(S),_=Math.sin(S);s.push(t+g*u,d,e+_*u,t+g*p,y,e+_*p),r.push(x,x,x,m,m,m)}for(let w=0;w<Ia;w++){let S=b+w*2,g=S+1,_=(w+1)%Ia,v=b+_*2,M=v+1;o.push(S,g,M,S,M,v)}};for(let[u,d]of FS){let p=u*i.r,y=d*i.r,x=a(y)-.45,m=x+(a(p)-a(y))*.45;l(p,m,y,x,2.9*.82,2.9),l(p,a(p)+ro,p,m,2.9*.3,2.9*.55),l(y,x,y,a(y)+ro,2.9*.6,2.9*.35)}let h=Xm*i.r,f=a(h)-.45;l(.02,f+1.1,h*.5,f+.8,2.9*.75,2.9*.85),l(h*.5,f+.8,h,f,2.9*.85,2.9),l(h,f,h,a(h)+ro,2.9*.6,2.9*.35)}function BS({plan:i,center:[t,e],yAt:n,big:s},r,o){let a=Ia,l=(h,f,u)=>{let d=f/a*Math.PI*2,p=t+Math.cos(d)*h*i.r,y=e+Math.sin(d)*h*i.r;return[p,n(p,y)+u,y]};for(let[h,f]of[[Xm,.24],[.36,.405],[.525,.565]])for(let u=0;u<a;u++)ai(r,l(u%2?h:f,u,-.3),l(u%2?f:h,u+1,-.3),.22,.22);let c=[.7,.845,.99];for(let h=1;h<c.length;h++)for(let f=0;f<a;f++){let u=(h+f)%2;ai(r,l(c[h],f,-.45),l(c[h],f+1,-.45),.4,.4),ai(r,l(c[h-1],f+u,-.45),l(c[h],f+1-u,-.45),.36,.36)}oo({center:[t,e],yAt:(h,f)=>n(h,f)-.6,big:s},o,36,i.r*.712)}var Ym=.45,zS=.3,kS=6,GS=new Yt("#15171c"),VS=new Yt("#101824"),HS=new Yt("#263850");function WS(i){let t=i.shell||{},e=t.plan&&t.plan.center||[0,0],n=[];for(let s of t.boards||[]){let[r,o]=s.c||e;for(let a of s.mirror?[1,-1]:[1]){let l=s.curve?Math.max(1,Math.round(s.w/kS)):1,c=s.w/s.r;for(let h=0;h<l;h++){let f=a*(s.a*Math.PI/180)+(s.curve?((h+.5)/l-.5)*c:0),u=l>1?2*s.r*Math.tan(c/l/2):s.w;n.push({id:s.id,w:u,h:s.h,pad:s.pad??zS,single:l===1,yaw:f+Math.PI,x:r+Math.sin(f)*s.r,y:s.y0+s.h/2,z:o+Math.cos(f)*s.r})}}}return n}function XS(i){return new Pe().compose(new H(i.x,i.y,i.z),new Sn().setFromEuler(new Si(0,i.yaw,0)),new H(i.w+(i.single?i.pad*2:0),i.h+i.pad*2,Ym))}function qm({venue:i,ceilingGroup:t}){let e=WS(i);if(!e.length)return{boardsMat:null};let n=[],s=[],r=[],o=(u,d,p)=>{u.applyMatrix4(d);let y=u.attributes.position,x=n.length/3;for(let m=0;m<y.count;m++){let b=p(y.getY(m));n.push(y.getX(m),y.getY(m),y.getZ(m)),s.push(b.r,b.g,b.b)}for(let m of u.index.array)r.push(x+m)},a=new H,l=new Yt;for(let u of e){o(new ke(1,1,1),XS(u),()=>GS),a.set(Math.sin(u.yaw),0,Math.cos(u.yaw)).multiplyScalar(Ym/2+.03);let d=new Pe().makeRotationY(u.yaw).setPosition(u.x+a.x,u.y,u.z+a.z);o(new Ne(u.w,u.h),d,p=>l.lerpColors(VS,HS,(p-u.y)/u.h+.5))}let c=new dn;c.setAttribute("position",new Ve(n,3)),c.setAttribute("color",new Ve(s,3)),c.setIndex(r);let h=new We({vertexColors:!0}),f=new oe(c,h);return f.raycast=()=>{},f.layers.set(4),t.add(f),{boardsMat:h}}function YS(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t^=t>>>15,t=Math.imul(t,2246822519),t^=t>>>13,(t>>>0)/4294967296}function Zm(i,t){let e=i.seatColors;if(!e||!e.rules||!e.rules.length)return null;let[n,s]=i.shell.plan&&i.shell.plan.center||[0,0],r=new Map,o=new Map;for(let a of t){if(a.kind==="floor")continue;let l=r.get(a.block);l?(l[0]+=a.x,l[1]+=a.z,l[2]++):r.set(a.block,[a.x,a.z,1])}for(let[a,[l,c,h]]of r){let f=Math.abs(Math.atan2(l/h-n,c/h-s))*180/Math.PI;o.set(a,e.rules.find(u=>(!u.prefix||a.startsWith(u.prefix))&&(!u.a||f>=u.a[0]&&f<=u.a[1])))}return a=>{if(a.kind==="floor")return null;let l=o.get(a.block);if(!l)return null;if(l.colors.length===1)return l.colors[0];let[c,h]=l.patch||[1,1];return l.colors[Math.floor(YS(`${a.block}|${Math.floor(a.row/c)}|${Math.floor(a.num/h)}`)*l.colors.length)]}}var qS=["#5d9dfe","#5fd4ff","#f2efe8","#ff4a5a","#ff7ab8","#a374ff","#ffd84a","#4ee08a"],ZS={"1F":"#59647d","2F":"#3f5f9e","3F":"#4b4f93","4F":"#5a4a8c","5F":"#4b4f93","6F":"#7a5288",BAL:"#7a5288",B1:"#59647d",L2:"#3f5f9e",L3:"#7a5288",L4:"#4b4f93",L5:"#5a4a8c"},Km=new Yt("#f59e0b"),zs=60,ah=28,KS=new H(46,52,78),$S=new H(0,4,-6),$m=()=>{},La=new ln;function ks(i,t,e,n=1,s=1,r=1,o=0,a=0){return La.position.set(i,t,e),La.rotation.set(a,o,0),La.scale.set(n,s,r),La.updateMatrix(),La.matrix.clone()}function ao(i,t,e,n){if(!n.length)return;let s=new bn(t,e,n.length);n.forEach((r,o)=>s.setMatrixAt(o,r)),s.raycast=$m,i.add(s)}function xA(i,{venue:t,prod:e,seats:n,targets:s,heights:r,screens:o,area:a,screenText:l=null,reduce:c=!1,mobile:h=!1,arrive:f=!0,canvas:u=null,context:d=null,initialSeat:p=null,initialEye:y=1.55,initialStand:x=!0,initialCompare:m=null,onPick:b,onZoom:w,onContextLost:S=null,onContextRestored:g=null}={}){let _=e.venues&&e.venues[t.id]||{},v=new Set(_.behind||[]),M=a?a.z0:-t.floor.d/2,I=M>-t.floor.d/2+.5,E=C=>M+C,N=((e.venues||{})[t.id]||{}).partition,O=N!=null?E(N):null,Z=a?a.z1:t.floor.d/2,D=Z-M,X=O!=null||I,B=Math.max(1,t.shell.walls.x/57),j=!X||B>1,gt=j?KS.clone().multiplyScalar(B>1?B*1.1:1):new H(t.shell.walls.x*.9,D*.42,Z-D*.05),st=j?$S.clone().multiplyScalar(B):new H(0,0,M+D*.45),k=o||e.screens||[],R=(C,V=0)=>new H(C[0],C[1]+V,E(C[2])),ht={antialias:!h,alpha:!0,powerPreference:"high-performance"};u&&d&&(ht.canvas=u,ht.context=d);let ut=new Kc(ht);ut.debug.checkShaderErrors=/[?&]debug(3d)?(=|&|$)/.test(location.search);let J=Math.min(devicePixelRatio||1,h?1.5:2),et=J;ut.setPixelRatio(et),ut.outputColorSpace=Ze,ut.toneMapping=pa,ut.toneMappingExposure=1.12,ut.domElement.setAttribute("aria-hidden","true"),ut.domElement.tabIndex=-1,i.prepend(ut.domElement);let at=new Vo,It=t.shell.roof.open?"#090f1d":"#15161a";at.background=new Yt(It),at.fog=new Go(It,90*B,220*B);let Q=new Ln(50,1,p?.2:1.5,500*B);Q.position.copy(gt),Q.lookAt(st);let Lt=new aa("#fff3e2","#a89f92",1.6);at.add(Lt);let Ht=new Xr("#fff6ea",1.4);Ht.position.set(-30,60,40),at.add(Ht);let wt=new Xr("#7cc8ff",1.2);wt.position.set(0,20,-40),at.add(wt);let Zt=t.floor,{mesh:Xt}=Fm({venue:t,seats:n,prod:e,zStage:E});at.add(Xt);let Ut=t.shell.plan||{},[Kt,ae]=Ut.center||[0,0],_e=Math.max(t.shell.walls.x,(Ut.r||0)+Math.abs(Kt))+4,Qt=Math.max(t.shell.walls.z,(Ut.r||0)+Math.abs(ae))+4,ue=new oe(new Ne(_e*2,Qt*2),new un({color:t.id==="taipei-dome"?"#1a1c22":"#34373e"}));ue.rotation.x=-Math.PI/2,ue.position.y=-.02,at.add(ue);let ce=t.shell.walls.x,ye=t.shell.walls.z,Ce=t.shell.roof,Ae=(C,V)=>eo(t,C,V),q=new mn;at.add(q);let Se=Hm({scene:at,venue:t,roofY:Ae,big:B,mobile:h,ceilingGroup:q,wallPanelTexture:ob}),{boardsMat:Me}=qm({venue:t,ceilingGroup:q});{let C=new un({color:"#121829"}),V=new un({color:"#1a2238",transparent:!0,opacity:.45,depthWrite:!1}),ft=t.shell.dropWalls;if(ft)for(let lt of ft.z){if(O!=null&&lt>=O-.5||I&&lt<=M+.5)continue;let yt=Ae(0,lt),vt=new oe(new ke(ce*2,yt-ft.y,.4),V);vt.position.set(0,(yt+ft.y)/2,lt),at.add(vt)}if(I){let lt=Ce.open||!!Zt.shape,yt=lt?Math.min(e.stage.header?e.stage.header.y:28,Ae(0,M)):Ae(0,M),vt=new oe(new Ne(lt?Math.min(ce*2,e.stage.w):ce*2,yt),new un({color:"#05070c"}));vt.position.set(0,yt/2,M),at.add(vt)}if(O!=null){let lt=Ae(0,O),yt=new oe(new Ne(ce*2,lt),C);yt.rotation.y=Math.PI,yt.position.set(0,lt/2,O),at.add(yt)}}let zt=new ln,Ot=t.id==="taipei-dome"&&t.frames?null:ih(n);{let C=Ot?Ot.treads:Rm(n),V=new ke(1,1,1);{let lt=V.attributes.position,yt=new Float32Array(lt.count*3);for(let vt=0;vt<lt.count;vt++){let Bt=lt.getY(vt)>0?lt.getZ(vt)>0?1.15:.6:.25;yt[vt*3]=yt[vt*3+1]=yt[vt*3+2]=Bt}V.setAttribute("color",new Ve(yt,3))}let ft=new bn(V,new un({color:"#6b6e76",vertexColors:!0}),C.length);C.forEach((lt,yt)=>{zt.position.set(lt.x,lt.y,lt.z),zt.rotation.set(0,lt.yaw,0),zt.scale.set(lt.w,lt.h,lt.d),zt.updateMatrix(),ft.setMatrixAt(yt,zt.matrix)}),at.add(ft)}let{stripsMat:Tt,exitMat:Vt}=Um({scene:at,venue:t,prod:e,seats:n,zStage:E,big:B,ceilingGroup:q,bowl:Ot}),qt=nb(),L=new un({color:"#ffffff",vertexColors:!0}),T=[],nt=new Array(n.length),Et=new Array(n.length),Ct=new Map,kt=Et,Gt="level",At=Zm(t,n),Rt=null;{let C=new Map,V=(lt,yt)=>{let vt=lt+(yt?"|b":""),Bt=C.get(vt);return Bt||(Bt=new Yt(ZS[lt]||"#556"),yt&&Bt.multiplyScalar(.45),C.set(vt,Bt)),Bt},ft=Array.from({length:9},()=>[]);for(let lt=0;lt<n.length;lt++){let yt=n[lt];ft[yt.kind==="floor"?0:1+(Math.floor((Math.atan2(yt.x,yt.z)+Math.PI)/(Math.PI*2)*8)&7)].push(lt)}for(let lt of ft){let yt=lt.length;if(!yt)continue;let vt=new bn(qt,L,yt),Bt=vt.instanceMatrix.array,xe=new Uint32Array(yt);for(let De=0;De<yt;De++){let $e=lt[De],In=n[$e],we=De*16,pn=Math.cos(In.yaw),on=Math.sin(In.yaw);Bt[we]=pn,Bt[we+1]=0,Bt[we+2]=-on,Bt[we+3]=0,Bt[we+4]=0,Bt[we+5]=1,Bt[we+6]=0,Bt[we+7]=0,Bt[we+8]=on,Bt[we+9]=0,Bt[we+10]=pn,Bt[we+11]=0,Bt[we+12]=In.x,Bt[we+13]=In.y,Bt[we+14]=In.z,Bt[we+15]=1;let yn=V(In.kind==="floor"?"1F":In.level,v.has(In.block));vt.setColorAt(De,yn),xe[De]=$e,nt[$e]={mesh:vt,localIdx:De},Ct.set(In,$e),Et[$e]=yn}vt.instanceMatrix.needsUpdate=!0,vt.instanceColor&&(vt.instanceColor.needsUpdate=!0),vt.computeBoundingBox(),vt.computeBoundingSphere(),vt.frustumCulled=!0,vt.layers.set(4),vt.userData.globalIndices=xe,at.add(vt),T.push(vt)}}let Wt=new mn;Wt.visible=!1,at.add(Wt);let Y=!1;function Pt(){if(Y)return;Y=!0;let C=new Map;for(let V=0;V<n.length;V++){let ft=n[V],lt=C.get(ft.block);lt||(lt={n:0,x:0,y:0,z:0,floor:ft.kind==="floor"},C.set(ft.block,lt)),lt.n++,lt.x+=ft.x,ft.y>lt.y&&(lt.y=ft.y),lt.z+=ft.z}C.size&&Wt.add(JS(C,t.names))}let $=e.stage,P=new mn;at.add(P);let F=rb();F.repeat.set(Math.max(4,Math.round($.w/4)),Math.max(2,Math.round($.d/4)));let W=new Dn({color:"#232a3e",map:F,roughness:.34,metalness:.45}),pt=new oe(new ke($.w,$.h,$.d),W);pt.position.set(0,$.h/2,E($.setback+$.d/2)),P.add(pt);let ot=rm(),rt=new Ne(1,1),xt={value:new Yt("#5fd4ff")};function G(C,V=1,ft=.65){let lt=new Fe({uniforms:{...ot,uMap:{value:C},uRimCol:xt,uOp:{value:V},uRim:{value:ft},uStep:{value:[1/(C.image?C.image.width:160),1/(C.image?C.image.height:180)]}},transparent:!0,depthWrite:!1,side:Xe,vertexShader:`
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
        }`}),yt=new oe(rt,lt);return yt.raycast=$m,yt.frustumCulled=!1,yt}{let C=new Dn({color:"#10141f",roughness:.65,metalness:.25}),V=new ke(.95,.36,.55),ft=E($.setback+$.d-.7),lt=$.w>45?8:6,yt=[];for(let $e=0;$e<lt;$e++)yt.push(ks((($e+.5)/lt-.5)*($.w*.72),$.h+.18,ft,1,1,1,0,.28));ao(P,V,C,yt);let vt=e.cage&&e.cage.baseH?e.cage:null,Bt=E($.setback+Math.min($.d-2,vt?vt.at[2]-$.setback+vt.d/2+1.4:$.riser?($.riser.z||0)+$.riser.d+2.2:$.d*.55)),xe=vt?Math.max(vt.w*.76,8.6):Math.min($.w*.36,14),De=[["guitar",-xe],["drums",-xe*.34],["bass",xe*.34],["keys",xe]];for(let[$e,In]of De){let we=G(ab($e),.9,.55);we.scale.set($e==="drums"?2.1:1.4,1.95,1),we.position.set(In,$.h+.98,Bt),P.add(we)}}let z=km({scene:at,venue:t,seats:n,behind:v,big:B,U:ot});ot.uFog.value=.011,ot.uCen.value=[0,7];let ct=lm(ot),bt=new oe(new ke($.w,.12,.05),ct);bt.position.set(0,$.h-.08,E($.setback+$.d)+.03),P.add(bt);let Dt={front:E($.setback+$.d),top:$.h,truss:16,back:Z,width:t.floor.w,cage:R(e.cage.at)},Nt=mm({renderer:ut,scene:at,U:ot,reduce:c,mobile:h,seats:n,stage:Dt}),it=$.riser;if(it){let C=$.setback+(it.z||0),V=new oe(new ke(it.w,it.h,it.d),W);V.position.set(0,$.h+it.h/2,E(C+it.d/2)),P.add(V);let ft=new oe(new Ne(it.w,it.h));Nt.add(ft,"riser",{w:it.w,h:it.h,x:0,y:$.h+it.h/2}),ft.position.set(0,$.h+it.h/2,E(C+it.d)+.03),P.add(ft);for(let lt of it.boxes||[]){let yt=C+(lt.z==null?(it.d-lt.d)/2:lt.z)+lt.d/2,vt=$.h+it.h,Bt=new oe(new ke(lt.w,lt.h,lt.d),W);Bt.position.set(lt.x,vt+lt.h/2,E(yt)),P.add(Bt);let xe=new oe(new Ne(lt.w,lt.h));Nt.add(xe,"box",{w:lt.w,h:lt.h,x:lt.x,y:vt+lt.h/2}),xe.position.set(lt.x,vt+lt.h/2,E(yt+lt.d/2)+.03),P.add(xe)}}for(let[C,V,ft,lt]of $.hang||[]){let yt=new oe(new ke(ft,lt,1.2),new un({color:"#07090f"}));yt.position.set(C,V+lt/2,E($.setback+1)),P.add(yt)}let U=e.cage,Mt=R(U.at),St=new mn;St.position.copy(Mt),P.add(St);let tt=new Dn({color:"#4a5366",metalness:.78,roughness:.28,emissive:"#101c32",emissiveIntensity:.24}),Ft=new Wr("#5fd4ff",16,95*B,1.35);Ft.position.set(Mt.x,Mt.y+3.2,Mt.z+5),at.add(Ft);let ee=Math.min(34,Math.max(18,D*.42)),le={uVidCol:{value:new Yt("#02b4f5")},uVidMix:{value:0},uVidLuma:{value:.6}},ne=new Fe({uniforms:{...ot,...le},transparent:!0,depthWrite:!1,blending:tn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`}),jt=new oe(new Ne($.w*1.45,ee),ne);jt.rotation.x=-Math.PI/2,jt.position.set(0,.025,E($.setback+$.d)+ee/2-1),at.add(jt);{let C=2*(U.w+U.d),V=U.bars,ft=new hn(U.bar,U.bar,U.h,6),lt=[];if(U.shape==="round")for(let yt=0;yt<V;yt++){let vt=yt/V*Math.PI*2;lt.push(ks(Math.cos(vt)*U.w/2,U.h/2,Math.sin(vt)*U.d/2))}else for(let yt=0;yt<V;yt++){let vt=yt/V*C,Bt,xe;vt<U.w?(Bt=-U.w/2+vt,xe=-U.d/2):(vt-=U.w)<U.d?(Bt=U.w/2,xe=-U.d/2+vt):(vt-=U.d)<U.w?(Bt=U.w/2-vt,xe=U.d/2):(vt-=U.w,Bt=-U.w/2,xe=U.d/2-vt),lt.push(ks(Bt,U.h/2,xe))}if(ao(St,ft,tt,lt),U.shape==="round"){if(U.baseH){let Bt=new Fe({uniforms:{...ot},side:Xe,vertexShader:"varying vec2 vUv; varying vec3 vN; void main() { vUv = uv; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
            }`}),xe=new oe(new hn(U.w/2,U.w/2,U.baseH,48,1,!0),Bt);xe.position.y=-U.baseH/2,St.add(xe);let De=new oe(new hn(U.w/2,U.w/2,.08,48),W);De.position.y=-.04,St.add(De)}if(U.ledMesh){let Bt=new Fe({uniforms:{...ot},transparent:!0,depthWrite:!1,side:Xe,vertexShader:"varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`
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
            }`}),xe=new oe(new hn(U.w/2-.03,U.w/2-.03,U.h,48,1,!0),Bt);xe.position.y=U.h/2,xe.renderOrder=2,St.add(xe)}let yt=Math.max(2,Math.round(U.h/2.2)+1),vt=U.ledMesh?Array.from({length:yt},(Bt,xe)=>xe===0?.04:xe===yt-1?U.h:xe/(yt-1)*U.h):[.04,U.h];for(let Bt of vt){let xe=new oe(new hn(U.w/2,U.w/2,Bt===U.h||Bt<.1?.12:.04,40,1,!0),tt);xe.position.y=Bt,St.add(xe)}}else{let yt=[];for(let vt of[.04,U.h])for(let[Bt,xe,De,$e]of[[U.w,.08,0,-U.d/2],[U.w,.08,0,U.d/2],[.08,U.d,-U.w/2,0],[.08,U.d,U.w/2,0]])yt.push(ks(De,vt,$e,Bt,.08,xe));ao(St,new ke(1,1,1),tt,yt)}if(U.roof==="flat"){let yt=new oe(U.shape==="round"?new hn(U.w/2,U.w/2,.04,32).toNonIndexed():new Ne(U.w,U.d),new We({color:"#101522",transparent:!0,opacity:.6,side:Xe}));U.shape!=="round"&&(yt.rotation.x=-Math.PI/2),yt.position.y=U.h,St.add(yt)}var ie=eb(),de=tb(),fe=new wi(new pi({map:ie,color:"#5fd4ff",transparent:!0,opacity:.55,blending:tn,depthWrite:!1,toneMapped:!1}));fe.scale.set(2.8,3.2,1),fe.position.set(0,1.25,-.05),St.add(fe);var ge=G(de,1,.85);ge.scale.set(1.25,2.1,1),ge.position.set(0,1.05,0),ge.renderOrder=1,St.add(ge);var Ye=new Fe({uniforms:{uCol:{value:new Yt("#7cc8ff")},uI:{value:.22}},transparent:!0,depthWrite:!1,blending:tn,side:Xe,vertexShader:`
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
        }`}),Je=new oe(new Ko(U.w*.75,12,24,1,!0),Ye);Je.position.set(0,6,0),St.add(Je)}let be=null,wn=[],qn=ib(),A=new Yt("#3a404c"),K=new Yt("#9aa4b8"),_t=new Yt("#768096"),dt=new er({matcap:qn,color:A}),mt=new er({matcap:qn,color:K}),$t=new We({color:"#28324a"}),he=ie,Jt=[],se=[],ve=[];for(let C of k){let V=R(C.at),ft=(C.yaw||0)*Math.PI/180,lt=Math.sin(ft),yt=Math.cos(ft);Jt.push(ks(V.x-lt*.25,V.y,V.z-yt*.25,C.w+.5,C.h+.5,.42,ft));let vt=new oe(new Ne(C.w,C.h),C.feed==="penlight"?new We({map:jS(C.w/C.h,l),toneMapped:!1}):void 0);C.feed!=="penlight"&&Nt.add(vt,C.role||(C.feed==="cam"?"side":C.w/C.h<.3?"strip":"wall"),{w:C.w,h:C.h,x:V.x,y:V.y}),vt.position.copy(V),vt.rotation.y=ft,at.add(vt),C.feed==="penlight"&&!be&&(be={sc:C,mesh:vt,pos:V,art:vt.material});let Bt=V.y+C.h/2+.38;se.push(ks(V.x-lt*.22,Bt,V.z-yt*.22,C.w+.6,.32,.52,ft));let xe=Math.max(.55,C.w*.34);for(let De of[-1,1]){let $e=V.x+yt*(De*xe)-lt*.24,In=V.z-lt*(De*xe)-yt*.24;if(Ce.open){let we=V.y+C.h/2;if(we>.4){let pn=V.x+yt*(De*xe)-lt*.56,on=V.z-lt*(De*xe)-yt*.56;se.push(ks(pn,we/2,on,.36,we,.36,ft))}}else{let pn=Ae($e,In)-Bt;pn>.4&&ve.push(ks($e,Bt+pn/2,In,1,pn,1))}}if(C.w>=3&&C.h>=2.5){let De=new We({map:he,color:"#3898e8",transparent:!0,opacity:.06,blending:tn,depthWrite:!1,side:Xe,toneMapped:!1}),$e=new oe(new Ne(C.w*1.48,C.h*1.42),De);$e.position.set(V.x-lt*.52,V.y,V.z-yt*.52),$e.rotation.y=ft,$e.layers.set(2),at.add($e),wn.push({mat:De,isMain:C.feed==="penlight"})}}ao(at,new ke(1,1,1),dt,Jt),ao(at,new ke(1,1,1),mt,se),ao(at,new hn(.04,.04,1,5),$t,ve);let Te=new mn;Te.visible=!1,at.add(Te);let Le=E($.setback+$.d),me=$.w+4,Be=sb(me),xn=new er({matcap:qn,color:_t,alphaMap:Be,alphaTest:.45,side:Xe}),qe=Math.max(16,...k.filter(C=>Math.abs(C.at[0])-C.w/2<$.w/2+2).map(C=>C.at[1]+C.h/2+1));Dt.truss=qe;let nn=new oe(new ke(me,.65,.65),xn);if(nn.position.set(0,qe+.3,E($.setback+3)),P.add(nn),$.header){let C=E($.setback+($.header.z||1.8)),V=$.header.y||qe-.2,ft=new oe(new ke($.header.w,.36,.42),mt);ft.position.set(0,V+.22,C),P.add(ft);let lt=new oe(new ke($.header.w,.16,.08),ct);lt.position.set(0,V,C+.24),P.add(lt)}let On=h?10:14,pe=new oe(new Ne(1,1),cm(ot,On,[$.w-2,$.h*.8]));pe.scale.set($.w-2,$.h*.8,1),pe.position.set(0,$.h/2,Le+.04),Te.add(pe);let Rn=be?be.sc.w:20,He=be?be.pos.y+be.sc.h/2:12.6,Ji=be?be.pos.z:E(1);be&&(ot.uCen.value=[be.pos.x,be.pos.y]);let Bn=[[2,1.5,0],[2.8,4,.6],[1.4,.6,.3]],ar=(C,V,ft,lt,yt)=>n.some(vt=>vt.kind!=="floor"&&vt.y<yt&&vt.x>C-.4&&vt.x<V+.4&&vt.z>ft-.4&&vt.z<lt+.4);for(let C of $.panels===!1?[]:[-1,1]){let V=Rn/2+.8;for(let[ft,lt,yt]of Bn){let vt=C*(V+ft/2),Bt=Ji-.4-yt;if(ar(vt-ft/2,vt+ft/2,Bt-.2,Bt+.2,He+lt))break;let xe=Ce.open?He+lt:Math.min(He+lt,Ae(vt,Bt)-1),De=new oe(new Ne(1,1));Nt.add(De,"panel",{w:ft,h:xe-$.h,x:vt,y:($.h+xe)/2,group:"panels"}),De.scale.set(ft,xe-$.h,1),De.position.set(vt,($.h+xe)/2,Bt),Te.add(De),V+=ft+.4}}Nt.finalize();let ii=new Wr("#5fd4ff",0,145*B,1.4);ii.position.set(0,Math.min(20,qe+2),Le+Math.min(18,D*.2)),at.add(ii);let ji=[[-($.w/2-1.5),1],[$.w/2-1.5,1],[-($.w/2-6),1],[$.w/2-6,1],[-(Rn/2+1),0],[Rn/2+1,0]],ze=gm(ot,ji.map(([C,V])=>({x:C,y:$.h+(!V&&it&&Math.abs(C)<it.w/2+.5?it.h:0),z:V?Le-1:E($.setback+1),sx:V?2.2:1.8,sy:V?10:8})));ze.visible=!1,Te.add(ze);let Tn=_m(Te,ot,h?{truss:6,mh:8,up:6,follow:2}:{truss:12,mh:14,up:10,follow:2},{scale:1.6});Tn.beams.forEach(C=>{let{kind:V,i:ft,n:lt}=C.userData,yt=(ft-(lt-1)/2)/Math.max(1,(lt-1)/2);if(V==="truss")C.position.set(yt*($.w/2),qe,E($.setback+3));else if(V==="mh")C.position.set(yt*($.w/2-2),$.h+.3,E($.setback+$.d*.35));else if(V==="up")C.position.set(yt*($.w/2-1),$.h+.1,Le-.3);else{let vt=Math.min(Z-6,ye-4),Bt=(ft?1:-1)*Math.min(30,ce-8);C.position.set(Bt,Math.min(20,Ae(Bt,vt)-2),vt)}}),Tn.placeLenses();let zn=Mm({scene:at,stage:P,U:ot,st:$,mainScreen:be,cagePos:Mt,front:Le,trussY:qe,zBack:Z,venue:t,seats:n,fxCfg:_.fx,mobile:h,reduce:c,silhouetteTex:de,glowTex:ie}),Ke=Sm({scene:at,camera:Q,U:ot,st:$,front:Le,trussY:qe,zBack:Z,venue:t,mobile:h,reduce:c,glowTex:ie}),vn=-99,Zn=99,lr=0,_n=1,xf=1,li=!1,lh=null,ch=-1,hh=h?1:2,Qi=0,Ci=hh,Gs=null,lo=!1;function vf(C){let V=om(ot,C&&C.length?C:["#02b4f5","#f8fafc"]);ct.uniforms.uMono.value=new Set(V.map(ft=>ft.toLowerCase())).size<2?1:0,Tn.setColors(V)}vf(["#02b4f5","#f8fafc"]);function Jm(C){let V=c?0:C*2,ft=V-Math.floor(V);return{t:C,swing:V,amp:.42,hit:c?0:Math.exp(-ft*3.2),raise:.35,colIdx:Math.floor(V/2),bright:1,clap:0,clapPulse:0,jump:0}}let jm=new Yt("#fff3e2"),Qm=new Yt("#7f93d8"),t0=new Yt("#a89f92"),e0=new Yt("#1d202b"),n0=new Yt(Ce.open?"#090f1d":"#15161a"),i0=new Yt("#020308"),s0=new Yt("#c8b078"),r0=new Yt("#f5c86b"),o0=new Yt("#247a58"),a0=new Yt("#34e09e"),l0=new Yt("#ff6b2b"),_f=new Yt("#101c32"),ci=new Yt,kn={active:!1,c1:new Yt("#02b4f5"),c2:new Yt("#5fd4ff"),luma:.6};function c0(C,V,ft){if(!C){kn.active=!1,le.uVidMix.value=0;return}kn.active=!0,kn.c1.setRGB(C[0],C[1],C[2]),V?kn.c2.setRGB(V[0],V[1],V[2]):kn.c2.copy(kn.c1),kn.luma=gn.clamp(ft??.6,0,1),le.uVidCol.value.copy(kn.c1),le.uVidMix.value=1,le.uVidLuma.value=kn.luma}function h0(C,V){_n+=(xf-_n)*Math.min(1,V*(c?60:2.5)),Lt.intensity=.18+2.1*_n,Lt.color.copy(Qm).lerp(jm,_n),Lt.groundColor.copy(e0).lerp(t0,_n),Se&&Se.lightsMat&&(Se.lightsMat.opacity=.05+.87*_n),Me&&Me.color.setScalar(.1+.9*_n),Tt&&(Tt.color.copy(r0).lerp(s0,_n),Tt.opacity=.72-.47*_n),Vt&&Vt.color.copy(a0).lerp(o0,_n),ot.uHouse.value=_n,Ht.intensity=1.4*_n,at.background.copy(i0).lerp(n0,_n),at.fog.color.copy(at.background);let ft=.32+.68*_n;if(dt.color.copy(A).multiplyScalar(ft),mt.color.copy(K).multiplyScalar(ft),xn.color.copy(_t).multiplyScalar(ft),be){let we=ch<0?1:Math.min(1,(C-ch)/900),pn=li&&!c&&we<1?we<.35?Math.floor(we*26)%2?.85:.12:.35+.65*(we-.35)/.65:.22+.78*(1-_n),on=li&&we>=1?Math.max(pn,1-_n*.78):pn;be.art.color.setScalar(on),Nt.setLevel(on)}if(ys>=0&&gh(V),ph.visible=!(An==="over"&&Gt!=="level"&&!li),Te.visible=fo.visible=li||_n<.98,!Te.visible){wt.color.set("#7cc8ff"),wt.intensity=.45,Ft.color.set("#5fd4ff"),Ft.intensity=14,ii.intensity=0,xt.value.set("#5fd4ff"),tt.emissive.copy(_f),tt.emissiveIntensity=.24,Ye.uniforms.uCol.value.set("#7cc8ff"),Ye.uniforms.uI.value=.22,fe.material.color.set("#5fd4ff"),fe.material.opacity=.45,ge.position.set(0,1.05,0),ge.scale.set(1.25,2.1,1);let we=.055*(.4+.6*Nt.level());for(let pn of wn)pn.mat.color.set("#3898e8"),pn.mat.opacity=we;zn.update(V,li,null,_n),Ke.update(V,!1,null,{house:_n,mode:An,cmp:an,pr:et}),Gs=null,Qi=0,lo&&An==="seat"&&sn&&!Pn&&!ti&&(lo=!1,bs()),An!=="ado"&&(ge.visible=!0,fe.visible=!0),Nt.update(C,V,null,!1);return}let lt=C/1e3,yt=lh&&lh(lt)||Jm(lt);if(Gs=yt,am(ot,yt),Nt.update(C,V,yt,li),yt.fire?(vn=yt.t,Zn=.02,Qi=Math.max(Qi,.95)):vn>yt.t+.5?(vn=-99,Zn=99):Zn<3&&(Zn+=V),Qi=Math.max(0,Qi-V*1.9),lr=yt.t,ze.visible=xm(ot,Zn),zn.update(V,li,yt,_n),Ke.update(V,li,yt,{house:_n,mode:An,cmp:an,pr:et}),An!=="ado"){let we=!zn.isRoam();ge.visible=we,fe.visible=we}let vt=ot.uFireK.value,Bt=yt.hit||0,xe=yt.raise||0,De=kn.active?.45+kn.luma*.95:1;ci.copy(ot.uC1.value),kn.active&&ci.lerp(kn.c1,.85),ci.lerp(l0,vt*.78),xt.value.copy(ci);let $e=1-_n;Lt.groundColor.lerp(ci,$e*(.24+Bt*.14+vt*.32)),Lt.color.lerp(ci,$e*(.16+Bt*.1+vt*.22)),Lt.intensity+=$e*(Bt*.08+xe*.05+vt*.14)*De,wt.color.copy(ci),wt.intensity=(.95+Bt*.95+xe*.55+vt*1.4)*De,Ft.color.copy(ci),Ft.intensity=(18+Bt*18+xe*10+vt*28)*De,ii.color.copy(ci),ii.intensity=$e*(11+Bt*12+xe*7+vt*22)*De,tt.emissive.copy(_f).lerp(ci,.55+Bt*.35+vt*.4),tt.emissiveIntensity=(.42+Bt*.45+xe*.22+vt*.75)*De,Ye.uniforms.uCol.value.copy(kn.active?kn.c2:ci),Ye.uniforms.uI.value=(.26+Bt*.22+xe*.14+vt*.28)*De,fe.material.color.copy(ci),fe.material.opacity=(.5+Bt*.32+xe*.18+vt*.3)*Math.min(1.25,De);let In=Nt.level();for(let we of wn)we.mat.color.copy(we.isMain&&kn.active?kn.c1:ci),we.mat.opacity=((we.isMain?.24:.28)*In+Bt*.14+xe*.07+vt*.12)*De;if(!c){let we=Math.sin(yt.swing*Math.PI*.5)*(.06+xe*.05),pn=Bt*.055+(yt.jump||0)*Math.abs(Math.sin(yt.swing*Math.PI))*.14;ge.position.set(we,1.05+pn,0),ge.scale.set(1.25*(1+Bt*.025),2.1*(1+Bt*.03),1),fe.position.set(we,1.25+pn,-.05)}Tn.update(yt,{floorY:0,fk:vt,follow:(we,pn,on)=>on.set(Mt.x+Math.sin(pn.t*.21+we.userData.ph)*2,Mt.y+1.6,Mt.z+Math.sin(pn.t*.17+we.userData.ph)*.8)})}let uh=1280,co=new We({color:0,transparent:!1,opacity:0,blending:fs,fog:!1}),ho="art",Kn=null,vs=null,fh=0,_s=null,yf=new Pe,Mf=new Pe,Sf=new Pe,u0=new Pe,bf=new H;function f0(){Kn||(Kn=document.createElement("div"),Kn.className="venue-css3d",Kn.setAttribute("aria-hidden","true"),Object.assign(Kn.style,{position:"absolute",inset:"0",pointerEvents:"none",overflow:"hidden"}),i.insertBefore(Kn,ut.domElement))}function d0(C,V={}){if(!be)return;let{sc:ft,mesh:lt}=be;if(vs&&(vs.remove(),vs=null),ho=C,C==="video"&&V.el){f0();let yt=V.el;fh=Math.round(uh*ft.h/ft.w),Object.assign(yt.style,{position:"absolute",left:"0",top:"0",width:uh+"px",height:fh+"px",background:"#000",transformOrigin:"0 0",visibility:"hidden"}),Kn.appendChild(yt),vs=yt,lt.material=co,Kn.hidden=!1}else Kn&&(Kn.hidden=!0),C==="lyrics"?(_s||(_s=QS(ft.w/ft.h)),_s.draw(V),lt.material=_s.material):lt.material=be.art}function p0(){let{sc:C,mesh:V}=be,ft=i.clientWidth,lt=i.clientHeight;V.updateMatrixWorld(),Q.updateMatrixWorld(),bf.setFromMatrixPosition(Q.matrixWorld).applyMatrix4(u0.copy(V.matrixWorld).invert());let yt=bf.z>.05;if(V.material=yt?co:be.art,!yt||!ft||!lt){vs.style.visibility="hidden";return}yf.set(C.w/uh,0,0,-C.w/2,0,-C.h/fh,0,C.h/2,0,0,1,0,0,0,0,1),Sf.set(ft/2,0,0,ft/2,0,-lt/2,0,lt/2,0,0,1,0,0,0,0,1),Mf.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse).multiply(V.matrixWorld).multiply(yf).premultiply(Sf);let vt=Mf.elements;vt[2]=0,vt[6]=0,vt[10]=1,vt[14]=0,vs.style.transform="matrix3d("+vt.map(Bt=>+Bt.toPrecision(9)).join(",")+")",vs.style.visibility="visible"}function m0(C){ho==="lyrics"&&_s&&_s.draw(C)}let Ri=[];for(let C=0;C<n.length;C++)v.has(n[C].block)||Ri.push(C);let dh=h?6e3:3e4,wf=h?14:22,Tf=wf*wf,g0=h?16:36,uo=Math.min(dh,Ri.length),Pi=af({aBase:3,aSeed:4,aMeta:2},uo),cr=af({aSeed:4},uo);cr.setAttribute("aBase",Pi.attributes.aBase),cr.setAttribute("aMeta",Pi.attributes.aMeta);let ph=new oe(Pi,Tm(ot,{billboard:!0,base:[.03,.035,.05],lit:[.2,.22,.3]})),fo=new oe(cr,Am(ot,{billboard:!0,near:[1.2,3.5]}));ph.frustumCulled=fo.frustumCulled=!1,fo.renderOrder=2,fo.visible=!1,at.add(ph,fo);let hr=C=>{let V=Math.imul(C^2654435769,2246822507);return V^=V>>>13,V=Math.imul(V,3266489909),V^=V>>>16,(V>>>0)/4294967296};Ri.sort((C,V)=>hr(C*7+5)-hr(V*7+5));let mh=0,ys=-1,Af=!1,po=null,x0=7e3;function gh(C=0){let V=mh;if(ys>=0&&!c&&!li){ys+=Math.max(0,C)*1e3;let ft=Math.min(1,ys/x0);V=Math.round(mh*(1-Math.pow(1-ft,2))),ft>=1&&(ys=-1)}else ys=-1;Pi.instanceCount=cr.instanceCount=V}function v0(C,V){let ft=ot.uSkipA.value,lt=ot.uSkipB.value;C?(ft[0]=C.x,ft[1]=C.y,ft[2]=C.z):ft[0]=ft[1]=ft[2]=1e9,V?(lt[0]=V.x,lt[1]=V.y,lt[2]=V.z):lt[0]=lt[1]=lt[2]=1e9}function Da(C,V){v0(C,V);let ft=Ri.length>dh;if(Af){if(!ft||!C&&!po)return;if(C&&po){let on=C.x-po[0],yn=C.z-po[1];if(on*on+yn*yn<g0)return}}Af=!0,po=C?[C.x,C.z]:null;let lt=Pi.attributes.aBase.array,yt=Pi.attributes.aSeed.array,vt=Pi.attributes.aMeta.array,Bt=cr.attributes.aSeed.array,De=Math.max(.05,(dh-(h?600:2800))/Math.max(1,Ri.length)),$e=C?C.x:0,In=C?C.z:0,we=0,pn=(on,yn)=>{let vi=r?r[on]:1.65,qs=vi/1.65,ws=hr(on*3+1),Th=hr(on*3+2),Wf=yn.row+yn.num,Xf=we*2,Ah=we*3,Ts=we*4;lt[Ah]=yn.x,lt[Ah+1]=yn.y,lt[Ah+2]=yn.z,vt[Xf]=yn.yaw,vt[Xf+1]=vi,yt[Ts]=ws,yt[Ts+1]=Wf,yt[Ts+2]=Th,yt[Ts+3]=qs,Bt[Ts]=ws,Bt[Ts+1]=Wf,Bt[Ts+2]=Th,Bt[Ts+3]=.7+Th*.2,we++};if(ft&&C){for(let on=0;on<Ri.length&&we<uo;on++){let yn=Ri[on],vi=n[yn],qs=vi.x-$e,ws=vi.z-In;qs*qs+ws*ws<Tf&&pn(yn,vi)}for(let on=0;on<Ri.length&&we<uo;on++){let yn=Ri[on],vi=n[yn],qs=vi.x-$e,ws=vi.z-In;qs*qs+ws*ws<Tf||hr(yn)<De&&pn(yn,vi)}}else for(let on=0;on<Ri.length&&we<uo;on++){let yn=Ri[on],vi=n[yn];ft&&hr(yn)>=De||pn(yn,vi)}mh=we,gh(0),Pi.attributes.aBase.needsUpdate=!0,Pi.attributes.aSeed.needsUpdate=!0,Pi.attributes.aMeta.needsUpdate=!0,cr.attributes.aSeed.needsUpdate=!0}f&&(ys=0);let Ii=new mn,Ef=new oe(new hn(.25,.25,30,12,1,!0),new We({color:"#f59e0b",transparent:!0,opacity:.35,blending:tn,depthWrite:!1,toneMapped:!1}));Ef.position.y=15,Ii.add(Ef);let Cf=new oe(new hn(.9,.9,.06,24),new We({color:"#f59e0b",toneMapped:!1}));Cf.position.y=.05,Ii.add(Cf),Ii.visible=!1,at.add(Ii);let an=null,Hi=new Ln(50,1,.2,500*B),Vs=Ii.clone(!0);Vs.traverse(C=>{C.material&&(C.material=C.material.clone(),C.material.color.set("#5fd4ff"))}),Vs.traverse(C=>C.layers.set(1)),Q.layers.enable(1),Q.layers.enable(2),Hi.layers.enable(2),Q.layers.enable(4),Hi.layers.enable(4),at.add(Vs);let mo=()=>i.clientHeight>i.clientWidth*1.05,$n=new Qc(Q,ut.domElement);$n.target.copy(st),$n.enableDamping=!0,$n.dampingFactor=.08,$n.minDistance=12,$n.maxDistance=170*B,$n.maxPolarAngle=Math.PI/2-.04,$n.update();let An="over",sn=null,Hs=-1,ur=1.55,Ws=0,Ms=0,hi=zs,Na=0,Pn=null,ts=new H(...s.cage),xh=Mt.clone().add(new H(0,1.5,0)),Rf=80,vh=()=>An==="ado"?xh.clone():new H(sn.x,sn.y+ur,sn.z),Ss=()=>An==="seat"||An==="ado",Xs=()=>An==="ado"?Rf:zs,Ua=()=>Ss()?+(Xs()/hi).toFixed(2):1,es=null,_0=()=>{let C=(an&&!mo()?i.clientWidth/2:i.clientWidth)*es.mm;return gn.clamp(gn.radToDeg(2*Math.atan(C/2/es.dist)),3,Xs())},_h=()=>{es&&(es=null,Fa=null)},Fa=null;function xi(){es&&Ss()&&(hi=_0());let C=Q.aspect||1,V=Ss()?hi:62;Q.near=An==="over"?1.5:.2,Q.fov=Math.min(80,gn.radToDeg(2*Math.atan(Math.tan(gn.degToRad(V)/2)/C))),Q.updateProjectionMatrix();let ft=Ua();w&&ft!==Fa&&(Fa=ft,w(ft,!!es))}function y0(){return new H(Math.sin(Ws)*Math.cos(Ms),Math.sin(Ms),Math.cos(Ws)*Math.cos(Ms))}function Oa(C){let V=C.clone().sub(Q.position);Ws=Math.atan2(V.x,V.z),Ms=Math.atan2(V.y,Math.hypot(V.x,V.z))}let M0=C=>Math.atan2(Math.sin(C),Math.cos(C));function Ba(){let C=M0(Ws-Na),V=gn.degToRad(150);Ws=Na+gn.clamp(C,-V,V),Ms=gn.clamp(Ms,-gn.degToRad(60),gn.degToRad(60))}function bs(C=0,V=0,ft=0){let lt=vh();C&&(lt.y+=C),Q.position.copy(lt);let yt=Ws+V,vt=Ms+ft;Q.lookAt(lt.x+Math.sin(yt)*Math.cos(vt),lt.y+Math.sin(vt),lt.z+Math.cos(yt)*Math.cos(vt))}function yh(C,V,ft){let lt=Q.position.clone(),yt=Q.position.clone().add(Q.getWorldDirection(new H).multiplyScalar(20));if(c){Q.position.copy(C),Q.lookAt(V),ft();return}let vt=lt.clone().lerp(C,.5),Bt=new H(vt.x*.5,Math.max(lt.y,C.y)+Math.min(30,lt.distanceTo(C)*.35),vt.z*.5);Pn={t0:performance.now(),dur:1200,fromPos:lt,toPos:C,fromLook:yt,toLook:V,ctrl:Bt,done:ft}}function S0(C){let V=Math.min(1,(C-Pn.t0)/Pn.dur),ft=V<.5?4*V*V*V:1-Math.pow(-2*V+2,3)/2,lt=Pn.fromPos.clone().lerp(Pn.ctrl,ft),yt=Pn.ctrl.clone().lerp(Pn.toPos,ft);if(Q.position.copy(lt.lerp(yt,ft)),Q.lookAt(Pn.fromLook.clone().lerp(Pn.toLook,ft)),V>=1){let vt=Pn.done;Pn=null,vt()}}function za(C){ge.visible=C,fe.visible=C,Je.visible=C}function b0(C={}){ti=null,An="ado",go(!1),$n.enabled=!1,Wt.visible=!1,q&&(q.visible=!0),z&&z.mesh&&(z.mesh.visible=!0),Ii.visible=!!sn,za(!1),Na=0,hi=Rf;let V=sn?new H(sn.x,sn.y+1,sn.z):new H(0,6,Z),ft=()=>{Q.position.copy(xh),Oa(V),Ba(),bs(),xi()};C.fly?yh(xh,V,ft):ft()}let ti=null;function w0(C,V,ft){let lt=C.map(Bt=>new H(Bt.at[0],Bt.at[1]+V,Bt.at[2])),yt=[0];for(let Bt=1;Bt<lt.length;Bt++)yt.push(yt[Bt-1]+lt[Bt].distanceTo(lt[Bt-1]));let vt=yt[yt.length-1];An="walk",go(!1),Pn=null,$n.enabled=!1,Wt.visible=!1,q&&(q.visible=!0),z&&z.mesh&&(z.mesh.visible=!0),Ii.visible=!0,za(!0),hi=zs,xi(),ti={P:lt,cum:yt,L:vt,t0:performance.now(),speed:Math.max(3,vt/14),done:ft,look:null},If(ti.t0)}function Pf(C){let{P:V,cum:ft}=ti,lt=1;for(;lt<V.length-1&&ft[lt]<C;)lt++;let yt=ft[lt]>ft[lt-1]?(C-ft[lt-1])/(ft[lt]-ft[lt-1]):1;return V[lt-1].clone().lerp(V[lt],gn.clamp(yt,0,1))}function If(C){let V=ti,ft;if(c){let xe=Math.min(V.P.length-1,Math.floor((C-V.t0)/1200));ft=V.cum[xe]}else ft=Math.min(V.L,(C-V.t0)/1e3*V.speed);let lt=Pf(ft),yt=Pf(Math.min(V.L,ft+5)).setY(lt.y),vt=gn.clamp(1-(V.L-ft)/6,0,1),Bt=yt.distanceTo(lt)<.3?ts.clone():yt.lerp(ts,vt*vt);V.look=V.look?V.look.lerp(Bt,c?1:.12):Bt,Q.position.copy(lt),Q.lookAt(V.look),ft>=V.L&&(!c||C-V.t0>=1200*V.P.length)&&Lf()}function Lf(){let C=ti&&ti.done;ti=null,ka({fly:!1}),C&&C()}function ka(C={}){ti=null,za(!0),An="seat",go(!1),$n.enabled=!1,Wt.visible=!1,q&&(q.visible=!0),z&&z.mesh&&(z.mesh.visible=!0),Ii.visible=!1,Na=sn.yaw;let V=vh(),ft=()=>{Q.position.copy(V),Oa(ts),Ba(),bs(),xi()};hi=zs,C.fly?yh(V,ts,ft):ft()}function T0(C={}){ti=null,za(!0),An="over",go(!0),Pt(),Wt.visible=!0,q&&(q.visible=!1),z&&z.mesh&&(z.mesh.visible=!1),Ii.visible=!!sn,xi();let V=gt.clone(),ft=st.clone();if(sn){let yt=new H(sn.x,sn.y,sn.z),vt=new H(sn.x-ts.x,0,sn.z-ts.z).normalize();V=yt.clone().add(vt.multiplyScalar(22)).add(new H(0,24,0)),ft=yt.clone().lerp(ts,.45)}let lt=()=>{Q.position.copy(V),$n.target.copy(ft),$n.enabled=!0,$n.update()};C.fly?($n.enabled=!1,yh(V,ft,lt)):lt()}let Df=new Yt("#ffffff");function Nf(C){if(Hs>=0&&nt[Hs]){let V=nt[Hs];V.mesh.setColorAt(V.localIdx,kt[Hs]||Et[Hs]),V.mesh.instanceColor.needsUpdate=!0}if(Hs=C,C>=0&&nt[C]){let V=nt[C];V.mesh.setColorAt(V.localIdx,Gt==="level"?Km:Df),V.mesh.instanceColor.needsUpdate=!0}}function go(C){Gt==="level"&&Uf(C||!At?Et:Rt=Rt||A0())}function A0(){let C=new Map;return n.map((V,ft)=>{let lt=At(V);if(!lt)return Et[ft];let yt=v.has(V.block),vt=yt?lt+"|b":lt;return C.has(vt)||C.set(vt,new Yt(lt).multiplyScalar(yt?.45:1)),C.get(vt)})}function Uf(C){if(C!==kt){kt=C;for(let V=0;V<n.length;V++){let{mesh:ft,localIdx:lt}=nt[V];ft.setColorAt(lt,V===Hs?Gt==="level"?Km:Df:C[V])}for(let V of T)V.instanceColor.needsUpdate=!0}}function E0(C,V){Gt=V?C||"custom":"level",V?Uf(V.map((ft,lt)=>ft?new Yt(ft):Et[lt])):go(An==="over")}let si=ut.domElement,Li=new Map,Di=null,Ga=0,Ff=zs,xo=!1;si.addEventListener("pointerdown",C=>{if(ti){Lf();return}if(Li.set(C.pointerId,{x:C.clientX,y:C.clientY}),Li.size===1&&!xo)Di={x:C.clientX,y:C.clientY,t:performance.now(),moved:!1};else if(Li.size>=2){xo=!0,Di&&(Di.moved=!0);let[V,ft]=[...Li.values()];Ga=Math.hypot(V.x-ft.x,V.y-ft.y),Ff=hi}Ss()&&si.setPointerCapture(C.pointerId)}),si.addEventListener("pointermove",C=>{let V=Li.get(C.pointerId);if(!V)return;let ft=C.clientX-V.x,lt=C.clientY-V.y;if(V.x=C.clientX,V.y=C.clientY,Di&&Math.hypot(C.clientX-Di.x,C.clientY-Di.y)>6&&(Di.moved=!0),!Ss()||Pn)return;if(Li.size===2){xo=!0;let[vt,Bt]=[...Li.values()],xe=Math.hypot(vt.x-Bt.x,vt.y-Bt.y);Ga>0&&xe>0&&(_h(),hi=gn.clamp(Ff*Ga/xe,ah,Xs()),xi());return}let yt=gn.degToRad(Q.fov)/(an&&mo()?si.clientHeight/2:si.clientHeight);Ws+=ft*yt,Ms+=lt*yt,Ba(),bs()});let Of=C=>{Li.delete(C.pointerId),Li.size<2&&(Ga=0),!xo&&Li.size===0&&Di&&!Di.moved&&performance.now()-Di.t<500&&C.type==="pointerup"&&C0(C),Li.size||(Di=null,xo=!1)};si.addEventListener("pointerup",Of),si.addEventListener("pointercancel",Of),si.addEventListener("wheel",C=>{Ss()&&(C.preventDefault(),_h(),hi=gn.clamp(hi*Math.exp(C.deltaY*.0015),ah,Xs()),xi())},{passive:!1});let Mh=new ua,Bf=new te;Mh.layers.enable(4);function C0(C){let V=si.getBoundingClientRect(),ft=(C.clientX-V.left)/V.width,lt=(C.clientY-V.top)/V.height;if(an)if(mo()){if(lt>.5)return;lt*=2}else{if(ft>.5)return;ft*=2}Bf.set(ft*2-1,-lt*2+1),Mh.setFromCamera(Bf,Q);let yt=Mh.intersectObjects(T,!1)[0],vt=yt&&yt.instanceId!=null?yt.object.userData.globalIndices[yt.instanceId]:-1;vt>=0&&b&&b(n[vt])}function R0(){let C=i.clientWidth,V=i.clientHeight;return mo()?{a:[0,V/2,C,V/2],b:[0,0,C,V/2]}:{a:[0,0,C/2,V],b:[C/2,0,C/2,V]}}function P0(){let{a:C,b:V}=R0();ut.setScissorTest(!0),Q.aspect=C[2]/C[3],xi(),ut.setViewport(...C),ut.setScissor(...C),ut.render(at,Q),Hi.aspect=V[2]/V[3],Hi.fov=Math.min(80,gn.radToDeg(2*Math.atan(Math.tan(gn.degToRad(zs)/2)/Hi.aspect))),Hi.updateProjectionMatrix(),ut.setViewport(...V),ut.setScissor(...V),ut.render(at,Hi),ut.setScissorTest(!1),ut.setViewport(0,0,i.clientWidth,i.clientHeight)}function Va(){an&&(Hi.position.set(an.seat.x,an.seat.y+ur,an.seat.z),Hi.lookAt(ts))}function Ys(){let C=i.clientWidth,V=i.clientHeight;!C||!V||(ut.setSize(C,V,!1),Q.aspect=C/V,xi())}let zf=new ResizeObserver(Ys);zf.observe(i),Ys();let Sh=!1,Ha=!1,Wa=!1,Xa=!0,Ni=0,bh=0,wh=0,Ya=0,vo=performance.now(),kf=new IntersectionObserver(C=>{Xa=C[0].isIntersecting,Xa&&!Ni&&_o()});kf.observe(i);function _o(){if(Ni=0,!Sh||Ha||Wa||!Xa||document.hidden)return;let C=performance.now(),V=C-vo;if(vo=C,h0(C,Math.min(.1,Math.max(0,V)/1e3)),Pn)S0(C);else if(ti)If(C);else if(An==="over")$n.update();else if(An==="seat"&&sn&&li&&!c&&Gs){let ft=C/1e3,lt=Gs.hit||0,yt=Gs.raise||0,vt=Math.sin(ft*1.15)*.0022+Math.sin(ft*2.7)*9e-4,Bt=Math.sin(ft*1.75)*.014+lt*.012+(Gs.jump||0)*Math.abs(Math.sin(Gs.swing*Math.PI))*.045,xe=Qi>.01?Qi*Qi:0,De=vt+(xe?Math.sin(ft*48)*.009*xe:0),$e=Math.cos(ft*.92)*.0016+lt*.0018*(.5+yt*.5)+(xe?Math.cos(ft*54)*.008*xe:0);bs(Bt,De,$e),lo=!0}else lo&&An==="seat"&&sn&&!Pn&&!ti&&(lo=!1,bs());if(Nt.render(Q,i.clientHeight*et,Math.min(100,Math.max(0,V)),C),an){let ft=ho==="video"&&be;ft&&(be.mesh.material=be.art),Kn&&(Kn.style.visibility="hidden"),P0(),ft&&(be.mesh.material=co)}else Kn&&(Kn.style.visibility=""),vs&&p0(),ut.render(at,Q);if(V>0&&V<=250&&(wh+=Math.min(100,V),++bh===60)){let ft=wh/bh;ft>22?(Ya=0,et>1?(et=Math.max(1,et-.25),ut.setPixelRatio(et),Ys()):ft>24&&Ci>1?(Ci=1,Ke.setTier(Ci)):ft>30&&Ci>0&&(Ci=0,Ke.setTier(Ci))):ft<18&&(Ci<hh||et<J)?++Ya>=3&&(Ya=0,Ci<hh?(Ci++,Ke.setTier(Ci)):et<J&&(et=Math.min(J,et+.25),ut.setPixelRatio(et),Ys())):Ya=0,bh=0,wh=0}Ni=requestAnimationFrame(_o)}let Gf=()=>{!document.hidden&&!Wa&&!Ni&&(vo=performance.now(),_o())};document.addEventListener("visibilitychange",Gf);let Vf=C=>{C.preventDefault(),Wa=!0,Ni&&(cancelAnimationFrame(Ni),Ni=0),S&&S(C)},Hf=C=>{Wa=!1,vo=performance.now(),Ys(),g&&g(C),Sh&&!Ha&&Xa&&!document.hidden&&!Ni&&_o()};if(si.addEventListener("webglcontextlost",Vf,!1),si.addEventListener("webglcontextrestored",Hf,!1),m&&(an={seat:m},Vs.visible=!0,Vs.position.set(m.x,m.y,m.z)),p){sn=p,ur=y,ot.uStand.value=x?1:0;let C=Ct.has(p)?Ct.get(p):n.indexOf(p);Nf(C),Da(p,an&&an.seat),Nt.setSeat(p),Ii.position.set(p.x,p.y,p.z),an&&Va(),ka({fly:!1})}else ur=y,ot.uStand.value=x?1:0,Da(null,an&&an.seat),an&&Va(),Pt(),Wt.visible=!0,q&&(q.visible=!1),z&&z.mesh&&(z.mesh.visible=!1);function I0(){return ut.getContext().isContextLost()||ut.info.programs.every(C=>C.isReady())}ut.compile(at,Q);let L0=performance.now();return{ready:new Promise((C,V)=>{(function ft(){if(Ha){C(!1);return}if(!I0()&&performance.now()-L0<15e3){setTimeout(ft,10);return}try{Sh=!0,vo=performance.now(),Ni||_o(),C(!0)}catch(lt){V(lt)}})()}),setSeat(C,V,ft={}){sn=C,ur=V,ot.uStand.value=ft.stand??V>1.3?1:0,Nf(Ct.has(C)?Ct.get(C):n.indexOf(C)),Da(C,an&&an.seat),Nt.setSeat(C),Ii.position.set(C.x,C.y,C.z),ka({fly:!!ft.fly})},setEye(C,V=C>1.3){if(ur=C,Va(),ot.uStand.value=V?1:0,An==="seat"&&sn&&!Pn){let ft=y0();Q.position.copy(vh()),Oa(Q.position.clone().add(ft)),bs()}},setMode(C,V={}){C==="seat"&&sn?ka(V):C==="over"?T0(V):C==="ado"&&b0(V)},getState(){return{mode:An,flying:!!Pn||!!ti,crowd:Pi.instanceCount,compare:an&&`${an.seat.block}-${an.seat.row}-${an.seat.num}`,split:an?mo()?"v":"h":null,cam2:an?Hi.position.toArray().map(C=>+C.toFixed(2)):null,seat:sn&&`${sn.block}-${sn.row}-${sn.num}`,camera:Q.position.toArray().map(C=>+C.toFixed(2)),fov:+Q.fov.toFixed(1),pixelRatio:et,show:li,house:+_n.toFixed(2),fire:ot.uFireK.value>0,screen:ho,heat:Gt,venueFx:zn.state(),immersion:Ke.state(),perf:{tier:Ci,pixelRatio:et},videoColor:kn.active,led:Nt.state(),sides:Nt.state().side.map(()=>+Nt.level().toFixed(2)),dir:Q.getWorldDirection(new H).toArray().map(C=>+C.toFixed(2))}},setShow(C,V){C&&!li&&(ch=performance.now(),ys=-1,gh(0)),li=!!C,xf=C?0:1,V!==void 0&&(lh=V)},setCompare(C){an=C?{seat:C}:null,Vs.visible=!!C,C&&(Vs.position.set(C.x,C.y,C.z),Va()),Da(sn,C),C||Ys()},snapshot(C=1200){let V=ho==="video"&&be;V&&(be.mesh.material=be.art),an&&(Q.aspect=i.clientWidth/i.clientHeight,xi()),ut.render(at,Q);let ft=ut.domElement,lt=Math.min(1,C/ft.width),yt=document.createElement("canvas");yt.width=Math.round(ft.width*lt),yt.height=Math.round(ft.height*lt);let vt=yt.getContext("2d");return vt.fillStyle="#020308",vt.fillRect(0,0,yt.width,yt.height),vt.drawImage(ft,0,0,yt.width,yt.height),V&&(be.mesh.material=co),yt},zoom(C){return _h(),Ss()?(hi=gn.clamp(Xs()/Math.max(1,C),ah,Xs()),xi(),Ua()):1},zoomMax:()=>+(zs/ah).toFixed(2),lifeSize(C){return es=C&&C.mm>0&&C.dist>0?{mm:C.mm,dist:C.dist}:null,!es&&Ss()&&(hi=Xs()),Fa=null,xi(),Ua()},isLife:()=>!!es,getZoom:Ua,walk(C,V,ft){sn&&C&&C.length>1&&w0(C,V,ft)},look(C){An!=="seat"||!sn||Pn||(Oa(C==="screen"&&s.screen?new H(...s.screen):ts),Ba(),hi=zs,bs(),xi())},setPen:vf,setVideoColor:c0,setHeat:E0,setRoam:C=>zn.setRoam(C),setLedChart:C=>Nt.setChartMode(C),setScreen:d0,setScreenText:m0,setSideText:C=>Nt.setLine(C),setSideSong:C=>Nt.setSong(C),setSideInfo:C=>Nt.setInfo(C),fire(){vn=lr>0?lr:performance.now()/1e3,Zn=.02,Qi=1,zn.triggerWater(),Ke.launchConfetti()},pump:()=>Ke.pump(),confetti:()=>Ke.launchConfetti(),resize:Ys,dispose(){Ha=!0,cancelAnimationFrame(Ni),Ni=0,document.removeEventListener("visibilitychange",Gf),si.removeEventListener("webglcontextlost",Vf),si.removeEventListener("webglcontextrestored",Hf),zf.disconnect(),kf.disconnect(),$n.dispose(),Nt.dispose();let C=new Set,V=new Set,ft=new Set,lt=vt=>{vt&&vt instanceof Wn&&!ft.has(vt)&&(ft.add(vt),vt.dispose())},yt=vt=>{if(!(!vt||V.has(vt))){V.add(vt);for(let Bt of["map","alphaMap","matcap","emissiveMap","normalMap","roughnessMap","metalnessMap","aoMap","envMap"])lt(vt[Bt]);if(vt.uniforms)for(let Bt of Object.values(vt.uniforms))Bt&&Bt.value&&lt(Bt.value);vt.dispose()}};at.traverse(vt=>{vt.geometry&&!C.has(vt.geometry)&&(C.add(vt.geometry),vt.geometry.dispose()),Array.isArray(vt.material)?vt.material.forEach(yt):yt(vt.material)}),yt(co),be&&yt(be.art),_s&&yt(_s.material),lt(qn),lt(Be),lt(F),lt(ie),lt(de),ut.dispose(),si.remove(),Kn&&Kn.remove()}}}function Vi(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function JS(i,t){let e=[...i.entries()],n=e.length,s=n>64?96:128,r=Math.ceil(Math.sqrt(n)),o=Math.ceil(n/r),[a,l]=Vi(r*s,o*s),c=s/2,h=s*(56/128),f=s*(104/128),u=new Float32Array(n*3),d=new Float32Array(n*3);l.textAlign="center",l.textBaseline="middle";for(let w=0;w<n;w++){let[S,g]=e[w],_=w%r,v=Math.floor(w/r),M=_*s+c,I=v*s+c,E=t&&t[S]||S;l.fillStyle="rgba(5,7,13,.72)",l.beginPath(),l.arc(M,I,h,0,Math.PI*2),l.fill(),l.fillStyle="#f8fafc";let N=Math.round(s*(E.length>1?50:64)/128);l.font=`700 ${N}px system-ui, sans-serif`;let O=l.measureText(E).width;O>f&&(N=Math.floor(N*f/O),l.font=`700 ${N}px system-ui, sans-serif`),l.fillText(E,M,I+s*(4/128)),u[w*3]=g.x/g.n,u[w*3+1]=g.y+(g.floor?3:5),u[w*3+2]=g.z/g.n,d[w*3]=_,d[w*3+1]=v,d[w*3+2]=g.floor?2.6:4}let p=new cn(a),y=new Ne(1,1),x=new Ti;x.index=y.index,x.setAttribute("position",y.getAttribute("position")),x.setAttribute("uv",y.getAttribute("uv")),x.setAttribute("aPos",new Qe(u,3)),x.setAttribute("aCell",new Qe(d,3)),x.instanceCount=n;let m=new Fe({uniforms:{uMap:{value:p},uGrid:{value:[r,o]}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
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
      }`}),b=new oe(x,m);return b.frustumCulled=!1,b.renderOrder=10,b}function jS(i,t=null){let n=Math.round(1024/i),[s,r]=Vi(1024,n),o=r.createLinearGradient(0,0,0,n);o.addColorStop(0,"#04060c"),o.addColorStop(1,"#0b1830"),r.fillStyle=o,r.fillRect(0,0,1024,n);let a=32,l=qS.map(p=>{let[y,x]=Vi(a,a),m=x.createRadialGradient(a/2,a/2,0,a/2,a/2,a/2);return m.addColorStop(0,p),m.addColorStop(1,"transparent"),x.fillStyle=m,x.fillRect(0,0,a,a),y}),c=7,h=()=>(c=c*16807%2147483647)/2147483647;r.globalCompositeOperation="lighter";for(let p=0;p<200;p++){let y=h()*1024,x=n*(.45+h()*.6),m=4+h()*h()*26,b=l[Math.floor(h()*l.length)];r.globalAlpha=.35+h()*.5,r.drawImage(b,y-m,x-m,m*2,m*2)}r.globalAlpha=1;let f=r.createLinearGradient(0,n*.3,0,n*.5);f.addColorStop(0,"transparent"),f.addColorStop(.5,t?"rgba(244,114,182,.55)":"rgba(2,180,245,.55)"),f.addColorStop(1,"transparent"),r.fillStyle=f,r.fillRect(0,n*.3,1024,n*.2),r.globalCompositeOperation="source-over",r.fillStyle="#f8fafc",r.textAlign="center",r.textBaseline="middle",r.font=`800 ${Math.round(n*.14)}px system-ui, sans-serif`,r.fillText("Ado",1024/2,n*.36);let u='"Hiragino Sans", "PingFang TC", "Noto Sans CJK TC", system-ui, sans-serif';if(t){r.font=`700 ${Math.round(n*.06)}px ${u}`,r.fillStyle="#fbcfe8",r.fillText(t.title,1024/2,n*.48),r.font=`500 ${Math.round(n*.036)}px ${u}`,r.fillStyle="rgba(248,250,252,.72)",r.fillText(t.sub,1024/2,n*.56),r.strokeStyle="rgba(251,207,232,.55)",r.lineWidth=Math.max(3,n*.008);let p=n*.06,y=n*.12;for(let[x,m,b,w]of[[p,p,1,1],[1024-p,p,-1,1],[p,n-p,1,-1],[1024-p,n-p,-1,-1]])r.beginPath(),r.moveTo(x,m+w*y),r.lineTo(x,m),r.lineTo(x+b*y,m),r.stroke()}else r.font=`600 ${Math.round(n*.05)}px system-ui, sans-serif`,r.fillStyle="rgba(248,250,252,.8)",r.fillText("UTATTEMITA TOUR 2027",1024/2,n*.47);let d=new cn(s);return d.colorSpace=Ze,d.anisotropy=4,d}function QS(i){let e=Math.round(1024/i),[n,s]=Vi(1024,e),r=new cn(n);r.colorSpace=Ze,r.anisotropy=4;let o=new We({map:r,toneMapped:!1,fog:!1});function a({line:l="",cue:c="",pen:h=[]}={}){let f=h&&h.length?h:["#02b4f5","#f8fafc"];s.globalCompositeOperation="source-over",s.fillStyle="#04060c",s.fillRect(0,0,1024,e),f.slice(0,4).forEach((d,p,y)=>{let x=1024*(p+.5)/y.length,m=s.createRadialGradient(x,e*1.05,0,x,e*1.05,e*.9);m.addColorStop(0,d),m.addColorStop(1,"transparent"),s.globalAlpha=.55,s.fillStyle=m,s.fillRect(0,0,1024,e)}),s.globalAlpha=1,s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(248,250,252,.55)",s.font=`700 ${Math.round(e*.06)}px system-ui, sans-serif`,s.fillText("Ado",1024/2,e*.12),c&&(s.font=`800 ${Math.round(e*.08)}px system-ui, sans-serif`,s.fillStyle=f[0],s.fillText(c,1024/2,e*.32)),s.fillStyle="#f8fafc";let u=Math.round(e*.11);for(s.font=`700 ${u}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;u>24&&s.measureText(l).width>1024*.9;)u-=4,s.font=`700 ${u}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;s.fillText(l,1024/2,e*.55),r.needsUpdate=!0}return{material:o,draw:a}}function tb(){let[i,t]=Vi(256,432);lb(t,128,20,400,"#020308");let e=new cn(i);return e.colorSpace=Ze,e}function eb(){let[i,t]=Vi(128,128),e=t.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new cn(i);return n.colorSpace=Ze,n}function nb(){let i=[],t=[],e=(o,a,l,c,h,f)=>{i.push(...o,...a,...l,...o,...l,...c);for(let u of[h,h,f,h,f,f])t.push(u,u,u)};e([-.225,.43,.2],[.225,.43,.2],[.225,.4,-.14],[-.225,.4,-.14],1.1,.5),e([-.225,.33,.2],[.225,.33,.2],[.225,.43,.2],[-.225,.43,.2],.5,1),e([-.225,.42,-.12],[.225,.42,-.12],[.2,.84,-.2],[-.2,.84,-.2],.5,1.1),e([.225,.3,-.18],[-.225,.3,-.18],[-.2,.84,-.25],[.2,.84,-.25],.4,.9),e([-.2,.84,-.2],[.2,.84,-.2],[.2,.84,-.25],[-.2,.84,-.25],1.25,1.25);let r=new dn;return r.setAttribute("position",new Ve(i,3)),r.setAttribute("color",new Ve(t,3)),r.computeVertexNormals(),r}function ib(){let[t,e]=Vi(128,128);e.fillStyle="#1e232c",e.fillRect(0,0,128,128);let n=e.createRadialGradient(48,42,0,48,42,92);n.addColorStop(0,"#e8ecf4"),n.addColorStop(.42,"#6a7382"),n.addColorStop(1,"#181d26"),e.fillStyle=n,e.fillRect(0,0,128,128);let s=e.createRadialGradient(98,102,0,98,102,40);s.addColorStop(0,"rgba(110,145,195,.25)"),s.addColorStop(1,"rgba(110,145,195,0)"),e.fillStyle=s,e.fillRect(0,0,128,128);for(let o=0;o<128;o+=2){let a=Math.sin(o*12.9898)*43758.5453;e.fillStyle=a-Math.floor(a)>.5?"rgba(255,255,255,.04)":"rgba(0,0,0,.04)",e.fillRect(0,o,128,1)}let r=new cn(t);return r.colorSpace=Ze,r}function sb(i){let[t,e]=Vi(256,128);e.fillStyle="#000000",e.fillRect(0,0,256,128),e.fillStyle="#ffffff",e.fillRect(0,0,256,16),e.fillRect(0,112,256,16),e.fillRect(0,0,12,128),e.fillRect(122,0,12,128),e.fillRect(244,0,12,128),e.strokeStyle="#ffffff",e.lineWidth=10,e.beginPath(),e.moveTo(6,12),e.lineTo(128,116),e.lineTo(250,12),e.moveTo(6,116),e.lineTo(128,12),e.lineTo(250,116),e.stroke();let n=new cn(t);return n.wrapS=Mi,n.wrapT=Mi,n.repeat.set(Math.max(8,Math.round(i/1.1)),1),n.anisotropy=4,n}function rb(){let[i,t]=Vi(256,256);t.fillStyle="#b2bdd4",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=32)t.fillStyle=n/32%2?"rgba(255,255,255,.04)":"rgba(0,0,0,.05)",t.fillRect(0,n,256,32);t.strokeStyle="rgba(6,8,16,.45)",t.lineWidth=2;for(let n=0;n<256;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();let e=new cn(i);return e.wrapS=e.wrapT=Mi,e.colorSpace=Ze,e.anisotropy=4,e}function ob(){let[i,t]=Vi(128,128);t.fillStyle="#b8c2d8",t.fillRect(0,0,128,128),t.fillStyle="rgba(0,0,0,.16)";for(let n=0;n<128;n+=16)t.fillRect(n,0,3,128);t.fillStyle="rgba(255,255,255,.05)",t.fillRect(0,62,128,3);let e=new cn(i);return e.wrapS=e.wrapT=Mi,e.colorSpace=Ze,e}function ab(i){let[t,e]=Vi(160,180),n=e.createRadialGradient(80,110,8,80,110,74);if(n.addColorStop(0,"rgba(110,180,255,.28)"),n.addColorStop(1,"rgba(110,180,255,0)"),e.fillStyle=n,e.fillRect(0,0,160,180),e.fillStyle="#060912",e.strokeStyle="#060912",e.lineCap="round",i==="drums")e.beginPath(),e.arc(80,140,26,0,Math.PI*2),e.fill(),e.fillRect(42,118,22,44),e.fillRect(96,118,22,44),e.lineWidth=5,e.beginPath(),e.moveTo(32,92),e.lineTo(54,96),e.moveTo(106,94),e.lineTo(128,90),e.stroke(),e.beginPath(),e.arc(80,78,11,0,Math.PI*2),e.fill(),e.fillRect(66,92,28,30);else if(i==="keys")e.beginPath(),e.arc(80,56,11,0,Math.PI*2),e.fill(),e.fillRect(66,70,28,52),e.fillRect(36,106,88,12),e.lineWidth=6,e.beginPath(),e.moveTo(46,118),e.lineTo(66,168),e.moveTo(114,118),e.lineTo(94,168),e.stroke();else{e.beginPath(),e.arc(80,48,11,0,Math.PI*2),e.fill(),e.fillRect(67,62,26,54),e.lineWidth=9,e.beginPath(),e.moveTo(73,116),e.lineTo(66,168),e.moveTo(87,116),e.lineTo(96,168),e.stroke(),e.lineWidth=6;let r=i==="guitar"?1:-1;e.beginPath(),e.moveTo(80-r*18,98),e.lineTo(80+r*34,72),e.stroke()}let s=new cn(t);return s.colorSpace=Ze,s}function lb(i,t,e,n,s){let r=n/100;i.fillStyle=s,i.beginPath(),i.ellipse(t,e+9*r,6.5*r,8*r,0,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(t-7*r,e+8*r),i.quadraticCurveTo(t-10*r,e+26*r,t-8*r,e+30*r),i.lineTo(t+8*r,e+30*r),i.quadraticCurveTo(t+10*r,e+26*r,t+7*r,e+8*r),i.fill(),i.beginPath(),i.moveTo(t-12*r,e+22*r),i.lineTo(t+12*r,e+22*r),i.lineTo(t+9*r,e+52*r),i.lineTo(t+19*r,e+98*r),i.lineTo(t-19*r,e+98*r),i.lineTo(t-9*r,e+52*r),i.closePath(),i.fill(),i.lineWidth=5*r,i.lineCap="round",i.strokeStyle=s,i.beginPath(),i.moveTo(t-11*r,e+24*r),i.lineTo(t-15*r,e+42*r),i.lineTo(t-13*r,e+58*r),i.stroke(),i.beginPath(),i.moveTo(t+11*r,e+24*r),i.lineTo(t+15*r,e+34*r),i.lineTo(t+7*r,e+15*r),i.stroke(),i.lineWidth=3*r,i.beginPath(),i.moveTo(t+7*r,e+15*r),i.lineTo(t+4*r,e+11*r),i.stroke()}export{xA as createVenue3D};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
