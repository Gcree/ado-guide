var Lp=Object.create;var Iu=Object.defineProperty;var Dp=Object.getOwnPropertyDescriptor;var Np=Object.getOwnPropertyNames;var Up=Object.getPrototypeOf,Fp=Object.prototype.hasOwnProperty;var Op=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Bp=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Np(t))!Fp.call(i,s)&&s!==e&&Iu(i,s,{get:()=>t[s],enumerable:!(n=Dp(t,s))||n.enumerable});return i};var zp=(i,t,e)=>(e=i!=null?Lp(Up(i)):{},Bp(t||!i||!i.__esModule?Iu(e,"default",{value:i,enumerable:!0}):e,i));var ep=Op((tp,xc)=>{(function(i,t){typeof xc=="object"&&xc.exports?xc.exports=t():i.ADO_DIRECTOR=t()})(typeof globalThis<"u"?globalThis:tp,function(){"use strict";var i={call:1,clap:1,offbeat:1,jump:1,wave:1,gesture:1},t={tunnel:0,kaleido:1,lasers:2,burst:3,eq:4},e={m:"flow"},n={m:"crowd"},s={m:"chart"},r={m:"lyric"},a=function(T){return{m:"vj",vj:T}},o={standby:{wall:e,strip:e,panel:e,riser:e,box:e},idle:{wall:e,strip:e,panel:e,riser:a(4),box:e},intro:{wall:a(1),strip:e,panel:a(4),riser:a(0),box:e},lyric:{wall:r,strip:e,panel:e,riser:r,box:e},lyric2:{wall:a(1),strip:e,panel:e,riser:r,box:e},calm:{wall:e,strip:e,panel:e,riser:r,box:e},sing:{wall:n,strip:a(4),panel:a(1),riser:r,box:e},chart:{wall:s,strip:a(4),panel:a(2),riser:s,box:a(3)},climax:{wall:n,strip:a(3),panel:a(3),riser:a(3),box:a(3)},gap:{wall:a(0),strip:a(4),panel:a(2),riser:a(4),box:e},outro:{wall:n,strip:e,panel:a(1),riser:a(4),box:e}},l=["wall","strip","panel","riser","box"],c=function(T,A){return(T%A+A)%A},h=function(T){var A=Math.imul((T|0)^2654435769,2246822507);return A^=A>>>13,A=Math.imul(A,3266489909),(A^A>>>16)>>>0};function m(T){if(!T)return"";if(T.listen)return"listen";var A=T.acts&&T.acts.length?T.acts[0]:"";return A==="clap"&&T.call&&String(T.call).indexOf("\u53CD\u62CD")>=0?"offbeat":A}function d(T,A,_){var x=T.lines[A],O=T.lines[A+1];return x.dur!=null?x.t+x.dur:O?Math.min(O.t,x.t+10):Math.min(_,x.t+6)}function f(T){return T.beat?{P:60/T.beat[0],b0:+T.beat[1]||0,bars:!!T.beat[2]}:null}function g(T){return function(A){if(!T)return A;var _=Math.round((A-T.b0)/T.P),x=T.b0+_*T.P;if(T.bars){var O=Math.round((A-T.b0)/(4*T.P))*4,D=T.b0+O*T.P;Math.abs(D-A)<=.75*T.P&&(x=D)}return Math.max(0,x)}}function M(T,A){var _=f(T),x=[];return A=A||1e9,T.lines.forEach(function(O,D){var F=m(O);if(i[F]){var z=d(T,D,A),K=x.length;if(_&&(F==="clap"||F==="offbeat"||F==="jump"||F==="wave"))for(var R=Math.ceil((O.t-_.b0)/_.P-.3),Z=Math.floor((z-.05-_.b0)/_.P),H=R;H<=Z&&x.length-K<64;H++)F==="offbeat"&&c(H,2)!==1||F==="wave"&&c(H,2)!==0||x.push({t:_.b0+H*_.P,kind:F,len:0,label:"",line:D,first:x.length===K});x.length===K&&x.push({t:O.t,kind:F,len:Math.max(0,Math.min(z-O.t,6)),label:F==="call"?String(O.call||""):"",line:D,first:!0})}}),x.sort(function(O,D){return O.t-D.t})}function p(T,A){A=A||{};var _=T.lines||[],x=_.length,O=f(T),D=g(O),F=x?d(T,x-1,1/0):0,z=A.dur>0?A.dur:x?F+6:60,K=function(ht){return O?ht*O.P:ht*.5},R=O?Math.min(3,Math.max(1.5,K(4))):2,Z=O?Math.max(3,K(8)):3.5,H=O?Math.max(6,K(16)):8,k=[];_.forEach(function(ht,pt){var gt=m(ht),w=d(T,pt,z);i[gt]?k.push({t0:Math.max(0,ht.t-R),t1:w+.3,type:"chart",pri:3,line:pt}):k.push({t0:ht.t,t1:w,type:gt==="sing"?"sing":gt==="listen"||T.ballad?"calm":"lyric",pri:gt==="sing"?2:1,line:pt})}),T.climax!=null&&T.climax<z&&k.push({t0:T.climax,t1:Math.min(z,T.climax+Math.max(4,K(8))),type:"climax",pri:4,line:-1});var rt=[0,z];k.forEach(function(ht){rt.push(Math.min(z,Math.max(0,ht.t0)),Math.min(z,Math.max(0,ht.t1)))}),rt.sort(function(ht,pt){return ht-pt});for(var q=x?_[0].t:z,J=[],V=0;V<rt.length-1;V++){var xt=rt[V],yt=rt[V+1];if(!(yt-xt<.001)){var j=(xt+yt)/2,ut=null;k.forEach(function(ht){j>=ht.t0&&j<ht.t1&&(!ut||ht.pri>ut.pri||ht.pri===ut.pri&&ht.t0>ut.t0)&&(ut=ht)});var Pt=ut?ut.type:j<q?"intro":j>=F?"outro":"gap";J.push({t0:xt,t1:yt,type:Pt,line:ut?ut.line:-1,starts:ut&&ut.type!=="chart"&&ut.type!=="climax"&&Math.abs(xt-_[ut.line].t)<.001?[xt]:[]})}}var kt=Math.max(2.5,K(4)),st=[];J.forEach(function(ht){var pt=st[st.length-1];if(pt&&pt.type===ht.type){pt.t1=ht.t1,pt.starts=pt.starts.concat(ht.starts);return}st.push({t0:ht.t0,t1:ht.t1,type:ht.type,line:ht.line,starts:ht.starts.slice()})});var Lt=function(ht){return ht.type==="chart"||ht.type==="climax"};for(V=1;V<st.length-1;V++)!Lt(st[V])&&st[V-1].type==="chart"&&st[V+1].type==="chart"&&st[V].t1-st[V].t0<kt&&(st[V-1].t1=st[V+1].t1,st.splice(V,2),V--);var re=function(ht){return ht&&(ht.type==="lyric"||ht.type==="calm"||ht.type==="sing")};for(V=0;V<st.length;V++){var Dt=st[V];Dt.type!=="gap"||Dt.t1-Dt.t0>=Z||(re(st[V-1])?(st[V-1].t1=Dt.t1,st.splice(V,1),V--):re(st[V+1])&&(st[V+1].t0=Dt.t0,st.splice(V,1),V--))}for(V=1;V<st.length;V++)st[V].type===st[V-1].type&&st[V].type!=="climax"&&(st[V-1].t1=st[V].t1,st[V-1].starts=st[V-1].starts.concat(st[V].starts),st.splice(V,1),V--);for(var Ht=0,Jt=!0;Jt&&Ht<200;Ht++){for(Jt=!1,V=0;V<st.length;V++){var Gt=st[V];if(!(Lt(Gt)||Gt.t1-Gt.t0>=Z||st.length===1)){var ae=st[V-1],ie=st[V+1];ae&&!Lt(ae)?(ae.t1=Gt.t1,ae.starts=ae.starts.concat(Gt.starts)):ie&&!Lt(ie)?(ie.t0=Gt.t0,ie.starts=Gt.starts.concat(ie.starts)):ae?ae.t1=Gt.t1:ie.t0=Gt.t0,st.splice(V,1),Jt=!0;break}}for(V=1;V<st.length;V++)st[V].type===st[V-1].type&&st[V].type!=="climax"&&(st[V-1].t1=st[V].t1,st[V-1].starts=st[V-1].starts.concat(st[V].starts),st.splice(V,1),V--,Jt=!0)}for(V=1;V<st.length;V++){var ne=D(st[V].t0);ne>st[V-1].t0+.2&&ne<st[V].t1-.2?(st[V-1].t1=ne,st[V].t0=ne):st[V].t0=st[V-1].t1}var oe=[];st.forEach(function(ht){if(Lt(ht)||ht.t1-ht.t0<=H){oe.push(we(ht,ht.t0,ht.t1,0));return}for(var pt=ht.starts.map(D).filter(function(dt){return dt>ht.t0+Z-.001&&dt<ht.t1-Z+.001}),gt=ht.t0,w=0;ht.t1-gt>H;){var v=pt.filter(function(dt){return dt>=gt+Z-.001&&dt<=gt+H+.001}),W=v.length?v[v.length-1]:D(gt+H);if(W<=gt+.5||ht.t1-W<Z*.75)break;oe.push(we(ht,gt,W,w++)),gt=W}oe.push(we(ht,gt,ht.t1,w))});function we(ht,pt,gt,w){return{t0:pt,t1:gt,type:ht.type,line:ht.line,part:w}}var he=0,St="",ge=["pan","push","low"],ze=[t.tunnel,t.lasers,t.eq,t.kaleido];oe.forEach(function(ht,pt){var gt,w,v="",W=(he>>1)%2,dt;if(ht.type==="chart")gt=w={m:"chart"};else if(ht.type==="climax"){var lt=k.some(function(ot){return ot.type==="chart"&&ot.t0<ht.t1&&ot.t1>ht.t0});gt={m:"crowd"},w=lt?{m:"chart"}:{m:"vj",vj:t.burst},v="crane"}else if(ht.type==="sing")dt={m:"crowd"},v=ht.part%2?"pan":"crane",gt=W?dt:{m:"lyric"},w=W?{m:"lyric"}:dt,he++;else if(ht.type==="lyric"||ht.type==="calm")dt=he%2?{m:"vj",vj:ht.type==="calm"?t.kaleido:ze[(he>>1)%4]}:{m:"crowd"},gt=W?dt:{m:"lyric"},w=W?{m:"lyric"}:dt,he++;else if(ht.type==="outro")gt={m:"crowd"},w={m:"vj",vj:t.eq},v="crane",ht.part%2&&(gt={m:"vj",vj:t.kaleido},w={m:"crowd"},v="pan");else{var Mt=ht.type==="intro"?ht.part%2?t.tunnel:t.kaleido:ht.part%2?t.lasers:t.eq;gt=ht.part%2?{m:"crowd"}:{m:"vj",vj:Mt},w=ht.part%2?{m:"vj",vj:Mt}:{m:"crowd"}}(gt.m==="crowd"||w.m==="crowd")&&!v&&(v=ge[h(pt*31+he)%3],v===St&&(v=ge[(ge.indexOf(v)+1)%3])),v&&(St=v);var bt=oe[pt-1];ht.tr=bt?ht.type==="climax"?"flash":ht.type==="chart"?"glitch":bt.type==="chart"||bt.type==="climax"?"wipe":ht.type==="calm"||T.ballad?"fade":he%4===3?"wipe":"cut":"cut",ht.L=gt,ht.R=w,ht.cam=v,ht.looks=o[ht.type==="lyric"&&(he>>1)%2?"lyric2":ht.type]||o.idle});var I=[],Te=Math.min(20,z*.15),Ft=function(ht){var pt={sing:3,outro:2,gap:1.5,lyric:1,calm:1,intro:.5}[ht.type]||0,gt=(ht.t0+ht.t1)/2/z;return pt+(gt>.3&&gt<.75?1:0)+Math.min(1,(ht.t1-ht.t0)/H)*.5},de=oe.map(function(ht,pt){return{s:ht,idx:pt}}).filter(function(ht){var pt=ht.s;return pt.type!=="climax"&&(pt.L.m==="crowd"||pt.R.m==="crowd")&&pt.t1-pt.t0>=Math.min(Z,4)&&pt.t0>=Te}).sort(function(ht,pt){return Ft(pt.s)-Ft(ht.s)||ht.s.t0-pt.s.t0});if(de[0]&&I.push(de[0].idx),z>150){var wt=de.filter(function(ht){return Math.abs(ht.s.t0-de[0].s.t0)>=60})[0];wt&&I.push(wt.idx)}return I.forEach(function(ht){oe[ht].cam="you"}),{dur:z,segs:oe,you:I.sort(function(ht,pt){return ht-pt})}}function u(T,A){var _=T.segs,x=0,O=_.length-1;if(!_.length)return-1;if(A<_[0].t0)return 0;for(;x<O;){var D=x+O+1>>1;_[D].t0<=A?x=D:O=D-1}return x}var y=[{L:{m:"crowd"},R:{m:"vj",vj:t.kaleido},cam:"pan",tr:"cut"},{L:{m:"vj",vj:t.lasers},R:{m:"crowd"},cam:"low",tr:"wipe"},{L:{m:"crowd"},R:{m:"vj",vj:t.tunnel},cam:"crane",tr:"cut"},{L:{m:"vj",vj:t.eq},R:{m:"crowd"},cam:"push",tr:"glitch"}];function C(T){var A=Math.floor(T/8),_=y[c(A,y.length)];return{key:A,t0:A*8,t1:A*8+8,type:"idle",L:_.L,R:_.R,cam:_.cam,tr:_.tr,line:-1,looks:o.idle}}function b(){return{key:"standby",t0:0,t1:1/0,type:"standby",L:a(1),R:a(1),cam:"",tr:"fade",line:-1,looks:o.standby}}return{POP:i,VJ:t,LOOK:o,ROLES:l,lineEnd:d,kindOf:m,notes:M,plan:p,at:u,idle:C,standby:b}})});var ns={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},is={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Sd=0,vh=1,bd=2;var Da=1,wd=2,vr=3,ss=0,gn=1,Xe=2,Bi=0,xr=1,Ce=2,xh=3,yh=4,Td=5;var bs=100,Ad=101,Ed=102,Cd=103,Rd=104,Pd=200,Id=201,Ld=202,Dd=203,Mh=204,Sh=205,Nd=206,Ud=207,Fd=208,Od=209,Bd=210,zd=211,kd=212,Vd=213,Gd=214,zo=0,ko=1,Vo=2,er=3,Go=4,Ho=5,Wo=6,Xo=7,bl=0,Hd=1,Wd=2,_i=0,bh=1,wh=2,Th=3,Ah=4,Eh=5,Ch=6,Rh=7;var Ph=300,ws=301,yr=302,wl=303,Tl=304,$i=1e3,di=1001,qo=1002,fn=1003,Xd=1004;var Na=1005;var pn=1006,Al=1007;var zi=1008;var Ln=1009,Ih=1010,Lh=1011,Mr=1012,El=1013,ni=1014,Kn=1015,ii=1016,Cl=1017,Rl=1018,Ts=1020,Dh=35902,Nh=35899,Uh=1021,Fh=1022,si=1023,Ui=1026,ki=1027,Pl=1028,Il=1029,rs=1030,Ll=1031;var Dl=1033,Ua=33776,Fa=33777,Oa=33778,Ba=33779,Nl=35840,Ul=35841,Fl=35842,Ol=35843,Bl=36196,zl=37492,kl=37496,Vl=37488,Gl=37489,za=37490,Hl=37491,Wl=37808,Xl=37809,ql=37810,Yl=37811,Zl=37812,Kl=37813,Jl=37814,$l=37815,jl=37816,Ql=37817,tc=37818,ec=37819,nc=37820,ic=37821,sc=36492,rc=36494,ac=36495,oc=36283,lc=36284,ka=36285,cc=36286;var jr=2300,Yo=2301,Oo=2302,rh=2303,ah=2400,oh=2401,lh=2402;var qd=3200;var Va=0,Yd=1,Vi="",Le="srgb",Qr="srgb-linear",ta="linear",Pe="srgb";var Bo=7680;var Zd=519,Kd=512,Jd=513,$d=514,Oh=515,jd=516,Qd=517,Bh=518,zh=519,kh=35044;var Vh="300 es",qn=2e3,nr=2001;function kp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Vp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tf(){let i=ea("canvas");return i.style.display="block",i}var Lu={},ir=null;function na(...i){let t="THREE."+i.shift();ir?ir("log",t,...i):console.log(t,...i)}function ef(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=ef(i);let t="THREE."+i.shift();if(ir)ir("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=ef(i);let t="THREE."+i.shift();if(ir)ir("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Yr(...i){let t=i.join(" ");t in Lu||(Lu[t]=!0,jt(...i))}function nf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var sf={[zo]:zo,[Vo]:Wo,[Go]:Go,[er]:Ho,[ko]:ko,[Wo]:Vo,[Xo]:Xo,[Ho]:er},ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Du=1234567,Zr=Math.PI/180,sr=180/Math.PI;function Gi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function Gh(i,t){return(i%t+t)%t}function Gp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Hp(i,t,e){return i!==t?(e-i)/(t-i):0}function Kr(i,t,e){return(1-e)*i+e*t}function Wp(i,t,e,n){return Kr(i,t,1-Math.exp(-e*n))}function Xp(i,t=1){return t-Math.abs(Gh(i,t*2)-t)}function qp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Yp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Zp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Kp(i,t){return i+Math.random()*(t-i)}function Jp(i){return i*(.5-Math.random())}function $p(i){i!==void 0&&(Du=i);let t=Du+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function jp(i){return i*Zr}function Qp(i){return i*sr}function tm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function em(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Hh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function nm(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),m=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*m,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*m,o*c);break;case"ZXZ":i.set(l*m,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wh(i,t){if(t.constructor===Float32Array)return i;let e=hc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Xh(i,t){if(t.constructor===Float32Array)return i;let e=hc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ve={DEG2RAD:Zr,RAD2DEG:sr,generateUUID:Gi,clamp:le,euclideanModulo:Gh,mapLinear:Gp,inverseLerp:Hp,lerp:Kr,damp:Wp,pingpong:Xp,smoothstep:qp,smootherstep:Yp,randInt:Zp,randFloat:Kp,randFloatSpread:Jp,seededRandom:$p,degToRad:jp,radToDeg:Qp,isPowerOfTwo:tm,ceilPowerOfTwo:em,floorPowerOfTwo:Hh,setQuaternionFromProperEuler:nm,normalize:Xh,denormalize:Wh},$h=class $h{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$h.prototype.isVector2=!0;var Et=$h,Tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],m=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],M=r[a+3];if(m!==M||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+m*M;p<0&&(d=-d,f=-f,g=-g,M=-M,p=-p);let u=1-o;if(p<.9995){let y=Math.acos(p),C=Math.sin(y);u=Math.sin(u*y)/C,o=Math.sin(o*y)/C,l=l*u+d*o,c=c*u+f*o,h=h*u+g*o,m=m*u+M*o}else{l=l*u+d*o,c=c*u+f*o,h=h*u+g*o,m=m*u+M*o;let y=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=y,c*=y,h*=y,m*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],m=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*m+l*f-c*d,t[e+1]=l*g+h*d+c*m-o*f,t[e+2]=c*g+h*f+o*d-l*m,t[e+3]=h*g-o*m-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),m=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*m+c*f*g,this._y=c*f*m-d*h*g,this._z=c*h*g+d*f*m,this._w=c*h*m-d*f*g;break;case"YXZ":this._x=d*h*m+c*f*g,this._y=c*f*m-d*h*g,this._z=c*h*g-d*f*m,this._w=c*h*m+d*f*g;break;case"ZXY":this._x=d*h*m-c*f*g,this._y=c*f*m+d*h*g,this._z=c*h*g+d*f*m,this._w=c*h*m-d*f*g;break;case"ZYX":this._x=d*h*m-c*f*g,this._y=c*f*m+d*h*g,this._z=c*h*g-d*f*m,this._w=c*h*m+d*f*g;break;case"YZX":this._x=d*h*m+c*f*g,this._y=c*f*m+d*h*g,this._z=c*h*g-d*f*m,this._w=c*h*m-d*f*g;break;case"XZY":this._x=d*h*m-c*f*g,this._y=c*f*m-d*h*g,this._z=c*h*g+d*f*m,this._w=c*h*m+d*f*g;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],m=e[10],d=n+o+m;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>m){let f=2*Math.sqrt(1+n-o-m);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>m){let f=2*Math.sqrt(1+o-n-m);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+m-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},jh=class jh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),m=2*(r*n-a*e);return this.x=e+l*c+a*m-o*h,this.y=n+l*h+o*c-r*m,this.z=s+l*m+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nc.copy(this).projectOnVector(t),this.sub(Nc)}reflect(t){return this.sub(Nc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jh.prototype.isVector3=!0;var N=jh,Nc=new N,Nu=new Tn,Qh=class Qh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],m=n[7],d=n[2],f=n[5],g=n[8],M=s[0],p=s[3],u=s[6],y=s[1],C=s[4],b=s[7],T=s[2],A=s[5],_=s[8];return r[0]=a*M+o*y+l*T,r[3]=a*p+o*C+l*A,r[6]=a*u+o*b+l*_,r[1]=c*M+h*y+m*T,r[4]=c*p+h*C+m*A,r[7]=c*u+h*b+m*_,r[2]=d*M+f*y+g*T,r[5]=d*p+f*C+g*A,r[8]=d*u+f*b+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*m+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return t[0]=m*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=d*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=f*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Yr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uc.makeScale(t,e)),this}rotate(t){return Yr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uc.makeRotation(-t)),this}translate(t,e){return Yr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Qh.prototype.isMatrix3=!0;var se=Qh,Uc=new se,Uu=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fu=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function im(){let i={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Pe&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Pe&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qr]:{primaries:t,whitePoint:n,transfer:ta,toXYZ:Uu,fromXYZ:Fu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:Pe,toXYZ:Uu,fromXYZ:Fu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),i}var me=im();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Us,Zo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Us===void 0&&(Us=ea("canvas")),Us.width=t.width,Us.height=t.height;let s=Us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ea("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ni(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sm=0,rr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Gi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fc(s[a].image)):r.push(Fc(s[a]))}else r=Fc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var rm=0,Oc=new N,An=class i extends ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=di,s=di,r=pn,a=zi,o=si,l=Ln,c=i.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Gi(),this.name="",this.source=new rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oc).x}get height(){return this.source.getSize(Oc).y}get depth(){return this.source.getSize(Oc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $i:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case qo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $i:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case qo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Ph;An.DEFAULT_ANISOTROPY=1;var tu=class tu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],m=l[8],d=l[1],f=l[5],g=l[9],M=l[2],p=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(m-M)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(m+M)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,b=(f+1)/2,T=(u+1)/2,A=(h+d)/4,_=(m+M)/4,x=(g+p)/4;return C>b&&C>T?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=A/n,r=_/n):b>T?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=A/s,r=x/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=x/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(m-M)*(m-M)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(m-M)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};tu.prototype.isVector4=!0;var Ee=tu,Ko=class extends ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new rr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Ko{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ia=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jo=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Sl=class Sl{constructor(t,e,n,s,r,a,o,l,c,h,m,d,f,g,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,m,d,f,g,M,p)}set(t,e,n,s,r,a,o,l,c,h,m,d,f,g,M,p){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=m,u[14]=d,u[3]=f,u[7]=g,u[11]=M,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Fs.setFromMatrixColumn(t,0).length(),r=1/Fs.setFromMatrixColumn(t,1).length(),a=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*m,g=o*h,M=o*m;e[0]=l*h,e[4]=-l*m,e[8]=c,e[1]=f+g*c,e[5]=d-M*c,e[9]=-o*l,e[2]=M-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*m,g=c*h,M=c*m;e[0]=d+M*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*m,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=M+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*m,g=c*h,M=c*m;e[0]=d-M*o,e[4]=-a*m,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=M-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*m,g=o*h,M=o*m;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+M,e[1]=l*m,e[5]=M*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,M=o*c;e[0]=l*h,e[4]=M-d*m,e[8]=g*m+f,e[1]=m,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*m+g,e[10]=d-M*m}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,M=o*c;e[0]=l*h,e[4]=-m,e[8]=c*h,e[1]=d*m+M,e[5]=a*h,e[9]=f*m-g,e[2]=g*m-f,e[6]=o*h,e[10]=M*m+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(am,t,om)}lookAt(t,e,n){let s=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),qi.crossVectors(n,Bn),qi.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),qi.crossVectors(n,Bn)),qi.normalize(),ao.crossVectors(Bn,qi),s[0]=qi.x,s[4]=ao.x,s[8]=Bn.x,s[1]=qi.y,s[5]=ao.y,s[9]=Bn.y,s[2]=qi.z,s[6]=ao.z,s[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],m=n[5],d=n[9],f=n[13],g=n[2],M=n[6],p=n[10],u=n[14],y=n[3],C=n[7],b=n[11],T=n[15],A=s[0],_=s[4],x=s[8],O=s[12],D=s[1],F=s[5],z=s[9],K=s[13],R=s[2],Z=s[6],H=s[10],k=s[14],rt=s[3],q=s[7],J=s[11],V=s[15];return r[0]=a*A+o*D+l*R+c*rt,r[4]=a*_+o*F+l*Z+c*q,r[8]=a*x+o*z+l*H+c*J,r[12]=a*O+o*K+l*k+c*V,r[1]=h*A+m*D+d*R+f*rt,r[5]=h*_+m*F+d*Z+f*q,r[9]=h*x+m*z+d*H+f*J,r[13]=h*O+m*K+d*k+f*V,r[2]=g*A+M*D+p*R+u*rt,r[6]=g*_+M*F+p*Z+u*q,r[10]=g*x+M*z+p*H+u*J,r[14]=g*O+M*K+p*k+u*V,r[3]=y*A+C*D+b*R+T*rt,r[7]=y*_+C*F+b*Z+T*q,r[11]=y*x+C*z+b*H+T*J,r[15]=y*O+C*K+b*k+T*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],m=t[6],d=t[10],f=t[14],g=t[3],M=t[7],p=t[11],u=t[15],y=l*f-c*d,C=o*f-c*m,b=o*d-l*m,T=a*f-c*h,A=a*d-l*h,_=a*m-o*h;return e*(M*y-p*C+u*b)-n*(g*y-p*T+u*A)+s*(g*C-M*T+u*_)-r*(g*b-M*A+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=t[9],d=t[10],f=t[11],g=t[12],M=t[13],p=t[14],u=t[15],y=e*o-n*a,C=e*l-s*a,b=e*c-r*a,T=n*l-s*o,A=n*c-r*o,_=s*c-r*l,x=h*M-m*g,O=h*p-d*g,D=h*u-f*g,F=m*p-d*M,z=m*u-f*M,K=d*u-f*p,R=y*K-C*z+b*F+T*D-A*O+_*x;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/R;return t[0]=(o*K-l*z+c*F)*Z,t[1]=(s*z-n*K-r*F)*Z,t[2]=(M*_-p*A+u*T)*Z,t[3]=(d*A-m*_-f*T)*Z,t[4]=(l*D-a*K-c*O)*Z,t[5]=(e*K-s*D+r*O)*Z,t[6]=(p*b-g*_-u*C)*Z,t[7]=(h*_-d*b+f*C)*Z,t[8]=(a*z-o*D+c*x)*Z,t[9]=(n*D-e*z-r*x)*Z,t[10]=(g*A-M*b+u*y)*Z,t[11]=(m*b-h*A-f*y)*Z,t[12]=(o*O-a*F-l*x)*Z,t[13]=(e*F-n*O+s*x)*Z,t[14]=(M*C-g*T-p*y)*Z,t[15]=(h*T-m*C+d*y)*Z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,m=o+o,d=r*c,f=r*h,g=r*m,M=a*h,p=a*m,u=o*m,y=l*c,C=l*h,b=l*m,T=n.x,A=n.y,_=n.z;return s[0]=(1-(M+u))*T,s[1]=(f+b)*T,s[2]=(g-C)*T,s[3]=0,s[4]=(f-b)*A,s[5]=(1-(d+u))*A,s[6]=(p+y)*A,s[7]=0,s[8]=(g+C)*_,s[9]=(p-y)*_,s[10]=(1-(d+M))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Fs.set(s[0],s[1],s[2]).length(),o=Fs.set(s[4],s[5],s[6]).length(),l=Fs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),jn.copy(this);let c=1/a,h=1/o,m=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=m,jn.elements[9]*=m,jn.elements[10]*=m,e.setFromRotationMatrix(jn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=qn,l=!1){let c=this.elements,h=2*r/(e-t),m=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,M;if(l)g=r/(a-r),M=a*r/(a-r);else if(o===qn)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===nr)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=m,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=qn,l=!1){let c=this.elements,h=2/(e-t),m=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,M;if(l)g=1/(a-r),M=a/(a-r);else if(o===qn)g=-2/(a-r),M=-(a+r)/(a-r);else if(o===nr)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=m,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Sl.prototype.isMatrix4=!0;var ue=Sl,Fs=new N,jn=new ue,am=new N(0,0,0),om=new N(1,1,1),qi=new N,ao=new N,Bn=new N,Ou=new ue,Bu=new Tn,fi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],m=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ou,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bu.setFromEuler(this),this.setFromQuaternion(Bu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lm=0,zu=new N,Os=new Tn,Ci=new ue,oo=new N,Fr=new N,cm=new N,hm=new Tn,ku=new N(1,0,0),Vu=new N(0,1,0),Gu=new N(0,0,1),Hu={type:"added"},um={type:"removed"},Bs={type:"childadded",child:null},Bc={type:"childremoved",child:null},Ke=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new fi,n=new Tn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new se}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(ku,t)}rotateY(t){return this.rotateOnAxis(Vu,t)}rotateZ(t){return this.rotateOnAxis(Gu,t)}translateOnAxis(t,e){return zu.copy(t).applyQuaternion(this.quaternion),this.position.add(zu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ku,t)}translateY(t){return this.translateOnAxis(Vu,t)}translateZ(t){return this.translateOnAxis(Gu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oo.copy(t):oo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Fr,oo,this.up):Ci.lookAt(oo,Fr,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(Ci),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(um),Bc.child=t,this.dispatchEvent(Bc),Bc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,t,cm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,hm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),m=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ke.DEFAULT_UP=new N(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ze=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},dm={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let p=e.getJointPose(M,n),u=this._getHandJoint(c,M);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],d=h.position.distanceTo(m.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},lo={h:0,s:0,l:0};function zc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=Gh(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=zc(a,r,t+1/3),this.g=zc(a,r,t),this.b=zc(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=Le){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=rf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return me.workingToColorSpace(xn.copy(this),t),Math.round(le(xn.r*255,0,255))*65536+Math.round(le(xn.g*255,0,255))*256+Math.round(le(xn.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(xn.copy(this),e);let n=xn.r,s=xn.g,r=xn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=Le){me.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,s=xn.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(lo);let n=Kr(Yi.h,lo.h,e),s=Kr(Yi.s,lo.s,e),r=Kr(Yi.l,lo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new zt;zt.NAMES=rf;var sa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ra=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qn=new N,Ri=new N,kc=new N,Pi=new N,zs=new N,ks=new N,Wu=new N,Vc=new N,Gc=new N,Hc=new N,Wc=new Ee,Xc=new Ee,qc=new Ee,Di=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Qn.subVectors(s,e),Ri.subVectors(n,e),kc.subVectors(t,e);let a=Qn.dot(Qn),o=Qn.dot(Ri),l=Qn.dot(kc),c=Ri.dot(Ri),h=Ri.dot(kc),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let d=1/m,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(a,Pi.y),l.addScaledVector(o,Pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Wc.setScalar(0),Xc.setScalar(0),qc.setScalar(0),Wc.fromBufferAttribute(t,e),Xc.fromBufferAttribute(t,n),qc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Wc,r.x),a.addScaledVector(Xc,r.y),a.addScaledVector(qc,r.z),a}static isFrontFacing(t,e,n,s){return Qn.subVectors(n,e),Ri.subVectors(t,e),Qn.cross(Ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),Qn.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;zs.subVectors(s,n),ks.subVectors(r,n),Vc.subVectors(t,n);let l=zs.dot(Vc),c=ks.dot(Vc);if(l<=0&&c<=0)return e.copy(n);Gc.subVectors(t,s);let h=zs.dot(Gc),m=ks.dot(Gc);if(h>=0&&m<=h)return e.copy(s);let d=l*m-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(zs,a);Hc.subVectors(t,r);let f=zs.dot(Hc),g=ks.dot(Hc);if(g>=0&&f<=g)return e.copy(r);let M=f*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ks,o);let p=h*g-f*m;if(p<=0&&m-h>=0&&f-g>=0)return Wu.subVectors(r,s),o=(m-h)/(m-h+(f-g)),e.copy(s).addScaledVector(Wu,o);let u=1/(p+M+d);return a=M*u,o=d*u,e.copy(n).addScaledVector(zs,a).addScaledVector(ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),co.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(t.matrixWorld),this.union(co)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Or),ho.subVectors(this.max,Or),Vs.subVectors(t.a,Or),Gs.subVectors(t.b,Or),Hs.subVectors(t.c,Or),Zi.subVectors(Gs,Vs),Ki.subVectors(Hs,Gs),_s.subVectors(Vs,Hs);let e=[0,-Zi.z,Zi.y,0,-Ki.z,Ki.y,0,-_s.z,_s.y,Zi.z,0,-Zi.x,Ki.z,0,-Ki.x,_s.z,0,-_s.x,-Zi.y,Zi.x,0,-Ki.y,Ki.x,0,-_s.y,_s.x,0];return!Yc(e,Vs,Gs,Hs,ho)||(e=[1,0,0,0,1,0,0,0,1],!Yc(e,Vs,Gs,Hs,ho))?!1:(uo.crossVectors(Zi,Ki),e=[uo.x,uo.y,uo.z],Yc(e,Vs,Gs,Hs,ho))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new N,new N,new N,new N,new N,new N,new N,new N],ti=new N,co=new pi,Vs=new N,Gs=new N,Hs=new N,Zi=new N,Ki=new N,_s=new N,Or=new N,ho=new N,uo=new N,vs=new N;function Yc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){vs.fromArray(i,r);let o=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),l=t.dot(vs),c=e.dot(vs),h=n.dot(vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $e=new N,fo=new Et,fm=0,wn=class extends ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=kh,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=t!==void 0?hc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fo.fromBufferAttribute(this,e),fo.applyMatrix3(t),this.setXY(e,fo.x,fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Wh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xh(t,this.array)}};var aa=class extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var oa=class extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Fe=class extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}},pm=new pi,Br=new N,Zc=new N,mi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Br.subVectors(t,this.center);let e=Br.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Br,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Br.copy(t.center).add(Zc)),this.expandByPoint(Br.copy(t.center).sub(Zc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},mm=0,Xn=new ue,Kc=new Ke,Ws=new N,zn=new pi,zr=new pi,dn=new N,je=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kp(t)?oa:aa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return Kc.lookAt(t),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];zr.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(zn.min,zr.min),zn.expandByPoint(dn),dn.addVectors(zn.max,zr.max),zn.expandByPoint(dn)):(zn.expandByPoint(zr.min),zn.expandByPoint(zr.max))}zn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(dn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)dn.fromBufferAttribute(o,c),l&&(Ws.fromBufferAttribute(t,c),dn.add(Ws)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new wn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)o[O]=new N,l[O]=new N;let h=new N,m=new N,d=new N,f=new Et,g=new Et,M=new Et,p=new N,u=new N;function y(O,D,F){c[O]=c[D]=c[F]=1,h.fromBufferAttribute(n,O),m.fromBufferAttribute(n,D),d.fromBufferAttribute(n,F),f.fromBufferAttribute(r,O),g.fromBufferAttribute(r,D),M.fromBufferAttribute(r,F),m.sub(h),d.sub(h),g.sub(f),M.sub(f);let z=1/(g.x*M.y-M.x*g.y);isFinite(z)&&(p.copy(m).multiplyScalar(M.y).addScaledVector(d,-g.y).multiplyScalar(z),u.copy(d).multiplyScalar(g.x).addScaledVector(m,-M.x).multiplyScalar(z),o[O].add(p),o[D].add(p),o[F].add(p),l[O].add(u),l[D].add(u),l[F].add(u))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let O=0,D=C.length;O<D;++O){let F=C[O],z=F.start,K=F.count;for(let R=z,Z=z+K;R<Z;R+=3)y(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let b=new N,T=new N,A=new N,_=new N;function x(O){A.fromBufferAttribute(s,O),_.copy(A);let D=o[O];b.copy(D),b.sub(A.multiplyScalar(A.dot(D))).normalize(),T.crossVectors(_,D);let z=T.dot(l[O])<0?-1:1;a.setXYZW(O,b.x,b.y,b.z,z)}for(let O=0,D=n.count;O<D;++O)c[O]&&x(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,m=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),M=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,p),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,m=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let u=0;u<h;u++)d[g++]=c[f++]}return new wn(d,h,m)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,m=c.length;h<m;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,d=c.length;m<d;m++){let f=c[m];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],m=r[c];for(let d=0,f=m.length;d<f;d++)h.push(m[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},$o=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kh,this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Xu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Xu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Xu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Gi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var bn=new N,la=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?hc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new wn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Wh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xh(t,this.data.array)}},Jc=new N,gm=new N,_m=new se,kn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Jc.subVectors(n,e).cross(gm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Jc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_m.getNormalMatrix(t),s=this.coplanarPoint(Jc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},vm=0,Yn=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=xr,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mh,this.blendDst=Sh,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bo,this.stencilZFail=Bo,this.stencilZPass=Bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},yn=class extends Yn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xs,kr=new N,qs=new N,Ys=new N,Zs=new Et,Vr=new Et,af=new ue,po=new N,Gr=new N,mo=new N,qu=new Et,$c=new Et,Yu=new Et,Cn=class extends Ke{constructor(t=new yn){if(super(),this.isSprite=!0,this.type="Sprite",Xs===void 0){Xs=new je;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $o(e,5);Xs.setIndex([0,1,2,0,2,3]),Xs.setAttribute("position",new la(n,3,0,!1)),Xs.setAttribute("uv",new la(n,2,3,!1))}this.geometry=Xs,this.material=t,this.center=new Et(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qs.setFromMatrixScale(this.matrixWorld),af.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ys.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qs.multiplyScalar(-Ys.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;go(po.set(-.5,-.5,0),Ys,a,qs,s,r),go(Gr.set(.5,-.5,0),Ys,a,qs,s,r),go(mo.set(.5,.5,0),Ys,a,qs,s,r),qu.set(0,0),$c.set(1,0),Yu.set(1,1);let o=t.ray.intersectTriangle(po,Gr,mo,!1,kr);if(o===null&&(go(Gr.set(-.5,.5,0),Ys,a,qs,s,r),$c.set(0,1),o=t.ray.intersectTriangle(po,mo,Gr,!1,kr),o===null))return;let l=t.ray.origin.distanceTo(kr);l<t.near||l>t.far||e.push({distance:l,point:kr.clone(),uv:Di.getInterpolation(kr,po,Gr,mo,qu,$c,Yu,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function go(i,t,e,n,s,r){Zs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Vr.x=r*Zs.x-s*Zs.y,Vr.y=s*Zs.x+r*Zs.y):Vr.copy(Zs),i.copy(t),i.x+=Vr.x,i.y+=Vr.y,i.applyMatrix4(af)}var Li=new N,jc=new N,_o=new N,vo=new N,Fi=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){jc.copy(t).add(e).multiplyScalar(.5),_o.copy(e).sub(t).normalize(),vo.copy(this.origin).sub(jc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(_o),o=vo.dot(this.direction),l=-vo.dot(_o),c=vo.lengthSq(),h=Math.abs(1-a*a),m,d,f,g;if(h>0)if(m=a*l-o,d=a*o-l,g=r*h,m>=0)if(d>=-g)if(d<=g){let M=1/h;m*=M,d*=M,f=m*(m+a*d+2*o)+d*(a*m+d+2*l)+c}else d=r,m=Math.max(0,-(a*d+o)),f=-m*m+d*(d+2*l)+c;else d=-r,m=Math.max(0,-(a*d+o)),f=-m*m+d*(d+2*l)+c;else d<=-g?(m=Math.max(0,-(-a*r+o)),d=m>0?-r:Math.min(Math.max(-r,-l),r),f=-m*m+d*(d+2*l)+c):d<=g?(m=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(m=Math.max(0,-(a*r+o)),d=m>0?r:Math.min(Math.max(-r,-l),r),f=-m*m+d*(d+2*l)+c);else d=a>0?-r:r,m=Math.max(0,-(a*d+o)),f=-m*m+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(jc).addScaledVector(_o,d),f}intersectSphere(t,e){if(t.radius<0)return null;Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-d.z)*m,l=(t.max.z-d.z)*m):(o=(t.max.z-d.z)*m,l=(t.min.z-d.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,m=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,M=e.y-a.y,p=e.z-a.z,u=n.x-a.x,y=n.y-a.y,C=n.z-a.z,b=Math.abs(l),T=Math.abs(c),A=Math.abs(h),_,x,O,D,F,z,K,R,Z,H,k,rt;if(b>=T&&b>=A?(O=l,z=m,Z=g,rt=u,l>=0?(_=c,x=h,D=d,F=f,K=M,R=p,H=y,k=C):(_=h,x=c,D=f,F=d,K=p,R=M,H=C,k=y)):T>=A?(O=c,z=d,Z=M,rt=y,c>=0?(_=h,x=l,D=f,F=m,K=p,R=g,H=C,k=u):(_=l,x=h,D=m,F=f,K=g,R=p,H=u,k=C)):(O=h,z=f,Z=p,rt=C,h>=0?(_=l,x=c,D=m,F=d,K=g,R=M,H=u,k=y):(_=c,x=l,D=d,F=m,K=M,R=g,H=y,k=u)),O===0)return null;let q=_/O,J=x/O,V=1/O,xt=D-q*z,yt=F-J*z,j=K-q*Z,ut=R-J*Z,Pt=H-q*rt,kt=k-J*rt,st=Pt*ut-kt*j,Lt=xt*kt-yt*Pt,re=j*yt-ut*xt;if(s){if(st<0||Lt<0||re<0)return null}else if((st<0||Lt<0||re<0)&&(st>0||Lt>0||re>0))return null;let Dt=st+Lt+re;if(Dt===0)return null;let Ht=V*(st*z+Lt*Z+re*rt);return(Dt>0?Ht<0:Ht>0)?null:this.at(Ht/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class extends Yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Zu=new ue,xs=new Fi,xo=new mi,Ku=new N,yo=new N,Mo=new N,So=new N,Qc=new N,bo=new N,Ju=new N,wo=new N,Vt=class extends Ke{constructor(t=new je,e=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){bo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],m=r[l];h!==0&&(Qc.fromBufferAttribute(m,t),a?bo.addScaledVector(Qc,h):bo.addScaledVector(Qc.sub(e),h))}e.add(bo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(xo.containsPoint(xs.origin)===!1&&(xs.intersectSphere(xo,Ku)===null||xs.origin.distanceToSquared(Ku)>(t.far-t.near)**2))&&(Zu.copy(r).invert(),xs.copy(t.ray).applyMatrix4(Zu),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){let p=d[g],u=a[p.materialIndex],y=Math.max(p.start,f.start),C=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let b=y,T=C;b<T;b+=3){let A=o.getX(b),_=o.getX(b+1),x=o.getX(b+2);s=To(this,u,t,n,c,h,m,A,_,x),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let p=g,u=M;p<u;p+=3){let y=o.getX(p),C=o.getX(p+1),b=o.getX(p+2);s=To(this,a,t,n,c,h,m,y,C,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){let p=d[g],u=a[p.materialIndex],y=Math.max(p.start,f.start),C=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let b=y,T=C;b<T;b+=3){let A=b,_=b+1,x=b+2;s=To(this,u,t,n,c,h,m,A,_,x),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let p=g,u=M;p<u;p+=3){let y=p,C=p+1,b=p+2;s=To(this,a,t,n,c,h,m,y,C,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function xm(i,t,e,n,s,r,a,o){let l;if(t.side===gn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ss,o),l===null)return null;wo.copy(o),wo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(wo);return c<e.near||c>e.far?null:{distance:c,point:wo.clone(),object:i}}function To(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,yo),i.getVertexPosition(l,Mo),i.getVertexPosition(c,So);let h=xm(i,t,e,n,yo,Mo,So,Ju);if(h){let m=new N;Di.getBarycoord(Ju,yo,Mo,So,m),s&&(h.uv=Di.getInterpolatedAttribute(s,o,l,c,m,new Et)),r&&(h.uv1=Di.getInterpolatedAttribute(r,o,l,c,m,new Et)),a&&(h.normal=Di.getInterpolatedAttribute(a,o,l,c,m,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};Di.getNormal(yo,Mo,So,d.normal),h.face=d,h.barycoord=m}return h}var ca=class extends An{constructor(t=null,e=1,n=1,s,r,a,o,l,c=fn,h=fn,m,d){super(null,a,o,l,c,h,s,r,m,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class extends wn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ks=new ue,$u=new ue,Ao=[],ju=new pi,ym=new ue,Hr=new Vt,Wr=new mi,lr=class extends Vt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ym)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),ju.copy(t.boundingBox).applyMatrix4(Ks),this.boundingBox.union(ju)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),Wr.copy(t.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),t.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ks),$u.multiplyMatrices(n,Ks),Hr.matrixWorld=$u,Hr.raycast(t,Ao);for(let a=0,o=Ao.length;a<o;a++){let l=Ao[a];l.instanceId=r,l.object=this,e.push(l)}Ao.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Vn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ca(new Float32Array(s*this.count),s,this.count,Pl,Kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ys=new mi,Mm=new Et(.5,.5),Eo=new N,gi=class{constructor(t=new kn,e=new kn,n=new kn,s=new kn,r=new kn,a=new kn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],m=r[5],d=r[6],f=r[7],g=r[8],M=r[9],p=r[10],u=r[11],y=r[12],C=r[13],b=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,u-g,T-y).normalize(),s[1].setComponents(c+a,f+h,u+g,T+y).normalize(),s[2].setComponents(c+o,f+m,u+M,T+C).normalize(),s[3].setComponents(c-o,f-m,u-M,T-C).normalize(),n)s[4].setComponents(l,d,p,b).normalize(),s[5].setComponents(c-l,f-d,u-p,T-b).normalize();else if(s[4].setComponents(c-l,f-d,u-p,T-b).normalize(),e===qn)s[5].setComponents(c+l,f+d,u+p,T+b).normalize();else if(e===nr)s[5].setComponents(l,d,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){ys.center.set(0,0,0);let e=Mm.distanceTo(t.center);return ys.radius=.7071067811865476+e,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Eo.x=s.normal.x>0?t.max.x:t.min.x,Eo.y=s.normal.y>0?t.max.y:t.min.y,Eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qu=new ue,jo=class i{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Qu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new gi),n[s].setFromProjectionMatrix(Qu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new gi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var cr=class extends Yn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Qo=new N,tl=new N,td=new ue,Xr=new Fi,Co=new mi,th=new N,ed=new N,el=class extends Ke{constructor(t=new je,e=new cr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Qo.fromBufferAttribute(e,s-1),tl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Qo.distanceTo(tl);t.setAttribute("lineDistance",new Fe(n,1))}else jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(s),Co.radius+=r,t.ray.intersectsSphere(Co)===!1)return;td.copy(s).invert(),Xr.copy(t.ray).applyMatrix4(td);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let M=f,p=g-1;M<p;M+=c){let u=h.getX(M),y=h.getX(M+1),C=Ro(this,t,Xr,l,u,y,M);C&&e.push(C)}if(this.isLineLoop){let M=h.getX(g-1),p=h.getX(f),u=Ro(this,t,Xr,l,M,p,g-1);u&&e.push(u)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let M=f,p=g-1;M<p;M+=c){let u=Ro(this,t,Xr,l,M,M+1,M);u&&e.push(u)}if(this.isLineLoop){let M=Ro(this,t,Xr,l,g-1,f,g-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ro(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Qo.fromBufferAttribute(o,s),tl.fromBufferAttribute(o,r),e.distanceSqToSegment(Qo,tl,th,ed)>n)return;th.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(th);if(!(c<t.near||c>t.far))return{distance:c,point:ed.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var nd=new N,id=new N,ha=class extends el{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)nd.fromBufferAttribute(e,s),id.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+nd.distanceTo(id);t.setAttribute("lineDistance",new Fe(n,1))}else jt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var hr=class extends Yn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sd=new ue,ch=new Fi,Po=new mi,Io=new N,Ms=class extends Ke{constructor(t=new je,e=new hr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(s),Po.radius+=r,t.ray.intersectsSphere(Po)===!1)return;sd.copy(s).invert(),ch.copy(t.ray).applyMatrix4(sd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,m=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,M=f;g<M;g++){let p=c.getX(g);Io.fromBufferAttribute(m,p),rd(Io,p,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(m.count,a.start+a.count);for(let g=d,M=f;g<M;g++)Io.fromBufferAttribute(m,g),rd(Io,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function rd(i,t,e,n,s,r,a){let o=ch.distanceSqToPoint(i);if(o<e){let l=new N;ch.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ua=class extends An{constructor(t=[],e=ws,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},an=class extends An{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends An{constructor(t,e,n=ni,s,r,a,o=fn,l=fn,c,h=Ui,m=1){if(h!==Ui&&h!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:m};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},da=class extends Oi{constructor(t,e=ni,n=ws,s,r,a=fn,o=fn,l,c=Ui){let h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fa=class extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ne=class i extends je{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],m=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(m,2));function g(M,p,u,y,C,b,T,A,_,x,O){let D=b/_,F=T/x,z=b/2,K=T/2,R=A/2,Z=_+1,H=x+1,k=0,rt=0,q=new N;for(let J=0;J<H;J++){let V=J*F-K;for(let xt=0;xt<Z;xt++){let yt=xt*D-z;q[M]=yt*y,q[p]=V*C,q[u]=R,c.push(q.x,q.y,q.z),q[M]=0,q[p]=0,q[u]=A>0?1:-1,h.push(q.x,q.y,q.z),m.push(xt/_),m.push(1-J/x),k+=1}}for(let J=0;J<x;J++)for(let V=0;V<_;V++){let xt=d+V+Z*J,yt=d+V+Z*(J+1),j=d+(V+1)+Z*(J+1),ut=d+(V+1)+Z*J;l.push(xt,yt,ut),l.push(yt,j,ut),rt+=6}o.addGroup(f,rt,O),f+=rt,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Qe=class i extends je{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],d=[],f=[],g=0,M=[],p=n/2,u=0;y(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new Fe(m,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(f,2));function y(){let b=new N,T=new N,A=0,_=(e-t)/n;for(let x=0;x<=r;x++){let O=[],D=x/r,F=D*(e-t)+t;for(let z=0;z<=s;z++){let K=z/s,R=K*l+o,Z=Math.sin(R),H=Math.cos(R);T.x=F*Z,T.y=-D*n+p,T.z=F*H,m.push(T.x,T.y,T.z),b.set(Z,_,H).normalize(),d.push(b.x,b.y,b.z),f.push(K,1-D),O.push(g++)}M.push(O)}for(let x=0;x<s;x++)for(let O=0;O<r;O++){let D=M[O][x],F=M[O+1][x],z=M[O+1][x+1],K=M[O][x+1];(t>0||O!==0)&&(h.push(D,F,K),A+=3),(e>0||O!==r-1)&&(h.push(F,z,K),A+=3)}c.addGroup(u,A,0),u+=A}function C(b){let T=g,A=new Et,_=new N,x=0,O=b===!0?t:e,D=b===!0?1:-1;for(let z=1;z<=s;z++)m.push(0,p*D,0),d.push(0,D,0),f.push(.5,.5),g++;let F=g;for(let z=0;z<=s;z++){let R=z/s*l+o,Z=Math.cos(R),H=Math.sin(R);_.x=O*H,_.y=p*D,_.z=O*Z,m.push(_.x,_.y,_.z),d.push(0,D,0),A.x=Z*.5+.5,A.y=H*.5*D+.5,f.push(A.x,A.y),g++}for(let z=0;z<s;z++){let K=T+z,R=F+z;b===!0?h.push(R,R+1,K):h.push(R+1,R,K),x+=3}c.addGroup(u,x,b===!0?1:2),u+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pa=class i extends Qe{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Et:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new ue;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),m=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(le(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(le(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ur=class extends Gn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),m=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*m+this.aX,c=d*m+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nl=class extends ur{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function qh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,m){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+m)+(l-o)/m;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ad=new N,od=new N,eh=new qh,nh=new qh,ih=new qh,il=class extends Gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(od.subVectors(s[0],s[1]).add(s[0]),c=od);let m=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ad.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ad),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(m),f),M=Math.pow(m.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);M<1e-4&&(M=1),g<1e-4&&(g=M),p<1e-4&&(p=M),eh.initNonuniformCatmullRom(c.x,m.x,d.x,h.x,g,M,p),nh.initNonuniformCatmullRom(c.y,m.y,d.y,h.y,g,M,p),ih.initNonuniformCatmullRom(c.z,m.z,d.z,h.z,g,M,p)}else this.curveType==="catmullrom"&&(eh.initCatmullRom(c.x,m.x,d.x,h.x,this.tension),nh.initCatmullRom(c.y,m.y,d.y,h.y,this.tension),ih.initCatmullRom(c.z,m.z,d.z,h.z,this.tension));return n.set(eh.calc(l),nh.calc(l),ih.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ld(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Sm(i,t){let e=1-i;return e*e*t}function bm(i,t){return 2*(1-i)*i*t}function wm(i,t){return i*i*t}function Jr(i,t,e,n){return Sm(i,t)+bm(i,e)+wm(i,n)}function Tm(i,t){let e=1-i;return e*e*e*t}function Am(i,t){let e=1-i;return 3*e*e*i*t}function Em(i,t){return 3*(1-i)*i*i*t}function Cm(i,t){return i*i*i*t}function $r(i,t,e,n,s){return Tm(i,t)+Am(i,e)+Em(i,n)+Cm(i,s)}var ma=class extends Gn{constructor(t=new Et,e=new Et,n=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($r(t,s.x,r.x,a.x,o.x),$r(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sl=class extends Gn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($r(t,s.x,r.x,a.x,o.x),$r(t,s.y,r.y,a.y,o.y),$r(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ga=class extends Gn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends Gn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends Gn{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Jr(t,s.x,r.x,a.x),Jr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},al=class extends Gn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Jr(t,s.x,r.x,a.x),Jr(t,s.y,r.y,a.y),Jr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(ld(o,l.x,c.x,h.x,m.x),ld(o,l.y,c.y,h.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},cd=Object.freeze({__proto__:null,ArcCurve:nl,CatmullRomCurve3:il,CubicBezierCurve:ma,CubicBezierCurve3:sl,EllipseCurve:ur,LineCurve:ga,LineCurve3:rl,QuadraticBezierCurve:_a,QuadraticBezierCurve3:al,SplineCurve:va}),ol=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cd[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new cd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},xa=class extends ol{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ga(this.currentPoint.clone(),new Et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new _a(this.currentPoint.clone(),new Et(t,e),new Et(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ma(this.currentPoint.clone(),new Et(t,e),new Et(n,s),new Et(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new va(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new ur(t,e,n,s,r,a,o,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},dr=class extends xa{constructor(t){super(t),this.uuid=Gi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new xa().fromJSON(s))}return this}};function Rm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=of(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Nm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,m=l;for(let d=e;d<s;d+=e){let f=i[d],g=i[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>m&&(m=g)}c=Math.max(h-o,m-l),c=c!==0?32767/c:0}return ya(r,a,e,o,l,c,0),a}function of(i,t,e,n,s){let r;if(s===Xm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=hd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=hd(a/n|0,i[a],i[a+1],r);return r&&fr(r,r.next)&&(Sa(r),r=r.next),r}function Ss(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(fr(e,e.next)||We(e.prev,e,e.next)===0)){if(Sa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ya(i,t,e,n,s,r,a){if(!i)return;!a&&r&&zm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Im(i,n,s,r):Pm(i)){t.push(l.i,i.i,c.i),Sa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Lm(Ss(i),t),ya(i,t,e,n,s,r,2)):a===2&&Dm(i,t,e,n,s,r):ya(Ss(i),t,e,n,s,r,1);break}}}function Pm(i){let t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),m=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=m&&g.y<=f&&qr(s,o,r,l,a,c,g.x,g.y)&&We(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Im(i,t,e,n){let s=i.prev,r=i,a=i.next;if(We(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,m=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,m,d),M=Math.max(o,l,c),p=Math.max(h,m,d),u=hh(f,g,t,e,n),y=hh(M,p,t,e,n),C=i.prevZ,b=i.nextZ;for(;C&&C.z>=u&&b&&b.z<=y;){if(C.x>=f&&C.x<=M&&C.y>=g&&C.y<=p&&C!==s&&C!==a&&qr(o,h,l,m,c,d,C.x,C.y)&&We(C.prev,C,C.next)>=0||(C=C.prevZ,b.x>=f&&b.x<=M&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&qr(o,h,l,m,c,d,b.x,b.y)&&We(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;C&&C.z>=u;){if(C.x>=f&&C.x<=M&&C.y>=g&&C.y<=p&&C!==s&&C!==a&&qr(o,h,l,m,c,d,C.x,C.y)&&We(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;b&&b.z<=y;){if(b.x>=f&&b.x<=M&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&qr(o,h,l,m,c,d,b.x,b.y)&&We(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Lm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!fr(n,s)&&cf(n,e,e.next,s)&&Ma(n,s)&&Ma(s,n)&&(t.push(n.i,e.i,s.i),Sa(e),Sa(e.next),e=i=s),e=e.next}while(e!==i);return Ss(e)}function Dm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Gm(a,o)){let l=hf(a,o);a=Ss(a,a.next),l=Ss(l,l.next),ya(a,t,e,n,s,r,0),ya(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Nm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=of(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Vm(c))}s.sort(Um);for(let r=0;r<s.length;r++)e=Fm(s[r],e);return e}function Um(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Fm(i,t){let e=Om(i,t);if(!e)return t;let n=hf(e,i);return Ss(n,n.next),Ss(e,e.next)}function Om(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(fr(i,e))return e;do{if(fr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,a=e.x<e.next.x?e:e.next,m===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&lf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let m=Math.abs(s-e.y)/(n-e.x);Ma(e,i)&&(m<h||m===h&&(e.x>a.x||e.x===a.x&&Bm(a,e)))&&(a=e,h=m)}e=e.next}while(e!==o);return a}function Bm(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function zm(i,t,e,n){let s=i;do s.z===0&&(s.z=hh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,km(s)}function km(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function hh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Vm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function lf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function qr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&lf(i,t,e,n,s,r,a,o)}function Gm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Hm(i,t)&&(Ma(i,t)&&Ma(t,i)&&Wm(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||fr(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function fr(i,t){return i.x===t.x&&i.y===t.y}function cf(i,t,e,n){let s=Do(We(i,t,e)),r=Do(We(i,t,n)),a=Do(We(e,n,i)),o=Do(We(e,n,t));return!!(s!==r&&a!==o||s===0&&Lo(i,e,t)||r===0&&Lo(i,n,t)||a===0&&Lo(e,i,n)||o===0&&Lo(e,t,n))}function Lo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Do(i){return i>0?1:i<0?-1:0}function Hm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&cf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ma(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function Wm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function hf(i,t){let e=uh(i.i,i.x,i.y),n=uh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hd(i,t,e,n){let s=uh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Sa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function uh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var dh=class{static triangulate(t,e,n=2){return Rm(t,e,n)}},tr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ud(t),dd(n,t);let a=t.length;e.forEach(ud);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,dd(n,e[l]);let o=dh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ud(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function dd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var be=class i extends je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,m=t/o,d=e/l,f=[],g=[],M=[],p=[];for(let u=0;u<h;u++){let y=u*d-a;for(let C=0;C<c;C++){let b=C*m-r;g.push(b,-y,0),M.push(0,0,1),p.push(C/o),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let y=0;y<o;y++){let C=y+c*u,b=y+c*(u+1),T=y+1+c*(u+1),A=y+1+c*u;f.push(C,b,A),f.push(b,T,A)}this.setIndex(f),this.setAttribute("position",new Fe(g,3)),this.setAttribute("normal",new Fe(M,3)),this.setAttribute("uv",new Fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ba=class i extends je{constructor(t=new dr([new Et(0,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Fe(s,3)),this.setAttribute("normal",new Fe(r,3)),this.setAttribute("uv",new Fe(a,2));function c(h){let m=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;tr.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,u=g.length;p<u;p++){let y=g[p];tr.isClockWise(y)===!0&&(g[p]=y.reverse())}let M=tr.triangulateShape(f,g);for(let p=0,u=g.length;p<u;p++){let y=g[p];f=f.concat(y)}for(let p=0,u=f.length;p<u;p++){let y=f[p];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let p=0,u=M.length;p<u;p++){let y=M[p],C=y[0]+m,b=y[1]+m,T=y[2]+m;n.push(C,b,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return qm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function qm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var wa=class i extends je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],m=new N,d=new N,f=[],g=[],M=[],p=[];for(let u=0;u<=n;u++){let y=[],C=u/n,b=a+C*o,T=t*Math.cos(b),A=Math.sqrt(t*t-T*T),_=0;u===0&&a===0?_=.5/e:u===n&&l===Math.PI&&(_=-.5/e);for(let x=0;x<=e;x++){let O=x/e,D=s+O*r;m.x=-A*Math.cos(D),m.y=T,m.z=A*Math.sin(D),g.push(m.x,m.y,m.z),d.copy(m).normalize(),M.push(d.x,d.y,d.z),p.push(O+_,1-C),y.push(c++)}h.push(y)}for(let u=0;u<n;u++)for(let y=0;y<e;y++){let C=h[u][y+1],b=h[u][y],T=h[u+1][y],A=h[u+1][y+1];(u!==0||a>0)&&f.push(C,b,A),(u!==n-1||l<Math.PI)&&f.push(b,T,A)}this.setIndex(f),this.setAttribute("position",new Fe(g,3)),this.setAttribute("normal",new Fe(M,3)),this.setAttribute("uv",new Fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function As(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(fd(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(fd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Mn(i){let t={};for(let e=0;e<i.length;e++){let n=As(i[e]);for(let s in n)t[s]=n[s]}return t}function fd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ym(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var uf={clone:As,merge:Mn},Zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Me=class extends Yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zm,this.fragmentShader=Km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=Ym(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"m3":this.uniforms[n].value=new se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ll=class extends Me{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},on=class extends Yn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Zn=class extends Yn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=bl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},cl=class extends Yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hl=class extends Yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Js(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function No(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ul=class extends ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ah,endingEnd:ah}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case oh:r=t,o=2*e-n;break;case lh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case oh:a=t,l=2*n-e;break;case lh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,m=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),M=g*g,p=M*g,u=-d*p+2*d*M-d*g,y=(1+d)*p+(-1.5-2*d)*M+(-.5+d)*g+1,C=(-1-f)*p+(1.5+f)*M+.5*g,b=f*p-f*M;for(let T=0;T!==o;++T)r[T]=u*a[h+T]+y*a[c+T]+C*a[l+T]+b*a[m+T];return r}},dl=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),m=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*m+a[l+d]*h;return r}},fl=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pl=class extends ji{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,m=this.outTangents;if(!h||!m){let g=(n-e)/(s-e),M=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*M+a[l+p]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let M=a[c+g],p=a[l+g],u=f*d+g*2,y=m[u],C=m[u+1],b=t*d+g*2,T=h[b],A=h[b+1],_=$m(n,e,y,T,s);r[g]=df(_,M,C,A,p)}return r}};function df(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Jm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function $m(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=df(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Jm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Js(e,this.TimeBufferType),this.values=Js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Js(t.times,Array),values:Js(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),No(t.settings)&&(n.settings={inTangents:Js(t.settings.inTangents,Array),outTangents:Js(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new pl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case jr:e=this.InterpolantFactoryMethodDiscrete;break;case Yo:e=this.InterpolantFactoryMethodLinear;break;case Oo:e=this.InterpolantFactoryMethodSmooth;break;case rh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Yo;case this.InterpolantFactoryMethodSmooth:return Oo;case this.InterpolantFactoryMethodBezier:return rh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;No(this.settings)&&(pd(this.settings.inTangents,t),pd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;No(this.settings)&&(md(this.settings.inTangents,t),md(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ee("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Vp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let m=o*n,d=m-n,f=m+n;for(let g=0;g!==n;++g){let M=e[m+g];if(M!==e[d+g]||M!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let m=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[m+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,No(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function md(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Yo;var Qi=class extends Hn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=jr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};ml.prototype.ValueTypeName="color";var gl=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};gl.prototype.ValueTypeName="number";var _l=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Tn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ta=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Hn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=jr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};vl.prototype.ValueTypeName="vector";var xl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,d=c.length;m<d;m+=2){let f=c[m],g=c[m+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ff=new xl,yl=class{constructor(t){this.manager=t!==void 0?t:ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var pr=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Aa=class extends pr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},sh=new ue,gd=new N,_d=new N,Ea=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gi,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gd.setFromMatrixPosition(t.matrixWorld),e.position.copy(gd),_d.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_d),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(sh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===nr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(sh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Uo=new N,Fo=new Tn,ui=new N,Ca=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Uo,Fo,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Fo,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Uo,Fo,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Fo,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ji=new N,vd=new Et,xd=new Et,rn=class extends Ca{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,vd,xd),e.subVectors(xd,vd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var fh=class extends Ea{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0}},Ra=class extends pr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new fh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Pa=class extends Ca{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ph=class extends Ea{constructor(){super(new Pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mr=class extends pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new ph}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var es=class extends je{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var $s=-90,js=1,gr=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn($s,js,t,e);s.layers=this.layers,this.add(s);let r=new rn($s,js,t,e);r.layers=this.layers,this.add(r);let a=new rn($s,js,t,e);a.layers=this.layers,this.add(a);let o=new rn($s,js,t,e);o.layers=this.layers,this.add(o);let l=new rn($s,js,t,e);l.layers=this.layers,this.add(l);let c=new rn($s,js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,m=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ml=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Zh="\\[\\]\\.:\\/",jm=new RegExp("["+Zh+"]","g"),Kh="[^"+Zh+"]",Qm="[^"+Zh.replace("\\.","")+"]",t0=/((?:WC+[\/:])*)/.source.replace("WC",Kh),e0=/(WCOD+)?/.source.replace("WCOD",Qm),n0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kh),i0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kh),s0=new RegExp("^"+t0+e0+n0+i0+"$"),r0=["material","materials","bones","map"],mh=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jm,"")}static parseTrackName(t){let e=s0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);r0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=mh;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zy=new Float32Array(1);var yd=new ue,Ia=class{constructor(t,e,n=0,s=1/0){this.ray=new Fi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return yd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yd),this}intersectObject(t,e=!0,n=[]){return gh(t,this,n,e),n.sort(Md),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)gh(t[s],this,n,e);return n.sort(Md),n}};function Md(i,t){return i.distance-t.distance}function gh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)gh(r[a],t,e,!0)}}var _r=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=le(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var eu=class eu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};eu.prototype.isMatrix2=!0;var _h=eu;var La=class extends ei{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Jh(i,t,e,n){let s=a0(n);switch(e){case Uh:return i*t;case Pl:return i*t/s.components*s.byteLength;case Il:return i*t/s.components*s.byteLength;case rs:return i*t*2/s.components*s.byteLength;case Ll:return i*t*2/s.components*s.byteLength;case Fh:return i*t*3/s.components*s.byteLength;case si:return i*t*4/s.components*s.byteLength;case Dl:return i*t*4/s.components*s.byteLength;case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:case Ol:return Math.max(i,16)*Math.max(t,8)/4;case Nl:case Fl:return Math.max(i,8)*Math.max(t,8)/2;case Bl:case zl:case Vl:case Gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kl:case za:case Hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ql:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case nc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case sc:case rc:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*16;case oc:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ka:case cc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function a0(i){switch(i){case Ln:case Ih:return{byteLength:1,components:1};case Mr:case Lh:case ii:return{byteLength:2,components:1};case Cl:case Rl:return{byteLength:2,components:4};case ni:case El:case Kn:return{byteLength:4,components:1};case Dh:case Nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Uf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function l0(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,m=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,c){let h=l.array,m=l.updateRanges;if(i.bindBuffer(c,o),m.length===0)i.bufferSubData(c,0,h);else{m.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<m.length;f++){let g=m[d],M=m[f];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++d,m[d]=M)}m.length=d+1;for(let f=0,g=m.length;f<g;f++){let M=m[f];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var c0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h0=`#ifdef USE_ALPHAHASH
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
#endif`,u0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m0=`#ifdef USE_AOMAP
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
#endif`,g0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_0=`#ifdef USE_BATCHING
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
#endif`,v0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,S0=`#ifdef USE_IRIDESCENCE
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
#endif`,b0=`#ifdef USE_BUMPMAP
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,I0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,L0=`#define PI 3.141592653589793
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
} // validated`,D0=`vec3 transformedNormal = objectNormal;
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
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B0="gl_FragColor = linearToOutputTexel( gl_FragColor );",z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K0=`#ifdef USE_GRADIENTMAP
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
}`,J0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rg=`PhysicalMaterial material;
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
#endif`,ag=`uniform sampler2D dfgLUT;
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
}`,og=`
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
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
#endif`,cg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vg=`#if defined( USE_POINTS_UV )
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
#endif`,xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sg=`#if defined( USE_MORPHCOLORS )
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
#endif`,bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ag=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ig=`#ifdef USE_NORMALMAP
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
#endif`,Lg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yg=`float getShadowMask() {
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
}`,Zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,Jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,jg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n_=`#ifdef USE_TRANSMISSION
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
#endif`,i_=`#ifdef USE_TRANSMISSION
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c_=`uniform sampler2D t2D;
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u_=`uniform float backgroundBlurriness;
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
}`,f_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`#include <common>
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
}`,m_=`#if DEPTH_PACKING == 3200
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
}`,g_=`#define DISTANCE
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
}`,__=`#define DISTANCE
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y_=`uniform float scale;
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
}`,M_=`uniform vec3 diffuse;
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
}`,S_=`#include <common>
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
}`,b_=`uniform vec3 diffuse;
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
}`,w_=`#define LAMBERT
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
}`,T_=`#define LAMBERT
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
}`,A_=`#define MATCAP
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
}`,E_=`#define MATCAP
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
}`,C_=`#define NORMAL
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
}`,R_=`#define NORMAL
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
}`,P_=`#define PHONG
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
}`,I_=`#define PHONG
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
}`,L_=`#define STANDARD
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
}`,D_=`#define STANDARD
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
}`,N_=`#define TOON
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
}`,U_=`#define TOON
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
}`,F_=`uniform float size;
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
}`,O_=`uniform vec3 diffuse;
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
}`,B_=`#include <common>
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
}`,z_=`uniform vec3 color;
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
}`,k_=`uniform float rotation;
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
}`,ce={alphahash_fragment:c0,alphahash_pars_fragment:h0,alphamap_fragment:u0,alphamap_pars_fragment:d0,alphatest_fragment:f0,alphatest_pars_fragment:p0,aomap_fragment:m0,aomap_pars_fragment:g0,batching_pars_vertex:_0,batching_vertex:v0,begin_vertex:x0,beginnormal_vertex:y0,bsdfs:M0,iridescence_fragment:S0,bumpmap_pars_fragment:b0,clipping_planes_fragment:w0,clipping_planes_pars_fragment:T0,clipping_planes_pars_vertex:A0,clipping_planes_vertex:E0,color_fragment:C0,color_pars_fragment:R0,color_pars_vertex:P0,color_vertex:I0,common:L0,defaultnormal_vertex:D0,displacementmap_pars_vertex:N0,displacementmap_vertex:U0,emissivemap_fragment:F0,emissivemap_pars_fragment:O0,colorspace_fragment:B0,colorspace_pars_fragment:z0,envmap_fragment:k0,envmap_common_pars_fragment:V0,envmap_pars_fragment:G0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:tg,envmap_vertex:W0,fog_vertex:X0,fog_pars_vertex:q0,fog_fragment:Y0,fog_pars_fragment:Z0,gradientmap_pars_fragment:K0,lightmap_pars_fragment:J0,lights_lambert_fragment:$0,lights_lambert_pars_fragment:j0,lights_pars_begin:Q0,lights_toon_fragment:eg,lights_toon_pars_fragment:ng,lights_phong_fragment:ig,lights_phong_pars_fragment:sg,lights_physical_fragment:rg,lights_physical_pars_fragment:ag,lights_fragment_begin:og,lights_fragment_maps:lg,lights_fragment_end:cg,lightprobes_pars_fragment:hg,logdepthbuf_fragment:ug,logdepthbuf_pars_fragment:dg,logdepthbuf_pars_vertex:fg,logdepthbuf_vertex:pg,map_fragment:mg,map_pars_fragment:gg,map_particle_fragment:_g,map_particle_pars_fragment:vg,metalnessmap_fragment:xg,metalnessmap_pars_fragment:yg,morphinstance_vertex:Mg,morphcolor_vertex:Sg,morphnormal_vertex:bg,morphtarget_pars_vertex:wg,morphtarget_vertex:Tg,normal_fragment_begin:Ag,normal_fragment_maps:Eg,normal_pars_fragment:Cg,normal_pars_vertex:Rg,normal_vertex:Pg,normalmap_pars_fragment:Ig,clearcoat_normal_fragment_begin:Lg,clearcoat_normal_fragment_maps:Dg,clearcoat_pars_fragment:Ng,iridescence_pars_fragment:Ug,opaque_fragment:Fg,packing:Og,premultiplied_alpha_fragment:Bg,project_vertex:zg,dithering_fragment:kg,dithering_pars_fragment:Vg,roughnessmap_fragment:Gg,roughnessmap_pars_fragment:Hg,shadowmap_pars_fragment:Wg,shadowmap_pars_vertex:Xg,shadowmap_vertex:qg,shadowmask_pars_fragment:Yg,skinbase_vertex:Zg,skinning_pars_vertex:Kg,skinning_vertex:Jg,skinnormal_vertex:$g,specularmap_fragment:jg,specularmap_pars_fragment:Qg,tonemapping_fragment:t_,tonemapping_pars_fragment:e_,transmission_fragment:n_,transmission_pars_fragment:i_,uv_pars_fragment:s_,uv_pars_vertex:r_,uv_vertex:a_,worldpos_vertex:o_,background_vert:l_,background_frag:c_,backgroundCube_vert:h_,backgroundCube_frag:u_,cube_vert:d_,cube_frag:f_,depth_vert:p_,depth_frag:m_,distance_vert:g_,distance_frag:__,equirect_vert:v_,equirect_frag:x_,linedashed_vert:y_,linedashed_frag:M_,meshbasic_vert:S_,meshbasic_frag:b_,meshlambert_vert:w_,meshlambert_frag:T_,meshmatcap_vert:A_,meshmatcap_frag:E_,meshnormal_vert:C_,meshnormal_frag:R_,meshphong_vert:P_,meshphong_frag:I_,meshphysical_vert:L_,meshphysical_frag:D_,meshtoon_vert:N_,meshtoon_frag:U_,points_vert:F_,points_frag:O_,shadow_vert:B_,shadow_frag:z_,sprite_vert:k_,sprite_frag:V_},Ut={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},xi={basic:{uniforms:Mn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Mn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Mn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Mn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Mn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new zt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Mn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Mn([Ut.points,Ut.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Mn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Mn([Ut.common,Ut.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Mn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Mn([Ut.sprite,Ut.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:Mn([Ut.common,Ut.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:Mn([Ut.lights,Ut.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};xi.physical={uniforms:Mn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var uc={r:0,b:0,g:0},G_=new ue,Ff=new se;Ff.set(-1,0,0,0,1,0,0,0,1);function H_(i,t,e,n,s,r){let a=new zt(0),o=s===!0?0:1,l,c,h=null,m=0,d=null;function f(y){let C=y.isScene===!0?y.background:null;if(C&&C.isTexture){let b=y.backgroundBlurriness>0;C=t.get(C,b)}return C}function g(y){let C=!1,b=f(y);b===null?p(a,o):b&&b.isColor&&(p(b,1),C=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||C)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(y,C){let b=f(C);b&&b.isCubeTexture?(c===void 0&&(c=new Vt(new Ne(1,1,1),new Me({name:"BackgroundCubeMaterial",uniforms:As(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(G_.makeRotationFromEuler(C.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ff),c.material.toneMapped=me.getTransfer(b.colorSpace)!==Pe,(h!==b||m!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,m=b.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Vt(new be(2,2),new Me({name:"BackgroundMaterial",uniforms:As(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=me.getTransfer(b.colorSpace)!==Pe,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||m!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,m=b.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,C){y.getRGB(uc,Yh(i)),e.buffers.color.setClear(uc.r,uc.g,uc.b,C,r)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,C=1){a.set(y),o=C,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:g,addToRenderList:M,dispose:u}}function W_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(F,z,K,R,Z){let H=!1,k=m(F,R,K,z);r!==k&&(r=k,c(r.object)),H=f(F,R,K,Z),H&&g(F,R,K,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,b(F,z,K,R),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function m(F,z,K,R){let Z=R.wireframe===!0,H=n[z.id];H===void 0&&(H={},n[z.id]=H);let k=F.isInstancedMesh===!0?F.id:0,rt=H[k];rt===void 0&&(rt={},H[k]=rt);let q=rt[K.id];q===void 0&&(q={},rt[K.id]=q);let J=q[Z];return J===void 0&&(J=d(l()),q[Z]=J),J}function d(F){let z=[],K=[],R=[];for(let Z=0;Z<e;Z++)z[Z]=0,K[Z]=0,R[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:K,attributeDivisors:R,object:F,attributes:{},index:null}}function f(F,z,K,R){let Z=r.attributes,H=z.attributes,k=0,rt=K.getAttributes();for(let q in rt)if(rt[q].location>=0){let V=Z[q],xt=H[q];if(xt===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(xt=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(xt=F.instanceColor)),V===void 0||V.attribute!==xt||xt&&V.data!==xt.data)return!0;k++}return r.attributesNum!==k||r.index!==R}function g(F,z,K,R){let Z={},H=z.attributes,k=0,rt=K.getAttributes();for(let q in rt)if(rt[q].location>=0){let V=H[q];V===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(V=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(V=F.instanceColor));let xt={};xt.attribute=V,V&&V.data&&(xt.data=V.data),Z[q]=xt,k++}r.attributes=Z,r.attributesNum=k,r.index=R}function M(){let F=r.newAttributes;for(let z=0,K=F.length;z<K;z++)F[z]=0}function p(F){u(F,0)}function u(F,z){let K=r.newAttributes,R=r.enabledAttributes,Z=r.attributeDivisors;K[F]=1,R[F]===0&&(i.enableVertexAttribArray(F),R[F]=1),Z[F]!==z&&(i.vertexAttribDivisor(F,z),Z[F]=z)}function y(){let F=r.newAttributes,z=r.enabledAttributes;for(let K=0,R=z.length;K<R;K++)z[K]!==F[K]&&(i.disableVertexAttribArray(K),z[K]=0)}function C(F,z,K,R,Z,H,k){k===!0?i.vertexAttribIPointer(F,z,K,Z,H):i.vertexAttribPointer(F,z,K,R,Z,H)}function b(F,z,K,R){M();let Z=R.attributes,H=K.getAttributes(),k=z.defaultAttributeValues;for(let rt in H){let q=H[rt];if(q.location>=0){let J=Z[rt];if(J===void 0&&(rt==="instanceMatrix"&&F.instanceMatrix&&(J=F.instanceMatrix),rt==="instanceColor"&&F.instanceColor&&(J=F.instanceColor)),J!==void 0){let V=J.normalized,xt=J.itemSize,yt=t.get(J);if(yt===void 0)continue;let j=yt.buffer,ut=yt.type,Pt=yt.bytesPerElement,kt=ut===i.INT||ut===i.UNSIGNED_INT||J.gpuType===El;if(J.isInterleavedBufferAttribute){let st=J.data,Lt=st.isInterleavedBuffer===!0?st.stride:st.itemSize,re=J.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let Dt=0;Dt<q.locationSize;Dt++)u(q.location+Dt,st.meshPerAttribute);F.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Dt=0;Dt<q.locationSize;Dt++)p(q.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Dt=0;Dt<q.locationSize;Dt++)C(q.location+Dt,xt/q.locationSize,ut,V,Lt*Pt,(re+xt/q.locationSize*Dt)*Pt,kt)}else{if(J.isInstancedBufferAttribute){for(let st=0;st<q.locationSize;st++)u(q.location+st,J.meshPerAttribute);F.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let st=0;st<q.locationSize;st++)p(q.location+st);i.bindBuffer(i.ARRAY_BUFFER,j);for(let st=0;st<q.locationSize;st++)C(q.location+st,xt/q.locationSize,ut,V,xt*Pt,xt/q.locationSize*st*Pt,kt)}}else if(k!==void 0){let V=k[rt];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(q.location,V);break;case 3:i.vertexAttrib3fv(q.location,V);break;case 4:i.vertexAttrib4fv(q.location,V);break;default:i.vertexAttrib1fv(q.location,V)}}}}y()}function T(){O();for(let F in n){let z=n[F];for(let K in z){let R=z[K];for(let Z in R){let H=R[Z];for(let k in H)h(H[k].object),delete H[k];delete R[Z]}}delete n[F]}}function A(F){if(n[F.id]===void 0)return;let z=n[F.id];for(let K in z){let R=z[K];for(let Z in R){let H=R[Z];for(let k in H)h(H[k].object),delete H[k];delete R[Z]}}delete n[F.id]}function _(F){for(let z in n){let K=n[z];for(let R in K){let Z=K[R];if(Z[F.id]===void 0)continue;let H=Z[F.id];for(let k in H)h(H[k].object),delete H[k];delete Z[F.id]}}}function x(F){for(let z in n){let K=n[z],R=F.isInstancedMesh===!0?F.id:0,Z=K[R];if(Z!==void 0){for(let H in Z){let k=Z[H];for(let rt in k)h(k[rt].object),delete k[rt];delete Z[H]}delete K[R],Object.keys(K).length===0&&delete n[z]}}}function O(){D(),a=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:D,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:x,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:p,disableUnusedAttributes:y}}function X_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function q_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==si&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let x=_===ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Ln&&_!==Kn&&!x&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:y,maxVaryings:C,maxFragmentUniforms:b,maxSamples:T,samples:A}}function Y_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new kn,o=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){let f=m.length!==0||d||n!==0||s;return s=d,n=m.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,d){e=h(m,d,0)},this.setState=function(m,d,f){let g=m.clippingPlanes,M=m.clipIntersection,p=m.clipShadows,u=i.get(m);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,C=y*4,b=u.clippingState||null;l.value=b,b=h(g,d,C,f);for(let T=0;T!==C;++T)b[T]=e[T];u.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(m,d,f,g){let M=m!==null?m.length:0,p=null;if(M!==0){if(p=l.value,g!==!0||p===null){let u=f+M*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<u)&&(p=new Float32Array(u));for(let C=0,b=f;C!==M;++C,b+=4)a.copy(m[C]).applyMatrix4(y,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}var Wa=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ua(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ne(5,5,5),r=new Me({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Bi});r.uniforms.tEquirect.value=e;let a=new Vt(s,r),o=e.minFilter;return e.minFilter===zi&&(e.minFilter=pn),new gr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},pf=256,Z_=3,K_=20,Of=256,Bf=16,J_=3,$_=new N,j_=new zt,fc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gr(1,10,null),this._boxMesh=new Vt(new Ne(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=$_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(j_));let p=new gr(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=m,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pf,Hh(t))}_fromTexture(t,e){t.mapping===ws||t.mapping===yr?this._setSize(t.image.length===0?pf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=mf(t,!1,!1),n=Math.log2(t)-Z_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ws||t.mapping===yr?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Q_(),this._integrationMaterial=tv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-J_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Of*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ev());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function mf(i,t,e){return new Wa(i,{minFilter:zi,generateMipmaps:t,type:ii,colorSpace:Qr,depthBuffer:e})}function Xa(i,t,e){return new Me({name:i,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:gn,blending:Bi,depthTest:!1,depthWrite:!1})}function Q_(){return Xa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Of}u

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
	`)}function tv(){return Xa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bf}},`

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
	`)}function ev(){return Xa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${K_}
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
	`)}function gf(){return Xa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _f(){return Xa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function nv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===wl||f===Tl)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let M=new Wa(g.height);return M.fromEquirectangularTexture(i,d),t.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===wl||f===Tl,M=f===ws||f===yr;if(g||M){let p=e.get(d),u=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==u)return n===null&&(n=new fc(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return g&&y&&y.height>0||M&&y&&l(y)?(n===null&&(n=new fc(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===wl?d.mapping=ws:f===Tl&&(d.mapping=yr),d}function l(d){let f=0,g=6;for(let M=0;M<g;M++)d[M]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function iv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Yr("WebGLRenderer: "+n+" extension not supported."),s}}}function sv(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let M=r.get(g);M&&(t.remove(M),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(g){let M=g.attributes;for(let p in M)t.update(M[p],i.ARRAY_BUFFER)}function m(g){let M=g.index,p=g.attributes.position,u=0;if(p===void 0)return;let y=M!==null?M.array.length:p.array.length/3-1,C=p.count>=65535?oa:aa,b=new C(Math.ceil(y/3)*6,1),T=b.array;if(M!==null){let _=M.array;u=M.version;for(let x=0,O=0;x<y;x+=3){let D=_[x+0],F=_[x+1],z=_[x+2];T[O++]=D,T[O++]=F,T[O++]=F,T[O++]=z,T[O++]=z,T[O++]=D}}else{u=p.version;for(let _=0,x=0;_<y;_+=3){let O=_+0,D=_+1,F=_+2;T[x++]=O,T[x++]=D,T[x++]=D,T[x++]=F,T[x++]=F,T[x++]=O}}b.version=u;let A=r.get(g);A&&t.remove(A),r.set(g,b)}function d(g){let M=r.get(g);if(M){let p=g.index;p!==null&&M.version<p.version&&m(g)}else m(g);return r.get(g)}function f(){for(let g in s){let M=s[g].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function rv(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,d){i.drawElements(n,d,r,m*a),e.update(d,n,1)}function c(m,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,m*a,f),e.update(d,n,f))}function h(m,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,m,0,f);let M=0;for(let p=0;p<f;p++)M+=d[p];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function av(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ee("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ov(i,t,e){let n=new WeakMap,s=new Ee;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==m){let O=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],C=0;f===!0&&(C=1),g===!0&&(C=2),M===!0&&(C=3);let b=o.attributes.position.count*C,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let A=new Float32Array(b*T*4*m),_=new ia(A,b,T,m);_.type=Kn,_.needsUpdate=!0;let x=C*4;for(let D=0;D<m;D++){let F=p[D],z=u[D],K=y[D],R=b*T*4*D;for(let Z=0;Z<F.count;Z++){let H=Z*x;f===!0&&(s.fromBufferAttribute(F,Z),A[R+H+0]=s.x,A[R+H+1]=s.y,A[R+H+2]=s.z,A[R+H+3]=0),g===!0&&(s.fromBufferAttribute(z,Z),A[R+H+4]=s.x,A[R+H+5]=s.y,A[R+H+6]=s.z,A[R+H+7]=0),M===!0&&(s.fromBufferAttribute(K,Z),A[R+H+8]=s.x,A[R+H+9]=s.y,A[R+H+10]=s.z,A[R+H+11]=K.itemSize===4?s.w:1)}}d={count:m,texture:_,size:new Et(b,T)},n.set(o,d),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function lv(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,m=c.geometry,d=t.get(c,m);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var cv={[bh]:"LINEAR_TONE_MAPPING",[wh]:"REINHARD_TONE_MAPPING",[Th]:"CINEON_TONE_MAPPING",[Ah]:"ACES_FILMIC_TONE_MAPPING",[Ch]:"AGX_TONE_MAPPING",[Rh]:"NEUTRAL_TONE_MAPPING",[Eh]:"CUSTOM_TONE_MAPPING"};function hv(i,t,e,n,s,r){let a=new En(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new je;h.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Fe([0,2,0,0,2,0],2));let m=new ll({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Vt(h,m),f=new Pa(-1,1,1,-1,0,1),g=null,M=null,p=!1,u,y=null,C=[],b=!1;this.setSize=function(T,A){a.setSize(T,A),o!==null&&o.setSize(T,A),l!==null&&l.setSize(T,A);for(let _=0;_<C.length;_++){let x=C[_];x.setSize&&x.setSize(T,A)}},this.setEffects=function(T){C=T,b=C.length>0&&C[0].isRenderPass===!0;let A=a.width,_=a.height;C.length>0&&o===null&&(o=new En(A,_,{type:ii,depthBuffer:!1,stencilBuffer:!1}),l=new En(A,_,{type:ii,depthBuffer:!1,stencilBuffer:!1}));let x=s===!0&&C.some(O=>O.needsDepthTexture===!0);x!==(a.depthTexture!==null)&&(x===!0&&c===null&&(c=new Oi(A,_),r===!0&&(c.format=ki,c.type=Ts)),a.dispose(),a.depthTexture=x?c:null,a.resolveDepthBuffer=x,a.storeMultisampledDepthBuffer=x);for(let O=0;O<C.length;O++){let D=C[O];D.setSize&&D.setSize(A,_),x&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(T,A){if(p||T.toneMapping===_i&&C.length===0)return!1;if(y=A,A!==null){let _=A.width,x=A.height;(a.width!==_||a.height!==x)&&this.setSize(_,x)}return b===!1&&T.setRenderTarget(a),u=T.toneMapping,T.toneMapping=_i,!0},this.hasRenderPass=function(){return b},this.end=function(T,A){T.toneMapping=u,p=!0;let _=a,x=o;for(let O=0;O<C.length;O++){let D=C[O];D.enabled!==!1&&(D.render(T,x,_,A),D.needsSwap!==!1&&(_=x,x=x===o?l:o))}if(g!==T.outputColorSpace||M!==T.toneMapping){g=T.outputColorSpace,M=T.toneMapping,m.defines={},me.getTransfer(g)===Pe&&(m.defines.SRGB_TRANSFER="");let O=cv[M];O&&(m.defines[O]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(y),T.render(d,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),m.dispose()}}var zf=new An,kf=new Oi(1,1),Vf=new da(1),Gf=new ia,Hf=new Jo,Wf=new ua,vf=[],xf=[],yf=new Float32Array(16),Mf=new Float32Array(9),Sf=new Float32Array(4);function br(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=vf[s];if(r===void 0&&(r=new Float32Array(s),vf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ln(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function mc(i,t){let e=xf[t];e===void 0&&(e=new Int32Array(t),xf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function uv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2fv(this.addr,t),cn(e,t)}}function fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;i.uniform3fv(this.addr,t),cn(e,t)}}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4fv(this.addr,t),cn(e,t)}}function mv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Sf.set(n),i.uniformMatrix2fv(this.addr,!1,Sf),cn(e,n)}}function gv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Mf.set(n),i.uniformMatrix3fv(this.addr,!1,Mf),cn(e,n)}}function _v(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;yf.set(n),i.uniformMatrix4fv(this.addr,!1,yf),cn(e,n)}}function vv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function xv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2iv(this.addr,t),cn(e,t)}}function yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3iv(this.addr,t),cn(e,t)}}function Mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4iv(this.addr,t),cn(e,t)}}function Sv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2uiv(this.addr,t),cn(e,t)}}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3uiv(this.addr,t),cn(e,t)}}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4uiv(this.addr,t),cn(e,t)}}function gc(i){return i.version===0&&(i.compareFunction=zh,i.needsUpdate=!0),i}function Av(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=gc(kf):r=zf,e.setTexture2D(t||r,s)}function Ev(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Hf,s)}function Cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=gc(Vf):r=Wf,e.setTextureCube(t||r,s)}function Rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gf,s)}function Pv(i){switch(i){case 5126:return uv;case 35664:return dv;case 35665:return fv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return _v;case 5124:case 35670:return vv;case 35667:case 35671:return xv;case 35668:case 35672:return yv;case 35669:case 35673:return Mv;case 5125:return Sv;case 36294:return bv;case 36295:return wv;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Rv}}function Iv(i,t){i.uniform1fv(this.addr,t)}function Lv(i,t){let e=br(t,this.size,2);i.uniform2fv(this.addr,e)}function Dv(i,t){let e=br(t,this.size,3);i.uniform3fv(this.addr,e)}function Nv(i,t){let e=br(t,this.size,4);i.uniform4fv(this.addr,e)}function Uv(i,t){let e=br(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fv(i,t){let e=br(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ov(i,t){let e=br(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Bv(i,t){i.uniform1iv(this.addr,t)}function zv(i,t){i.uniform2iv(this.addr,t)}function kv(i,t){i.uniform3iv(this.addr,t)}function Vv(i,t){i.uniform4iv(this.addr,t)}function Gv(i,t){i.uniform1uiv(this.addr,t)}function Hv(i,t){i.uniform2uiv(this.addr,t)}function Wv(i,t){i.uniform3uiv(this.addr,t)}function Xv(i,t){i.uniform4uiv(this.addr,t)}function qv(i,t,e){let n=this.cache,s=t.length,r=mc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=gc(kf):a=zf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Yv(i,t,e){let n=this.cache,s=t.length,r=mc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Hf,r[a])}function Zv(i,t,e){let n=this.cache,s=t.length,r=mc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=gc(Vf):a=Wf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Kv(i,t,e){let n=this.cache,s=t.length,r=mc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Gf,r[a])}function Jv(i){switch(i){case 5126:return Iv;case 35664:return Lv;case 35665:return Dv;case 35666:return Nv;case 35674:return Uv;case 35675:return Fv;case 35676:return Ov;case 5124:case 35670:return Bv;case 35667:case 35671:return zv;case 35668:case 35672:return kv;case 35669:case 35673:return Vv;case 5125:return Gv;case 36294:return Hv;case 36295:return Wv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return qv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return Zv;case 36289:case 36303:case 36311:case 36292:return Kv}}var su=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Pv(e.type)}},ru=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jv(e.type)}},au=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},nu=/(\w+)(\])?(\[|\.)?/g;function bf(i,t){i.seq.push(t),i.map[t.id]=t}function $v(i,t,e){let n=i.name,s=n.length;for(nu.lastIndex=0;;){let r=nu.exec(n),a=nu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){bf(e,c===void 0?new su(o,i,t):new ru(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new au(o),bf(e,m)),e=m}}}var Sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);$v(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function wf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var jv=37297,Qv=0;function tx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Tf=new se;function ex(i){me._getMatrix(Tf,me.workingColorSpace,i);let t=`mat3( ${Tf.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case ta:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Af(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+tx(i.getShaderSource(t),o)}else return r}function nx(i,t){let e=ex(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ix={[bh]:"Linear",[wh]:"Reinhard",[Th]:"Cineon",[Ah]:"ACESFilmic",[Ch]:"AgX",[Rh]:"Neutral",[Eh]:"Custom"};function sx(i,t){let e=ix[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dc=new N;function rx(){me.getLuminanceCoefficients(dc);let i=dc.x.toFixed(4),t=dc.y.toFixed(4),e=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ax(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)}function ox(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function lx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ha(i){return i!==""}function Ef(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ou(i){return i.replace(cx,hx)}function hx(i,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ou(e)}var ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rf(i){return i.replace(ux,dx)}function dx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var fx={[Da]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function px(i){return fx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mx={[yr]:"ENVMAP_MODE_REFRACTION"};function gx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":mx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _x={[bl]:"ENVMAP_BLENDING_MULTIPLY",[Hd]:"ENVMAP_BLENDING_MIX",[Wd]:"ENVMAP_BLENDING_ADD"};function vx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_x[i.combine]||"ENVMAP_BLENDING_NONE"}function xx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=px(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gx(e),m=vx(e),d=ax(e),f=ox(r),g=s.createProgram(),M,p,u=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ha).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ha).join(`
`),p.length>0&&(p+=`
`)):(M=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),p=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?ce.tonemapping_pars_fragment:"",e.toneMapping!==_i?sx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,nx("linearToOutputTexel",e.outputColorSpace),rx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ha).join(`
`)),a=ou(a),a=Ef(a,e),a=Cf(a,e),o=ou(o),o=Ef(o,e),o=Cf(o,e),a=Rf(a),o=Rf(o),e.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",e.glslVersion===Vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=u+M+a,C=u+p+o,b=wf(s,s.VERTEX_SHADER,y),T=wf(s,s.FRAGMENT_SHADER,C);s.attachShader(g,b),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(D){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(b)||"",K=s.getShaderInfoLog(T)||"",R=F.trim(),Z=z.trim(),H=K.trim(),k=!0,rt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,T);else{let q=Af(s,b,"vertex"),J=Af(s,T,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+R+`
`+q+`
`+J)}else R!==""?jt("WebGLProgram: Program Info Log:",R):(Z===""||H==="")&&(rt=!1);rt&&(D.diagnostics={runnable:k,programLog:R,vertexShader:{log:Z,prefix:M},fragmentShader:{log:H,prefix:p}})}s.deleteShader(b),s.deleteShader(T),_=new Sr(s,g),x=lx(s,g)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let x;this.getAttributes=function(){return x===void 0&&A(this),x};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(g,jv)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=T,this}var yx=0,lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new cu(t),e.set(t,n)),n}},cu=class{constructor(t){this.id=yx++,this.code=t,this.usedTimes=0}};function Mx(i){return i===rs||i===za||i===ka}function Sx(i,t,e,n,s,r){let a=new ar,o=new lu,l=new Set,c=[],h=new Map,m=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,x,O,D,F,z){let K=D.fog,R=F.geometry,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=t.get(_.envMap||Z,H),rt=d[_.type],q=n.precision;_.precision!==null&&(q=n.getMaxPrecision(_.precision),q!==_.precision&&jt("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let J=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,V=J!==void 0?J.length:0,xt=0;R.morphAttributes.position!==void 0&&(xt=1),R.morphAttributes.normal!==void 0&&(xt=2),R.morphAttributes.color!==void 0&&(xt=3);let yt,j,ut,Pt;if(rt){let _t=xi[rt];yt=_t.vertexShader,j=_t.fragmentShader}else{yt=_.vertexShader,j=_.fragmentShader;let _t=o.getVertexShaderStage(_),Zt=o.getFragmentShaderStage(_);o.update(_,_t,Zt),ut=_t.id,Pt=Zt.id}let kt=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),Lt=F.isInstancedMesh===!0,re=F.isBatchedMesh===!0,Dt=!!_.map,Ht=!!_.matcap,Jt=!!k,Gt=Jt&&k.isPMREMTexture===!0,ae=!!_.aoMap,ie=!!_.lightMap,ne=!!_.bumpMap&&_.wireframe===!1,oe=!!_.normalMap,we=!!_.displacementMap,he=!!_.emissiveMap,St=!!_.metalnessMap,ge=!!_.roughnessMap,ze=_.anisotropy>0,I=_.clearcoat>0,Te=_.diffuseRoughness>0,Ft=_.dispersion>0,de=_.retroreflectivity>0,wt=_.iridescence>0,ht=_.sheen>0,pt=_.transmission>0,gt=ze&&!!_.anisotropyMap,w=I&&!!_.clearcoatMap,v=I&&!!_.clearcoatNormalMap,W=I&&!!_.clearcoatRoughnessMap,dt=Te&&!!_.diffuseRoughnessMap,lt=wt&&!!_.iridescenceMap,Mt=wt&&!!_.iridescenceThicknessMap,bt=ht&&!!_.sheenColorMap,ot=ht&&!!_.sheenRoughnessMap,ct=!!_.specularMap,Tt=!!_.specularColorMap,U=!!_.specularIntensityMap,P=pt&&!!_.transmissionMap,G=pt&&!!_.thicknessMap,X=!!_.gradientMap,at=!!_.alphaMap,it=_.alphaTest>0,vt=!!_.alphaHash,qt=!!_.extensions,nt=_i;_.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Ot=Gt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,It={shaderID:rt,shaderType:_.type,shaderName:_.name,vertexShader:yt,fragmentShader:j,defines:_.defines,customVertexShaderID:ut,customFragmentShaderID:Pt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:re,batchingColor:re&&F._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&F.instanceColor!==null,instancingMorph:Lt&&F.morphTexture!==null,outputColorSpace:kt===null?i.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Dt,matcap:Ht,envMap:Jt,envMapMode:Jt&&k.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?Ot.length-1:null,envMapSize:Gt?Ot[0].width:null,aoMap:ae,lightMap:ie,bumpMap:ne,normalMap:oe,displacementMap:we,emissiveMap:he,normalMapObjectSpace:oe&&_.normalMapType===Yd,normalMapTangentSpace:oe&&_.normalMapType===Va,packedNormalMap:oe&&_.normalMapType===Va&&Mx(_.normalMap.format),metalnessMap:St,roughnessMap:ge,anisotropy:ze,anisotropyMap:gt,clearcoat:I,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:W,diffuseRoughness:Te,diffuseRoughnessMap:dt,dispersion:Ft,retroreflection:de,iridescence:wt,iridescenceMap:lt,iridescenceThicknessMap:Mt,sheen:ht,sheenColorMap:bt,sheenRoughnessMap:ot,specularMap:ct,specularColorMap:Tt,specularIntensityMap:U,transmission:pt,transmissionMap:P,thicknessMap:G,gradientMap:X,opaque:_.transparent===!1&&_.blending===xr&&_.alphaToCoverage===!1,alphaMap:at,alphaTest:it,alphaHash:vt,combine:_.combine,mapUv:Dt&&f(_.map.channel),aoMapUv:ae&&f(_.aoMap.channel),lightMapUv:ie&&f(_.lightMap.channel),bumpMapUv:ne&&f(_.bumpMap.channel),normalMapUv:oe&&f(_.normalMap.channel),displacementMapUv:we&&f(_.displacementMap.channel),emissiveMapUv:he&&f(_.emissiveMap.channel),metalnessMapUv:St&&f(_.metalnessMap.channel),roughnessMapUv:ge&&f(_.roughnessMap.channel),anisotropyMapUv:gt&&f(_.anisotropyMap.channel),clearcoatMapUv:w&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ot&&f(_.sheenRoughnessMap.channel),specularMapUv:ct&&f(_.specularMap.channel),specularColorMapUv:Tt&&f(_.specularColorMap.channel),specularIntensityMapUv:U&&f(_.specularIntensityMap.channel),transmissionMapUv:P&&f(_.transmissionMap.channel),thicknessMapUv:G&&f(_.thicknessMap.channel),alphaMapUv:at&&f(_.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(oe||ze),vertexNormals:!!R.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!R.attributes.uv&&(Dt||at),fog:!!K,useFog:_.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||R.attributes.normal===void 0&&oe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:st,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:xt,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:z.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Dt&&_.map.isVideoTexture===!0&&me.getTransfer(_.map.colorSpace)===Pe,decodeVideoTextureEmissive:he&&_.emissiveMap.isVideoTexture===!0&&me.getTransfer(_.emissiveMap.colorSpace)===Pe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Xe,flipSided:_.side===gn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:qt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&_.extensions.multiDraw===!0||re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function M(_){let x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(let O in _.defines)x.push(O),x.push(_.defines[O]);return _.isRawShaderMaterial===!1&&(p(x,_),u(x,_),x.push(i.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function p(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapPMREM),_.push(x.envMapMaxLod),_.push(x.envMapSize),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.diffuseRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.numSunLights),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numSunLightShadows),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.numLightProbeGrids),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function u(_,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let x=d[_.type],O;if(x){let D=xi[x];O=uf.clone(D.uniforms)}else O=_.uniforms;return O}function C(_,x){let O=h.get(x);return O!==void 0?++O.usedTimes:(O=new xx(i,x,_,s),c.push(O),h.set(x,O)),O}function b(_){if(--_.usedTimes===0){let x=c.indexOf(_);c[x]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:y,acquireProgram:C,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:A}}function bx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function wx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function If(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,M,p,u){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:p,group:u},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=g,y.materialVariant=a(d),y.groupOrder=M,y.renderOrder=d.renderOrder,y.z=p,y.group=u),t++,y}function l(d,f,g,M,p,u,y){y.reversedDepth===!0&&(p=-p);let C=o(d,f,g,M,p,u);g.transmission>0?n.push(C):g.transparent===!0?s.push(C):e.push(C)}function c(d,f,g,M,p,u){let y=o(d,f,g,M,p,u);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||wx),n.length>1&&n.sort(f||If),s.length>1&&s.sort(f||If)}function m(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:h}}function Tx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Lf,i.set(n,[a])):s>=r.length?(a=new Lf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ax(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new zt};break;case"SpotLight":e={position:new N,direction:new N,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Ex(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Cx=0;function Rx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Px(i){let t=new Ax,e=Ex(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new ue,a=new ue;function o(c){let h=0,m=0,d=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let f=0,g=0,M=0,p=0,u=0,y=0,C=0,b=0,T=0,A=0,_=0,x=0,O=0,D=0;c.sort(Rx);for(let z=0,K=c.length;z<K;z++){let R=c[z],Z=R.color,H=R.intensity,k=R.distance,rt=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===rs?rt=R.shadow.map.texture:rt=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=Z.r*H,m+=Z.g*H,d+=Z.b*H;else if(R.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(R.sh.coefficients[q],H);D++}else if(R.isSunLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let J=R.shadow,V=e.get(R);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[g]=V,n.sunShadowMap[g]=rt;let xt=J.getViewportCount();for(let yt=0;yt<xt;yt++)n.sunShadowMatrix[M+yt]=J.getMatrix(yt),n.sunShadowCascade[M+yt]=J._cascadeData[yt];M+=xt,g++}n.sun[f]=q,f++}else if(R.isDirectionalLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let J=R.shadow,V=e.get(R);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=rt,n.directionalShadowMatrix[p]=R.shadow.matrix,T++}n.directional[p]=q,p++}else if(R.isSpotLight){let q=t.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(Z).multiplyScalar(H),q.distance=k,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,n.spot[y]=q;let J=R.shadow;if(R.map&&(n.spotLightMap[x]=R.map,x++,J.updateMatrices(R),R.castShadow&&O++),n.spotLightMatrix[y]=J.matrix,R.castShadow){let V=e.get(R);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=rt,_++}y++}else if(R.isRectAreaLight){let q=t.get(R);q.color.copy(Z).multiplyScalar(H),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),n.rectArea[C]=q,C++}else if(R.isPointLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){let J=R.shadow,V=e.get(R);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,n.pointShadow[u]=V,n.pointShadowMap[u]=rt,n.pointShadowMatrix[u]=R.shadow.matrix,A++}n.point[u]=q,u++}else if(R.isHemisphereLight){let q=t.get(R);q.skyColor.copy(R.color).multiplyScalar(H),q.groundColor.copy(R.groundColor).multiplyScalar(H),n.hemi[b]=q,b++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=d;let F=n.hash;(F.sunLength!==f||F.directionalLength!==p||F.pointLength!==u||F.spotLength!==y||F.rectAreaLength!==C||F.hemiLength!==b||F.numSunShadows!==g||F.numDirectionalShadows!==T||F.numPointShadows!==A||F.numSpotShadows!==_||F.numSpotMaps!==x||F.numLightProbes!==D)&&(n.sun.length=f,n.directional.length=p,n.spot.length=y,n.rectArea.length=C,n.point.length=u,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+x-O,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=D,F.sunLength=f,F.directionalLength=p,F.pointLength=u,F.spotLength=y,F.rectAreaLength=C,F.hemiLength=b,F.numSunShadows=g,F.numDirectionalShadows=T,F.numPointShadows=A,F.numSpotShadows=_,F.numSpotMaps=x,F.numLightProbes=D,n.version=Cx++)}function l(c,h){let m=0,d=0,f=0,g=0,M=0,p=0,u=h.matrixWorldInverse;for(let y=0,C=c.length;y<C;y++){let b=c[y];if(b.isSunLight){let T=n.sun[m];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(u),m++}else if(b.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(u),d++}else if(b.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(u),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(u),g++}else if(b.isRectAreaLight){let T=n.rectArea[M];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(u),a.identity(),r.copy(b.matrixWorld),r.premultiply(u),a.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),M++}else if(b.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(u),f++}else if(b.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(u),p++}}}return{setup:o,setupView:l,state:n}}function Df(i){let t=new Px(i),e=[],n=[],s=[];function r(m){h.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){n.push(m)}function l(){t.setup(e),s.sort((m,d)=>m.priority-d.priority||m.id-d.id)}function c(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ix(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Df(i),t.set(s,[o])):r>=a.length?(o=new Df(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dx=`uniform sampler2D shadow_pass;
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
}`,Nx=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Ux=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Nf=new ue,Ga=new N,iu=new N;function Fx(i,t,e){let n=new gi,s=new Et,r=new Et,a=new Ee,o=new cl,l=new hl,c={},h=e.maxTextureSize,m={[ss]:gn,[gn]:ss,[Xe]:Xe},d=new Me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:Lx,fragmentShader:Dx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new je;g.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Vt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Da;let u=this.type;this.render=function(A,_,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===wd&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Da);let O=i.getRenderTarget(),D=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Bi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let K=u!==this.type;K&&_.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(Z=>Z.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,Z=A.length;R<Z;R++){let H=A[R],k=H.shadow;if(k===void 0){jt("WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let rt=k.getFrameExtents();s.multiply(rt),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,k.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=q,k.map===null||K===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===vr){if(H.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new En(s.x,s.y,{format:rs,type:ii,minFilter:pn,magFilter:pn,generateMipmaps:!1}),k.map.texture.name=H.name+".shadowMap",k.map.depthTexture=new Oi(s.x,s.y,Kn),k.map.depthTexture.name=H.name+".shadowMapDepth",k.map.depthTexture.format=Ui,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=fn,k.map.depthTexture.magFilter=fn}else H.isPointLight?(k.map=new Wa(s.x),k.map.depthTexture=new da(s.x,ni)):(k.map=new En(s.x,s.y),k.map.depthTexture=new Oi(s.x,s.y,ni)),k.map.depthTexture.name=H.name+".shadowMap",k.map.depthTexture.format=Ui,this.type===Da?(k.map.depthTexture.compareFunction=q?Bh:Oh,k.map.depthTexture.minFilter=pn,k.map.depthTexture.magFilter=pn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=fn,k.map.depthTexture.magFilter=fn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();H.isPointLight!==!0&&k.updateMatrices(H,x);let V=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:x.layers;for(let xt=0;xt<J;xt++){let yt=k.getCamera(xt);if(H.isPointLight){let j=k.camera,ut=k.matrix,Pt=H.distance||j.far;Pt!==j.far&&(j.far=Pt,j.updateProjectionMatrix()),Ga.setFromMatrixPosition(H.matrixWorld),j.position.copy(Ga),iu.copy(j.position),iu.add(Nx[xt]),j.up.copy(Ux[xt]),j.lookAt(iu),j.updateMatrixWorld(),ut.makeTranslation(-Ga.x,-Ga.y,-Ga.z),Nf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Nf,j.coordinateSystem,j.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,xt),i.clear();else{xt===0&&(i.setRenderTarget(k.map),i.clear());let j=k.getViewport(xt);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),z.viewport(a)}n=k.getFrustum(xt),b(_,x,yt,H,V,this.type)}k.isPointLightShadow!==!0&&this.type===vr&&y(k,x),k.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(O,D,F)};function y(A,_){let x=t.update(M);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new En(s.x,s.y,{format:rs,type:ii}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(_,null,x,d,M,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(_,null,x,f,M,null)}function C(A,_,x,O){let D=null,F=x.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(F!==void 0)D=F;else if(D=x.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let z=D.uuid,K=_.uuid,R=c[z];R===void 0&&(R={},c[z]=R);let Z=R[K];Z===void 0&&(Z=D.clone(),R[K]=Z,_.addEventListener("dispose",T)),D=Z}if(D.visible=_.visible,D.wireframe=_.wireframe,O===vr?D.side=_.shadowSide!==null?_.shadowSide:_.side:D.side=_.shadowSide!==null?_.shadowSide:m[_.side],D.alphaMap=_.alphaMap,D.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,D.map=_.map,D.clipShadows=_.clipShadows,D.clippingPlanes=_.clippingPlanes,D.clipIntersection=_.clipIntersection,D.displacementMap=_.displacementMap,D.displacementScale=_.displacementScale,D.displacementBias=_.displacementBias,D.wireframeLinewidth=_.wireframeLinewidth,D.linewidth=_.linewidth,x.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let z=i.properties.get(D);z.light=x}return D}function b(A,_,x,O,D,F){if(A.visible===!1)return;if(A.layers.test(D)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&F===vr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,A.matrixWorld);let R=t.update(A),Z=A.material;if(Array.isArray(Z)){let H=R.groups;for(let k=0,rt=H.length;k<rt;k++){let q=H[k],J=Z[q.materialIndex];if(J&&J.visible){let V=C(A,J,O,F);A.onBeforeShadow(i,A,_,x,R,V,q),i.renderBufferDirect(x,null,R,V,A,q),A.onAfterShadow(i,A,_,x,R,V,q)}}}else if(Z.visible){let H=C(A,Z,O,F);A.onBeforeShadow(i,A,_,x,R,H,null),i.renderBufferDirect(x,null,R,H,A,null),A.onAfterShadow(i,A,_,x,R,H,null)}}let K=A.children;for(let R=0,Z=K.length;R<Z;R++)b(K[R],_,x,O,D,F)}function T(A){A.target.removeEventListener("dispose",T);for(let x in c){let O=c[x],D=A.target.uuid;D in O&&(O[D].dispose(),delete O[D])}}}function Ox(i,t){function e(){let U=!1,P=new Ee,G=null,X=new Ee(0,0,0,0);return{setMask:function(at){G!==at&&!U&&(i.colorMask(at,at,at,at),G=at)},setLocked:function(at){U=at},setClear:function(at,it,vt,qt,nt){nt===!0&&(at*=qt,it*=qt,vt*=qt),P.set(at,it,vt,qt),X.equals(P)===!1&&(i.clearColor(at,it,vt,qt),X.copy(P))},reset:function(){U=!1,G=null,X.set(-1,0,0,0)}}}function n(){let U=!1,P=!1,G=null,X=null,at=null;return{setReversed:function(it){if(P!==it){let vt=t.get("EXT_clip_control");it?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),P=it;let qt=at;at=null,this.setClear(qt)}},getReversed:function(){return P},setTest:function(it){it?st(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(it){G!==it&&!U&&(i.depthMask(it),G=it)},setFunc:function(it){if(P&&(it=sf[it]),X!==it){switch(it){case zo:i.depthFunc(i.NEVER);break;case ko:i.depthFunc(i.ALWAYS);break;case Vo:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case Go:i.depthFunc(i.EQUAL);break;case Ho:i.depthFunc(i.GEQUAL);break;case Wo:i.depthFunc(i.GREATER);break;case Xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}X=it}},setLocked:function(it){U=it},setClear:function(it){at!==it&&(at=it,P&&(it=1-it),i.clearDepth(it))},reset:function(){U=!1,G=null,X=null,at=null,P=!1}}}function s(){let U=!1,P=null,G=null,X=null,at=null,it=null,vt=null,qt=null,nt=null;return{setTest:function(Ot){U||(Ot?st(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(Ot){P!==Ot&&!U&&(i.stencilMask(Ot),P=Ot)},setFunc:function(Ot,It,_t){(G!==Ot||X!==It||at!==_t)&&(i.stencilFunc(Ot,It,_t),G=Ot,X=It,at=_t)},setOp:function(Ot,It,_t){(it!==Ot||vt!==It||qt!==_t)&&(i.stencilOp(Ot,It,_t),it=Ot,vt=It,qt=_t)},setLocked:function(Ot){U=Ot},setClear:function(Ot){nt!==Ot&&(i.clearStencil(Ot),nt=Ot)},reset:function(){U=!1,P=null,G=null,X=null,at=null,it=null,vt=null,qt=null,nt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},m={},d={},f=new WeakMap,g=[],M=null,p=!1,u=null,y=null,C=null,b=null,T=null,A=null,_=null,x=new zt(0,0,0),O=0,D=!1,F=null,z=null,K=null,R=null,Z=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,rt=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(q)[1]),k=rt>=1):q.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),k=rt>=2);let J=null,V={},xt=i.getParameter(i.SCISSOR_BOX),yt=i.getParameter(i.VIEWPORT),j=new Ee().fromArray(xt),ut=new Ee().fromArray(yt);function Pt(U,P,G,X){let at=new Uint8Array(4),it=i.createTexture();i.bindTexture(U,it),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let vt=0;vt<G;vt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(P,0,i.RGBA,1,1,X,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(P+vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return it}let kt={};kt[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(er),ne(!1),oe(vh),st(i.CULL_FACE),ae(Bi);function st(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Lt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function re(U,P){return d[U]!==P?(i.bindFramebuffer(U,P),d[U]=P,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=P),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=P),!0):!1}function Dt(U,P){let G=g,X=!1;if(U){G=f.get(P),G===void 0&&(G=[],f.set(P,G));let at=U.textures;if(G.length!==at.length||G[0]!==i.COLOR_ATTACHMENT0){for(let it=0,vt=at.length;it<vt;it++)G[it]=i.COLOR_ATTACHMENT0+it;G.length=at.length,X=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,X=!0);X&&i.drawBuffers(G)}function Ht(U){return M!==U?(i.useProgram(U),M=U,!0):!1}let Jt={[bs]:i.FUNC_ADD,[Ad]:i.FUNC_SUBTRACT,[Ed]:i.FUNC_REVERSE_SUBTRACT};Jt[Cd]=i.MIN,Jt[Rd]=i.MAX;let Gt={[Pd]:i.ZERO,[Id]:i.ONE,[Ld]:i.SRC_COLOR,[Mh]:i.SRC_ALPHA,[Bd]:i.SRC_ALPHA_SATURATE,[Fd]:i.DST_COLOR,[Nd]:i.DST_ALPHA,[Dd]:i.ONE_MINUS_SRC_COLOR,[Sh]:i.ONE_MINUS_SRC_ALPHA,[Od]:i.ONE_MINUS_DST_COLOR,[Ud]:i.ONE_MINUS_DST_ALPHA,[zd]:i.CONSTANT_COLOR,[kd]:i.ONE_MINUS_CONSTANT_COLOR,[Vd]:i.CONSTANT_ALPHA,[Gd]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(U,P,G,X,at,it,vt,qt,nt,Ot){if(U===Bi){p===!0&&(Lt(i.BLEND),p=!1);return}if(p===!1&&(st(i.BLEND),p=!0),U!==Td){if(U!==u||Ot!==D){if((y!==bs||T!==bs)&&(i.blendEquation(i.FUNC_ADD),y=bs,T=bs),Ot)switch(U){case xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ce:i.blendFunc(i.ONE,i.ONE);break;case xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",U);break}else switch(U){case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ce:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xh:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yh:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",U);break}C=null,b=null,A=null,_=null,x.set(0,0,0),O=0,u=U,D=Ot}return}at=at||P,it=it||G,vt=vt||X,(P!==y||at!==T)&&(i.blendEquationSeparate(Jt[P],Jt[at]),y=P,T=at),(G!==C||X!==b||it!==A||vt!==_)&&(i.blendFuncSeparate(Gt[G],Gt[X],Gt[it],Gt[vt]),C=G,b=X,A=it,_=vt),(qt.equals(x)===!1||nt!==O)&&(i.blendColor(qt.r,qt.g,qt.b,nt),x.copy(qt),O=nt),u=U,D=!1}function ie(U,P){U.side===Xe?Lt(i.CULL_FACE):st(i.CULL_FACE);let G=U.side===gn;P&&(G=!G),ne(G),U.blending===xr&&U.transparent===!1?ae(Bi):ae(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let X=U.stencilWrite;o.setTest(X),X&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),he(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(U){F!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),F=U)}function oe(U){U!==Sd?(st(i.CULL_FACE),U!==z&&(U===vh?i.cullFace(i.BACK):U===bd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),z=U}function we(U){U!==K&&(k&&i.lineWidth(U),K=U)}function he(U,P,G){U?(st(i.POLYGON_OFFSET_FILL),(R!==P||Z!==G)&&(R=P,Z=G,a.getReversed()&&(P=-P,G=-G),i.polygonOffset(P,G))):Lt(i.POLYGON_OFFSET_FILL)}function St(U){U?st(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function ge(U){U===void 0&&(U=i.TEXTURE0+H-1),J!==U&&(i.activeTexture(U),J=U)}function ze(U,P,G){G===void 0&&(J===null?G=i.TEXTURE0+H-1:G=J);let X=V[G];X===void 0&&(X={type:void 0,texture:void 0},V[G]=X),(X.type!==U||X.texture!==P)&&(J!==G&&(i.activeTexture(G),J=G),i.bindTexture(U,P||kt[U]),X.type=U,X.texture=P)}function I(){let U=V[J];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Te(){try{i.compressedTexImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function Ft(){try{i.compressedTexImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function de(){try{i.texSubImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function wt(){try{i.texSubImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function ht(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function pt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function gt(){try{i.texStorage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function w(){try{i.texStorage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function v(){try{i.texImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function W(){try{i.texImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function dt(U){return m[U]!==void 0?m[U]:i.getParameter(U)}function lt(U,P){m[U]!==P&&(i.pixelStorei(U,P),m[U]=P)}function Mt(U){j.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),j.copy(U))}function bt(U){ut.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ut.copy(U))}function ot(U,P){let G=c.get(P);G===void 0&&(G=new WeakMap,c.set(P,G));let X=G.get(U);X===void 0&&(X=i.getUniformBlockIndex(P,U.name),i.uniformBlockBinding(P,X,X),G.set(U,X))}function ct(U,P,G){let at=c.get(P).get(U);l[at]!==G&&(i.bindBufferBase(i.UNIFORM_BUFFER,at,G),l[at]=G)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},J=null,V={},d={},l={},f=new WeakMap,g=[],M=null,p=!1,u=null,y=null,C=null,b=null,T=null,A=null,_=null,x=new zt(0,0,0),O=0,D=!1,F=null,z=null,K=null,R=null,Z=null,j.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:Lt,bindFramebuffer:re,drawBuffers:Dt,useProgram:Ht,setBlending:ae,setMaterial:ie,setFlipSided:ne,setCullFace:oe,setLineWidth:we,setPolygonOffset:he,setScissorTest:St,activeTexture:ge,bindTexture:ze,unbindTexture:I,compressedTexImage2D:Te,compressedTexImage3D:Ft,texImage2D:v,texImage3D:W,pixelStorei:lt,getParameter:dt,updateUBOMapping:ot,uniformBlockBinding:ct,texStorage2D:gt,texStorage3D:w,texSubImage2D:de,texSubImage3D:wt,compressedTexSubImage2D:ht,compressedTexSubImage3D:pt,scissor:Mt,viewport:bt,reset:Tt}}function Bx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,m=new Set,d,f=new WeakMap,g=new Set,M=new FinalizationRegistry(w=>g.delete(w)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(w,v){return p?new OffscreenCanvas(w,v):ea("canvas")}function y(w,v,W){let dt=1,lt=gt(w);if((lt.width>W||lt.height>W)&&(dt=W/Math.max(lt.width,lt.height)),dt<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Mt=Math.floor(dt*lt.width),bt=Math.floor(dt*lt.height);d===void 0&&(d=u(Mt,bt));let ot=v?u(Mt,bt):d;return ot.width=Mt,ot.height=bt,ot.getContext("2d").drawImage(w,0,0,Mt,bt),jt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+Mt+"x"+bt+")."),ot}else return"data"in w&&jt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),w;return w}function C(w){return w.generateMipmaps}function b(w){i.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(w,v,W,dt,lt,Mt=!1){if(w!==null){if(i[w]!==void 0)return i[w];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let bt;dt&&(bt=t.get("EXT_texture_norm16"),bt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=v;if(v===i.RED&&(W===i.FLOAT&&(ot=i.R32F),W===i.HALF_FLOAT&&(ot=i.R16F),W===i.UNSIGNED_BYTE&&(ot=i.R8),W===i.UNSIGNED_SHORT&&bt&&(ot=bt.R16_EXT),W===i.SHORT&&bt&&(ot=bt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ot=i.R8UI),W===i.UNSIGNED_SHORT&&(ot=i.R16UI),W===i.UNSIGNED_INT&&(ot=i.R32UI),W===i.BYTE&&(ot=i.R8I),W===i.SHORT&&(ot=i.R16I),W===i.INT&&(ot=i.R32I)),v===i.RG&&(W===i.FLOAT&&(ot=i.RG32F),W===i.HALF_FLOAT&&(ot=i.RG16F),W===i.UNSIGNED_BYTE&&(ot=i.RG8),W===i.UNSIGNED_SHORT&&bt&&(ot=bt.RG16_EXT),W===i.SHORT&&bt&&(ot=bt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ot=i.RG8UI),W===i.UNSIGNED_SHORT&&(ot=i.RG16UI),W===i.UNSIGNED_INT&&(ot=i.RG32UI),W===i.BYTE&&(ot=i.RG8I),W===i.SHORT&&(ot=i.RG16I),W===i.INT&&(ot=i.RG32I)),v===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),W===i.UNSIGNED_INT&&(ot=i.RGB32UI),W===i.BYTE&&(ot=i.RGB8I),W===i.SHORT&&(ot=i.RGB16I),W===i.INT&&(ot=i.RGB32I)),v===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),W===i.UNSIGNED_INT&&(ot=i.RGBA32UI),W===i.BYTE&&(ot=i.RGBA8I),W===i.SHORT&&(ot=i.RGBA16I),W===i.INT&&(ot=i.RGBA32I)),v===i.RGB&&(W===i.UNSIGNED_SHORT&&bt&&(ot=bt.RGB16_EXT),W===i.SHORT&&bt&&(ot=bt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),v===i.RGBA){let ct=Mt?ta:me.getTransfer(lt);W===i.FLOAT&&(ot=i.RGBA32F),W===i.HALF_FLOAT&&(ot=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ot=ct===Pe?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&bt&&(ot=bt.RGBA16_EXT),W===i.SHORT&&bt&&(ot=bt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function _(w,v){let W;return w?v===null||v===ni||v===Ts?W=i.DEPTH24_STENCIL8:v===Kn?W=i.DEPTH32F_STENCIL8:v===Mr&&(W=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ni||v===Ts?W=i.DEPTH_COMPONENT24:v===Kn?W=i.DEPTH_COMPONENT32F:v===Mr&&(W=i.DEPTH_COMPONENT16),W}function x(w,v){return C(w)===!0||w.isFramebufferTexture&&w.minFilter!==fn&&w.minFilter!==pn?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function O(w){let v=new WeakRef(w);n.get(w).__ref=v,g.add(v),M.register(w,v,v)}function D(w){let v=n.get(w).__ref;v!==void 0&&(g.delete(v),M.unregister(v))}function F(w){K(w.target)}function z(w){R(w.target)}function K(w){w.removeEventListener("dispose",F),D(w),H(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&m.delete(w)}function R(w){w.removeEventListener("dispose",z),D(w),rt(w)}function Z(){for(let w of g){let v=w.deref();v!==void 0&&(v.isRenderTarget===!0?R(v):K(v))}g.clear(),m.clear()}function H(w){let v=n.get(w);if(v.__webglInit===void 0)return;let W=w.source,dt=f.get(W);if(dt){let lt=dt[v.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&k(w),Object.keys(dt).length===0&&f.delete(W)}n.remove(w)}function k(w){let v=n.get(w);i.deleteTexture(v.__webglTexture);let W=w.source,dt=f.get(W);delete dt[v.__cacheKey],a.memory.textures--}function rt(w){let v=n.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();let W=w.depthTexture;if(W&&W.renderTarget===w&&K(W),w.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(v.__webglFramebuffer[lt]))for(let Mt=0;Mt<v.__webglFramebuffer[lt].length;Mt++)i.deleteFramebuffer(v.__webglFramebuffer[lt][Mt]);else i.deleteFramebuffer(v.__webglFramebuffer[lt]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[lt])}else{if(Array.isArray(v.__webglFramebuffer))for(let lt=0;lt<v.__webglFramebuffer.length;lt++)i.deleteFramebuffer(v.__webglFramebuffer[lt]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let lt=0;lt<v.__webglColorRenderbuffer.length;lt++)v.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[lt]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let dt=w.textures;for(let lt=0,Mt=dt.length;lt<Mt;lt++){let bt=n.get(dt[lt]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),a.memory.textures--),n.remove(dt[lt])}n.remove(w)}let q=0;function J(){q=0}function V(){return q}function xt(w){q=w}function yt(){let w=q;return w>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,w}function j(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function ut(w,v){let W=n.get(w);if(w.isVideoTexture&&ht(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&W.__version!==w.version){let dt=w.image;if(dt===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(W,w,v);return}}else w.isExternalTexture&&(W.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+v)}function Pt(w,v){let W=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&W.__version!==w.version){ie(W,w,v);return}else w.isExternalTexture&&(W.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+v)}function kt(w,v){let W=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&W.__version!==w.version){ie(W,w,v);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+v)}function st(w,v){let W=n.get(w);if(w.version>0&&W.__version!==w.version){ne(W,w,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+v)}let Lt={[$i]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[qo]:i.MIRRORED_REPEAT},re={[fn]:i.NEAREST,[Xd]:i.NEAREST_MIPMAP_NEAREST,[Na]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[Al]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},Dt={[Kd]:i.NEVER,[zh]:i.ALWAYS,[Jd]:i.LESS,[Oh]:i.LEQUAL,[$d]:i.EQUAL,[Bh]:i.GEQUAL,[jd]:i.GREATER,[Qd]:i.NOTEQUAL};function Ht(w,v){if(v.type===Kn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===pn||v.magFilter===Al||v.magFilter===Na||v.magFilter===zi||v.minFilter===pn||v.minFilter===Al||v.minFilter===Na||v.minFilter===zi)&&jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,Lt[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Lt[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Lt[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,re[v.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,re[v.minFilter]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Dt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===fn||v.minFilter!==Na&&v.minFilter!==zi||v.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Jt(w,v){let W=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",F),O(v));let dt=v.source,lt=f.get(dt);lt===void 0&&(lt={},f.set(dt,lt));let Mt=j(v);if(Mt!==w.__cacheKey){lt[Mt]===void 0&&(lt[Mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),lt[Mt].usedTimes++;let bt=lt[w.__cacheKey];bt!==void 0&&(lt[w.__cacheKey].usedTimes--,bt.usedTimes===0&&k(v)),w.__cacheKey=Mt,w.__webglTexture=lt[Mt].texture}return W}function Gt(w,v,W){return Math.floor(Math.floor(w/W)/v)}function ae(w,v,W,dt){let Mt=w.updateRanges;if(Mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,W,dt,v.data);else{Mt.sort((U,P)=>U.start-P.start);let bt=0;for(let U=1;U<Mt.length;U++){let P=Mt[bt],G=Mt[U],X=P.start+P.count,at=Gt(G.start,v.width,4),it=Gt(P.start,v.width,4);G.start<=X+1&&at===it&&Gt(G.start+G.count-1,v.width,4)===at?P.count=Math.max(P.count,G.start+G.count-P.start):(++bt,Mt[bt]=G)}Mt.length=bt+1;let ot=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let U=0,P=Mt.length;U<P;U++){let G=Mt[U],X=Math.floor(G.start/4),at=Math.ceil(G.count/4),it=X%v.width,vt=Math.floor(X/v.width),qt=at,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,it,vt,qt,nt,W,dt,v.data)}w.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ot),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function ie(w,v,W){let dt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(dt=i.TEXTURE_3D);let lt=Jt(w,v),Mt=v.source;e.bindTexture(dt,w.__webglTexture,i.TEXTURE0+W);let bt=n.get(Mt);if(Mt.version!==bt.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let nt=me.getPrimaries(me.workingColorSpace),Ot=v.colorSpace===Vi?null:me.getPrimaries(v.colorSpace),It=v.colorSpace===Vi||nt===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ct=y(v.image,!1,s.maxTextureSize);ct=pt(v,ct);let Tt=r.convert(v.format,v.colorSpace),U=r.convert(v.type),P=A(v.internalFormat,Tt,U,v.normalized,v.colorSpace,v.isVideoTexture);Ht(dt,v);let G,X=v.mipmaps,at=v.isVideoTexture!==!0,it=bt.__version===void 0||lt===!0,vt=Mt.dataReady,qt=x(v,ct);if(v.isDepthTexture)P=_(v.format===ki,v.type),it&&(at?e.texStorage2D(i.TEXTURE_2D,1,P,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,P,ct.width,ct.height,0,Tt,U,null));else if(v.isDataTexture)if(X.length>0){at&&it&&e.texStorage2D(i.TEXTURE_2D,qt,P,X[0].width,X[0].height);for(let nt=0,Ot=X.length;nt<Ot;nt++)G=X[nt],at?vt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,G.width,G.height,Tt,U,G.data):e.texImage2D(i.TEXTURE_2D,nt,P,G.width,G.height,0,Tt,U,G.data);v.generateMipmaps=!1}else at?(it&&e.texStorage2D(i.TEXTURE_2D,qt,P,ct.width,ct.height),vt&&ae(v,ct,Tt,U)):e.texImage2D(i.TEXTURE_2D,0,P,ct.width,ct.height,0,Tt,U,ct.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){at&&it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,P,X[0].width,X[0].height,ct.depth);for(let nt=0,Ot=X.length;nt<Ot;nt++)if(G=X[nt],v.format!==si)if(Tt!==null)if(at){if(vt)if(v.layerUpdates.size>0){let It=Jh(G.width,G.height,v.format,v.type);for(let _t of v.layerUpdates){let Zt=G.data.subarray(_t*It/G.data.BYTES_PER_ELEMENT,(_t+1)*It/G.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,_t,G.width,G.height,1,Tt,Zt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,G.width,G.height,ct.depth,Tt,G.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,P,G.width,G.height,ct.depth,0,G.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,G.width,G.height,ct.depth,Tt,U,G.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,P,G.width,G.height,ct.depth,0,Tt,U,G.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{at&&it&&e.texStorage2D(i.TEXTURE_2D,qt,P,X[0].width,X[0].height);for(let nt=0,Ot=X.length;nt<Ot;nt++)G=X[nt],v.format!==si?Tt!==null?at?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,G.width,G.height,Tt,G.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,P,G.width,G.height,0,G.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?vt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,G.width,G.height,Tt,U,G.data):e.texImage2D(i.TEXTURE_2D,nt,P,G.width,G.height,0,Tt,U,G.data)}else if(v.isDataArrayTexture)if(at){if(it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,P,ct.width,ct.height,ct.depth),vt)if(v.layerUpdates.size>0){let nt=Jh(ct.width,ct.height,v.format,v.type);for(let Ot of v.layerUpdates){let It=ct.data.subarray(Ot*nt/ct.data.BYTES_PER_ELEMENT,(Ot+1)*nt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ot,ct.width,ct.height,1,Tt,U,It)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Tt,U,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,ct.width,ct.height,ct.depth,0,Tt,U,ct.data);else if(v.isData3DTexture)at?(it&&e.texStorage3D(i.TEXTURE_3D,qt,P,ct.width,ct.height,ct.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Tt,U,ct.data)):e.texImage3D(i.TEXTURE_3D,0,P,ct.width,ct.height,ct.depth,0,Tt,U,ct.data);else if(v.isFramebufferTexture){if(it)if(at)e.texStorage2D(i.TEXTURE_2D,qt,P,ct.width,ct.height);else{let nt=ct.width,Ot=ct.height;for(let It=0;It<qt;It++)e.texImage2D(i.TEXTURE_2D,It,P,nt,Ot,0,Tt,U,null),nt>>=1,Ot>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let nt=i.canvas;if(nt.hasAttribute("layoutsubtree")||nt.setAttribute("layoutsubtree","true"),ct.parentNode!==nt){nt.appendChild(ct),m.add(v),nt.onpaint=Ot=>{let It=Ot.changedElements;for(let _t of m)It.includes(_t.image)&&(_t.needsUpdate=!0)},nt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ct);else{let It=i.RGBA,_t=i.RGBA,Zt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,It,_t,Zt,ct)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(X.length>0){if(at&&it){let nt=gt(X[0]);e.texStorage2D(i.TEXTURE_2D,qt,P,nt.width,nt.height)}for(let nt=0,Ot=X.length;nt<Ot;nt++)G=X[nt],at?vt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Tt,U,G):e.texImage2D(i.TEXTURE_2D,nt,P,Tt,U,G);v.generateMipmaps=!1}else if(at){if(it){let nt=gt(ct);e.texStorage2D(i.TEXTURE_2D,qt,P,nt.width,nt.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,U,ct)}else e.texImage2D(i.TEXTURE_2D,0,P,Tt,U,ct);C(v)&&v.mipmapsAutoUpdate===!0&&b(dt),bt.__version=Mt.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function ne(w,v,W){if(v.image.length!==6)return;let dt=Jt(w,v),lt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+W);let Mt=n.get(lt);if(lt.version!==Mt.__version||dt===!0){e.activeTexture(i.TEXTURE0+W);let bt=me.getPrimaries(me.workingColorSpace),ot=v.colorSpace===Vi?null:me.getPrimaries(v.colorSpace),ct=v.colorSpace===Vi||bt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Tt=v.isCompressedTexture||v.image[0].isCompressedTexture,U=v.image[0]&&v.image[0].isDataTexture,P=[];for(let _t=0;_t<6;_t++)!Tt&&!U?P[_t]=y(v.image[_t],!0,s.maxCubemapSize):P[_t]=U?v.image[_t].image:v.image[_t],P[_t]=pt(v,P[_t]);let G=P[0],X=r.convert(v.format,v.colorSpace),at=r.convert(v.type),it=A(v.internalFormat,X,at,v.normalized,v.colorSpace),vt=v.isVideoTexture!==!0,qt=Mt.__version===void 0||dt===!0,nt=lt.dataReady,Ot=x(v,G);Ht(i.TEXTURE_CUBE_MAP,v);let It;if(v.isDepthTexture){if(it=_(v.format===ki,v.type),qt)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,it,G.width,G.height);else for(let _t=0;_t<6;_t++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,it,G.width,G.height,0,X,at,null)}else if(Tt){vt&&qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,it,G.width,G.height);for(let _t=0;_t<6;_t++){It=P[_t].mipmaps;for(let Zt=0;Zt<It.length;Zt++){let De=It[Zt];v.format!==si?X!==null?vt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Zt,0,0,De.width,De.height,X,De.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Zt,it,De.width,De.height,0,De.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Zt,0,0,De.width,De.height,X,at,De.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Zt,it,De.width,De.height,0,X,at,De.data)}}}else{if(It=v.mipmaps,vt&&qt){It.length>0&&Ot++;let _t=gt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,it,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(U){vt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,P[_t].width,P[_t].height,X,at,P[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,it,P[_t].width,P[_t].height,0,X,at,P[_t].data);for(let Zt=0;Zt<It.length;Zt++){let Ge=It[Zt].image[_t].image;vt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Zt+1,0,0,Ge.width,Ge.height,X,at,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Zt+1,it,Ge.width,Ge.height,0,X,at,Ge.data)}}else{vt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,X,at,P[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,it,X,at,P[_t]);for(let Zt=0;Zt<It.length;Zt++){let De=It[Zt];vt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Zt+1,0,0,X,at,De.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Zt+1,it,X,at,De.image[_t])}}}C(v)&&v.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Mt.__version=lt.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function oe(w,v,W,dt,lt,Mt){let bt=r.convert(W.format,W.colorSpace),ot=r.convert(W.type),ct=A(W.internalFormat,bt,ot,W.normalized,W.colorSpace),Tt=n.get(v),U=n.get(W);if(U.__renderTarget=v,!Tt.__hasExternalTextures){let P=Math.max(1,v.width>>Mt),G=Math.max(1,v.height>>Mt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,Mt,ct,P,G,v.depth,0,bt,ot,null):e.texImage2D(lt,Mt,ct,P,G,0,bt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),wt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,lt,U.__webglTexture,0,de(v)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,lt,U.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function we(w,v,W){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){let dt=v.depthTexture,lt=dt&&dt.isDepthTexture?dt.type:null,Mt=_(v.stencilBuffer,lt),bt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(v),Mt,v.width,v.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(v),Mt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,w)}else{let dt=v.textures;for(let lt=0;lt<dt.length;lt++){let Mt=dt[lt],bt=r.convert(Mt.format,Mt.colorSpace),ot=r.convert(Mt.type),ct=A(Mt.internalFormat,bt,ot,Mt.normalized,Mt.colorSpace);wt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(v),ct,v.width,v.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(v),ct,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ct,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(w,v,W){let dt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(v.depthTexture);lt.__renderTarget=v;let Mt=dt?v.depthTexture.image[0]:v.depthTexture.image;(!lt.__webglTexture||Mt.width!==v.width||Mt.height!==v.height)&&(Mt.width=v.width,Mt.height=v.height,v.depthTexture.needsUpdate=!0),dt?st(v.depthTexture,0):ut(v.depthTexture,0);let bt=lt.__webglTexture,ot=de(v),ct=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,Tt=v.depthTexture.format===ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Ui)wt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ct,bt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ct,bt,0);else if(v.depthTexture.format===ki)wt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ct,bt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ct,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function St(w){let v=n.get(w),W=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let dt=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),dt){let lt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,dt.removeEventListener("dispose",lt)};dt.addEventListener("dispose",lt),v.__depthDisposeCallback=lt}v.__boundDepthTexture=dt}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(W)for(let dt=0;dt<6;dt++)he(v.__webglFramebuffer[dt],w,dt);else w.texture.mipmaps.length>0?he(v.__webglFramebuffer[0],w,0):he(v.__webglFramebuffer,w,0);else if(W){v.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[dt]),v.__webglDepthbuffer[dt]===void 0)v.__webglDepthbuffer[dt]=i.createRenderbuffer(),we(v.__webglDepthbuffer[dt],w,!1);else{let lt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=v.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Mt)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),we(v.__webglDepthbuffer,w,!1);else{let lt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(w,v,W){let dt=n.get(w);v!==void 0&&oe(dt.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&St(w)}function ze(w){let v=w.texture,W=n.get(w),dt=n.get(v);w.addEventListener("dispose",z),O(w);let lt=w.textures,Mt=w.isWebGLCubeRenderTarget===!0,bt=lt.length>1;if(bt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=v.version,a.memory.textures++),Mt){W.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(v.mipmaps.length>0){W.__webglFramebuffer[ot]=[];for(let ct=0;ct<v.mipmaps.length;ct++)W.__webglFramebuffer[ot][ct]=i.createFramebuffer()}else W.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(v.mipmaps.length>0){W.__webglFramebuffer=[];for(let ot=0;ot<v.mipmaps.length;ot++)W.__webglFramebuffer[ot]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(bt)for(let ot=0,ct=lt.length;ot<ct;ot++){let Tt=n.get(lt[ot]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&wt(w)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ot=0;ot<lt.length;ot++){let ct=lt[ot];W.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ot]);let Tt=r.convert(ct.format,ct.colorSpace),U=r.convert(ct.type),P=A(ct.internalFormat,Tt,U,ct.normalized,ct.colorSpace,w.isXRRenderTarget===!0),G=de(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,G,P,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,W.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),we(W.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,v);for(let ot=0;ot<6;ot++)if(v.mipmaps.length>0)for(let ct=0;ct<v.mipmaps.length;ct++)oe(W.__webglFramebuffer[ot][ct],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ct);else oe(W.__webglFramebuffer[ot],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);C(v)?b(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let ot=0,ct=lt.length;ot<ct;ot++){let Tt=lt[ot],U=n.get(Tt),P=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(P=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,U.__webglTexture),Ht(P,Tt),oe(W.__webglFramebuffer,w,Tt,i.COLOR_ATTACHMENT0+ot,P,0),C(Tt)&&b(P)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ot=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,dt.__webglTexture),Ht(ot,v),v.mipmaps.length>0)for(let ct=0;ct<v.mipmaps.length;ct++)oe(W.__webglFramebuffer[ct],w,v,i.COLOR_ATTACHMENT0,ot,ct);else oe(W.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,ot,0);C(v)?b(ot):v.mipmaps.length>0&&i.texParameteri(ot,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&St(w)}function I(w){let v=w.textures;for(let W=0,dt=v.length;W<dt;W++){let lt=v[W];if(C(lt)&&lt.mipmapsAutoUpdate===!0){let Mt=T(w),bt=n.get(lt).__webglTexture;e.bindTexture(Mt,bt),b(Mt),e.unbindTexture()}}}let Te=[];function Ft(w){if(w.samples>0){if(wt(w)===!1){let v=w.textures,W=w.width,dt=w.height,lt=i.COLOR_BUFFER_BIT,Mt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(w),ot=v.length>1;if(ot)for(let Tt=0;Tt<v.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Tt=0;Tt<v.length;Tt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[Tt]);let U=n.get(v[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,W,dt,0,0,W,dt,lt,i.NEAREST),l===!0&&(Te.length=0,Te.push(i.COLOR_ATTACHMENT0+Tt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Te.push(Mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Tt=0;Tt<v.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[Tt]);let U=n.get(v[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function de(w){return Math.min(s.maxSamples,w.samples)}function wt(w){let v=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ht(w){let v=a.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function pt(w,v){let W=w.colorSpace,dt=w.format,lt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||W!==Qr&&W!==Vi&&(me.getTransfer(W)===Pe?(dt!==si||lt!==Ln)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",W)),v}function gt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=yt,this.resetTextureUnits=J,this.getTextureUnits=V,this.setTextureUnits=xt,this.setTexture2D=ut,this.setTexture2DArray=Pt,this.setTexture3D=kt,this.setTextureCube=st,this.rebindTextures=ge,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=wt,this.dispose=Z}function zx(i,t){function e(n,s=Vi){let r,a=me.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ih)return i.BYTE;if(n===Lh)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===El)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===ii)return i.HALF_FLOAT;if(n===Uh)return i.ALPHA;if(n===Fh)return i.RGB;if(n===si)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===ki)return i.DEPTH_STENCIL;if(n===Pl)return i.RED;if(n===Il)return i.RED_INTEGER;if(n===rs)return i.RG;if(n===Ll)return i.RG_INTEGER;if(n===Dl)return i.RGBA_INTEGER;if(n===Ua||n===Fa||n===Oa||n===Ba)if(a===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nl||n===Ul||n===Fl||n===Ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bl||n===zl||n===kl||n===Vl||n===Gl||n===za||n===Hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bl||n===zl)return a===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vl)return r.COMPRESSED_R11_EAC;if(n===Gl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===za)return r.COMPRESSED_RG11_EAC;if(n===Hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Kl||n===Jl||n===$l||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ql)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$l)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ql)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ec)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ic)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sc||n===rc||n===ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===sc)return a===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oc||n===lc||n===ka||n===cc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vx=`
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

}`,hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Me({vertexShader:kx,fragmentShader:Vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Vt(new be(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uu=class extends ei{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,m=null,d=null,f=null,g=null,M=typeof XRWebGLBinding<"u",p=new hu,u={},y=e.getContextAttributes(),C=null,b=null,T=[],A=[],_=new Et,x=null,O=null,D=new rn;D.viewport=new Ee;let F=new rn;F.viewport=new Ee;let z=[D,F],K=new Ml,R=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ut=T[j];return ut===void 0&&(ut=new or,T[j]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(j){let ut=T[j];return ut===void 0&&(ut=new or,T[j]=ut),ut.getGripSpace()},this.getHand=function(j){let ut=T[j];return ut===void 0&&(ut=new or,T[j]=ut),ut.getHandSpace()};function H(j){let ut=A.indexOf(j.inputSource);if(ut===-1)return;let Pt=T[ut];Pt!==void 0&&(Pt.update(j.inputSource,j.frame,c||a),Pt.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",rt);for(let j=0;j<T.length;j++){let ut=A[j];ut!==null&&(A[j]=null,T[j].disconnect(ut))}R=null,Z=null,p.reset();for(let j in u)delete u[j];if(t.setRenderTarget(C),f=null,d=null,m=null,s=null,b=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(_.width,_.height,!1),O!==null){let j=O.camera;j.fov=O.fov,j.zoom=O.zoom,j.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return m===null&&M&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",k),s.addEventListener("inputsourceschange",rt),y.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,kt=null,st=null;y.depth&&(st=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=y.stencil?ki:Ui,kt=y.stencil?Ts:ni);let Lt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};m=this.getBinding(),d=m.createProjectionLayer(Lt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new En(d.textureWidth,d.textureHeight,{format:si,type:Ln,depthTexture:new Oi(d.textureWidth,d.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Pt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new En(f.framebufferWidth,f.framebufferHeight,{format:si,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),yt.setContext(s),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function rt(j){for(let ut=0;ut<j.removed.length;ut++){let Pt=j.removed[ut],kt=A.indexOf(Pt);kt>=0&&(A[kt]=null,T[kt].disconnect(Pt))}for(let ut=0;ut<j.added.length;ut++){let Pt=j.added[ut],kt=A.indexOf(Pt);if(kt===-1){for(let Lt=0;Lt<T.length;Lt++)if(Lt>=A.length){A.push(Pt),kt=Lt;break}else if(A[Lt]===null){A[Lt]=Pt,kt=Lt;break}if(kt===-1)break}let st=T[kt];st&&st.connect(Pt)}}function q(j,ut){ut===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ut.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ut=j.near,Pt=j.far;p.texture!==null&&(p.depthNear>0&&(ut=p.depthNear),p.depthFar>0&&(Pt=p.depthFar)),K.near=F.near=D.near=ut,K.far=F.far=D.far=Pt,(R!==K.near||Z!==K.far)&&(s.updateRenderState({depthNear:K.near,depthFar:K.far}),R=K.near,Z=K.far),K.layers.mask=j.layers.mask|6,D.layers.mask=K.layers.mask&-5,F.layers.mask=K.layers.mask&-3;let kt=j.parent,st=K.cameras;q(K,kt);for(let Lt=0;Lt<st.length;Lt++)q(st[Lt],kt);K.projectionMatrix.copy(D.projectionMatrix),K.projectionMatrixInverse.copy(D.projectionMatrixInverse),O===null&&j.isPerspectiveCamera&&(O={camera:j,fov:j.fov,zoom:j.zoom}),J(j,K,kt)};function J(j,ut,Pt){Pt===null?j.matrix.copy(ut.matrixWorld):(j.matrix.copy(Pt.matrixWorld),j.matrix.invert(),j.matrix.multiply(ut.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ut.projectionMatrix),j.projectionMatrixInverse.copy(ut.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=sr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(K)},this.getCameraTexture=function(j){return u[j]};let V=null;function xt(j,ut){if(h=ut.getViewerPose(c||a),g=ut,h!==null){let Pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let kt=!1;Pt.length!==K.cameras.length&&(K.cameras.length=0,kt=!0);for(let Dt=0;Dt<Pt.length;Dt++){let Ht=Pt[Dt],Jt=null;if(f!==null)Jt=f.getViewport(Ht);else{let ae=m.getViewSubImage(d,Ht);Jt=ae.viewport,Dt===0&&(t.setRenderTargetTextures(b,ae.colorTexture,ae.depthStencilTexture),t.setRenderTarget(b))}let Gt=z[Dt];Gt===void 0&&(Gt=new rn,Gt.layers.enable(Dt),Gt.viewport=new Ee,z[Dt]=Gt),Gt.matrix.fromArray(Ht.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Ht.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Dt===0&&(K.matrix.copy(Gt.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),kt===!0&&K.cameras.push(Gt)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){m=n.getBinding();let Dt=m.getDepthInformation(Pt[0]);Dt&&Dt.isValid&&Dt.texture&&p.init(Dt,s.renderState)}if(st&&st.includes("camera-access")&&M){t.state.unbindTexture(),m=n.getBinding();for(let Dt=0;Dt<Pt.length;Dt++){let Ht=Pt[Dt].camera;if(Ht){let Jt=u[Ht];Jt||(Jt=new fa,u[Ht]=Jt);let Gt=m.getCameraImage(Ht);Jt.sourceTexture=Gt}}}}for(let Pt=0;Pt<T.length;Pt++){let kt=A[Pt],st=T[Pt];kt!==null&&st!==void 0&&st.update(kt,ut,c||a)}V&&V(j,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),g=null}let yt=new Uf;yt.setAnimationLoop(xt),this.setAnimationLoop=function(j){V=j},this.dispose=function(){}}},Gx=new ue,Xf=new se;Xf.set(-1,0,0,0,1,0,0,0,1);function Hx(i,t){function e(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,Yh(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,y,C,b){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(p,u):u.isMeshLambertMaterial?(r(p,u),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(p,u),m(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(p,u),d(p,u),u.isMeshPhysicalMaterial&&f(p,u,b)):u.isMeshMatcapMaterial?(r(p,u),g(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),M(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(a(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?l(p,u,y,C):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,e(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===gn&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,e(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===gn&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,e(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,e(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let y=t.get(u),C=y.envMap,b=y.envMapRotation;C&&(p.envMap.value=C,p.envMapRotation.value.setFromMatrix4(Gx.makeRotationFromEuler(b)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Xf),p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,p.aoMapTransform))}function a(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,y,C){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*y,p.scale.value=C*.5,u.map&&(p.map.value=u.map,e(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function m(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function d(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function f(p,u,y){p.ior.value=u.ior,u.diffuseRoughness>0&&(p.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=u.diffuseRoughnessMap,e(u.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===gn&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.retroreflectivity>0&&(p.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,u){u.matcap&&(p.matcap.value=u.matcap)}function M(p,u){let y=t.get(u).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wx(i,t,e,n){let s={},r={};function a(y,C){let b=C.program;n.uniformBlockBinding(y,b,s[y.id])}function o(y,C){let b=s[y.id];b===void 0&&(g(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",p));let T=C.program;n.updateUBOMapping(y,T);let A=t.render.frame;r[y.id]!==A&&(c(y),r[y.id]=A)}function l(y){let C=i.createBuffer(),b=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(y){let C=s[y.id],b=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let A=0,_=b.length;A<_;A++){let x=b[A];if(Array.isArray(x))for(let O=0,D=x.length;O<D;O++)h(x[O],A,O,T);else h(x,A,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,C,b,T){if(d(y,C,b,T)===!0){let A=y.__offset,_=y.value;if(Array.isArray(_)){let x=0;for(let O=0;O<_.length;O++){let D=_[O],F=M(D,!0);m(D,y.__data,x),x+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else m(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,y.__data)}}function m(y,C,b){typeof y=="number"||typeof y=="boolean"?C[b]=y:y.isMatrix3?(C[b]=y.elements[0],C[b+1]=y.elements[1],C[b+2]=y.elements[2],C[b+3]=0,C[b+4]=y.elements[3],C[b+5]=y.elements[4],C[b+6]=y.elements[5],C[b+7]=0,C[b+8]=y.elements[6],C[b+9]=y.elements[7],C[b+10]=y.elements[8],C[b+11]=0):ArrayBuffer.isView(y)?C.set(y.subarray(0,C.length-b),b):y.toArray(C,b)}function d(y,C,b,T){let A=y.value,_=C+"_"+b;if(Array.isArray(A)){T[_]===void 0&&(T[_]=[]);let x=T[_],O=!1;for(let D=0;D<A.length;D++)f(A[D],x,D)===!0&&(O=!0);return O}return f(A,T,_)}function f(y,C,b){if(C[b]===void 0)return typeof y=="number"||typeof y=="boolean"?C[b]=y:ArrayBuffer.isView(y)?C[b]=y.slice():C[b]=y.clone(),!0;{let T=C[b];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return C[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function g(y){let C=y.uniforms,b=0,T=16;for(let _=0,x=C.length;_<x;_++){let O=Array.isArray(C[_])?C[_]:[C[_]];for(let D=0,F=O.length;D<F;D++){let z=O[D],K=Array.isArray(z.value)?z.value:[z.value],R=Array.isArray(C[_])||Array.isArray(z.value),Z=b;for(let k=0,rt=K.length;k<rt;k++){let q=K[k],J=M(q,R),V=b%T,xt=V%J.boundary,yt=V+xt;b+=xt,yt!==0&&T-yt<J.storage&&(b+=T-yt),k===0&&(Z=b),b+=J.storage}let H=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new H((b-Z)/Float32Array.BYTES_PER_ELEMENT),z.__offset=Z}}let A=b%T;return A>0&&(b+=T-A),y.__size=b,y.__cache={},this}function M(y,C){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",y),C===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(y){let C=y.target;C.removeEventListener("dispose",p),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function u(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:u}}var Xx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function qx(){return vi===null&&(vi=new ca(Xx,16,16,rs,ii),vi.name="DFG_LUT",vi.minFilter=pn,vi.magFilter=pn,vi.wrapS=di,vi.wrapT=di,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var pc=class{constructor(t={}){let{canvas:e=tf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ln}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let M=f,p=new Set([Dl,Ll,Il]),u=new Set([Ln,ni,Mr,Ts,Cl,Rl]),y=new Uint32Array(4),C=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},T=null,A=null,_=[],x=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,F=!1,z=null,K=null,R=null,Z=null;this._outputColorSpace=Le;let H=0,k=0,rt=null,q=-1,J=null,V=new Ee,xt=new Ee,yt=null,j=new zt(0),ut=0,Pt=e.width,kt=e.height,st=1,Lt=null,re=null,Dt=new Ee(0,0,Pt,kt),Ht=new Ee(0,0,Pt,kt),Jt=!1,Gt=new gi,ae=new jo,ie=!1,ne=!1,oe=new ue,we=new N,he=new Ee,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function ze(){return rt===null?st:1}let I=n;function Te(S,B){return e.getContext(S,B)}let Ft,de,wt,ht,pt,gt,w,v,W,dt,lt,Mt,bt,ot,ct,Tt,U,P,G,X,at,it,vt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",_t,!1),I===null){let B="webgl2";if(I=Te(B,S),I===null)throw Te(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(S){throw e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),ee("WebGLRenderer: "+S.message),S}function qt(){Ft=new iv(I),Ft.init(),at=new zx(I,Ft),de=new q_(I,Ft,t,at),wt=new Ox(I,Ft),de.reversedDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),K=I.createFramebuffer(),R=I.createFramebuffer(),Z=I.createFramebuffer(),ht=new av(I),pt=new bx,gt=new Bx(I,Ft,wt,pt,de,at,ht),w=new nv(D),v=new l0(I),it=new W_(I,v),W=new sv(I,v,ht,it),dt=new lv(I,W,v,it,ht),P=new ov(I,de,gt),ct=new Y_(pt),lt=new Sx(D,w,Ft,de,it,ct),Mt=new Hx(D,pt),bt=new Tx,ot=new Ix(Ft),U=new H_(D,w,wt,dt,g,l),Tt=new Fx(D,dt,de),vt=new Wx(I,ht,de,wt),G=new X_(I,Ft,ht),X=new rv(I,Ft,ht),ht.programs=lt.programs,D.capabilities=de,D.extensions=Ft,D.properties=pt,D.renderLists=bt,D.shadowMap=Tt,D.state=wt,D.info=ht}M!==Ln&&(O=new hv(M,e.width,e.height,o,s,r));let nt=new uu(D,I);this.xr=nt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let S=Ft.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ft.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(S){S!==void 0&&(st=S,this.setSize(Pt,kt,!1))},this.getSize=function(S){return S.set(Pt,kt)},this.setSize=function(S,B,et=!0){if(nt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=S,kt=B,e.width=Math.floor(S*st),e.height=Math.floor(B*st),et===!0&&(e.style.width=S+"px",e.style.height=B+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(Pt*st,kt*st).floor()},this.setDrawingBufferSize=function(S,B,et){Pt=S,kt=B,st=et,e.width=Math.floor(S*et),e.height=Math.floor(B*et),this.setViewport(0,0,S,B)},this.setEffects=function(S){if(M===Ln){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let B=0;B<S.length;B++)if(S[B].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(V)},this.getViewport=function(S){return S.copy(Dt)},this.setViewport=function(S,B,et,$){S.isVector4?Dt.set(S.x,S.y,S.z,S.w):Dt.set(S,B,et,$),wt.viewport(V.copy(Dt).multiplyScalar(ze()).round())},this.getScissor=function(S){return S.copy(Ht)},this.setScissor=function(S,B,et,$){S.isVector4?Ht.set(S.x,S.y,S.z,S.w):Ht.set(S,B,et,$),wt.scissor(xt.copy(Ht).multiplyScalar(ze()).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(S){wt.setScissorTest(Jt=S)},this.setOpaqueSort=function(S){Lt=S},this.setTransparentSort=function(S){re=S},this.getClearColor=function(S){return S.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(S=!0,B=!0,et=!0){let $=0;if(S){let tt=!1;if(rt!==null){let Rt=rt.texture.format;tt=p.has(Rt)}if(tt){let Rt=rt.texture.type,Wt=u.has(Rt),Ct=U.getClearColor(),Nt=U.getClearAlpha(),Yt=Ct.r,$t=Ct.g,Kt=Ct.b;Wt?(y[0]=Yt,y[1]=$t,y[2]=Kt,y[3]=Nt,I.clearBufferuiv(I.COLOR,0,y)):(C[0]=Yt,C[1]=$t,C[2]=Kt,C[3]=Nt,I.clearBufferiv(I.COLOR,0,C))}else $|=I.COLOR_BUFFER_BIT}B&&($|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&($|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&I.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),z=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),U.dispose(),bt.dispose(),ot.dispose(),gt.dispose(),pt.dispose(),w.dispose(),dt.dispose(),W.dispose(),it.dispose(),vt.dispose(),lt.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Cs),nt.removeEventListener("sessionend",Rs),yi.stop()};function Ot(S){S.preventDefault(),na("WebGLRenderer: Context Lost."),F=!0}function It(){na("WebGLRenderer: Context Restored."),F=!1;let S=ht.autoReset,B=Tt.enabled,et=Tt.autoUpdate,$=Tt.needsUpdate,tt=Tt.type;qt(),ht.autoReset=S,Tt.enabled=B,Tt.autoUpdate=et,Tt.needsUpdate=$,Tt.type=tt}function _t(S){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Zt(S){let B=S.target;B.removeEventListener("dispose",Zt),De(B)}function De(S){Ge(S),pt.remove(S)}function Ge(S){let B=pt.get(S).programs;B!==void 0&&(B.forEach(function(et){lt.releaseProgram(et)}),S.isShaderMaterial&&lt.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,et,$,tt,Rt){B===null&&(B=St);let Wt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Ct=Ka(S,B,et,$,tt);wt.setMaterial($,Wt);let Nt=et.index,Yt=1;if($.wireframe===!0){if(Nt=W.getWireframeAttribute(et),Nt===void 0)return;Yt=2}let $t=et.drawRange,Kt=et.attributes.position,Xt=$t.start*Yt,fe=($t.start+$t.count)*Yt;Rt!==null&&(Xt=Math.max(Xt,Rt.start*Yt),fe=Math.min(fe,(Rt.start+Rt.count)*Yt)),Nt!==null?(Xt=Math.max(Xt,0),fe=Math.min(fe,Nt.count)):Kt!=null&&(Xt=Math.max(Xt,0),fe=Math.min(fe,Kt.count));let ke=fe-Xt;if(ke<0||ke===1/0)return;it.setup(tt,$,Ct,et,Nt);let Ae,ve=G;if(Nt!==null&&(Ae=v.get(Nt),ve=X,ve.setIndex(Ae)),tt.isMesh)$.wireframe===!0?(wt.setLineWidth($.wireframeLinewidth*ze()),ve.setMode(I.LINES)):ve.setMode(I.TRIANGLES);else if(tt.isLine){let xe=$.linewidth;xe===void 0&&(xe=1),wt.setLineWidth(xe*ze()),tt.isLineSegments?ve.setMode(I.LINES):tt.isLineLoop?ve.setMode(I.LINE_LOOP):ve.setMode(I.LINE_STRIP)}else tt.isPoints?ve.setMode(I.POINTS):tt.isSprite&&ve.setMode(I.TRIANGLES);if(tt.isBatchedMesh)if(Ft.get("WEBGL_multi_draw"))ve.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let xe=tt._multiDrawStarts,Bt=tt._multiDrawCounts,tn=tt._multiDrawCount,pe=Nt?v.get(Nt).bytesPerElement:1,ri=pt.get($).currentProgram.getUniforms();for(let en=0;en<tn;en++)ri.setValue(I,"_gl_DrawID",en),ve.render(xe[en]/pe,Bt[en])}else if(tt.isInstancedMesh)ve.renderInstances(Xt,ke,tt.count);else if(et.isInstancedBufferGeometry){let xe=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Bt=Math.min(et.instanceCount,xe);ve.renderInstances(Xt,ke,Bt)}else ve.render(Xt,ke)};function Nn(S,B,et,$){z!==null&&S.isNodeMaterial&&z.setObject($,S),ie===!0&&ct.setState(S,et,!1),S.transparent===!0&&S.side===Xe&&S.forceSinglePass===!1?(S.side=gn,S.needsUpdate=!0,Rn(S,B,$),S.side=ss,S.needsUpdate=!0,Rn(S,B,$),S.side=Xe):Rn(S,B,$)}this.compile=function(S,B,et=null){et===null&&(et=S),z!==null&&z.renderStart(S,B,et),A=ot.get(et),A.init(B),x.push(A),et.traverseVisible(function(tt){tt.isLight&&tt.layers.test(B.layers)&&(A.pushLight(tt),tt.castShadow&&A.pushShadow(tt))}),S!==et&&S.traverseVisible(function(tt){tt.isLight&&tt.layers.test(B.layers)&&(A.pushLight(tt),tt.castShadow&&A.pushShadow(tt))}),A.setupLights(),z!==null&&z.updateLights(A.state.lightsArray),ne=this.localClippingEnabled,ie=ct.init(this.clippingPlanes,ne),ie===!0&&ct.setGlobalState(this.clippingPlanes,B),z!==null&&Tt.render(A.state.shadowsArray,et,B);let $=new Set;return S.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Rt=tt.material;if(Rt)if(Array.isArray(Rt))for(let Wt=0;Wt<Rt.length;Wt++){let Ct=Rt[Wt];Nn(Ct,et,B,tt),$.add(Ct)}else Nn(Rt,et,B,tt),$.add(Rt)}),A=x.pop(),z!==null&&z.renderEnd(),$},this.compileAsync=function(S,B,et=null){let $=this.compile(S,B,et);return new Promise(tt=>{function Rt(){if($.forEach(function(Wt){let Nt=pt.get(Wt).currentProgram;(Nt===void 0||Nt.isReady())&&$.delete(Wt)}),$.size===0){tt(S);return}setTimeout(Rt,10)}Ft.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let wr=null;function Tr(S){wr&&wr(S)}function Cs(){yi.stop()}function Rs(){yi.start()}let yi=new Uf;yi.setAnimationLoop(Tr),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(S){wr=S,nt.setAnimationLoop(S),S===null?yi.stop():yi.start()},nt.addEventListener("sessionstart",Cs),nt.addEventListener("sessionend",Rs),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;z!==null&&z.renderStart(S,B);let et=nt.enabled===!0&&nt.isPresenting===!0,$=O!==null&&(rt===null||et)&&O.begin(D,rt);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(B),B=nt.getCamera()),S.isScene===!0&&S.onBeforeRender(D,S,B,rt),A=ot.get(S,x.length),A.init(B),A.state.textureUnits=gt.getTextureUnits(),x.push(A),oe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ae.setFromArrayCamera(B):Gt.setFromProjectionMatrix(oe,qn,B.reversedDepth),ne=this.localClippingEnabled,ie=ct.init(this.clippingPlanes,ne),T=bt.get(S,_.length),T.init(),_.push(T),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Wt=D.xr.getDepthSensingMesh();Wt!==null&&Ar(Wt,B,-1/0,D.sortObjects)}Ar(S,B,0,D.sortObjects),T.finish(),z!==null&&z.updateLights(A.state.lightsArray),D.sortObjects===!0&&T.sort(Lt,re),ge=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,ge&&U.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),ie===!0&&ct.beginShadows();let tt=A.state.shadowsArray;if(Tt.render(tt,S,B),ie===!0&&ct.endShadows(),($&&O.hasRenderPass())===!1){let Wt=T.opaque,Ct=T.transmissive;if(A.setupLights(),B.isArrayCamera){let Nt=B.cameras;if(Ct.length>0)for(let Yt=0,$t=Nt.length;Yt<$t;Yt++){let Kt=Nt[Yt];Er(Wt,Ct,S,Kt)}ge&&U.render(S);for(let Yt=0,$t=Nt.length;Yt<$t;Yt++){let Kt=Nt[Yt];Za(T,S,Kt,Kt.viewport)}}else Ct.length>0&&Er(Wt,Ct,S,B),ge&&U.render(S),Za(T,S,B)}rt!==null&&k===0&&(gt.updateMultisampleRenderTarget(rt),gt.updateRenderTargetMipmap(rt)),$&&O.end(D),S.isScene===!0&&S.onAfterRender(D,S,B),it.resetDefaultState(),q=-1,J=null,x.pop(),x.length>0?(A=x[x.length-1],gt.setTextureUnits(A.state.textureUnits),ie===!0&&ct.setGlobalState(D.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,z!==null&&z.renderEnd()};function Ar(S,B,et,$){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)et=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)A.pushLight(S),S.castShadow&&A.pushShadow(S);else if(S.isSprite){let Wt=B.isArrayCamera?ae:Gt;if(!S.frustumCulled||S.intersectsFrustum(Wt)){$&&he.setFromMatrixPosition(S.matrixWorld).applyMatrix4(oe);let Ct=dt.update(S),Nt=S.material;Nt.visible&&T.push(S,Ct,Nt,et,he.z,null,B)}}else if(S.isMesh||S.isLine||S.isPoints){let Wt=B.isArrayCamera?ae:Gt;if(!S.frustumCulled||S.intersectsFrustum(Wt)){let Ct=dt.update(S),Nt=S.material;if($&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),he.copy(S.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),he.copy(Ct.boundingSphere.center)),he.applyMatrix4(S.matrixWorld).applyMatrix4(oe)),Array.isArray(Nt)){let Yt=Ct.groups;for(let $t=0,Kt=Yt.length;$t<Kt;$t++){let Xt=Yt[$t],fe=Nt[Xt.materialIndex];fe&&fe.visible&&T.push(S,Ct,fe,et,he.z,Xt,B)}}else Nt.visible&&T.push(S,Ct,Nt,et,he.z,null,B)}}}let Rt=S.children;for(let Wt=0,Ct=Rt.length;Wt<Ct;Wt++)Ar(Rt[Wt],B,et,$)}function Za(S,B,et,$){let{opaque:tt,transmissive:Rt,transparent:Wt}=S;A.setupLightsView(et),ie===!0&&ct.setGlobalState(D.clippingPlanes,et),$&&wt.viewport(V.copy($)),tt.length>0&&Ps(tt,B,et),Rt.length>0&&Ps(Rt,B,et),Wt.length>0&&Ps(Wt,B,et),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Er(S,B,et,$){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[$.id]===void 0){let Xt=Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[$.id]=new En(1,1,{generateMipmaps:!0,type:Xt?ii:Ln,minFilter:zi,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let Rt=A.state.transmissionRenderTarget[$.id],Wt=$.viewport||V;Rt.setSize(Wt.z*D.transmissionResolutionScale,Wt.w*D.transmissionResolutionScale);let Ct=D.getRenderTarget(),Nt=D.getActiveCubeFace(),Yt=D.getActiveMipmapLevel();D.setRenderTarget(Rt),D.getClearColor(j),ut=D.getClearAlpha(),ut<1&&D.setClearColor(16777215,.5),D.clear(),ge&&U.render(et);let $t=D.toneMapping;D.toneMapping=_i;let Kt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),A.setupLightsView($),ie===!0&&ct.setGlobalState(D.clippingPlanes,$),Ps(S,et,$),gt.updateMultisampleRenderTarget(Rt),gt.updateRenderTargetMipmap(Rt),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let fe=0,ke=B.length;fe<ke;fe++){let Ae=B[fe],{object:ve,geometry:xe,material:Bt,group:tn}=Ae;if(Bt.side===Xe&&ve.layers.test($.layers)){let pe=Bt.side;Bt.side=gn,Bt.needsUpdate=!0,ls(ve,et,$,xe,Bt,tn),Bt.side=pe,Bt.needsUpdate=!0,Xt=!0}}Xt===!0&&(gt.updateMultisampleRenderTarget(Rt),gt.updateRenderTargetMipmap(Rt))}D.setRenderTarget(Ct,Nt,Yt),D.setClearColor(j,ut),Kt!==void 0&&($.viewport=Kt),D.toneMapping=$t}function Ps(S,B,et){let $=B.isScene===!0?B.overrideMaterial:null;for(let tt=0,Rt=S.length;tt<Rt;tt++){let Wt=S[tt],{object:Ct,geometry:Nt,group:Yt}=Wt,$t=Wt.material;$t.allowOverride===!0&&$!==null&&($t=$),Ct.layers.test(et.layers)&&ls(Ct,B,et,Nt,$t,Yt)}}function ls(S,B,et,$,tt,Rt){z!==null&&tt.isNodeMaterial&&z.setObject(S,tt),S.onBeforeRender(D,B,et,$,tt,Rt),S.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),tt.onBeforeRender(D,B,et,$,S,Rt),tt.transparent===!0&&tt.side===Xe&&tt.forceSinglePass===!1?(tt.side=gn,tt.needsUpdate=!0,D.renderBufferDirect(et,B,$,tt,S,Rt),tt.side=ss,tt.needsUpdate=!0,D.renderBufferDirect(et,B,$,tt,S,Rt),tt.side=Xe):D.renderBufferDirect(et,B,$,tt,S,Rt),S.onAfterRender(D,B,et,$,tt,Rt)}function Mi(S){let B=0;for(let et of S)et.texture!==null&&B++;return B}function Rn(S,B,et){B.isScene!==!0&&(B=St);let $=pt.get(S),tt=A.state.lights,Rt=A.state.shadowsArray,Wt=tt.state.version,Ct=lt.getParameters(S,tt.state,Rt,B,et,A.state.lightProbeGridArray),Nt=lt.getProgramCacheKey(Ct),Yt=$.programs;$.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?B.environment:null,$.fog=B.fog;let $t=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;$.envMap=w.get(S.envMap||$.environment,$t),$.envMapRotation=$.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,Yt===void 0&&(S.addEventListener("dispose",Zt),Yt=new Map,$.programs=Yt,$.programVariants=new Map);let Kt=Yt.get(Nt);if(Kt!==void 0){if($.currentProgram===Kt&&$.lightsStateVersion===Wt)return mn(S,Ct),Kt}else Ct.uniforms=lt.getUniforms(S),z!==null&&S.isNodeMaterial&&z.build(S,et,Ct),S.onBeforeCompile(Ct,D),Kt=lt.acquireProgram(Ct,Nt),Yt.set(Nt,Kt),$.uniforms=Ct.uniforms;let Xt=$.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Xt.clippingPlanes=ct.uniform),mn(S,Ct),$.needsLights=Cr(S),$.lightsStateVersion=Wt,$.needsLights&&(Xt.ambientLightColor.value=tt.state.ambient,Xt.lightProbe.value=tt.state.probe,Xt.sunLights.value=tt.state.sun,Xt.sunLightShadows.value=tt.state.sunShadow,Xt.directionalLights.value=tt.state.directional,Xt.directionalLightShadows.value=tt.state.directionalShadow,Xt.spotLights.value=tt.state.spot,Xt.spotLightShadows.value=tt.state.spotShadow,Xt.rectAreaLights.value=tt.state.rectArea,Xt.ltc_1.value=tt.state.rectAreaLTC1,Xt.ltc_2.value=tt.state.rectAreaLTC2,Xt.pointLights.value=tt.state.point,Xt.pointLightShadows.value=tt.state.pointShadow,Xt.hemisphereLights.value=tt.state.hemi,Xt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Xt.sunShadowCascade.value=tt.state.sunShadowCascade,Xt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Xt.spotLightMatrix.value=tt.state.spotLightMatrix,Xt.spotLightMap.value=tt.state.spotLightMap,Xt.pointShadowMatrix.value=tt.state.pointShadowMatrix),$.numLightProbeGrids=Mi(A.state.lightProbeGridArray),$.currentProgram=Kt,$.uniformsList=null,Kt}function cs(S,B,et,$,tt){let Rt=pt.get(S),Wt=Rt.currentProgram.id+","+$+","+tt,Ct=Rt.programVariants.get(Wt);return Ct===void 0?(Ct=Rn(S,B,et),Rt.programVariants.set(Wt,Ct)):(Rt.currentProgram=Ct,Rt.uniformsList=null,Rt.outputColorSpace=$,Rt.toneMapping=tt),Ct}function Is(S){if(S.uniformsList===null){let B=S.currentProgram.getUniforms();S.uniformsList=Sr.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function mn(S,B){let et=pt.get(S);et.outputColorSpace=B.outputColorSpace,et.batching=B.batching,et.batchingColor=B.batchingColor,et.instancing=B.instancing,et.instancingColor=B.instancingColor,et.instancingMorph=B.instancingMorph,et.skinning=B.skinning,et.morphTargets=B.morphTargets,et.morphNormals=B.morphNormals,et.morphColors=B.morphColors,et.morphTargetsCount=B.morphTargetsCount,et.numClippingPlanes=B.numClippingPlanes,et.numIntersection=B.numClipIntersection,et.vertexAlphas=B.vertexAlphas,et.vertexTangents=B.vertexTangents,et.toneMapping=B.toneMapping}function Ka(S,B,et,$,tt){B.isScene!==!0&&(B=St),gt.resetTextureUnits();let Rt=B.fog,Wt=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?B.environment:null,Ct=rt===null?D.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:me.workingColorSpace,Nt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Yt=w.get($.envMap||Wt,Nt),$t=$.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Kt=!!et.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Xt=!!et.morphAttributes.position,fe=!!et.morphAttributes.normal,ke=!!et.morphAttributes.color,Ae=_i;$.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Ae=D.toneMapping);let ve=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,xe=ve!==void 0?ve.length:0,Bt=pt.get($),tn=A.state.lights;if(ie===!0&&(ne===!0||S!==J)){let Oe=S===J&&$.id===q;ct.setState($,S,Oe)}let pe=!1,ri=!1;$.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==tn.state.version||tt.isBatchedMesh&&Bt.batching===!1||!tt.isBatchedMesh&&Bt.batching===!0||tt.isBatchedMesh&&Bt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Bt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Bt.instancing===!1||!tt.isInstancedMesh&&Bt.instancing===!0||tt.isSkinnedMesh&&Bt.skinning===!1||!tt.isSkinnedMesh&&Bt.skinning===!0||tt.isInstancedMesh&&Bt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Bt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Bt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Bt.instancingMorph===!1&&tt.morphTexture!==null||Bt.envMap!==Yt||$.fog===!0&&Bt.fog!==Rt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ct.numPlanes||Bt.numIntersection!==ct.numIntersection)||Bt.vertexAlphas!==$t||Bt.vertexTangents!==Kt||Bt.morphTargets!==Xt||Bt.morphNormals!==fe||Bt.morphColors!==ke||Bt.morphTargetsCount!==xe||Bt.numLightProbeGrids!==Mi(A.state.lightProbeGridArray)?pe=!0:(Bt.outputColorSpace!==Ct||Bt.toneMapping!==Ae)&&(ri=!0):(pe=!0,Bt.__version=$.version);let en=Bt.currentProgram;(pe===!0||ri===!0)&&(en=ri===!0?cs($,B,tt,Ct,Ae):Rn($,B,tt),z&&$.isNodeMaterial&&z.onUpdateProgram($,en,Bt));let us=!1,ai=!1,oi=!1,_e=en.getUniforms(),nn=Bt.uniforms;if(wt.useProgram(en.program)&&(us=!0,ai=!0,oi=!0),$.id!==q&&(q=$.id,ai=!0),us||J!==S){wt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),_e.setValue(I,"projectionMatrix",S.projectionMatrix),_e.setValue(I,"viewMatrix",S.matrixWorldInverse);let Ue=_e.map.cameraPosition;Ue!==void 0&&Ue.setValue(I,we.setFromMatrixPosition(S.matrixWorld)),de.logarithmicDepthBuffer&&_e.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&_e.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),J!==S&&(J=S,ai=!0,oi=!0)}if(Bt.needsLights&&(tn.state.sunShadowMap.length>0&&_e.setValue(I,"sunShadowMap",tn.state.sunShadowMap,gt),tn.state.directionalShadowMap.length>0&&_e.setValue(I,"directionalShadowMap",tn.state.directionalShadowMap,gt),tn.state.spotShadowMap.length>0&&_e.setValue(I,"spotShadowMap",tn.state.spotShadowMap,gt),tn.state.pointShadowMap.length>0&&_e.setValue(I,"pointShadowMap",tn.state.pointShadowMap,gt)),tt.isSkinnedMesh){_e.setOptional(I,tt,"bindMatrix"),_e.setOptional(I,tt,"bindMatrixInverse");let Oe=tt.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),_e.setValue(I,"boneTexture",Oe.boneTexture,gt))}tt.isBatchedMesh&&(_e.setOptional(I,tt,"batchingTexture"),_e.setValue(I,"batchingTexture",tt._matricesTexture,gt),_e.setOptional(I,tt,"batchingIdTexture"),_e.setValue(I,"batchingIdTexture",tt._indirectTexture,gt),_e.setOptional(I,tt,"batchingColorTexture"),tt._colorsTexture!==null&&_e.setValue(I,"batchingColorTexture",tt._colorsTexture,gt));let Un=et.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&P.update(tt,et,en),(ai||Bt.receiveShadow!==tt.receiveShadow)&&(Bt.receiveShadow=tt.receiveShadow,_e.setValue(I,"receiveShadow",tt.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&B.environment!==null&&(nn.envMapIntensity.value=B.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=qx()),ai){if(_e.setValue(I,"toneMappingExposure",D.toneMappingExposure),Bt.needsLights&&Sn(nn,oi),Rt&&$.fog===!0&&Mt.refreshFogUniforms(nn,Rt),Mt.refreshMaterialUniforms(nn,$,st,kt,A.state.transmissionRenderTarget[S.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Oe=b,Ue=0;for(let Fn of A.state.lightProbeGridArray)Fn.texture!==null&&(Oe.textures[Ue]=Fn.texture,Oe.min[Ue]=Fn.boundingBox.min,Oe.max[Ue]=Fn.boundingBox.max,Oe.resolution[Ue]=Fn.resolution,Ue++);for(let Fn in Oe)Oe[Fn].length=Ue;nn.probesSH.value=Oe.textures,nn.probesMin.value=Oe.min,nn.probesMax.value=Oe.max,nn.probesResolution.value=Oe.resolution}Sr.upload(I,Is(Bt),nn,gt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Sr.upload(I,Is(Bt),nn,gt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&_e.setValue(I,"center",tt.center),_e.setValue(I,"modelViewMatrix",tt.modelViewMatrix),_e.setValue(I,"normalMatrix",tt.normalMatrix),_e.setValue(I,"modelMatrix",tt.matrixWorld),$.uniformsGroups!==void 0){let Oe=$.uniformsGroups;for(let Ue=0,Fn=Oe.length;Ue<Fn;Ue++){let Ls=Oe[Ue];vt.update(Ls,en),vt.bind(Ls,en)}}return en}function Sn(S,B){S.ambientLightColor.needsUpdate=B,S.lightProbe.needsUpdate=B,S.sunLights.needsUpdate=B,S.sunLightShadows.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function Cr(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(S,B,et){let $=pt.get(S);$.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),pt.get(S.texture).__webglTexture=B,pt.get(S.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:et,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,B){let et=pt.get(S);et.__webglFramebuffer=B,et.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(S,B=0,et=0){rt=S,H=B,k=et;let $=null,tt=!1,Rt=!1;if(S){let Ct=pt.get(S);if(Ct.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(I.FRAMEBUFFER,Ct.__webglFramebuffer),V.copy(S.viewport),xt.copy(S.scissor),yt=S.scissorTest,wt.viewport(V),wt.scissor(xt),wt.setScissorTest(yt),q=-1;return}else if(Ct.__webglFramebuffer===void 0)gt.setupRenderTarget(S);else if(Ct.__hasExternalTextures)gt.rebindTextures(S,pt.get(S.texture).__webglTexture,pt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let $t=S.depthTexture;if(Ct.__boundDepthTexture!==$t){if($t!==null&&pt.has($t)&&(S.width!==$t.image.width||S.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(S)}}let Nt=S.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Rt=!0);let Yt=pt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Yt[B])?$=Yt[B][et]:$=Yt[B],tt=!0):S.samples>0&&gt.useMultisampledRTT(S)===!1?$=pt.get(S).__webglMultisampledFramebuffer:Array.isArray(Yt)?$=Yt[et]:$=Yt,V.copy(S.viewport),xt.copy(S.scissor),yt=S.scissorTest}else V.copy(Dt).multiplyScalar(st).floor(),xt.copy(Ht).multiplyScalar(st).floor(),yt=Jt;if(et!==0&&($=K),wt.bindFramebuffer(I.FRAMEBUFFER,$)&&wt.drawBuffers(S,$),wt.viewport(V),wt.scissor(xt),wt.setScissorTest(yt),tt){let Ct=pt.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ct.__webglTexture,et)}else if(Rt){let Ct=B;for(let Nt=0;Nt<S.textures.length;Nt++){let Yt=pt.get(S.textures[Nt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Nt,Yt.__webglTexture,et,Ct)}}else if(S!==null&&et!==0){let Ct=pt.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ct.__webglTexture,et)}q=-1};function hs(S){let B=pt.get(S);return(B.__readFormat!==S.format||B.__readType!==S.type)&&(B.__readFormat=S.format,B.__readType=S.type,B.__formatReadable=de.textureFormatReadable(S.format),B.__typeReadable=de.textureTypeReadable(S.type)),B}this.readRenderTargetPixels=function(S,B,et,$,tt,Rt,Wt,Ct=0){if(!(S&&S.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=pt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Wt!==void 0&&(Nt=Nt[Wt],Array.isArray(Nt)&&(Nt=Nt[0])),Nt){wt.bindFramebuffer(I.FRAMEBUFFER,Nt);try{let Yt=S.textures[Ct],$t=Yt.format,Kt=Yt.type;S.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ct);let Xt=hs(Yt);if(Xt.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-$&&et>=0&&et<=S.height-tt&&I.readPixels(B,et,$,tt,at.convert($t),at.convert(Kt),Rt)}finally{let Yt=rt!==null?pt.get(rt).__webglFramebuffer:null;wt.bindFramebuffer(I.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(S,B,et,$,tt,Rt,Wt,Ct=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=pt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Wt!==void 0&&(Nt=Nt[Wt],Array.isArray(Nt)&&(Nt=Nt[0])),Nt)if(B>=0&&B<=S.width-$&&et>=0&&et<=S.height-tt){wt.bindFramebuffer(I.FRAMEBUFFER,Nt);let Yt=S.textures[Ct],$t=Yt.format,Kt=Yt.type;S.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ct);let Xt=hs(Yt);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,fe),I.bufferData(I.PIXEL_PACK_BUFFER,Rt.byteLength,I.STREAM_READ),I.readPixels(B,et,$,tt,at.convert($t),at.convert(Kt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let ke=rt!==null?pt.get(rt).__webglFramebuffer:null;wt.bindFramebuffer(I.FRAMEBUFFER,ke);let Ae=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await nf(I,Ae,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,fe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Rt),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(fe),I.deleteSync(Ae),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,B=null,et=0){let $=Math.pow(2,-et),tt=Math.floor(S.image.width*$),Rt=Math.floor(S.image.height*$),Wt=B!==null?B.x:0,Ct=B!==null?B.y:0;gt.setTexture2D(S,0),I.copyTexSubImage2D(I.TEXTURE_2D,et,0,0,Wt,Ct,tt,Rt),wt.unbindTexture()},this.copyTextureToTexture=function(S,B,et=null,$=null,tt=0,Rt=0){let Wt,Ct,Nt,Yt,$t,Kt,Xt,fe,ke,Ae=S.isCompressedTexture?S.mipmaps[Rt]:S.image;if(et!==null)Wt=et.max.x-et.min.x,Ct=et.max.y-et.min.y,Nt=et.isBox3?et.max.z-et.min.z:1,Yt=et.min.x,$t=et.min.y,Kt=et.isBox3?et.min.z:0;else{let _e=Math.pow(2,-tt);Wt=Math.floor(Ae.width*_e),Ct=Math.floor(Ae.height*_e),S.isDataArrayTexture?Nt=Ae.depth:S.isData3DTexture?Nt=Math.floor(Ae.depth*_e):Nt=1,Yt=0,$t=0,Kt=0}$!==null?(Xt=$.x,fe=$.y,ke=$.z):(Xt=0,fe=0,ke=0);let ve=at.convert(B.format),xe=at.convert(B.type),Bt;B.isData3DTexture?(gt.setTexture3D(B,0),Bt=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(gt.setTexture2DArray(B,0),Bt=I.TEXTURE_2D_ARRAY):(gt.setTexture2D(B,0),Bt=I.TEXTURE_2D),wt.activeTexture(I.TEXTURE0),wt.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),wt.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),wt.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);let tn=wt.getParameter(I.UNPACK_ROW_LENGTH),pe=wt.getParameter(I.UNPACK_IMAGE_HEIGHT),ri=wt.getParameter(I.UNPACK_SKIP_PIXELS),en=wt.getParameter(I.UNPACK_SKIP_ROWS),us=wt.getParameter(I.UNPACK_SKIP_IMAGES);wt.pixelStorei(I.UNPACK_ROW_LENGTH,Ae.width),wt.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ae.height),wt.pixelStorei(I.UNPACK_SKIP_PIXELS,Yt),wt.pixelStorei(I.UNPACK_SKIP_ROWS,$t),wt.pixelStorei(I.UNPACK_SKIP_IMAGES,Kt);let ai=S.isDataArrayTexture||S.isData3DTexture,oi=B.isDataArrayTexture||B.isData3DTexture;if(S.isDepthTexture){let _e=pt.get(S),nn=pt.get(B),Un=pt.get(_e.__renderTarget),Oe=pt.get(nn.__renderTarget);wt.bindFramebuffer(I.READ_FRAMEBUFFER,Un.__webglFramebuffer),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ue=0;Ue<Nt;Ue++)ai&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,pt.get(S).__webglTexture,tt,Kt+Ue),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,pt.get(B).__webglTexture,Rt,ke+Ue)),I.blitFramebuffer(Yt,$t,Yt+Wt,$t+Ct,Xt,fe,Xt+Wt,fe+Ct,I.DEPTH_BUFFER_BIT,I.NEAREST);wt.bindFramebuffer(I.READ_FRAMEBUFFER,null),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(tt!==0||S.isRenderTargetTexture||pt.has(S)){let _e=pt.get(S),nn=pt.get(B);wt.bindFramebuffer(I.READ_FRAMEBUFFER,R),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Z);for(let Un=0;Un<Nt;Un++)ai?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_e.__webglTexture,tt,Kt+Un):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_e.__webglTexture,tt),oi?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,nn.__webglTexture,Rt,ke+Un):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,nn.__webglTexture,Rt),tt!==0?I.blitFramebuffer(Yt,$t,Yt+Wt,$t+Ct,Xt,fe,Xt+Wt,fe+Ct,I.COLOR_BUFFER_BIT,I.NEAREST):oi?I.copyTexSubImage3D(Bt,Rt,Xt,fe,ke+Un,Yt,$t,Wt,Ct):I.copyTexSubImage2D(Bt,Rt,Xt,fe,Yt,$t,Wt,Ct);wt.bindFramebuffer(I.READ_FRAMEBUFFER,null),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else oi?S.isDataTexture||S.isData3DTexture?I.texSubImage3D(Bt,Rt,Xt,fe,ke,Wt,Ct,Nt,ve,xe,Ae.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(Bt,Rt,Xt,fe,ke,Wt,Ct,Nt,ve,Ae.data):I.texSubImage3D(Bt,Rt,Xt,fe,ke,Wt,Ct,Nt,ve,xe,Ae):S.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Rt,Xt,fe,Wt,Ct,ve,xe,Ae.data):S.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Rt,Xt,fe,Ae.width,Ae.height,ve,Ae.data):I.texSubImage2D(I.TEXTURE_2D,Rt,Xt,fe,Wt,Ct,ve,xe,Ae);wt.pixelStorei(I.UNPACK_ROW_LENGTH,tn),wt.pixelStorei(I.UNPACK_IMAGE_HEIGHT,pe),wt.pixelStorei(I.UNPACK_SKIP_PIXELS,ri),wt.pixelStorei(I.UNPACK_SKIP_ROWS,en),wt.pixelStorei(I.UNPACK_SKIP_IMAGES,us),Rt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&I.generateMipmap(Bt),wt.unbindTexture()},this.initRenderTarget=function(S){pt.get(S).__webglFramebuffer===void 0&&gt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?gt.setTextureCube(S,0):S.isData3DTexture?gt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?gt.setTexture2DArray(S,0):gt.setTexture2D(S,0),wt.unbindTexture()},this.resetState=function(){H=0,k=0,rt=null,wt.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var qf={type:"change"},fu={type:"start"},Zf={type:"end"},_c=new Fi,Yf=new kn,Yx=Math.cos(70*Ve.DEG2RAD),hn=new N,Dn=2*Math.PI,Re={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},du=1e-6,vc=class extends La{constructor(t,e=null){super(t,e),this.state=Re.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ns.ROTATE,MIDDLE:ns.DOLLY,RIGHT:ns.PAN},this.touches={ONE:is.ROTATE,TWO:is.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Tn,this._lastTargetPosition=new N,this._quat=new Tn().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new _r,this._sphericalDelta=new _r,this._scale=1,this._panOffset=new N,this._rotateStart=new Et,this._rotateEnd=new Et,this._rotateDelta=new Et,this._panStart=new Et,this._panEnd=new Et,this._panDelta=new Et,this._dollyStart=new Et,this._dollyEnd=new Et,this._dollyDelta=new Et,this._dollyDirection=new N,this._mouse=new Et,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Kx.bind(this),this._onPointerDown=Zx.bind(this),this._onPointerUp=Jx.bind(this),this._onContextMenu=iy.bind(this),this._onMouseWheel=Qx.bind(this),this._onKeyDown=ty.bind(this),this._onTouchStart=ey.bind(this),this._onTouchMove=ny.bind(this),this._onMouseDown=$x.bind(this),this._onMouseMove=jx.bind(this),this._interceptControlDown=sy.bind(this),this._interceptControlUp=ry.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Re.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(qf),this.update(),this.state=Re.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;hn.copy(e).sub(this.target),hn.applyQuaternion(this._quat),this._spherical.setFromVector3(hn),this.autoRotate&&this.state===Re.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Dn:n>Math.PI&&(n-=Dn),s<-Math.PI?s+=Dn:s>Math.PI&&(s-=Dn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(hn.setFromSpherical(this._spherical),hn.applyQuaternion(this._quatInverse),e.copy(this.target).add(hn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=hn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=hn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(_c.origin.copy(this.object.position),_c.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(_c.direction))<Yx?this.object.lookAt(this.target):(Yf.setFromNormalAndCoplanarPoint(this.object.up,this.target),_c.intersectPlane(Yf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>du||8*(1-this._lastQuaternion.dot(this.object.quaternion))>du||this._lastTargetPosition.distanceToSquared(this.target)>du?(this.dispatchEvent(qf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Dn/60*this.autoRotateSpeed*t:Dn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){hn.setFromMatrixColumn(e,0),hn.multiplyScalar(-t),this._panOffset.add(hn)}_panUp(t,e){this.screenSpacePanning===!0?hn.setFromMatrixColumn(e,1):(hn.setFromMatrixColumn(e,0),hn.crossVectors(this.object.up,hn)),hn.multiplyScalar(t),this._panOffset.add(hn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;hn.copy(s).sub(this.target);let r=hn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Et,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Zx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Kx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Jx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Zf),this.state=Re.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function $x(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ns.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Re.DOLLY;break;case ns.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Re.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Re.ROTATE}break;case ns.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Re.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Re.PAN}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(fu)}function jx(i){switch(this.state){case Re.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Re.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Qx(i){this.enabled===!1||this.enableZoom===!1||this.state!==Re.NONE||(i.preventDefault(),this.dispatchEvent(fu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Zf))}function ty(i){this.enabled!==!1&&this._handleKeyDown(i)}function ey(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case is.ROTATE:if(this.enableRotate===!1){this.state=Re.NONE;break}this._handleTouchStartRotate(i),this.state=Re.TOUCH_ROTATE;break;case is.PAN:if(this.enablePan===!1){this.state=Re.NONE;break}this._handleTouchStartPan(i),this.state=Re.TOUCH_PAN;break;default:this.state=Re.NONE}break;case 2:switch(this.touches.TWO){case is.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Re.TOUCH_DOLLY_PAN;break;case is.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Re.TOUCH_DOLLY_ROTATE;break;default:this.state=Re.NONE}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(fu)}function ny(i){switch(this._trackPointer(i),this.state){case Re.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Re.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Re.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Re.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Re.NONE}}function iy(i){this.enabled!==!1&&i.preventDefault()}function sy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ry(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Jn=`
  uniform float uFog;
  float fogK(float d) { return exp(-uFog * uFog * d * d); }
`;function Kf(){return{uTime:{value:0},uSwing:{value:0},uAmp:{value:.08},uHit:{value:0},uRaise:{value:0},uFog:{value:.018},uC1:{value:new zt("#02b4f5")},uC2:{value:new zt("#f8fafc")},uC3:{value:new zt("#02b4f5")},uPal:{value:Array.from({length:8},()=>new zt("#5d9dfe"))},uNCol:{value:1},uColIdx:{value:0},uBright:{value:1},uClap:{value:0},uClapPulse:{value:0},uJump:{value:0},uFireT:{value:-99},uFireK:{value:0},uCen:{value:[0,0]},uStand:{value:1},uHouse:{value:0}}}function Jf(i,t){let e=t&&t.length?t:["#02b4f5","#f8fafc"];return i.uC1.value.set(e[0]),i.uC2.value.set(e[1]||e[0]),i.uC3.value.set(e[2]||e[0]),i.uPal.value.forEach((n,s)=>n.set(e[s%e.length])),i.uNCol.value=Math.min(8,e.length),e}function $f(i,t){i.uTime.value=t.t,i.uSwing.value=t.swing,i.uAmp.value=t.amp,i.uHit.value=t.hit,i.uRaise.value=t.raise,i.uColIdx.value=t.colIdx||0,i.uBright.value=t.bright==null?1:t.bright,i.uClap.value=t.clap||0,i.uClapPulse.value=t.clapPulse||0,i.uJump.value=t.jump||0}function jf(i){return new Me({uniforms:{...i,uMono:{value:0}},vertexShader:"varying float vX; void main() { vX = position.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`})}function Qf(i,t,e){return new Me({uniforms:{...i,uN:{value:t},uSize:{value:e}},transparent:!0,depthWrite:!1,blending:Ce,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`})}var as=zp(ep(),1),np={flow:0,crowd:1,chart:2,lyric:3,vj:4},ay=["flow","crowd","chart","lyric","vj"],ip={cut:0,glitch:1,flash:2,wipe:3,fade:4},oy=[0,280,420,480,700],ly={call:0,clap:1,offbeat:2,jump:3,wave:4,gesture:5},yc=16,Es='"Hiragino Sans", "Noto Sans JP", "PingFang TC", "Noto Sans TC", system-ui, sans-serif',cy=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,qa=i=>{let t=Math.imul((i|0)^2654435769,2246822507);return t^=t>>>13,t=Math.imul(t,3266489909),((t^t>>>16)>>>0)/4294967296};function rp({renderer:i,scene:t,U:e,reduce:n=!1,mobile:s=!1,seats:r=[],stage:a}){let o=[],l={uLvl:{value:.22},uReduce:{value:n?1:0},uCrowd:{value:null},uCrowdAsp:{value:.56},uYou:{value:new Ee(.5,.5,0,0)},uYouTex:{value:null},uYouAsp:{value:3.2},uPopTex:{value:null},uPop:{value:0},uPopDim:{value:1},uNotes:{value:Array.from({length:yc},()=>new Ee(99,0,0,0))},uNoteN:{value:0},uSpan:{value:2.5},uBeatX:{value:-1},uBeatP:{value:.5},uIcons:{value:null}},c=sp(.6,!0),h=sp(5,!1),m=dy(),d=fy();l.uPopTex.value=m.tex,l.uYouTex.value=d.tex,l.uIcons.value=py();function f(P,G,X){let at=X.w/X.h,it=at<1?c:h,vt=new Me({uniforms:{...e,...l,uLyTex:it.u.tex,uLyG:it.u.g,uLyN:it.u.n,uLyS:it.u.s,uLyT:it.u.t,uFrame:{value:new Ee(0,0,1,1)},uGAsp:{value:at},uAsp:{value:at},uMirror:{value:0},uModeA:{value:0},uModeB:{value:0},uVjA:{value:0},uVjB:{value:0},uTr:{value:1},uTrType:{value:0},uScreen:{value:G==="side"||G==="wall"?1:0},uDots:{value:G==="side"?0:1},uSeed:{value:o.length*1.7}},vertexShader:gy,fragmentShader:_y});P.material=vt,P.layers.set(2);let qt={mesh:P,mat:vt,role:G,side:X.side||(X.x>.5?"R":"L"),w:X.w,h:X.h,x:X.x,y:X.y,group:X.group||null,cur:{m:"flow"},from:{m:"flow"},trAt:-1e9,trDur:0,delay:0};return o.push(qt),vt}function g(){let P=new Map;for(let X of o)X.group&&(P.has(X.group)||P.set(X.group,[]),P.get(X.group).push(X));for(let X of P.values()){let at=Math.min(...X.map(nt=>nt.x-nt.w/2)),it=Math.max(...X.map(nt=>nt.x+nt.w/2)),vt=Math.min(...X.map(nt=>nt.y-nt.h/2)),qt=Math.max(...X.map(nt=>nt.y+nt.h/2));for(let nt of X)nt.mat.uniforms.uFrame.value.set((nt.x-nt.w/2-at)/(it-at),(nt.y-nt.h/2-vt)/(qt-vt),nt.w/(it-at),nt.h/(qt-vt)),nt.mat.uniforms.uGAsp.value=(it-at)/(qt-vt)}for(let X of o)X.mat.uniforms.uMirror.value=!X.group&&X.x>.5?1:0,X.delay=X.role==="side"?0:Math.min(260,Math.abs(X.x)*5);let G=o.find(X=>X.role==="side");l.uCrowdAsp.value=k.aspect=G?G.w/G.h:.6,k.updateProjectionMatrix()}let M=null,p=[],u=null,y={},C="",b="";function T(P){if(!P||!P.lines){M=null,p=[],u=null,Ft=null;return}u={lines:P.lines,beat:P.beat||null,climax:P.climax!=null?+P.climax:null,ballad:!!P.ballad},M=as.default.plan(u,{dur:P.dur}),p=as.default.notes(u,M.dur);let G=u.beat?60/u.beat[0]:0;l.uSpan.value=G?Math.min(3.2,Math.max(1.6,4*G)):2.5,Ft=null}function A(P){P=P||{},P.cues&&(y=P.cues),P.youTitle!=null&&(C=P.youTitle),P.you!=null&&(b=P.you),d.draw(C,b),l.uYouAsp.value=d.asp,F=""}let _="",x=0,O=4,D="",F="",z=!1,K="",R=-1e9;function Z(P){if(P&&P.line){let G=(P.idx!=null?P.idx:"")+"|"+P.line+"|"+(P.sub||"");if(G!==_){_=G,D=P.line.replace(/[(（][ぁ-ゖァ-ヺー・]+[)）]/g,"");let X=u&&P.idx!=null&&u.lines[P.idx];x=X?X.t:0,O=X?Math.max(.8,as.default.lineEnd(u,P.idx,M?M.dur:1e9)-X.t):4;let at=u&&(u.ballad||as.default.kindOf(X)==="listen"),it=n||at?3:Math.floor(qa((P.idx||0)*13+5)*3);c.draw(D,P.sub||"",it),h.draw(D,P.sub||"",it)}}z=!!(P&&P.pop),z&&H(P.pop,P.popLabel||"",1)}function H(P,G,X){let at=P+"|"+G+"|"+X;at!==F&&(F=at,K=P,m.draw(P,G),l.uPopDim.value=X,X>=1&&(R=performance.now()))}let k=new rn(60,.6,.5,900);k.layers.set(0),k.layers.enable(3);let rt=null,q=0,J=0,V=0,xt=-1e9,yt=0,j=0,ut=16.7,Pt="",kt=0,st=8,Lt=0,re=!1,Dt=!1,Ht=new N,Jt=new N,Gt=new N,ae=new N,ie=new N,ne=a&&a.cage?new N(a.cage.x,a.cage.y,a.cage.z):new N(0,5,(a?a.front:-20)-8),oe=null,we=new Cn(new yn({map:my(),color:"#ffd27a",transparent:!0,depthWrite:!1,blending:Ce}));we.layers.set(3),we.visible=!1,we.scale.set(2.2,2.2,1),t.add(we);function he(P){oe=P||null,we.visible=!!P,P&&(ae.set(P.x,P.y+1.25,P.z),we.position.copy(ae))}let St=r.length?Array.from({length:6},(P,G)=>r[Math.floor(qa(G*97+11)*r.length)]):[];function ge(P,G,X){let at=a,it=(at.front+at.back)/2,vt=at.back-at.front,qt=at.width,nt=It=>cy(Math.min(1,Math.max(0,It))),Ot=60;if(P==="cageLow"){let It=Lt>.5?1:-1,_t=nt(G/Math.max(3.5,X));Ht.set(ne.x+It*(3.2-_t*1.4),ne.y-.6+_t*.4,ne.z+6.5-_t*1.2),Jt.set(ne.x,ne.y+1.65,ne.z),Ot=40-6*_t}else if(P==="cageOrbit"){let It=Lt>.5?1:-1,_t=It*(.42+G*.09),Zt=7.4;Ht.set(ne.x+Math.sin(_t)*Zt,ne.y+1.4+Math.sin(G*.25)*.35,ne.z+Math.cos(_t)*Zt),Jt.set(ne.x,ne.y+1.55,ne.z),Ot=38}else if(P==="bandLow"){let It=Lt>.5?1:-1,_t=nt(G/Math.max(4,X));Ht.set(It*(8.5-_t*5),at.top+1.35,at.front-.6),Jt.set(-It*3.5,at.top+1.9,ne.z+2.5),Ot=44}else if(P==="crane"){let It=nt(G/3.5);Ht.set(Math.sin(G*.12)*4,at.top+3+(at.truss+6-at.top-3)*It,at.front-1-4*It),Jt.set(0,0,at.front+vt*(.35+.15*It)),Ot=72-8*It}else if(P==="low"){let It=Lt>.5?1:-1;Ht.set(It*(5+G*.4),1.25,at.front+1.2),Jt.set(-It*(2+G*.6),2.4,at.front+Math.min(28,vt*.4)),Ot=74}else if(P==="push"&&St.length){let It=St[Math.floor(Lt*St.length)],_t=nt(G/Math.max(4,X));Ht.set(It.x*.15,at.top+2.6+_t*.5,at.front+.5+3*_t),Jt.set(It.x,It.y+1.2,It.z),Ot=46-18*_t}else{let It=Math.sin(Lt*6.28+G*.16);Ht.set(0,at.top+2.4,at.front+.6),Jt.set(It*qt*.32,2.5+vt*.04,it),Ot=58}if(P==="you"&&oe){ge("pan",G,X),ie.copy(Jt);let It=nt((G-.6)/1.1),_t=nt((G-1.2)/1.8),Zt=Ht.distanceTo(ae);return Jt.lerpVectors(ie,ae,It),Ot=58+(2*Math.atan(3.5/Zt)*180/Math.PI-58)*_t,ze=_t,Ot}return Ot}let ze=0;function I(P,G,X){let at=Math.max(0,G-kt);ze=0;let it=ge(Pt,n?4:at,st);if(n||(Ht.x+=Math.sin(P*.0011)*.05,Ht.y+=Math.sin(P*.0017)*.04+X*.04,Jt.x+=Math.sin(P*7e-4)*.15),k.position.copy(Ht),k.fov=it,k.updateProjectionMatrix(),k.lookAt(Jt),Pt==="you"&&oe&&ze>.05){Gt.copy(ae).project(k);let vt=Gt.z<1&&Math.abs(Gt.x)<1.2&&Math.abs(Gt.y)<1.2;l.uYou.value.set((Gt.x+1)/2,(Gt.y+1)/2,ze,vt?1:0)}else l.uYou.value.w=0}let Te=["cageLow","cageOrbit","bandLow"],Ft=null,de=null,wt=-1;function ht(P,G){let X=P.role==="side"?P.side==="R"?G.R:G.L:G.looks&&G.looks[P.role]||{m:"flow"};return!Dt&&X.m==="chart"&&(P.role==="side"?X=P.side==="L"?{m:"crowd"}:{m:"vj",vj:0}:P.role==="wall"?X={m:"vj",vj:2}:P.role==="riser"?X={m:"vj",vj:0}:X={m:"flow"}),X}function pt(P){if(!P)return"";if(!Dt&&P.type==="chart")return Te[Math.floor(qa(Math.round(P.t0*10)+17)*Te.length)];if(!Dt&&P.cam&&P.cam!=="you"&&P.cam!=="crane"){let G=qa(Math.round(P.t0*10)+29);if(G<.55)return Te[Math.floor(G/.55*Te.length)]}return P.cam||""}function gt(P,G,X){de=P;let at=pt(P);at&&(Pt!==at||kt!==P.t0)&&(Pt=at,kt=P.t0,st=P.t1-P.t0,Lt=qa(Math.round(P.t0*10)+3)),at||(Pt="");let it=ip[P.tr]||0;n&&it&&(it=ip.fade);for(let vt of o){let qt=ht(vt,P);if(qt.m===vt.cur.m&&(qt.vj||0)===(vt.cur.vj||0))continue;vt.from=vt.cur,vt.cur=qt;let nt=vt.mat.uniforms;nt.uModeA.value=np[vt.from.m],nt.uVjA.value=vt.from.vj||0,nt.uModeB.value=np[qt.m],nt.uVjB.value=qt.vj||0,nt.uTrType.value=it,vt.trAt=G,vt.trDur=oy[it],nt.uTr.value=vt.trDur?0:1}}function w(P){Dt=!!P,Ft=null}function v(P,G,X,at){let it=X&&X.t!=null?X.t:P/1e3,vt,qt;at?M&&X?(wt=as.default.at(M,it),vt=M.segs[wt],qt="b"+wt):(vt=as.default.idle(P/1e3),qt="i"+vt.key,wt=-1):(vt=as.default.standby(),qt="standby"),qt!==Ft&&(Ft=qt,gt(vt,P,it));for(let Zt of o){if(!Zt.trDur)continue;let De=(P-Zt.trAt-Zt.delay)/Zt.trDur;Zt.mat.uniforms.uTr.value=Math.min(1,Math.max(0,De)),De>=1&&(Zt.trDur=0)}re=o.some(Zt=>Zt.cur.m==="crowd"||Zt.trDur&&Zt.from.m==="crowd"),re?I(P,M&&X?it:P/1e3,X&&X.hit||0):l.uYou.value.w=0;let nt=u&&u.beat;l.uBeatX.value=nt?(it-nt[1])/(60/nt[0]):-1,l.uBeatP.value=nt?60/nt[0]:.5;let Ot=0,It=null;if(p.length&&M&&X){let Zt=0,De=p.length;for(;Zt<De;){let Ge=Zt+De>>1;p[Ge].t+p[Ge].len<it-.35?Zt=Ge+1:De=Ge}for(let Ge=Zt;Ge<p.length&&Ot<yc;Ge++){let Nn=p[Ge];if(Nn.t>it+l.uSpan.value*1.05)break;l.uNotes.value[Ot++].set(Nn.t-it,ly[Nn.kind]||0,Nn.len,Nn.first?1:0),!It&&Nn.t>it&&(It=Nn)}}l.uNoteN.value=Ot,!z&&It&&y[It.kind]&&H(It.kind==="call"&&It.label?It.label:y[It.kind],"NEXT",.55);let _t=z?1:It?.85:0;l.uPop.value+=(_t-l.uPop.value)*Math.min(1,G*(_t>l.uPop.value?12:5)),!n&&z&&(l.uPop.value=Math.max(l.uPop.value,1+.25*Math.max(0,1-(P-R)/300))),c.u.t.value.x=h.u.t.value.x=M&&X?it-x:99,c.u.t.value.y=h.u.t.value.y=O}let W=new gi,dt=new ue,lt=new N,Mt=s?[160,240,360]:[160,240,360,480,640];function bt(P,G,X,at){if(ut+=((X||16.7)-ut)*.08,!re)return;dt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),W.setFromProjectionMatrix(dt);let it=0;for(let nt of o){if(nt.cur.m!=="crowd"&&!(nt.trDur&&nt.from.m==="crowd"))continue;nt.mesh.getWorldPosition(lt),nt.mesh.geometry.boundingSphere||nt.mesh.geometry.computeBoundingSphere();let Ot=nt.mesh.geometry.boundingSphere.radius*Math.max(nt.mesh.scale.x,nt.mesh.scale.y);if(!W.intersectsSphere({center:lt,radius:Ot}))continue;let It=Math.max(1,P.position.distanceTo(lt));it=Math.max(it,nt.h/(2*It*Math.tan(P.fov*Math.PI/360))*G)}if(it<24)return;let vt=Mt.find(nt=>nt>=it*1.1)||Mt[Mt.length-1];if(vt!==J&&(J=vt,V=at),!rt||vt!==q&&at-V>1e3){q=vt;let nt=Math.round(q*l.uCrowdAsp.value);rt?rt.setSize(nt,q):(rt=new En(nt,q,{minFilter:pn,magFilter:pn,depthBuffer:!0}),l.uCrowd.value=rt.texture)}if(j=ut<18?s?20:30:ut<24?s?15:24:ut<33?12:8,it<140&&(j=Math.min(j,15)),at-xt<1e3/j-2)return;xt=at;let qt=i.getRenderTarget();i.setRenderTarget(rt),i.render(t,k),i.setRenderTarget(qt),yt++}function ot(P){l.uLvl.value=P}let ct=()=>l.uLvl.value;function Tt(){let P=X=>o.filter(at=>at.role===X),G={};for(let X of o)X.role!=="side"&&!(X.role in G)&&(G[X.role]=X.cur.m+(X.cur.m==="vj"?X.cur.vj:""));return{seg:wt,type:de?de.type:"",cam:Pt,chartMode:Dt,side:P("side").map(X=>X.cur.m+(X.cur.m==="vj"?X.cur.vj:"")),roles:G,count:o.length,tr:o.map(X=>+X.mat.uniforms.uTr.value.toFixed(2)),you:l.uYou.value.w>0?+l.uYou.value.z.toFixed(2):0,crowd:{renders:yt,hz:j,res:rt?[rt.width,rt.height]:null},notes:l.uNoteN.value,pop:K,popLvl:+l.uPop.value.toFixed(2),lyric:D,segs:M?M.segs.length:0,board:M?M.segs.map(X=>[+X.t0.toFixed(2),X.type,X.cam]):null}}function U(){rt&&rt.dispose()}return{add:f,finalize:g,setSong:T,setInfo:A,setLine:Z,setSeat:he,setLevel:ot,level:ct,setChartMode:w,update:v,render:bt,state:Tt,dispose:U,MODE_NAME:ay}}function Ya(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}var hy=new Set(Array.from("\u30FC\uFF0D\u2014\u2015\u301C\uFF5E\u2026\u2025\uFF08\uFF09()\u300C\u300D\u300E\u300F\u3010\u3011[]\u3008\u3009<>-~=\uFF1D")),uy=new Set(Array.from("\u3001\u3002\uFF0C\uFF0E,."));function sp(i,t){let e=t?600:1600,n=Math.round(e/i),[s,r]=Ya(e,n),a=new an(s);a.anisotropy=4;let o={tex:{value:a},g:{value:new Ee(1,1,0,0)},n:{value:new Ee(0,0,0,0)},s:{value:new N(e,n,t?1:0)},t:{value:new Ee(99,4,0,0)}};function l(h){let m=h.trim().split(/\s+/).filter(Boolean),d=Array.from(m.join("")),f=d.length;if(t){if(m.length>=2&&m.length<=4&&Math.max(...m.map(b=>Array.from(b).length))<=11)return m.map(b=>Array.from(b));let u=f<=7?1:f<=16?2:f<=27?3:4,y=Math.ceil(f/u),C=[];for(let b=0;b<f;b+=y)C.push(d.slice(b,b+y));return C}if(f<=12||m.length<2&&f<=16)return[d];let g=Math.ceil(f/2),M=0,p=1e9;for(let u=0;u<m.length-1;u++)M+=Array.from(m[u]).length,Math.abs(M-f/2)<p&&(p=Math.abs(M-f/2),g=M);return p>f*.25&&(g=Math.ceil(f/2)),[d.slice(0,g),d.slice(g)]}function c(h,m,d){r.clearRect(0,0,e,n);let f=l(h).slice(0,4),g=f.reduce((C,b)=>C+b.length,0),M=Math.max(1,...f.map(C=>C.length)),p,u,y;if(t?(p=Math.min(n*.8/M,e*.9/(f.length*1.16),e*.42),u=p*1.16,y=n*.06):(p=Math.min(n*.66/f.length/1.1,e*.94/M),u=p*1.1,y=Math.max(n*.04,(n*.8-f.length*u)/2+(u-p)/2)),r.textAlign="center",r.textBaseline="middle",r.font=`800 ${Math.round(p*.86)}px ${Es}`,r.fillStyle="#fff",f.forEach((C,b)=>C.forEach((T,A)=>{let _,x;t?(_=e/2+(f.length-1)/2*u-b*u,x=y+(A+.5)*p):(_=(e-C.length*p)/2+(A+.5)*p,x=y+b*u+p/2),r.save(),r.translate(_,x),t&&hy.has(T)&&r.rotate(Math.PI/2),t&&uy.has(T)&&r.translate(p*.3,-p*.3),r.fillText(T,0,p*.04),r.restore()})),m){let C=Math.round(t?e*.06:n*.11);for(;r.font=`700 ${C}px ${Es}`,!(r.measureText(m).width<=e*.92||C<=14);)C-=2;r.fillStyle="rgba(226,232,240,.92)",r.fillText(m,e/2,t?n*.93:n*.91,e*.94)}o.g.value.set(p,u,y,f.length),o.n.value.set(f[0]?f[0].length:0,f[1]?f[1].length:0,f[2]?f[2].length:0,f[3]?f[3].length:0),o.t.value.z=d,o.t.value.w=g,a.needsUpdate=!0}return{u:o,draw:c}}function dy(){let[e,n]=Ya(1024,256),s=new an(e);function r(a,o){n.clearRect(0,0,1024,256),n.textAlign="center",n.textBaseline="middle";let l=150;for(;n.font=`900 ${l}px ${Es}`,!(n.measureText(a).width<=1024*.94||l<=40);)l-=6;n.lineJoin="round",n.shadowColor="rgba(0,0,0,.9)",n.shadowBlur=18,n.lineWidth=l*.09,n.strokeStyle="rgba(2,3,8,.8)",n.strokeText(a,1024/2,256*.62),n.fillStyle="#fff",n.fillText(a,1024/2,256*.62),o&&(n.font=`800 46px ${Es}`,n.fillStyle="#ffe08a",n.fillText(o,1024/2,256*.15)),n.shadowBlur=0,s.needsUpdate=!0}return{tex:s,draw:r}}function fy(){let[e,n]=Ya(640,200),s=new an(e);s.colorSpace=Le;function r(a,o){n.clearRect(0,0,640,200),n.fillStyle="rgba(255,196,64,.95)";let l=40;n.beginPath(),n.moveTo(l,8),n.arcTo(632,8,632,192,l),n.arcTo(632,192,8,192,l),n.arcTo(8,192,8,8,l),n.arcTo(8,8,632,8,l),n.fill(),n.fillStyle="#1a1200",n.textAlign="center",n.textBaseline="middle",n.font=`900 78px ${Es}`,n.fillText(a||"YOU",640/2,o?200*.38:200/2,640*.9),o&&(n.font=`700 44px ${Es}`,n.fillText(o,640/2,200*.74,640*.9)),s.needsUpdate=!0}return r("YOU",""),{tex:s,draw:r,asp:640/200}}function py(){let[t,e]=Ya(768,128);e.textAlign="center",e.textBaseline="middle";let n=(r,a,o=78)=>{e.font=`${o}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`,e.fillText(r,a*128+128/2,128/2+4)};n("\u{1F4E3}",0),n("\u{1F44F}",1),n("\u{1F44F}",2,64),e.font=`900 30px ${Es}`,e.fillStyle="#fff",e.fillText("2\xB74",256+128/2,128*.86),e.strokeStyle="#fff",e.lineWidth=13,e.lineCap="round",e.lineJoin="round";for(let r of[12,-18])e.beginPath(),e.moveTo(416,128/2+r+14),e.lineTo(448,128/2+r-14),e.lineTo(480,128/2+r+14),e.stroke();e.save(),e.translate(512+128/2,128/2+6),e.rotate(-.5),e.fillStyle="#fff",e.fillRect(-9,-44,18,62),e.fillStyle="#9aa3b2",e.fillRect(-11,18,22,26),e.restore(),e.lineWidth=7,e.beginPath(),e.arc(512+128/2,128*.95,52,Math.PI*1.2,Math.PI*1.8),e.stroke(),n("\u{1F64C}",5);let s=new an(t);return s.colorSpace=Le,s}function my(){let[i,t]=Ya(128,128),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,220,140,.95)"),e.addColorStop(.5,"rgba(255,170,60,.35)"),e.addColorStop(1,"rgba(255,140,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new an(i);return n.colorSpace=Le,n}var gy=`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vW = wp.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    vV = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }`,_y=`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV;
  uniform vec3 uPal[8], uC1, uC2, uC3; uniform float uNCol, uColIdx, uTime, uSwing, uHit, uRaise, uFireK; uniform vec2 uCen;
  uniform vec4 uFrame; uniform float uGAsp, uAsp, uMirror, uModeA, uModeB, uVjA, uVjB, uTr, uTrType, uScreen, uDots, uSeed;
  uniform float uLvl, uReduce;
  uniform sampler2D uCrowd; uniform float uCrowdAsp; uniform vec4 uYou; uniform sampler2D uYouTex; uniform float uYouAsp;
  uniform sampler2D uPopTex; uniform float uPop, uPopDim;
  uniform vec4 uNotes[${yc}]; uniform float uNoteN, uSpan, uBeatX, uBeatP; uniform sampler2D uIcons;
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
    for (int i = 0; i < ${yc}; i++) {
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
    float edge = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
    gl_FragColor = vec4(c * smoothstep(0.0, .012, edge), 1.0);
  }`;function ap(i,t){let e=new be(1,1);return e.translate(0,.5,0),Array.from({length:t},(n,s)=>{let r=new Vt(e,new Me({uniforms:{...i,uS:{value:s}},transparent:!0,depthWrite:!1,blending:Ce,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
        }`}));return r.renderOrder=3,r})}function op(i,t){let e=t>=0&&t<2.4?Math.min(1,t*6)*(1-Math.min(1,Math.max(0,(t-1)/1.3))):0;return i.uFireT.value=t,i.uFireK.value=e,t>=0&&t<2.4}var vy={truss:24,mh:30,up:22,follow:40},xy={truss:.3,mh:.4,up:.24,follow:.32},yy={truss:.55,mh:.6,up:.4},My=new zt("#fff3df"),Sy=new zt("#eef2ff");function lp(i,t,e,{scale:n=1}={}){let s=(u,y,C)=>{let b=new Qe(y,C,u,28,1,!0);return b.translate(0,-u/2,0),b},r=Object.fromEntries(Object.entries(vy).map(([u,y])=>[u,y*n])),a={truss:s(r.truss,.1,2.2*n),mh:s(r.mh,.04,.55*n),up:s(r.up,.05,.9*n),follow:s(r.follow,.12,1.3*n)},o=new be(1,1),l=(u,y,C)=>{let b=new Me({uniforms:{...t,uCol:{value:new zt},uI:{value:.5},uLen:{value:r[u]},uK:{value:xy[u]}},transparent:!0,depthWrite:!1,blending:Ce,side:Xe,vertexShader:`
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
        ${Jn}
        void main() {
          float f = pow(abs(dot(vN, vV)), 1.8);
          float a = uI * uK * f * pow(1.0 - vT, 1.3) * smoothstep(0.0, .03, vT) * mix(.45, 1.0, fogK(vD));
          gl_FragColor = vec4(uCol, a);
        }`}),T=new Vt(a[u],b);if(T.userData={kind:u,i:y,side:y%2?1:-1,ph:y*1.7,col:y%3,...C},i.add(T),u!=="follow"){let A=new Vt(o,new Me({uniforms:{uCol:b.uniforms.uCol,uI:{value:0}},transparent:!0,depthWrite:!1,blending:Ce,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
          varying vec2 vUv; uniform vec3 uCol; uniform float uI;
          void main() {
            float r = length(vUv - .5) * 2.0;
            float core = smoothstep(.42, .28, r), halo = exp(-r * r * 7.0);
            gl_FragColor = vec4(mix(uCol, vec3(1.0), core * .65), (core * .8 + halo * .45) * uI);
          }`}));A.scale.setScalar(yy[u]*Math.sqrt(n)),A.renderOrder=3,i.add(A),T.userData.lens=A}return T},c=[...Array.from({length:e.truss||0},(u,y)=>l("truss",y,{n:e.truss})),...Array.from({length:e.mh||0},(u,y)=>l("mh",y,{n:e.mh})),...Array.from({length:e.up||0},(u,y)=>l("up",y,{n:e.up})),...Array.from({length:e.follow||0},(u,y)=>l("follow",y,{n:e.follow}))];function h(){c.forEach(u=>{u.userData.lens&&u.userData.lens.position.copy(u.position).add(new N(0,u.userData.kind==="truss"?-.3:0,.3))})}function m(u){c.forEach(y=>{let{kind:C,i:b,col:T}=y.userData,A=y.material.uniforms.uCol.value;C==="follow"?A.copy(My):C==="mh"&&b%3!==1?A.copy(Sy):A.set(u[T%u.length])})}let d=new N,f=new Tn,g=new N(0,-1,0),M=new N;function p(u,{floorY:y,follow:C,fk:b=0}){c.forEach(T=>{let{kind:A,side:_,ph:x,i:O,n:D}=T.userData;if(A==="truss"){let F=_*(.15+.25*Math.sin(u.t*.31+x))+Math.sin(u.swing*Math.PI*.5+x)*.06,z=.35+.35*(.5+.5*Math.sin(u.t*.23+x*1.3))+u.raise*.2;d.set(Math.sin(F)*Math.sin(z),-Math.cos(z),Math.cos(F)*Math.sin(z)).normalize(),T.scale.set(1,Math.min(1.4,(T.position.y-y)/-d.y/r.truss),1),T.material.uniforms.uI.value=.55+u.hit*.6+u.raise*.5}else if(A==="mh"){let F=(O-(D-1)/2)/((D-1)/2),z=O%2?1:-1,K=.5+.5*Math.sin(u.t*.45+Math.floor(O/2)*.7),R=z*(.16+.34*K)+F*.12+Math.sin(u.swing*Math.PI+O)*.04,Z=.08+.14*(.5+.5*Math.sin(u.t*.3+x))+u.raise*.45;d.set(Math.sin(R),Math.cos(R)*Math.cos(Z),Math.sin(Z)).normalize(),T.scale.set(1,1,1),T.material.uniforms.uI.value=.35+u.hit*1+u.raise*.45+b*.3}else if(A==="up"){let z=(O-(D-1)/2)/((D-1)/2)*(.32+.18*Math.sin(u.t*.4))+Math.sin(u.swing*Math.PI+O*.4)*.1,K=.12+u.raise*.4+.06*Math.sin(u.t*.5+x);d.set(Math.sin(z),Math.cos(z)*Math.cos(K),Math.sin(K)).normalize(),T.scale.set(1,1,1),T.material.uniforms.uI.value=.45+u.hit*.9+u.raise*.4}else{C(T,u,M),d.subVectors(M,T.position);let F=d.length();d.normalize(),T.scale.set(1,F/r.follow,1),T.material.uniforms.uI.value=.7+u.raise*.3}f.setFromUnitVectors(g,d),T.quaternion.copy(f),T.userData.lens&&(T.userData.lens.material.uniforms.uI.value=T.material.uniforms.uI.value*(.3+.7*Math.max(0,d.z)))})}return{beams:c,placeLenses:h,setColors:m,update:p}}var by=`
  varying vec2 vUv; varying float vD;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,wy=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uC1, uC2; uniform float uTime, uWater, uHit;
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
    float a = core * topFade * botFade * (0.35 + 0.65 * spray) * uWater * 0.82 * mix(0.45, 1.0, fogK(vD));
    vec3 col = mix(mix(uC1, vec3(0.72, 0.92, 1.0), 0.55), vec3(1.0), smoothstep(0.45, 0.95, spray) * 0.7 + uHit * 0.2);
    gl_FragColor = vec4(col, a);
  }`,Ty=`
  varying float vT; varying float vD;
  void main() {
    vT = clamp(-position.y / 140.0, 0.0, 1.0);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,Ay=`
  varying float vT; varying float vD;
  uniform vec3 uCol; uniform float uI;
  ${Jn}
  void main() {
    float a = uI * pow(1.0 - vT, 1.15) * smoothstep(0.0, 0.02, vT) * mix(0.4, 1.0, fogK(vD));
    gl_FragColor = vec4(uCol, a);
  }`;function cp({scene:i,stage:t,U:e,st:n,mainScreen:s,cagePos:r,front:a,trussY:o,zBack:l,venue:c,fxCfg:h={},mobile:m=!1,reduce:d=!1,silhouetteTex:f,glowTex:g}){let M=h||{},p=new Ze;i.add(p);let u=null,y=0;if(M.splitScreen&&s){let{sc:rt,pos:q}=s,J=rt.w/2+.15,V=new on({color:"#0b101d",roughness:.42,metalness:.55,emissive:"#152544",emissiveIntensity:.5}),xt=new qe({color:"#5fd4ff",transparent:!0,opacity:.8,blending:Ce}),yt=j=>{let ut=new Ze,Pt=new Vt(new Ne(J,rt.h+.2,.14),V);ut.add(Pt);let kt=new Vt(new be(.18,rt.h),xt);return kt.position.set(-j*(J/2-.09),0,.09),ut.add(kt),ut.position.set(q.x+j*(J/2),q.y,q.z+.12),t.add(ut),{g:ut,side:j,x0:q.x+j*(J/2),travel:J+1.4}};u={list:[yt(-1),yt(1)],seamMat:xt,doorMat:V}}let C={uWater:{value:0}},b=[],T=0,A=0;if(M.water){let rt=new Me({uniforms:{...e,...C},transparent:!0,depthWrite:!1,blending:Ce,side:Xe,vertexShader:by,fragmentShader:wy}),q=new be(1,1);q.translate(0,.5,0);let J=m?4:6;for(let V=0;V<J;V++){let xt=(V+.5)/J-.5,yt=new Vt(q,rt);yt.position.set(xt*(n.w*.78),n.h,a-.45),yt.scale.set(2.8,12.5,1),yt.visible=!1,p.add(yt),b.push(yt)}}let _=[];if(M.lasers){let rt=m?12:20,q=new Qe(.035,.18,140,6,1,!0);q.translate(0,-70,0);for(let J=0;J<rt;J++){let V=J/(rt-1)*2-1,xt=new Me({uniforms:{...e,uCol:{value:new zt("#38c6ff")},uI:{value:0}},transparent:!0,depthWrite:!1,blending:Ce,side:Xe,vertexShader:Ty,fragmentShader:Ay}),yt=new Vt(q,xt);yt.position.set(V*(n.w*.44),o-.2,r.z+1.5),yt.userData={k:V,i:J,mat:xt},yt.visible=!1,p.add(yt),_.push(yt)}}let x=null,O=!1,D=0,F=null,z=null,K=M.roam||"";if(K==="balloon"){x=new Ze,z=new on({color:"#dbeafe",emissive:"#38c6ff",emissiveIntensity:.7,roughness:.35,metalness:.15,transparent:!0,opacity:.92});let rt=new Vt(new wa(4.2,20,14),z);rt.position.y=6.2,x.add(rt),F=new Cn(new yn({map:g,color:"#5fd4ff",transparent:!0,opacity:.5,blending:Ce,depthWrite:!1})),F.scale.set(14,14,1),F.position.y=6.2,x.add(F);let q=new qe({color:"#cbd5e1"});for(let[xt,yt]of[[-.85,-.85],[.85,-.85],[-.85,.85],[.85,.85]]){let j=new Vt(new Qe(.03,.03,3.2,4),q);j.position.set(xt,2.5,yt),x.add(j)}let J=new Vt(new Ne(2.1,1.1,2.1),new on({color:"#1e293b",emissive:"#1e3a5f",emissiveIntensity:.5,roughness:.5}));J.position.y=.55,x.add(J);let V=new Cn(new yn({map:f,transparent:!0,depthWrite:!1}));V.scale.set(1.25,2.1,1),V.position.set(0,1.55,0),x.add(V),x.visible=!1,i.add(x)}else if(K==="cart"){x=new Ze,z=new on({color:"#172033",emissive:"#38c6ff",emissiveIntensity:.55,roughness:.4,metalness:.5});let rt=new Vt(new Ne(3.6,1.4,2.6),z);rt.position.y=.7,x.add(rt);let q=new Vt(new Ne(3.75,.16,2.75),new qe({color:"#7dd3fc"}));q.position.y=1.42,x.add(q),F=new Cn(new yn({map:g,color:"#5fd4ff",transparent:!0,opacity:.45,blending:Ce,depthWrite:!1})),F.scale.set(8,8,1),F.position.y=2.4,x.add(F);let J=new Cn(new yn({map:f,transparent:!0,depthWrite:!1}));J.scale.set(1.25,2.1,1),J.position.set(0,2.45,0),x.add(J),x.visible=!1,i.add(x)}function R(rt){if(x){if(K==="balloon"){let q=rt*Math.PI*2,J=Math.min(48,c.floor.w*.42),V=Math.min(54,(l-a)*.42),xt=a+V+8;x.position.set(Math.sin(q)*J,22+Math.sin(q*2)*1.8,xt-Math.cos(q)*V)}else if(K==="cart"){let q=rt*Math.PI*2,J=41,V=Math.min(62,(l-a)*.44),xt=a+V+6;x.position.set(Math.sin(q)*J,.05,xt-Math.cos(q)*V),x.rotation.y=q+Math.PI/2}}}function Z(rt){return x?(O=!!rt,O&&R(D),O):!1}let H=new zt;function k(rt,q,J,V){if(u){y+=((q?1:0)-y)*Math.min(1,rt*(d?40:1.8));let j=y<.5?2*y*y:1-Math.pow(-2*y+2,2)/2;u.list.forEach(ut=>{ut.g.position.x=ut.x0+ut.side*ut.travel*j,ut.g.visible=y<.995}),u.seamMat.color.copy(e.uC1.value),u.seamMat.opacity=(1-j)*(.45+.45*(1-V))}let xt=q||V<.98;if(b.length){xt&&e.uFireK.value>.1&&(A=Math.max(A,2.4)),A>0&&(A=Math.max(0,A-rt));let yt=xt&&J?Math.max(e.uFireK.value,A>0?Math.min(1,A*.8):0,J.raise>.65?(J.raise-.55)*1.6:0):0;T+=(yt-T)*Math.min(1,rt*(yt>T?7:2.6)),C.uWater.value=T;let j=T>.02;for(let ut=0;ut<b.length;ut++)b[ut].visible=j}if(_.length){let yt=xt&&J,j=J&&J.t||0,ut=J&&J.hit||0,Pt=J&&J.raise||0,kt=e.uFireK.value,st=yt?Ve.clamp(.16+ut*.34+Pt*.36+kt*.45,0,.95):0;for(let Lt=0;Lt<_.length;Lt++){let re=_[Lt],{k:Dt,mat:Ht}=re.userData;if(re.visible=st>.04,!re.visible)continue;let Jt=d?0:Math.sin(j*.9+Dt*2.2)*.28,Gt=-Math.PI*.68-Math.cos(j*.55+Math.abs(Dt)*1.6)*.16;re.rotation.set(Gt,Dt*.55+Jt,Dt*.38),H.copy(Lt%2?e.uC2.value:e.uC1.value),Ht.uniforms.uCol.value.copy(H),Ht.uniforms.uI.value=st}}if(x){let yt=O&&xt;if(x.visible=yt,yt){d||(D=(D+rt/46)%1),R(D);let j=e.uC1.value;z&&z.emissive.copy(j),F&&F.material.color.copy(j)}}}return{update:k,setRoam:Z,triggerWater(){b.length&&(A=2.4)},isRoam:()=>O&&!!x,roamKind:()=>K,state:()=>({doors:u?+y.toFixed(2):null,water:b.length?+T.toFixed(2):null,lasers:_.length?_.filter(rt=>rt.visible).length:0,roam:O&&x?K:null})}}var Ey=`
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
  }`,Cy=`
  uniform vec3 uC1; uniform float uFireK;
  varying float vAlpha; varying float vD;
  ${Jn}
  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    if (r > 1.0) discard;
    float g = exp(-r * r * 3.8);
    vec3 col = mix(mix(uC1, vec3(0.82, 0.94, 1.0), 0.55), vec3(1.0, 0.55, 0.22), uFireK * 0.65);
    gl_FragColor = vec4(col, g * vAlpha * fogK(vD));
  }`,Ry=`
  varying vec2 vUv; varying float vD;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,Py=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uC1, uC2; uniform float uTime, uHit, uRaise, uFireK, uHouse, uLayer;
  ${Jn}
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
  }`,Iy=`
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
  }`,Ly=`
  uniform vec3 uC1;
  varying float vGlint; varying float vAlpha; varying float vHue;
  void main() {
    if (vAlpha <= 0.01) discard;
    // \u9280\u8272\u91D1\u5C6C\u57FA\u5E95\uFF0B\u90E8\u5206 Ado \u51B7\u85CD\u5F69\u5E36\uFF0C\u7FFB\u8F49\u5230\u53D7\u5149\u89D2\u6642\u9583\u767D\u5149
    vec3 silver = vec3(0.82, 0.90, 1.0);
    vec3 tint = mix(silver, mix(uC1, vec3(0.45, 0.88, 1.0), 0.45), step(0.55, vHue));
    vec3 col = mix(tint * 0.65, vec3(1.0, 1.0, 1.0), 0.35 + vGlint * 0.65);
    gl_FragColor = vec4(col, vAlpha * (0.65 + vGlint * 0.35));
  }`,Dy=`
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
  }`,Ny=`
  varying vec2 vUv; varying float vPhase; varying float vD;
  uniform vec3 uC1; uniform float uTime, uHit, uRaise, uFireK, uHouse;
  ${Jn}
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
  }`;function hp({scene:i,camera:t,U:e,st:n,front:s,trussY:r,zBack:a,venue:o,mobile:l=!1,reduce:c=!1,glowTex:h}){let m=new Ze;i.add(m);let d=o.floor.w,f=Math.min(95,Math.abs(a-s)+18),g=Math.max(16,r+4),M=l?180:380,p=new je,u=new Float32Array(M*3),y=new Float32Array(M*3),C=1337,b=()=>(C=C*16807%2147483647)/2147483647;for(let I=0;I<M;I++)u[I*3]=(b()-.5)*d*1.15,u[I*3+1]=b()*g,u[I*3+2]=s-6+b()*f,y[I*3]=b(),y[I*3+1]=b(),y[I*3+2]=b();p.setAttribute("position",new wn(u,3)),p.setAttribute("aSeed",new wn(y,3));let T={uPR:{value:1},uSpan:{value:[d,g]}},A=new Me({uniforms:{...e,...T},transparent:!0,depthWrite:!1,blending:Ce,vertexShader:Ey,fragmentShader:Cy}),_=new Ms(p,A);_.frustumCulled=!1,m.add(_);let x=[],O=Math.min(d*.95,n.w*1.85),D=Math.min(36,Math.max(20,f*.42)),F=new be(O,D);for(let I=0;I<2;I++){let Te=new Me({uniforms:{...e,uLayer:{value:I}},transparent:!0,depthWrite:!1,blending:Ce,side:Xe,vertexShader:Ry,fragmentShader:Py}),Ft=new Vt(F,Te);Ft.rotation.x=-Math.PI/2,Ft.position.set(0,n.h+.35+I*1.75,s+D*.32-4),Ft.layers.set(2),m.add(Ft),x.push(Ft)}let z=l?140:280,K=new be(1,1),R=new es;R.index=K.index,R.attributes.position=K.attributes.position;let Z=new Float32Array(z*3),H=new Float32Array(z*3),k=new Float32Array(z*4);for(let I=0;I<z;I++){let Te=I%4-1.5;Z[I*3]=Te*(n.w*.24)+(b()-.5)*1.4,Z[I*3+1]=n.h+.3,Z[I*3+2]=s-.3,H[I*3]=Te*3.8+(b()-.5)*14,H[I*3+1]=14+b()*13,H[I*3+2]=9+b()*24,k[I*4]=b()*Math.PI*2,k[I*4+1]=3.2+b()*5.5,k[I*4+2]=b(),k[I*4+3]=b()*.28}R.setAttribute("aOrigin",new Vn(Z,3)),R.setAttribute("aVel",new Vn(H,3)),R.setAttribute("aMisc",new Vn(k,4)),R.instanceCount=z;let rt={uAge:{value:99}},q=new Me({uniforms:{...e,...rt},transparent:!0,depthWrite:!1,side:Xe,vertexShader:Iy,fragmentShader:Ly}),J=new Vt(R,q);J.frustumCulled=!1,J.visible=!1,m.add(J);let V=l?6:8,xt=new be(2,2),yt=new es;yt.index=xt.index,yt.attributes.position=xt.attributes.position,yt.attributes.uv=xt.attributes.uv;let j=new Float32Array(V*3),ut=new Float32Array(V);for(let I=0;I<V;I++){let Te=(I+.5)/V-.5;j[I*3]=Te*(n.w*.88),j[I*3+1]=r-.45,j[I*3+2]=s-1.2,ut[I]=I*1.15}yt.setAttribute("aPos",new Vn(j,3)),yt.setAttribute("aPhase",new Vn(ut,1)),yt.instanceCount=V;let Pt=new Me({uniforms:{...e,uSize:{value:Math.max(2,Math.min(3.6,n.w*.075))}},transparent:!0,depthWrite:!1,blending:Ce,vertexShader:Dy,fragmentShader:Ny}),kt=new Vt(yt,Pt);kt.frustumCulled=!1,kt.renderOrder=4,m.add(kt);let st=new Ze;st.visible=!1,st.layers.set(2);let Lt=new Vt(new Qe(.017,.015,.13,10),new on({color:"#151926",roughness:.55,metalness:.35}));Lt.position.y=.065;let re=new Vt(new Qe(.021,.018,.024,10),new on({color:"#94a3b8",roughness:.3,metalness:.8}));re.position.y=.135;let Dt=new qe({color:"#02b4f5",toneMapped:!1}),Ht=new Vt(new Qe(.019,.018,.22,12),Dt);Ht.position.y=.255;let Jt=new qe({map:h,color:"#02b4f5",transparent:!0,opacity:.52,blending:Ce,depthWrite:!1,side:Xe}),Gt=new Vt(new be(.32,.44),Jt);Gt.position.set(0,.255,-.01),st.add(Lt,re,Ht,Gt),st.traverse(I=>{I.layers.set(2),I.renderOrder=8}),t.add(st),t.parent||i.add(t);let ae=l?1:2,ie=99,ne=0,oe=-99,we=new zt;function he(){_.visible=!c&&ae>=1,p.setDrawRange(0,ae>=2?M:Math.round(M*.55)),x[0].visible=ae>=1,x[1].visible=ae>=2,R.instanceCount=ae>=2?z:Math.round(z*.6)}he();function St(){c||(ie=0,rt.uAge.value=0,J.visible=!0)}function ge(){ne=Math.min(1,ne+.85)}function ze(I,Te,Ft,{house:de,mode:wt,cmp:ht,pr:pt}){T.uPR.value=pt||1,ne=Math.max(0,ne-I*3.4),ie<11?(ie+=I,rt.uAge.value=ie,J.visible=ie<10.6):J.visible=!1;let gt=Te&&de<.92;kt.visible=gt&&!c,ae>=1&&(x[0].visible=gt,x[1].visible=gt&&ae>=2),_.visible=gt&&!c&&ae>=1,gt&&Ft&&(Ft.fire||Ft.raise>.88&&Ft.hit>.72)&&(Ft.t-oe>15||ie>10.5)&&(oe=Ft.t,St());let w=gt&&wt==="seat"&&!ht;if(st.visible=w,w&&Ft){let v=c?0:Math.sin(Ft.swing*Math.PI),W=Ft.hit||0,dt=Ft.raise||0,lt=ne*.11+dt*.04;st.position.set(.24-v*.018,-.34+Math.abs(v)*.038+W*.016+lt,-.52),st.rotation.set(.18-v*.34-ne*.45-dt*.14,-.14,.24-v*.18),we.copy(e.uC1.value),Dt.color.copy(we).lerp(new zt("#ffffff"),.22+W*.25+ne*.3),Jt.color.copy(we),Jt.opacity=.42+W*.24+dt*.16+ne*.28}}return{update:ze,launchConfetti:St,pump:ge,setTier(I){ae=Math.max(0,Math.min(2,I)),he()},state(){return{tier:ae,confetti:J.visible,blinders:kt.visible,penlight:st.visible,haze:x.filter(I=>I.visible).length}}}}var pu=new be(1,1);function mu(i,t){let e=new es;return e.index=pu.index,e.setAttribute("position",pu.getAttribute("position")),e.setAttribute("uv",pu.getAttribute("uv")),e.instanceCount=0,Object.entries(i).forEach(([n,s])=>e.setAttribute(n,new Vn(new Float32Array(t*s),s))),e}var up=`
  uniform vec3 uPal[8];
  uniform float uNCol, uColIdx, uSwing, uJump, uClap, uClapPulse, uStand;
  vec3 palAt(float i) {
    int k = int(mod(i + .5, uNCol));
    vec3 c = uPal[0];
    for (int j = 1; j < 8; j++) if (j == k) c = uPal[j];
    return c;
  }
  float bounce(float ph) { return uJump * abs(sin((uSwing + ph * .12) * 3.14159265)); }
`,dp=`
  attribute vec2 aMeta;
  vec3 billR(vec3 p) { vec3 to = cameraPosition - p; vec2 h = normalize(vec2(to.z, -to.x) + 1e-5); return vec3(h.x, 0.0, h.y); }
  vec3 faceF() { return vec3(sin(aMeta.x), 0.0, cos(aMeta.x)); }
  float headTop() { return aMeta.y * mix(.74, 1.0, uStand); }   // \u5750\u8457\u982D\u9802\u7D04\u662F\u8EAB\u9AD8\u7684 74%
`;function fp(i,{billboard:t=!1,base:e=[.012,.014,.022],lit:n=null}={}){let s=o=>`vec3(${o.map(l=>l.toFixed(3)).join(", ")})`,r=n?`mix(${s(e)}, ${s(n)} * (.75 + .25 * vP.y), uHouse)`:s(e),a=t?`
        vec2 o = vec2(position.x * .62, position.y * .78 + .39) * aSeed.w;
        vec3 b = aBase + vec3(0.0, headTop() - .69 * aSeed.w, 0.0);
        vec3 w = b + billR(b) * o.x + vec3(0.0, o.y, 0.0);`:`
        vec3 w = aBase + vec3(position.x * .62, position.y * .78 + .39, 0.0) * aSeed.w;`;return new Me({uniforms:i,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      varying vec2 vP; varying float vD; varying vec3 vCol;
      ${up}
      ${t?dp:""}
      void main() {
        ${a}
        w.y += bounce(aSeed.x);
        vP = vec2(position.x * .62, position.y * .78 + .39);
        vCol = palAt(uColIdx + aSeed.y);
        vec4 mv = modelViewMatrix * vec4(w, 1.0); vD = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec2 vP; varying float vD; varying vec3 vCol;
      uniform float uRaise, uHit, uBright, uHouse;
      ${Jn}
      float sdE(vec2 p, vec2 r) { return (length(p / r) - 1.0) * min(r.x, r.y); }
      void main() {
        float head = sdE(vP - vec2(0.0, .56), vec2(.105, .13));
        float body = sdE(vP - vec2(0.0, .12), vec2(.27, .2));
        float d = min(head, body);
        if (d > 0.0) discard;
        float rim = smoothstep(-.03, 0.0, d) * smoothstep(.5, .7, vP.y);
        vec3 lit = vCol * rim * (.16 + uRaise * .3 + uHit * .1) * uBright * fogK(vD);
        gl_FragColor = vec4(${r} + lit, 1.0);
      }`})}function pp(i,{billboard:t=!1,near:e=[9,16]}={}){let n=t?`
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
        w.y += uRaise * (.3 + aSeed.z * .25) + uClap * (.1 + open * .02) + bounce(aSeed.x);`;return new Me({uniforms:i,transparent:!0,depthWrite:!1,blending:Ce,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      uniform float uAmp, uRaise, uBright;
      varying vec2 vM; varying vec3 vCol; varying float vA;
      const vec2 SIZE = vec2(.3, .36);
      ${Jn}
      ${up}
      ${t?dp:""}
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
        vA = ${t?"inversesqrt(grow) * 1.3 *":""} mix(.3, 1.0, fogK(d)) * mix(.35, 1.0, smoothstep(${e[0].toFixed(1)}, ${e[1].toFixed(1)}, d)) * (.55 + aSeed.z * .45) * uBright * (1.0 + pow(uClapPulse, 6.0) * uClap * .7);
      }`,fragmentShader:`
      varying vec2 vM; varying vec3 vCol; varying float vA;
      uniform float uRaise, uHit;
      void main() {
        // \u68D2\u5B50\uFF1A\u5F9E\u770B\u53F0\u770B\u904E\u53BB\u53EA\u5269\u4E00\u5C0F\u622A\u767C\u5149\u7684\u68D2\u5B50\uFF0B\u4E00\u5718\u5713\u5713\u7684\u5149
        vec2 q = vec2(abs(vM.x), max(0.0, max(.07 - vM.y, vM.y - .23)));
        float d = length(q);
        float core = smoothstep(.026, .014, d);
        float r = length(vM - vec2(0.0, .16));
        float halo = exp(-r * r * 110.0) * .5 + exp(-d * d * 500.0) * .35;
        float a = (core * .9 + halo) * vA * (.4 + uRaise * .25 + uHit * .2);
        if (a < .004) discard;
        gl_FragColor = vec4(mix(vCol, vec3(1.0), core * .45), a);
      }`})}var mp=["#5d9dfe","#5fd4ff","#f2efe8","#ff4a5a","#ff7ab8","#a374ff","#ffd84a","#4ee08a"],Uy={"1F":"#59647d","2F":"#3f5f9e","3F":"#4b4f93","4F":"#5a4a8c",B1:"#59647d",L2:"#3f5f9e",L3:"#7a5288",L4:"#4b4f93",L5:"#5a4a8c"},gp=new zt("#f59e0b"),os=60,Mc=28,Fy=new N(46,52,78),Oy=new N(0,4,-6);function T1(i,{venue:t,prod:e,seats:n,targets:s,heights:r,screens:a,area:o,screenText:l=null,reduce:c=!1,mobile:h=!1,arrive:m=!0,onPick:d,onZoom:f}={}){let g=e.venues&&e.venues[t.id]||{},M=new Set(g.behind||[]),p=o?o.z0:-t.floor.d/2,u=p>-t.floor.d/2+.5,y=E=>p+E,C=((e.venues||{})[t.id]||{}).partition,b=C!=null?y(C):null,T=o?o.z1:t.floor.d/2,A=T-p,_=b!=null||u,x=Math.max(1,t.shell.walls.x/57),O=!_||x>1,D=O?Fy.clone().multiplyScalar(x>1?x*1.1:1):new N(t.shell.walls.x*.9,A*.42,T-A*.05),F=O?Oy.clone().multiplyScalar(x):new N(0,0,p+A*.45),z=a||e.screens||[],K=(E,L=0)=>new N(E[0],E[1]+L,y(E[2])),R=new pc({antialias:!h,alpha:!0,powerPreference:"high-performance"}),Z=Math.min(devicePixelRatio||1,h?1.5:2);R.setPixelRatio(Z),R.outputColorSpace=Le,R.domElement.setAttribute("aria-hidden","true"),R.domElement.tabIndex=-1,i.prepend(R.domElement);let H=new ra;H.background=new zt("#070a12"),H.fog=new sa("#070a12",90*x,220*x);let k=new rn(50,1,.1,500*x);k.position.copy(D),k.lookAt(F);let rt=new Aa("#a9b8e6","#1a1d2b",1.6);H.add(rt);let q=new mr("#ffffff",1.4);q.position.set(-30,60,40),H.add(q);let J=new mr("#7cc8ff",1.2);J.position.set(0,20,-40),H.add(J);let V=Gy();V.repeat.set(.18,.18);let xt=t.floor,yt=xt.w/2,j=xt.d/2,ut=xt.chamfer||0,Pt=new dr;(xt.shape||[[-yt+ut,-j],[yt-ut,-j],[yt,-j+ut],[yt,j-ut],[yt-ut,j],[-yt+ut,j],[-yt,j-ut],[-yt,-j+ut]]).forEach(([E,L],Q)=>Q?Pt.lineTo(E,-L):Pt.moveTo(E,-L));let kt=new Vt(new ba(Pt),new on({color:"#283047",map:V,roughness:.5,metalness:.2}));kt.rotation.x=-Math.PI/2,H.add(kt);let st=new Vt(new be(t.shell.walls.x*2,t.shell.walls.z*2),new Zn({color:"#0d111c"}));st.rotation.x=-Math.PI/2,st.position.y=-.02,H.add(st);let Lt=t.shell.walls.x,re=t.shell.walls.z,Dt=t.shell.roof,Ht=(E,L)=>Dt.y0+Dt.k*(E*E+L*L),Jt=Math.max(Ht(Lt,re),Ht(0,0),Ht(Lt,0),Ht(0,re))+1;if(Dt.open){let E=[];for(let Q=0;Q<(h?180:320);Q++){let Y=Math.sin(Q*12.9898)*43758.5453,ft=Math.sin(Q*78.233)*43758.5453,mt=(Y-Math.floor(Y))*Math.PI*2,At=.14+(ft-Math.floor(ft))*.42,Qt=210*x;E.push(Math.cos(mt)*Math.cos(At)*Qt,Math.sin(At)*Qt+20,Math.sin(mt)*Math.cos(At)*Qt)}let L=new je;L.setAttribute("position",new Fe(E,3)),H.add(new Ms(L,new hr({color:"#cfdcf5",size:1.4*x,transparent:!0,opacity:.55,fog:!1})))}else{let E=Wy();E.repeat.set(Math.max(6,Math.round(Lt/6)),Math.max(3,Math.round(Jt/8)));let L=new Vt(new Ne(Lt*2,Jt,re*2),new on({color:"#141b2e",map:E,roughness:.85,metalness:.1,side:gn}));L.position.y=Jt/2-.05,H.add(L)}if(!Dt.open){let E=[];for(let mt=-Lt;mt<=Lt+.01;mt+=4)for(let At=-re;At<re;At+=4)E.push(mt,Ht(mt,At),At,mt,Ht(mt,At+4),At+4);for(let mt=-re;mt<=re+.01;mt+=4)for(let At=-Lt;At<Lt;At+=4)E.push(At,Ht(At,mt),mt,At+4,Ht(At+4,mt),mt);let Q=new je;Q.setAttribute("position",new Fe(E,3)),H.add(new ha(Q,new cr({color:"#2a3552",transparent:!0,opacity:.55})));let Y=new be(Lt*2,re*2,24,24);Y.rotateX(Math.PI/2);let ft=Y.attributes.position;for(let mt=0;mt<ft.count;mt++)ft.setY(mt,Ht(ft.getX(mt),ft.getZ(mt))+.3);Y.computeVertexNormals(),H.add(new Vt(Y,new qe({color:"#0a0e18"})))}{let E=new Zn({color:"#121829"}),L=new Zn({color:"#1a2238",transparent:!0,opacity:.45,depthWrite:!1}),Q=t.shell.dropWalls;if(Q)for(let Y of Q.z){if(b!=null&&Y>=b-.5||u&&Y<=p+.5)continue;let ft=Ht(0,Y),mt=new Vt(new Ne(Lt*2,ft-Q.y,.4),L);mt.position.set(0,(ft+Q.y)/2,Y),H.add(mt)}if(u){let Y=Dt.open||!!xt.shape,ft=Y?Math.min(28,Ht(0,p)):Ht(0,p),mt=new Vt(new be(Y?Math.min(Lt*2,e.stage.w):Lt*2,ft),new Zn({color:"#05070c"}));mt.position.set(0,ft/2,p),H.add(mt)}if(b!=null){let Y=Ht(0,b),ft=new Vt(new be(Lt*2,Y),E);ft.rotation.y=Math.PI,ft.position.set(0,Y/2,b),H.add(ft)}}let Gt=new Ke;{let E=new Map;for(let Y of n){if(Y.kind==="floor")continue;let ft=`${Y.block}|${Y.row}|${Y.yaw.toFixed(2)}`;E.has(ft)||E.set(ft,[]),E.get(ft).push(Y)}let L=new lr(new Ne(1,1,1),new Zn({color:"#262d42"}),E.size),Q=0;for(let Y of E.values()){let ft=Y[0].yaw,mt=Math.cos(ft),At=-Math.sin(ft),Qt=1/0,ye=-1/0,Se=0,He=0;for(let ro of Y){let Pu=ro.x*mt+ro.z*At;Qt=Math.min(Qt,Pu),ye=Math.max(ye,Pu),Se+=ro.x,He+=ro.z}let te=Se/Y.length,Ye=He/Y.length,In=te*mt+Ye*At,$n=(Qt+ye)/2,hi=.95,Ei=2.2,Ip=Y[0].y;Gt.position.set(te+mt*($n-In)-Math.sin(ft)*.1,Ip-Ei/2,Ye+At*($n-In)-Math.cos(ft)*.1),Gt.rotation.set(0,ft,0),Gt.scale.set(ye-Qt+.7,Ei,hi),Gt.updateMatrix(),L.setMatrixAt(Q++,Gt.matrix)}H.add(L)}let ae=new Ne(.42,.5,.36);ae.translate(0,.25,.12);let ie=new lr(ae,new Zn({color:"#ffffff"}),n.length),ne=[],oe=ne,we="level";n.forEach((E,L)=>{Gt.position.set(E.x,E.y,E.z),Gt.rotation.set(0,E.yaw,0),Gt.scale.set(1,1,1),Gt.updateMatrix(),ie.setMatrixAt(L,Gt.matrix);let Q=new zt(Uy[E.kind==="floor"?"1F":E.level]||"#556");M.has(E.block)&&Q.multiplyScalar(.45),ne.push(Q),ie.setColorAt(L,Q)}),H.add(ie);let he=new Ze;H.add(he);{let E=new Map;for(let L of n){E.has(L.block)||E.set(L.block,{n:0,x:0,y:0,z:0,floor:L.kind==="floor"});let Q=E.get(L.block);Q.n++,Q.x+=L.x,Q.y=Math.max(Q.y,L.y),Q.z+=L.z}for(let[L,Q]of E){let Y=By(t.names&&t.names[L]||L,Q.floor?2.6:4);Y.position.set(Q.x/Q.n,Q.y+(Q.floor?3:5),Q.z/Q.n),he.add(Y)}}let St=e.stage,ge=new Ze;H.add(ge);let ze=Hy();ze.repeat.set(Math.max(4,Math.round(St.w/4)),Math.max(2,Math.round(St.d/4)));let I=new on({color:"#232a3e",map:ze,roughness:.34,metalness:.45}),Te=new Vt(new Ne(St.w,St.h,St.d),I);Te.position.set(0,St.h/2,y(St.setback+St.d/2)),ge.add(Te);{let E=new on({color:"#10141f",roughness:.65,metalness:.25}),L=new Ne(.95,.36,.55),Q=y(St.setback+St.d-.7),Y=St.w>45?8:6;for(let Qt=0;Qt<Y;Qt++){let ye=(Qt+.5)/Y-.5,Se=new Vt(L,E);Se.position.set(ye*(St.w*.72),St.h+.18,Q),Se.rotation.x=.28,ge.add(Se)}let ft=y(St.setback+Math.min(St.d-2.4,St.riser?(St.riser.z||0)+St.riser.d+2.2:St.d*.55)),mt=Math.min(St.w*.36,14),At=[["guitar",-mt],["drums",-mt*.34],["bass",mt*.34],["keys",mt]];for(let[Qt,ye]of At){let Se=new Cn(new yn({map:Xy(Qt),transparent:!0,depthWrite:!1,opacity:.88}));Se.scale.set(Qt==="drums"?2.1:1.4,1.95,1),Se.position.set(ye,St.h+.98,ft),ge.add(Se)}}let Ft=Kf();Ft.uFog.value=.011,Ft.uCen.value=[0,7];let de=jf(Ft),wt=new Vt(new Ne(St.w,.12,.05),de);wt.position.set(0,St.h-.08,y(St.setback+St.d)+.03),ge.add(wt);let ht={front:y(St.setback+St.d),top:St.h,truss:16,back:T,width:t.floor.w,cage:K(e.cage.at)},pt=rp({renderer:R,scene:H,U:Ft,reduce:c,mobile:h,seats:n,stage:ht}),gt=St.riser;if(gt){let E=St.setback+(gt.z||0),L=new Vt(new Ne(gt.w,gt.h,gt.d),I);L.position.set(0,St.h+gt.h/2,y(E+gt.d/2)),ge.add(L);let Q=new Vt(new be(gt.w,gt.h));pt.add(Q,"riser",{w:gt.w,h:gt.h,x:0,y:St.h+gt.h/2}),Q.position.set(0,St.h+gt.h/2,y(E+gt.d)+.03),ge.add(Q);for(let Y of gt.boxes||[]){let ft=E+(Y.z==null?(gt.d-Y.d)/2:Y.z)+Y.d/2,mt=St.h+gt.h,At=new Vt(new Ne(Y.w,Y.h,Y.d),I);At.position.set(Y.x,mt+Y.h/2,y(ft)),ge.add(At);let Qt=new Vt(new be(Y.w,Y.h));pt.add(Qt,"box",{w:Y.w,h:Y.h,x:Y.x,y:mt+Y.h/2}),Qt.position.set(Y.x,mt+Y.h/2,y(ft+Y.d/2)+.03),ge.add(Qt)}}for(let[E,L,Q,Y]of St.hang||[]){let ft=new Vt(new Ne(Q,Y,1.2),new Zn({color:"#07090f"}));ft.position.set(E,L+Y/2,y(St.setback+1)),ge.add(ft)}let w=e.cage,v=K(w.at),W=new Ze;W.position.copy(v),ge.add(W);let dt=new on({color:"#e2eaf8",metalness:.84,roughness:.22,emissive:"#243454",emissiveIntensity:.65}),lt=new Ra("#5fd4ff",16,95*x,1.35);lt.position.set(v.x,v.y+3.2,v.z+5),H.add(lt);let Mt=Math.min(34,Math.max(18,A*.42)),bt={uVidCol:{value:new zt("#02b4f5")},uVidMix:{value:0},uVidLuma:{value:.6}},ot=new Me({uniforms:{...Ft,...bt},transparent:!0,depthWrite:!1,blending:Ce,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`}),ct=new Vt(new be(St.w*1.45,Mt),ot);ct.rotation.x=-Math.PI/2,ct.position.set(0,.025,y(St.setback+St.d)+Mt/2-1),H.add(ct);{let E=2*(w.w+w.d),L=w.bars,Q=new Qe(w.bar,w.bar,w.h,6);if(w.shape==="round")for(let Y=0;Y<L;Y++){let ft=Y/L*Math.PI*2,mt=new Vt(Q,dt);mt.position.set(Math.cos(ft)*w.w/2,w.h/2,Math.sin(ft)*w.d/2),W.add(mt)}else for(let Y=0;Y<L;Y++){let ft=Y/L*E,mt,At;ft<w.w?(mt=-w.w/2+ft,At=-w.d/2):(ft-=w.w)<w.d?(mt=w.w/2,At=-w.d/2+ft):(ft-=w.d)<w.w?(mt=w.w/2-ft,At=w.d/2):(ft-=w.w,mt=-w.w/2,At=w.d/2-ft);let Qt=new Vt(Q,dt);Qt.position.set(mt,w.h/2,At),W.add(Qt)}if(w.shape==="round")for(let Y of[.04,w.h]){let ft=new Vt(new Qe(w.w/2,w.w/2,.08,32,1,!0),dt);ft.position.y=Y,W.add(ft)}else for(let Y of[.04,w.h])for(let[ft,mt,At,Qt]of[[w.w,.08,0,-w.d/2],[w.w,.08,0,w.d/2],[.08,w.d,-w.w/2,0],[.08,w.d,w.w/2,0]]){let ye=new Vt(new Ne(ft,.08,mt),dt);ye.position.set(At,Y,Qt),W.add(ye)}if(w.roof==="flat"){let Y=new Vt(w.shape==="round"?new Qe(w.w/2,w.w/2,.01,32).toNonIndexed():new be(w.w,w.d),new qe({color:"#101522",transparent:!0,opacity:.6,side:Xe}));Y.rotation.x=-Math.PI/2,Y.position.y=w.h,W.add(Y)}var Tt=_p(),U=Vy(),P=new Cn(new yn({map:Tt,color:"#5fd4ff",transparent:!0,opacity:.55,blending:Ce,depthWrite:!1}));P.scale.set(2.8,3.2,1),P.position.set(0,1.25,-.05),W.add(P);var G=new Cn(new yn({map:U,transparent:!0,depthWrite:!1}));G.scale.set(1.25,2.1,1),G.position.set(0,1.05,0),W.add(G);var X=new qe({color:"#7cc8ff",transparent:!0,opacity:.08,blending:Ce,depthWrite:!1,side:Xe}),at=new Vt(new pa(w.w*.75,12,24,1,!0),X);at.position.set(0,6,0),W.add(at)}let it=null,vt=[],qt=new on({color:"#0b0f1a",roughness:.45,metalness:.65}),nt=new on({color:"#151c2c",roughness:.38,metalness:.78}),Ot=new qe({color:"#28324a"}),It=_p();for(let E of z){let L=K(E.at),Q=(E.yaw||0)*Math.PI/180,Y=Math.sin(Q),ft=Math.cos(Q),mt=new Vt(new Ne(E.w+.5,E.h+.5,.42),qt);mt.position.set(L.x-Y*.25,L.y,L.z-ft*.25),mt.rotation.y=Q,H.add(mt);let At=new Vt(new be(E.w,E.h),E.feed==="penlight"?new qe({map:zy(E.w/E.h,l),toneMapped:!1}):void 0);E.feed!=="penlight"&&pt.add(At,E.role||(E.feed==="cam"?"side":E.w/E.h<.3?"strip":"wall"),{w:E.w,h:E.h,x:L.x,y:L.y}),At.position.copy(L),At.rotation.y=Q,H.add(At),E.feed==="penlight"&&!it&&(it={sc:E,mesh:At,pos:L,art:At.material});let Qt=L.y+E.h/2+.38,ye=new Vt(new Ne(E.w+.6,.32,.52),nt);ye.position.set(L.x-Y*.22,Qt,L.z-ft*.22),ye.rotation.y=Q,H.add(ye);let Se=Math.max(.55,E.w*.34);for(let He of[-1,1]){let te=L.x+ft*(He*Se)-Y*.24,Ye=L.z-Y*(He*Se)-ft*.24;if(Dt.open){let In=L.y+E.h/2;if(In>.4){let $n=L.x+ft*(He*Se)-Y*.56,hi=L.z-Y*(He*Se)-ft*.56,Ei=new Vt(new Ne(.36,In,.36),nt);Ei.position.set($n,In/2,hi),Ei.rotation.y=Q,H.add(Ei)}}else{let $n=Ht(te,Ye)-Qt;if($n>.4){let hi=new Vt(new Qe(.04,.04,$n,5),Ot);hi.position.set(te,Qt+$n/2,Ye),H.add(hi)}}}if(E.w>=3&&E.h>=2.5){let He=new qe({map:It,color:"#3898e8",transparent:!0,opacity:.06,blending:Ce,depthWrite:!1,side:Xe}),te=new Vt(new be(E.w*1.48,E.h*1.42),He);te.position.set(L.x-Y*.52,L.y,L.z-ft*.52),te.rotation.y=Q,te.layers.set(2),H.add(te),vt.push({mat:He,isMain:E.feed==="penlight"})}}let _t=new Ze;_t.visible=!1,H.add(_t);let Zt=y(St.setback+St.d),De=new Zn({color:"#151a26"}),Ge=Math.max(16,...z.filter(E=>Math.abs(E.at[0])-E.w/2<St.w/2+2).map(E=>E.at[1]+E.h/2+1));ht.truss=Ge;let Nn=new Vt(new Ne(St.w+4,.5,.5),De);Nn.position.set(0,Ge+.3,y(St.setback+3)),ge.add(Nn);let wr=h?10:14,Tr=new Vt(new be(1,1),Qf(Ft,wr,[St.w-2,St.h*.8]));Tr.scale.set(St.w-2,St.h*.8,1),Tr.position.set(0,St.h/2,Zt+.04),_t.add(Tr);let Cs=it?it.sc.w:20,Rs=it?it.pos.y+it.sc.h/2:12.6,yi=it?it.pos.z:y(1);it&&(Ft.uCen.value=[it.pos.x,it.pos.y]);let Ar=[[2,1.5,0],[2.8,4,.6],[1.4,.6,.3]],Za=(E,L,Q,Y,ft)=>n.some(mt=>mt.kind!=="floor"&&mt.y<ft&&mt.x>E-.4&&mt.x<L+.4&&mt.z>Q-.4&&mt.z<Y+.4);for(let E of St.panels===!1?[]:[-1,1]){let L=Cs/2+.8;for(let[Q,Y,ft]of Ar){let mt=E*(L+Q/2),At=yi-.4-ft;if(Za(mt-Q/2,mt+Q/2,At-.2,At+.2,Rs+Y))break;let Qt=Dt.open?Rs+Y:Math.min(Rs+Y,Ht(mt,At)-1),ye=new Vt(new be(1,1));pt.add(ye,"panel",{w:Q,h:Qt-St.h,x:mt,y:(St.h+Qt)/2,group:"panels"}),ye.scale.set(Q,Qt-St.h,1),ye.position.set(mt,(St.h+Qt)/2,At),_t.add(ye),L+=Q+.4}}pt.finalize();let Er=ap(Ft,6),Ps=[[-(St.w/2-1.5),1],[St.w/2-1.5,1],[-(St.w/2-6),1],[St.w/2-6,1],[-(Cs/2+1),0],[Cs/2+1,0]];Er.forEach((E,L)=>{let[Q,Y]=Ps[L];E.position.set(Q,St.h+(!Y&&gt&&Math.abs(Q)<gt.w/2+.5?gt.h:0),Y?Zt-1:y(St.setback+1)),E.scale.set(Y?2.2:1.8,Y?10:8,1),E.visible=!1,_t.add(E)});let ls=lp(_t,Ft,h?{truss:6,mh:8,up:6,follow:2}:{truss:12,mh:14,up:10,follow:2},{scale:1.6});ls.beams.forEach(E=>{let{kind:L,i:Q,n:Y}=E.userData,ft=(Q-(Y-1)/2)/Math.max(1,(Y-1)/2);if(L==="truss")E.position.set(ft*(St.w/2),Ge,y(St.setback+3));else if(L==="mh")E.position.set(ft*(St.w/2-2),St.h+.3,y(St.setback+St.d*.35));else if(L==="up")E.position.set(ft*(St.w/2-1),St.h+.1,Zt-.3);else{let mt=Math.min(T-6,re-4),At=(Q?1:-1)*Math.min(30,Lt-8);E.position.set(At,Math.min(20,Ht(At,mt)-2),mt)}}),ls.placeLenses();let Mi=cp({scene:H,stage:ge,U:Ft,st:St,mainScreen:it,cagePos:v,front:Zt,trussY:Ge,zBack:T,venue:t,fxCfg:g.fx,mobile:h,reduce:c,silhouetteTex:U,glowTex:Tt}),Rn=hp({scene:H,camera:k,U:Ft,st:St,front:Zt,trussY:Ge,zBack:T,venue:t,mobile:h,reduce:c,glowTex:Tt}),cs=-99,Is=0,mn=1,Ka=1,Sn=!1,Cr=null,hs=-1,S=0,B=h?1:2,et=null,$=!1;function tt(E){let L=Jf(Ft,E&&E.length?E:["#02b4f5","#f8fafc"]);de.uniforms.uMono.value=new Set(L.map(Q=>Q.toLowerCase())).size<2?1:0,ls.setColors(L)}tt(["#02b4f5","#f8fafc"]);function Rt(E){let L=c?0:E*2,Q=L-Math.floor(L);return{t:E,swing:L,amp:.42,hit:c?0:Math.exp(-Q*3.2),raise:.35,colIdx:Math.floor(L/2),bright:1,clap:0,clapPulse:0,jump:0}}let Wt=new zt("#070a12"),Ct=new zt("#020308"),Nt=new zt("#ff6b2b"),Yt=new zt("#243454"),$t=new zt,Kt={active:!1,c1:new zt("#02b4f5"),c2:new zt("#5fd4ff"),luma:.6};function Xt(E,L,Q){if(!E){Kt.active=!1,bt.uVidMix.value=0;return}Kt.active=!0,Kt.c1.setRGB(E[0],E[1],E[2]),L?Kt.c2.setRGB(L[0],L[1],L[2]):Kt.c2.copy(Kt.c1),Kt.luma=Ve.clamp(Q??.6,0,1),bt.uVidCol.value.copy(Kt.c1),bt.uVidMix.value=1,bt.uVidLuma.value=Kt.luma}function fe(E,L){if(mn+=(Ka-mn)*Math.min(1,L*(c?60:2.5)),rt.intensity=.18+1.42*mn,Ft.uHouse.value=mn,q.intensity=1.4*mn,H.background.copy(Ct).lerp(Wt,mn),H.fog.color.copy(H.background),it){let te=hs<0?1:Math.min(1,(E-hs)/900),Ye=Sn&&!c&&te<1?te<.35?Math.floor(te*26)%2?.85:.12:.35+.65*(te-.35)/.65:.22+.78*(1-mn),In=Sn&&te>=1?Math.max(Ye,1-mn*.78):Ye;it.art.color.setScalar(In),pt.setLevel(In)}if(fs>=0&&wc(E),Sc.visible=!(sn==="over"&&we!=="level"&&!Sn),_t.visible=Rr.visible=Sn||mn<.98,!_t.visible){J.color.set("#7cc8ff"),J.intensity=1.15,lt.color.set("#5fd4ff"),lt.intensity=14,dt.emissive.copy(Yt),dt.emissiveIntensity=.55,X.color.set("#7cc8ff"),X.opacity=.07,P.material.color.set("#5fd4ff"),P.material.opacity=.45,G.position.set(0,1.05,0),G.scale.set(1.25,2.1,1);let te=.055*(.4+.6*pt.level());for(let Ye of vt)Ye.mat.color.set("#3898e8"),Ye.mat.opacity=te;Mi.update(L,Sn,null,mn),Rn.update(L,!1,null,{house:mn,mode:sn,cmp:Je,pr:Z}),et=null,S=0,$&&sn==="seat"&&Ie&&!un&&!Pn&&($=!1,gs()),sn!=="ado"&&(G.visible=!0,P.visible=!0),pt.update(E,L,null,!1);return}let Q=E/1e3,Y=Cr&&Cr(Q)||Rt(Q);et=Y,$f(Ft,Y),pt.update(E,L,Y,Sn),Y.fire&&(cs=Y.t,S=Math.max(S,.95)),S=Math.max(0,S-L*1.9),cs>Y.t+.5&&(cs=-99),Is=Y.t;let ft=Y.t-cs,mt=op(Ft,ft);if(Er.forEach(te=>{te.visible=mt}),Mi.update(L,Sn,Y,mn),Rn.update(L,Sn,Y,{house:mn,mode:sn,cmp:Je,pr:Z}),sn!=="ado"){let te=!Mi.isRoam();G.visible=te,P.visible=te}let At=Ft.uFireK.value,Qt=Y.hit||0,ye=Y.raise||0,Se=Kt.active?.45+Kt.luma*.95:1;$t.copy(Ft.uC1.value),Kt.active&&$t.lerp(Kt.c1,.85),$t.lerp(Nt,At*.78),J.color.copy($t),J.intensity=(1.1+Qt*1.1+ye*.6+At*1.6)*Se,lt.color.copy($t),lt.intensity=(18+Qt*18+ye*10+At*28)*Se,dt.emissive.copy(Yt).lerp($t,.55+Qt*.35+At*.4),dt.emissiveIntensity=(.65+Qt*.55+ye*.25+At*.9)*Se,X.color.copy(Kt.active?Kt.c2:$t),X.opacity=(.08+Qt*.07+ye*.05+At*.1)*Se,P.material.color.copy($t),P.material.opacity=(.5+Qt*.32+ye*.18+At*.3)*Math.min(1.25,Se);let He=pt.level();for(let te of vt)te.mat.color.copy(te.isMain&&Kt.active?Kt.c1:$t),te.mat.opacity=((te.isMain?.24:.28)*He+Qt*.14+ye*.07+At*.12)*Se;if(!c){let te=Math.sin(Y.swing*Math.PI*.5)*(.06+ye*.05),Ye=Qt*.055+(Y.jump||0)*Math.abs(Math.sin(Y.swing*Math.PI))*.14;G.position.set(te,1.05+Ye,0),G.scale.set(1.25*(1+Qt*.025),2.1*(1+Qt*.03),1),P.position.set(te,1.25+Ye,-.05)}ls.update(Y,{floorY:0,fk:At,follow:(te,Ye,In)=>In.set(v.x+Math.sin(Ye.t*.21+te.userData.ph)*2,v.y+1.6,v.z+Math.sin(Ye.t*.17+te.userData.ph)*.8)})}let ke=1280,Ae=new qe({color:0,transparent:!1,opacity:0,blending:Bi,fog:!1}),ve="art",xe=null,Bt=null,tn=0,pe=null,ri=new ue,en=new ue,us=new ue,ai=new ue,oi=new N;function _e(){xe||(xe=document.createElement("div"),xe.className="venue-css3d",xe.setAttribute("aria-hidden","true"),Object.assign(xe.style,{position:"absolute",inset:"0",pointerEvents:"none",overflow:"hidden"}),i.insertBefore(xe,R.domElement))}function nn(E,L={}){if(!it)return;let{sc:Q,mesh:Y}=it;if(Bt&&(Bt.remove(),Bt=null),ve=E,E==="video"&&L.el){_e();let ft=L.el;tn=Math.round(ke*Q.h/Q.w),Object.assign(ft.style,{position:"absolute",left:"0",top:"0",width:ke+"px",height:tn+"px",background:"#000",transformOrigin:"0 0",visibility:"hidden"}),xe.appendChild(ft),Bt=ft,Y.material=Ae,xe.hidden=!1}else xe&&(xe.hidden=!0),E==="lyrics"?(pe||(pe=ky(Q.w/Q.h)),pe.draw(L),Y.material=pe.material):Y.material=it.art}function Un(){let{sc:E,mesh:L}=it,Q=i.clientWidth,Y=i.clientHeight;L.updateMatrixWorld(),k.updateMatrixWorld(),oi.setFromMatrixPosition(k.matrixWorld).applyMatrix4(ai.copy(L.matrixWorld).invert());let ft=oi.z>.05;if(L.material=ft?Ae:it.art,!ft||!Q||!Y){Bt.style.visibility="hidden";return}ri.set(E.w/ke,0,0,-E.w/2,0,-E.h/tn,0,E.h/2,0,0,1,0,0,0,0,1),us.set(Q/2,0,0,Q/2,0,-Y/2,0,Y/2,0,0,1,0,0,0,0,1),en.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse).multiply(L.matrixWorld).multiply(ri).premultiply(us);let mt=en.elements;mt[2]=0,mt[6]=0,mt[10]=1,mt[14]=0,Bt.style.transform="matrix3d("+mt.map(At=>+At.toPrecision(9)).join(",")+")",Bt.style.visibility="visible"}function Oe(E){ve==="lyrics"&&pe&&pe.draw(E)}let Ue=[];n.forEach((E,L)=>{M.has(E.block)||Ue.push(L)});let Fn=h?6e3:Ue.length,Ls=Math.min(Fn,Ue.length),ds=mu({aBase:3,aSeed:4,aMeta:2},Ls),Ds=mu({aBase:3,aSeed:4,aMeta:2},Ls),Sc=new Vt(ds,fp(Ft,{billboard:!0,base:[.03,.035,.05],lit:[.2,.22,.3]})),Rr=new Vt(Ds,pp(Ft,{billboard:!0,near:[1.2,3.5]}));Sc.frustumCulled=Rr.frustumCulled=!1,Rr.renderOrder=2,Rr.visible=!1,H.add(Sc,Rr);let Pr=E=>{let L=Math.imul(E^2654435769,2246822507);return L^=L>>>13,L=Math.imul(L,3266489909),L^=L>>>16,(L>>>0)/4294967296};Ue.sort((E,L)=>Pr(E*7+5)-Pr(L*7+5));let bc=0,fs=-1,vp=7e3;function wc(E){let L=bc;if(fs>=0&&!c&&!Sn){let Q=Math.min(1,(E-fs)/vp);L=Math.round(bc*(1-Math.pow(1-Q,2))),Q>=1&&(fs=-1)}else fs=-1;ds.instanceCount=Ds.instanceCount=L}function Tc(E,L){let Q=ds.attributes.aBase.array,Y=ds.attributes.aSeed.array,ft=ds.attributes.aMeta.array,mt=Ds.attributes.aBase.array,At=Ds.attributes.aSeed.array,Qt=Ds.attributes.aMeta.array,ye=Ue.length-(E?1:0)<=Fn?null:(He=>{let te=n[He];return E&&Math.hypot(te.x-E.x,te.z-E.z)<14||Pr(He)<(Fn-600)/Ue.length}),Se=0;for(let He of Ue){if(Se>=Ls)break;let te=n[He];if(te===E||te===L||ye&&!ye(He))continue;let Ye=r?r[He]:1.65,In=Ye/1.65,$n=Pr(He*3+1),hi=Pr(He*3+2),Ei=te.row+te.num;Q.set([te.x,te.y,te.z],Se*3),Y.set([$n,Ei,hi,In],Se*4),ft.set([te.yaw,Ye],Se*2),mt.set([te.x,te.y,te.z],Se*3),At.set([$n,Ei,hi,.7+hi*.2],Se*4),Qt.set([te.yaw,Ye],Se*2),Se++}bc=Se,wc(performance.now()),[ds,Ds].forEach(He=>["aBase","aSeed","aMeta"].forEach(te=>{He.attributes[te].needsUpdate=!0}))}Tc(null),m&&(fs=performance.now());let li=new Ze,gu=new Vt(new Qe(.25,.25,30,12,1,!0),new qe({color:"#f59e0b",transparent:!0,opacity:.35,blending:Ce,depthWrite:!1}));gu.position.y=15,li.add(gu);let _u=new Vt(new Qe(.9,.9,.06,24),new qe({color:"#f59e0b"}));_u.position.y=.05,li.add(_u),li.visible=!1,H.add(li);let Je=null,Si=new rn(50,1,.1,500),Ir=li.clone(!0);Ir.traverse(E=>{E.material&&(E.material=E.material.clone(),E.material.color.set("#5fd4ff"))}),Ir.traverse(E=>E.layers.set(1)),k.layers.enable(1),k.layers.enable(2),Si.layers.enable(2),H.add(Ir);let Lr=()=>i.clientHeight>i.clientWidth*1.05,_n=new vc(k,R.domElement);_n.target.copy(F),_n.enableDamping=!0,_n.dampingFactor=.08,_n.minDistance=12,_n.maxDistance=170*x,_n.maxPolarAngle=Math.PI/2-.04,_n.update();let sn="over",Ie=null,Ns=-1,Ja=1.55,ps=0,Wi=0,On=os,$a=0,un=null,bi=new N(...s.cage),Ac=v.clone().add(new N(0,1.5,0)),vu=80,Ec=()=>sn==="ado"?Ac.clone():new N(Ie.x,Ie.y+Ja,Ie.z),Xi=()=>sn==="seat"||sn==="ado",ms=()=>sn==="ado"?vu:os,ja=()=>Xi()?+(ms()/On).toFixed(2):1,wi=null,xp=()=>{let E=(Je&&!Lr()?i.clientWidth/2:i.clientWidth)*wi.mm;return Ve.clamp(Ve.radToDeg(2*Math.atan(E/2/wi.dist)),3,ms())},Cc=()=>{wi&&(wi=null,Qa=null)},Qa=null;function Wn(){wi&&Xi()&&(On=xp());let E=k.aspect||1,L=Xi()?On:62;k.fov=Math.min(80,Ve.radToDeg(2*Math.atan(Math.tan(Ve.degToRad(L)/2)/E))),k.updateProjectionMatrix();let Q=ja();f&&Q!==Qa&&(Qa=Q,f(Q,!!wi))}function yp(){return new N(Math.sin(ps)*Math.cos(Wi),Math.sin(Wi),Math.cos(ps)*Math.cos(Wi))}function to(E){let L=E.clone().sub(k.position);ps=Math.atan2(L.x,L.z),Wi=Math.atan2(L.y,Math.hypot(L.x,L.z))}let Mp=E=>Math.atan2(Math.sin(E),Math.cos(E));function eo(){let E=Mp(ps-$a),L=Ve.degToRad(150);ps=$a+Ve.clamp(E,-L,L),Wi=Ve.clamp(Wi,-Ve.degToRad(60),Ve.degToRad(60))}function gs(E=0,L=0,Q=0){let Y=Ec();E&&(Y.y+=E),k.position.copy(Y);let ft=ps+L,mt=Wi+Q;k.lookAt(Y.x+Math.sin(ft)*Math.cos(mt),Y.y+Math.sin(mt),Y.z+Math.cos(ft)*Math.cos(mt))}function Rc(E,L,Q){let Y=k.position.clone(),ft=k.position.clone().add(k.getWorldDirection(new N).multiplyScalar(20));if(c){k.position.copy(E),k.lookAt(L),Q();return}let mt=Y.clone().lerp(E,.5),At=new N(mt.x*.5,Math.max(Y.y,E.y)+Math.min(30,Y.distanceTo(E)*.35),mt.z*.5);un={t0:performance.now(),dur:1200,fromPos:Y,toPos:E,fromLook:ft,toLook:L,ctrl:At,done:Q}}function Sp(E){let L=Math.min(1,(E-un.t0)/un.dur),Q=L<.5?4*L*L*L:1-Math.pow(-2*L+2,3)/2,Y=un.fromPos.clone().lerp(un.ctrl,Q),ft=un.ctrl.clone().lerp(un.toPos,Q);if(k.position.copy(Y.lerp(ft,Q)),k.lookAt(un.fromLook.clone().lerp(un.toLook,Q)),L>=1){let mt=un.done;un=null,mt()}}function no(E){G.visible=E,P.visible=E,at.visible=E}function bp(E={}){Pn=null,sn="ado",_n.enabled=!1,he.visible=!1,li.visible=!!Ie,no(!1),$a=0,On=vu;let L=Ie?new N(Ie.x,Ie.y+1,Ie.z):new N(0,6,T),Q=()=>{k.position.copy(Ac),to(L),eo(),gs(),Wn()};E.fly?Rc(Ac,L,Q):Q()}let Pn=null;function wp(E,L,Q){let Y=E.map(At=>new N(At.at[0],At.at[1]+L,At.at[2])),ft=[0];for(let At=1;At<Y.length;At++)ft.push(ft[At-1]+Y[At].distanceTo(Y[At-1]));let mt=ft[ft.length-1];sn="walk",un=null,_n.enabled=!1,he.visible=!1,li.visible=!0,no(!0),On=os,Wn(),Pn={P:Y,cum:ft,L:mt,t0:performance.now(),speed:Math.max(3,mt/14),done:Q,look:null},yu(Pn.t0)}function xu(E){let{P:L,cum:Q}=Pn,Y=1;for(;Y<L.length-1&&Q[Y]<E;)Y++;let ft=Q[Y]>Q[Y-1]?(E-Q[Y-1])/(Q[Y]-Q[Y-1]):1;return L[Y-1].clone().lerp(L[Y],Ve.clamp(ft,0,1))}function yu(E){let L=Pn,Q;if(c){let Qt=Math.min(L.P.length-1,Math.floor((E-L.t0)/1200));Q=L.cum[Qt]}else Q=Math.min(L.L,(E-L.t0)/1e3*L.speed);let Y=xu(Q),ft=xu(Math.min(L.L,Q+5)).setY(Y.y),mt=Ve.clamp(1-(L.L-Q)/6,0,1),At=ft.distanceTo(Y)<.3?bi.clone():ft.lerp(bi,mt*mt);L.look=L.look?L.look.lerp(At,c?1:.12):At,k.position.copy(Y),k.lookAt(L.look),Q>=L.L&&(!c||E-L.t0>=1200*L.P.length)&&Mu()}function Mu(){let E=Pn&&Pn.done;Pn=null,Pc({fly:!1}),E&&E()}function Pc(E={}){Pn=null,no(!0),sn="seat",_n.enabled=!1,he.visible=!1,li.visible=!1,$a=Ie.yaw;let L=Ec(),Q=()=>{k.position.copy(L),to(bi),eo(),gs(),Wn()};On=os,E.fly?Rc(L,bi,Q):Q()}function Tp(E={}){Pn=null,no(!0),sn="over",he.visible=!0,li.visible=!!Ie,Wn();let L=D.clone(),Q=F.clone();if(Ie){let ft=new N(Ie.x,Ie.y,Ie.z),mt=new N(Ie.x-bi.x,0,Ie.z-bi.z).normalize();L=ft.clone().add(mt.multiplyScalar(22)).add(new N(0,24,0)),Q=ft.clone().lerp(bi,.45)}let Y=()=>{k.position.copy(L),_n.target.copy(Q),_n.enabled=!0,_n.update()};E.fly?(_n.enabled=!1,Rc(L,Q,Y)):Y()}let Su=new zt("#ffffff");function Ap(E){Ns>=0&&ie.setColorAt(Ns,oe[Ns]||ne[Ns]),Ns=E,E>=0&&ie.setColorAt(E,we==="level"?gp:Su),ie.instanceColor.needsUpdate=!0}function Ep(E,L){we=L?E||"custom":"level",L?oe=L.map((Q,Y)=>Q?new zt(Q):ne[Y]):oe=ne;for(let Q=0;Q<n.length;Q++)ie.setColorAt(Q,Q===Ns?we==="level"?gp:Su:oe[Q]);ie.instanceColor.needsUpdate=!0}let ci=R.domElement,Ti=new Map,Ai=null,io=0,bu=os;ci.addEventListener("pointerdown",E=>{if(Pn){Mu();return}if(Ti.set(E.pointerId,{x:E.clientX,y:E.clientY}),Ai={x:E.clientX,y:E.clientY,t:performance.now(),moved:!1},Ti.size===2){let[L,Q]=[...Ti.values()];io=Math.hypot(L.x-Q.x,L.y-Q.y),bu=On}Xi()&&ci.setPointerCapture(E.pointerId)}),ci.addEventListener("pointermove",E=>{let L=Ti.get(E.pointerId);if(!L)return;let Q=E.clientX-L.x,Y=E.clientY-L.y;if(L.x=E.clientX,L.y=E.clientY,Ai&&Math.hypot(E.clientX-Ai.x,E.clientY-Ai.y)>6&&(Ai.moved=!0),!Xi()||un)return;if(Ti.size===2){let[mt,At]=[...Ti.values()],Qt=Math.hypot(mt.x-At.x,mt.y-At.y);io>0&&(Cc(),On=Ve.clamp(bu*io/Qt,Mc,ms()),Wn());return}let ft=Ve.degToRad(k.fov)/(Je&&Lr()?ci.clientHeight/2:ci.clientHeight);ps+=Q*ft,Wi+=Y*ft,eo(),gs()});let wu=E=>{Ti.delete(E.pointerId),Ti.size<2&&(io=0),Ai&&!Ai.moved&&performance.now()-Ai.t<500&&E.type==="pointerup"&&Cp(E),Ti.size||(Ai=null)};ci.addEventListener("pointerup",wu),ci.addEventListener("pointercancel",wu),ci.addEventListener("wheel",E=>{Xi()&&(E.preventDefault(),Cc(),On=Ve.clamp(On*Math.exp(E.deltaY*.0015),Mc,ms()),Wn())},{passive:!1});let Tu=new Ia,Au=new Et;function Cp(E){let L=ci.getBoundingClientRect(),Q=(E.clientX-L.left)/L.width,Y=(E.clientY-L.top)/L.height;if(Je)if(Lr()){if(Y>.5)return;Y*=2}else{if(Q>.5)return;Q*=2}Au.set(Q*2-1,-Y*2+1),Tu.setFromCamera(Au,k);let ft=Tu.intersectObject(ie,!1)[0];ft&&ft.instanceId!=null&&d&&d(n[ft.instanceId])}function Rp(){let E=i.clientWidth,L=i.clientHeight;return Lr()?{a:[0,L/2,E,L/2],b:[0,0,E,L/2]}:{a:[0,0,E/2,L],b:[E/2,0,E/2,L]}}function Pp(){let{a:E,b:L}=Rp();R.setScissorTest(!0),k.aspect=E[2]/E[3],Wn(),R.setViewport(...E),R.setScissor(...E),R.render(H,k),Si.aspect=L[2]/L[3],Si.fov=Ve.radToDeg(2*Math.atan(Math.tan(Ve.degToRad(os)/2)/Si.aspect)),Si.updateProjectionMatrix(),R.setViewport(...L),R.setScissor(...L),R.render(H,Si),R.setScissorTest(!1),R.setViewport(0,0,i.clientWidth,i.clientHeight)}function Eu(){Je&&(Si.position.set(Je.seat.x,Je.seat.y+Ja,Je.seat.z),Si.lookAt(bi))}function Dr(){let E=i.clientWidth,L=i.clientHeight;!E||!L||(R.setSize(E,L,!1),k.aspect=E/L,Wn())}let Cu=new ResizeObserver(Dr);Cu.observe(i),Dr();let Ic=!0,Nr=0,Lc=0,Dc=0,Ur=performance.now(),Ru=new IntersectionObserver(E=>{Ic=E[0].isIntersecting,Ic&&!Nr&&so()});Ru.observe(i);function so(){if(Nr=0,!Ic||document.hidden)return;let E=performance.now();if(fe(E,Math.min(.1,(E-Ur)/1e3)),un)Sp(E);else if(Pn)yu(E);else if(sn==="over")_n.update();else if(sn==="seat"&&Ie&&Sn&&!c&&et){let L=E/1e3,Q=et.hit||0,Y=et.raise||0,ft=Math.sin(L*1.15)*.0022+Math.sin(L*2.7)*9e-4,mt=Math.sin(L*1.75)*.014+Q*.012+(et.jump||0)*Math.abs(Math.sin(et.swing*Math.PI))*.045,At=S>.01?S*S:0,Qt=ft+(At?Math.sin(L*48)*.009*At:0),ye=Math.cos(L*.92)*.0016+Q*.0018*(.5+Y*.5)+(At?Math.cos(L*54)*.008*At:0);gs(mt,Qt,ye),$=!0}if(pt.render(k,i.clientHeight*Z,E-Ur,E),Je){let L=ve==="video"&&it;L&&(it.mesh.material=it.art),xe&&(xe.style.visibility="hidden"),Pp(),L&&(it.mesh.material=Ae)}else xe&&(xe.style.visibility=""),Bt&&Un(),R.render(H,k);if(Dc+=E-Ur,Ur=E,++Lc===60){let L=Dc/Lc;L>22&&Z>1?(Z=Math.max(1,Z-.25),R.setPixelRatio(Z),Dr()):L>24&&B>1?(B=1,Rn.setTier(B)):L>30&&B>0&&(B=0,Rn.setTier(B)),Lc=0,Dc=0}Nr=requestAnimationFrame(so)}return document.addEventListener("visibilitychange",()=>{!document.hidden&&!Nr&&(Ur=performance.now(),so())}),so(),{setSeat(E,L,Q={}){Ie=E,Ja=L,Ft.uStand.value=Q.stand??L>1.3?1:0,Ap(n.indexOf(E)),Tc(E,Je&&Je.seat),pt.setSeat(E),li.position.set(E.x,E.y,E.z),Pc({fly:!!Q.fly})},setEye(E,L=E>1.3){if(Ja=E,Eu(),Ft.uStand.value=L?1:0,sn==="seat"&&Ie&&!un){let Q=yp();k.position.copy(Ec()),to(k.position.clone().add(Q)),gs()}},setMode(E,L={}){E==="seat"&&Ie?Pc(L):E==="over"?Tp(L):E==="ado"&&bp(L)},getState(){return{mode:sn,flying:!!un||!!Pn,crowd:ds.instanceCount,compare:Je&&`${Je.seat.block}-${Je.seat.row}-${Je.seat.num}`,split:Je?Lr()?"v":"h":null,cam2:Je?Si.position.toArray().map(E=>+E.toFixed(2)):null,seat:Ie&&`${Ie.block}-${Ie.row}-${Ie.num}`,camera:k.position.toArray().map(E=>+E.toFixed(2)),fov:+k.fov.toFixed(1),pixelRatio:Z,show:Sn,house:+mn.toFixed(2),fire:Ft.uFireK.value>0,screen:ve,heat:we,venueFx:Mi.state(),immersion:Rn.state(),perf:{tier:B,pixelRatio:Z},videoColor:Kt.active,led:pt.state(),sides:pt.state().side.map(()=>+pt.level().toFixed(2)),dir:k.getWorldDirection(new N).toArray().map(E=>+E.toFixed(2))}},setShow(E,L){E&&!Sn&&(hs=performance.now(),fs=-1,wc(hs)),Sn=!!E,Ka=E?0:1,L!==void 0&&(Cr=L)},setCompare(E){Je=E?{seat:E}:null,Ir.visible=!!E,E&&(Ir.position.set(E.x,E.y,E.z),Eu()),Tc(Ie,E),E||Dr()},snapshot(E=1200){let L=ve==="video"&&it;L&&(it.mesh.material=it.art),Je&&(k.aspect=i.clientWidth/i.clientHeight,Wn()),R.render(H,k);let Q=R.domElement,Y=Math.min(1,E/Q.width),ft=document.createElement("canvas");ft.width=Math.round(Q.width*Y),ft.height=Math.round(Q.height*Y);let mt=ft.getContext("2d");return mt.fillStyle="#020308",mt.fillRect(0,0,ft.width,ft.height),mt.drawImage(Q,0,0,ft.width,ft.height),L&&(it.mesh.material=Ae),ft},zoom(E){return Cc(),Xi()?(On=Ve.clamp(ms()/Math.max(1,E),Mc,ms()),Wn(),ja()):1},zoomMax:()=>+(os/Mc).toFixed(2),lifeSize(E){return wi=E&&E.mm>0&&E.dist>0?{mm:E.mm,dist:E.dist}:null,!wi&&Xi()&&(On=ms()),Qa=null,Wn(),ja()},isLife:()=>!!wi,getZoom:ja,walk(E,L,Q){Ie&&E&&E.length>1&&wp(E,L,Q)},look(E){sn!=="seat"||!Ie||un||(to(E==="screen"&&s.screen?new N(...s.screen):bi),eo(),On=os,gs(),Wn())},setPen:tt,setVideoColor:Xt,setHeat:Ep,setRoam:E=>Mi.setRoam(E),setLedChart:E=>pt.setChartMode(E),setScreen:nn,setScreenText:Oe,setSideText:E=>pt.setLine(E),setSideSong:E=>pt.setSong(E),setSideInfo:E=>pt.setInfo(E),fire(){cs=Is>0?Is:performance.now()/1e3,S=1,Mi.triggerWater(),Rn.launchConfetti()},pump:()=>Rn.pump(),confetti:()=>Rn.launchConfetti(),resize:Dr,dispose(){cancelAnimationFrame(Nr),Cu.disconnect(),Ru.disconnect(),_n.dispose(),R.dispose(),pt.dispose(),ci.remove(),xe&&xe.remove()}}}function Hi(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function By(i,t){let[e,n]=Hi(128,128);n.fillStyle="rgba(5,7,13,.72)",n.beginPath(),n.arc(64,64,56,0,Math.PI*2),n.fill(),n.fillStyle="#f8fafc";let s=i.length>1?50:64;n.font=`700 ${s}px system-ui, sans-serif`;let r=n.measureText(i).width;r>104&&(s=Math.floor(s*104/r),n.font=`700 ${s}px system-ui, sans-serif`),n.textAlign="center",n.textBaseline="middle",n.fillText(i,64,68);let a=new an(e);a.colorSpace=Le;let o=new Cn(new yn({map:a,depthTest:!1,transparent:!0}));return o.scale.set(t,t,1),o.renderOrder=10,o}function zy(i,t=null){let n=Math.round(1024/i),[s,r]=Hi(1024,n),a=r.createLinearGradient(0,0,0,n);a.addColorStop(0,"#04060c"),a.addColorStop(1,"#0b1830"),r.fillStyle=a,r.fillRect(0,0,1024,n);let o=7,l=()=>(o=o*16807%2147483647)/2147483647;r.globalCompositeOperation="lighter";for(let d=0;d<240;d++){let f=l()*1024,g=n*(.45+l()*.6),M=4+l()*l()*26,p=mp[Math.floor(l()*mp.length)],u=r.createRadialGradient(f,g,0,f,g,M);u.addColorStop(0,p),u.addColorStop(1,"transparent"),r.globalAlpha=.35+l()*.5,r.fillStyle=u,r.beginPath(),r.arc(f,g,M,0,Math.PI*2),r.fill()}r.globalAlpha=1;let c=r.createLinearGradient(0,n*.3,0,n*.5);c.addColorStop(0,"transparent"),c.addColorStop(.5,t?"rgba(244,114,182,.55)":"rgba(2,180,245,.55)"),c.addColorStop(1,"transparent"),r.fillStyle=c,r.fillRect(0,n*.3,1024,n*.2),r.globalCompositeOperation="source-over",r.fillStyle="#f8fafc",r.textAlign="center",r.textBaseline="middle",r.font=`800 ${Math.round(n*.14)}px system-ui, sans-serif`,r.fillText("Ado",1024/2,n*.36);let h='"Hiragino Sans", "PingFang TC", "Noto Sans CJK TC", system-ui, sans-serif';if(t){r.font=`700 ${Math.round(n*.06)}px ${h}`,r.fillStyle="#fbcfe8",r.fillText(t.title,1024/2,n*.48),r.font=`500 ${Math.round(n*.036)}px ${h}`,r.fillStyle="rgba(248,250,252,.72)",r.fillText(t.sub,1024/2,n*.56),r.strokeStyle="rgba(251,207,232,.55)",r.lineWidth=Math.max(3,n*.008);let d=n*.06,f=n*.12;for(let[g,M,p,u]of[[d,d,1,1],[1024-d,d,-1,1],[d,n-d,1,-1],[1024-d,n-d,-1,-1]])r.beginPath(),r.moveTo(g,M+u*f),r.lineTo(g,M),r.lineTo(g+p*f,M),r.stroke()}else r.font=`600 ${Math.round(n*.05)}px system-ui, sans-serif`,r.fillStyle="rgba(248,250,252,.8)",r.fillText("UTATTEMITA TOUR 2027",1024/2,n*.47);let m=new an(s);return m.colorSpace=Le,m.anisotropy=4,m}function ky(i){let e=Math.round(1024/i),[n,s]=Hi(1024,e),r=new an(n);r.colorSpace=Le,r.anisotropy=4;let a=new qe({map:r,toneMapped:!1,fog:!1});function o({line:l="",cue:c="",pen:h=[]}={}){let m=h&&h.length?h:["#02b4f5","#f8fafc"];s.globalCompositeOperation="source-over",s.fillStyle="#04060c",s.fillRect(0,0,1024,e),m.slice(0,4).forEach((f,g,M)=>{let p=1024*(g+.5)/M.length,u=s.createRadialGradient(p,e*1.05,0,p,e*1.05,e*.9);u.addColorStop(0,f),u.addColorStop(1,"transparent"),s.globalAlpha=.55,s.fillStyle=u,s.fillRect(0,0,1024,e)}),s.globalAlpha=1,s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(248,250,252,.55)",s.font=`700 ${Math.round(e*.06)}px system-ui, sans-serif`,s.fillText("Ado",1024/2,e*.12),c&&(s.font=`800 ${Math.round(e*.08)}px system-ui, sans-serif`,s.fillStyle=m[0],s.fillText(c,1024/2,e*.32)),s.fillStyle="#f8fafc";let d=Math.round(e*.11);for(s.font=`700 ${d}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;d>24&&s.measureText(l).width>1024*.9;)d-=4,s.font=`700 ${d}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;s.fillText(l,1024/2,e*.55),r.needsUpdate=!0}return{material:a,draw:o}}function Vy(){let[i,t]=Hi(256,432);qy(t,128,20,400,"#020308");let e=new an(i);return e.colorSpace=Le,e}function _p(){let[i,t]=Hi(128,128),e=t.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new an(i);return n.colorSpace=Le,n}function Gy(){let[i,t]=Hi(256,256);t.fillStyle="#b8c2d8",t.fillRect(0,0,256,256),t.fillStyle="rgba(0,0,0,.08)";for(let n=0;n<420;n++){let s=(Math.sin(n*12.9898)*43758.5453%1+1)%1*256,r=(Math.sin(n*78.233)*43758.5453%1+1)%1*256;t.fillRect(s,r,2,2)}t.strokeStyle="rgba(10,14,26,.28)",t.lineWidth=2;for(let n=0;n<256;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();let e=new an(i);return e.wrapS=e.wrapT=$i,e.colorSpace=Le,e.anisotropy=4,e}function Hy(){let[i,t]=Hi(256,256);t.fillStyle="#b2bdd4",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=32)t.fillStyle=n/32%2?"rgba(255,255,255,.04)":"rgba(0,0,0,.05)",t.fillRect(0,n,256,32);t.strokeStyle="rgba(6,8,16,.45)",t.lineWidth=2;for(let n=0;n<256;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();let e=new an(i);return e.wrapS=e.wrapT=$i,e.colorSpace=Le,e.anisotropy=4,e}function Wy(){let[i,t]=Hi(128,128);t.fillStyle="#b8c2d8",t.fillRect(0,0,128,128),t.fillStyle="rgba(0,0,0,.16)";for(let n=0;n<128;n+=16)t.fillRect(n,0,3,128);t.fillStyle="rgba(255,255,255,.05)",t.fillRect(0,62,128,3);let e=new an(i);return e.wrapS=e.wrapT=$i,e.colorSpace=Le,e}function Xy(i){let[t,e]=Hi(160,180),n=e.createRadialGradient(80,110,8,80,110,74);if(n.addColorStop(0,"rgba(110,180,255,.28)"),n.addColorStop(1,"rgba(110,180,255,0)"),e.fillStyle=n,e.fillRect(0,0,160,180),e.fillStyle="#060912",e.strokeStyle="#060912",e.lineCap="round",i==="drums")e.beginPath(),e.arc(80,140,26,0,Math.PI*2),e.fill(),e.fillRect(42,118,22,44),e.fillRect(96,118,22,44),e.lineWidth=5,e.beginPath(),e.moveTo(32,92),e.lineTo(54,96),e.moveTo(106,94),e.lineTo(128,90),e.stroke(),e.beginPath(),e.arc(80,78,11,0,Math.PI*2),e.fill(),e.fillRect(66,92,28,30);else if(i==="keys")e.beginPath(),e.arc(80,56,11,0,Math.PI*2),e.fill(),e.fillRect(66,70,28,52),e.fillRect(36,106,88,12),e.lineWidth=6,e.beginPath(),e.moveTo(46,118),e.lineTo(66,168),e.moveTo(114,118),e.lineTo(94,168),e.stroke();else{e.beginPath(),e.arc(80,48,11,0,Math.PI*2),e.fill(),e.fillRect(67,62,26,54),e.lineWidth=9,e.beginPath(),e.moveTo(73,116),e.lineTo(66,168),e.moveTo(87,116),e.lineTo(96,168),e.stroke(),e.lineWidth=6;let r=i==="guitar"?1:-1;e.beginPath(),e.moveTo(80-r*18,98),e.lineTo(80+r*34,72),e.stroke()}let s=new an(t);return s.colorSpace=Le,s}function qy(i,t,e,n,s){let r=n/100;i.fillStyle=s,i.beginPath(),i.ellipse(t,e+9*r,6.5*r,8*r,0,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(t-7*r,e+8*r),i.quadraticCurveTo(t-10*r,e+26*r,t-8*r,e+30*r),i.lineTo(t+8*r,e+30*r),i.quadraticCurveTo(t+10*r,e+26*r,t+7*r,e+8*r),i.fill(),i.beginPath(),i.moveTo(t-12*r,e+22*r),i.lineTo(t+12*r,e+22*r),i.lineTo(t+9*r,e+52*r),i.lineTo(t+19*r,e+98*r),i.lineTo(t-19*r,e+98*r),i.lineTo(t-9*r,e+52*r),i.closePath(),i.fill(),i.lineWidth=5*r,i.lineCap="round",i.strokeStyle=s,i.beginPath(),i.moveTo(t-11*r,e+24*r),i.lineTo(t-15*r,e+42*r),i.lineTo(t-13*r,e+58*r),i.stroke(),i.beginPath(),i.moveTo(t+11*r,e+24*r),i.lineTo(t+15*r,e+34*r),i.lineTo(t+7*r,e+15*r),i.stroke(),i.lineWidth=3*r,i.beginPath(),i.moveTo(t+7*r,e+15*r),i.lineTo(t+4*r,e+11*r),i.stroke()}export{T1 as createVenue3D};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
