var t1=Object.create;var Np=Object.defineProperty;var e1=Object.getOwnPropertyDescriptor;var n1=Object.getOwnPropertyNames;var i1=Object.getPrototypeOf,s1=Object.prototype.hasOwnProperty;var Fp=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var r1=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of n1(t))!s1.call(i,s)&&s!==e&&Np(i,s,{get:()=>t[s],enumerable:!(n=e1(t,s))||n.enumerable});return i};var Up=(i,t,e)=>(e=i!=null?t1(i1(i)):{},r1(t||!i||!i.__esModule?Np(e,"default",{value:i,enumerable:!0}):e,i));var Ym=Fp((Xm,ah)=>{(function(i,t){typeof ah=="object"&&ah.exports?ah.exports=t():i.ADO_LIGHTING=t()})(typeof globalThis<"u"?globalThis:Xm,function(){"use strict";var i=["truss","mh","up","back","boom","follow","cageCone"],t={standby:{lv:[0,0,0,.1,0,0,.22],preset:"standby",spread:.9,gobo:0,spin:0,speed:.15,color:"primary",laser:0,blind:0,phaser:0,prism:0,bar:0},idle:{lv:[.34,.42,.2,.6,.2,.15,.42],preset:"xcross",spread:.85,gobo:.3,spin:.2,speed:.5,color:"whiteAccent",laser:.5,blind:0,phaser:.35,prism:.25,bar:2},intro:{lv:[.42,.56,.32,.86,.24,.12,.54],preset:"apex",spread:.66,gobo:.28,spin:.22,speed:.44,color:"whiteAccent",laser:.36,blind:0,phaser:.48,prism:.15,bar:2},calm:{lv:[.3,0,0,.55,.04,0,.44],preset:"wave",spread:1.3,gobo:.5,spin:.1,speed:.28,color:"primary",laser:0,blind:0,phaser:0,prism:0,bar:0},lyric:{lv:[.54,.22,.08,.78,.18,.14,.52],preset:"curtain",spread:.88,gobo:.24,spin:.2,speed:.42,color:"whiteAccent",laser:0,blind:0,phaser:.34,prism:0,bar:1},build:{lv:[.56,.54,.24,.88,.24,.1,.58],preset:"apex",spread:.58,gobo:.22,spin:.45,speed:.64,color:"primary",laser:.18,blind:0,phaser:.76,prism:.22,bar:2},chart:{lv:[.66,.82,.62,.74,.56,.22,.5],preset:"chase",spread:.62,gobo:.2,spin:.65,speed:.84,color:"splitLR",laser:.68,blind:0,phaser:.86,prism:.36,bar:1},gap:{lv:[.42,.8,.42,.72,.58,.24,.46],preset:"xcross",spread:.58,gobo:.35,spin:.72,speed:.74,color:"dual",laser:.78,blind:0,phaser:.65,prism:.78,bar:2},sing:{lv:[.82,.78,.56,.88,.58,.42,.6],preset:"fanout",spread:1,gobo:.32,spin:.4,speed:.58,color:"whiteAccent",laser:.55,blind:.52,phaser:.56,prism:.38,bar:2},climax:{lv:[1,1,.9,1,.95,.6,.75],preset:"ballyhoo",spread:.85,gobo:.35,spin:1.2,speed:1.25,color:"dual",laser:1,blind:.72,phaser:.88,prism:.86,bar:3},outro:{lv:[.42,.12,.05,.6,.1,.2,.42],preset:"wave",spread:1.35,gobo:.4,spin:.12,speed:.3,color:"whiteAccent",laser:0,blind:.4,phaser:.2,prism:.15,bar:0},balladLift:{lv:[.55,.1,0,.9,.1,.1,.62],preset:"wave",spread:1.35,gobo:.5,spin:.12,speed:.35,color:"whiteAccent",laser:0,blind:0,phaser:0,prism:0,bar:0}},e=[{lv:[.58,.72,.42,.88,.48,.25,.56],preset:"xcross",spread:.72,gobo:.36,spin:.45,speed:.62,color:"dual",laser:.72,blind:0,phaser:.65,prism:.35,bar:2},{lv:[.78,.72,.52,.92,.52,.4,.62],preset:"fanout",spread:1,gobo:.32,spin:.35,speed:.55,color:"whiteAccent",laser:.52,blind:.52,phaser:.45,prism:.2,bar:2},{lv:[.46,.38,.68,.95,.34,.2,.6],preset:"razor",spread:.44,gobo:.2,spin:.28,speed:.52,color:"primary",laser:.4,blind:0,phaser:.78,prism:.15,bar:1,sparse:.55},{lv:[.64,.82,.48,.84,.62,.32,.54],preset:"lattice",spread:.56,gobo:.32,spin:.78,speed:.76,color:"splitLR",laser:.86,blind:.24,phaser:.82,prism:.82,bar:3}],n={anobando:[{t0:0,cue:"intro",lv:[.68,.56,.48,.94,.22,.12,.58],preset:"apex",spread:.48,gobo:.12,spin:.2,speed:.45,color:"whiteAccent",c1:"#ff1624",c2:"#f0f7ff",laser:.45,laserCol:"#eef6ff",blind:.18,phaser:.5,prism:0,bar:2},{t0:9.5,cue:"blackout",lv:[0,0,0,.08,0,0,.12],preset:"standby",spread:.4,gobo:0,spin:0,speed:.1,color:"primary",c1:"#c8101c",c2:"#f0f7ff",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:4},{t0:13.8,cue:"lyric",lv:[.22,.62,.46,.72,.14,.16,.42],preset:"razor",spread:.36,gobo:.08,spin:.18,speed:.58,color:"dual",c1:"#ff1624",c2:"#cbe8ff",laser:0,blind:0,sparse:.78,phaser:.72,prism:0,bar:1},{t0:35.2,cue:"build",lv:[.5,.58,.76,.92,.26,.14,.62],preset:"apex",spread:.46,gobo:.15,spin:.45,speed:.72,color:"dual",c1:"#ff1810",c2:"#ff8c2e",laser:0,blind:.28,phaser:.85,prism:.2,bar:2},{t0:41.5,cue:"blackout",lv:[0,0,0,.06,0,0,.08],preset:"standby",spread:.38,gobo:0,spin:0,speed:.1,color:"primary",c1:"#ff1420",c2:"#f0f7ff",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:4},{t0:43.2,cue:"climax",lv:[.84,.92,.74,.98,.82,.32,.66],preset:"lattice",spread:.42,gobo:.18,spin:.65,speed:.92,color:"whiteAccent",c1:"#ff1224",c2:"#f2f8ff",laser:.96,laserCol:"#dceeff",blind:.36,flash:1,strobe:"bar",phaser:.82,prism:.45,bar:2},{t0:57.5,cue:"climax",lv:[.92,.96,.82,1,.88,.36,.72],preset:"lattice",spread:.46,gobo:.22,spin:.85,speed:1.05,color:"dual",c1:"#ff1428",c2:"#ff3ca6",laser:1,laserCol:"#e8f2ff",blind:.56,flash:1,strobe:"bar",phaser:.88,prism:.72,bar:3},{t0:64.8,cue:"gap",lv:[.68,.82,.64,.96,.58,.26,.64],preset:"xcross",spread:.56,gobo:.24,spin:.6,speed:.82,color:"dual",c1:"#ff2414",c2:"#ffbe6b",laser:.62,laserCol:"#ff3b2e",blind:.52,phaser:.65,prism:.55,bar:2},{t0:74.6,cue:"lyric",lv:[.46,.58,.38,.78,.28,.24,.48],preset:"razor",spread:.42,gobo:.14,spin:.28,speed:.62,color:"splitLR",c1:"#ff1428",c2:"#7ec8ff",laser:.18,laserCol:"#b8e2ff",blind:0,sparse:.62,phaser:.64,prism:0,bar:1},{t0:89.5,cue:"build",lv:[.62,.72,.58,.92,.42,.2,.6],preset:"apex",spread:.44,gobo:.15,spin:.5,speed:.78,color:"whiteAccent",c1:"#ff1630",c2:"#ffffff",laser:.35,laserCol:"#ffffff",blind:.32,phaser:.86,prism:.25,bar:2},{t0:94.1,cue:"climax",lv:[.88,.94,.78,.98,.8,.32,.68],preset:"lattice",spread:.44,gobo:.2,spin:.72,speed:.95,color:"whiteAccent",c1:"#1ee848",c2:"#ecfff2",laser:1,laserCol:"#2eff5c",blind:.24,flash:1,strobe:"bar",phaser:.84,prism:.62,bar:2},{t0:113.5,cue:"sing",lv:[.76,.8,.58,.92,.54,.3,.62],preset:"fanout",spread:.62,gobo:.25,spin:.42,speed:.68,color:"whiteAccent",c1:"#f59d2a",c2:"#fff0c8",laser:.58,laserCol:"#ffcf66",blind:.48,phaser:.45,prism:.35,bar:2},{t0:118.5,cue:"gap",lv:[.64,.72,.52,.86,.46,.28,.58],preset:"xcross",spread:.52,gobo:.22,spin:.48,speed:.62,color:"whiteAccent",c1:"#18d4e8",c2:"#cff8ff",laser:.52,laserCol:"#48f0ff",blind:.14,phaser:.52,prism:.4,bar:1},{t0:124.2,cue:"gap",lv:[.26,.64,.42,.7,.32,.72,.45],preset:"razor",spread:.38,gobo:.12,spin:.55,speed:.66,color:"dual",c1:"#d81228",c2:"#ff48a0",laser:.28,laserCol:"#ff5cb0",blind:0,sparse:.55,phaser:.68,prism:.92,bar:1,solo:-1},{t0:130.5,cue:"chart",lv:[.72,.86,.66,.94,.64,.66,.62],preset:"fanout",spread:.5,gobo:.2,spin:.82,speed:.88,color:"whiteAccent",c1:"#ff2e84",c2:"#fff2f8",laser:.68,laserCol:"#ff74b8",blind:.34,flash:1,phaser:.76,prism:.88,bar:2,solo:-1},{t0:136.5,cue:"calm",lv:[.46,.34,.22,.96,.16,.2,.66],preset:"curtain",spread:.66,gobo:.18,spin:.12,speed:.3,color:"whiteAccent",c1:"#7d9fe0",c2:"#eef4ff",laser:0,blind:0,flash:1,phaser:0,prism:0,bar:0},{t0:150.5,cue:"build",lv:[.14,.2,.16,.82,.06,.12,.52],preset:"apex",spread:.42,gobo:.08,spin:.1,speed:.22,color:"whiteAccent",c1:"#a8c0f0",c2:"#ffffff",laser:0,blind:0,phaser:.25,prism:0,bar:4},{t0:154.8,cue:"chart",lv:[.48,.68,.52,.94,.38,.22,.58],preset:"razor",spread:.4,gobo:.1,spin:.45,speed:.72,color:"whiteAccent",c1:"#c8dcff",c2:"#ffffff",laser:.32,laserCol:"#e6f2ff",blind:.2,flash:1,strobe:"beat",sparse:.45,phaser:.8,prism:.25,bar:3},{t0:160.2,cue:"build",lv:[.76,.84,.74,.96,.62,.28,.66],preset:"apex",spread:.46,gobo:.18,spin:.65,speed:.9,color:"whiteAccent",c1:"#ff1424",c2:"#ffffff",laser:.58,laserCol:"#ffd8e0",blind:.48,flash:1,phaser:.9,prism:.5,bar:2},{t0:164.7,cue:"climax",lv:[.96,1,.88,1,.94,.44,.76],preset:"lattice",spread:.44,gobo:.22,spin:.95,speed:1.15,color:"dual",c1:"#ff1224",c2:"#ff3098",laser:1,laserCol:"#dceeff",blind:.68,flash:1,strobe:"bar",phaser:.92,prism:.85,bar:2},{t0:178,cue:"climax",lv:[1,1,.96,1,1,.55,.84],preset:"ballyhoo",spread:.54,gobo:.28,spin:1.25,speed:1.32,color:"whiteAccent",c1:"#ff1c68",c2:"#ffffff",laser:1,laserCol:"#f2f8ff",blind:.92,flash:1,strobe:"half",phaser:1,prism:.95,bar:3},{t0:185.5,cue:"blackout",lv:[.1,.14,.12,.22,.08,0,.2],preset:"standby",spread:.4,gobo:0,spin:.1,speed:.2,color:"primary",c1:"#d0101c",c2:"#ff7040",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:4},{t0:187.2,cue:"outro",lv:[.84,.9,.82,.98,.74,.34,.68],preset:"xcross",spread:.48,gobo:.2,spin:.75,speed:.96,color:"dual",c1:"#ff1418",c2:"#ff8c38",laser:.72,laserCol:"#ff3828",blind:.62,flash:1,strobe:"bar",phaser:.78,prism:.45,bar:2},{t0:206.2,cue:"blackout",lv:[0,0,0,0,0,0,0],preset:"standby",spread:.4,gobo:0,spin:0,speed:0,color:"primary",c1:"#ff1418",c2:"#ffffff",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:0}]};function s(f,p){for(var v=f[0],m=1;m<f.length&&p>=f[m].t0;m++)v=f[m];return v}var r=[{preset:"curtain",spread:.88,phaser:.26,sparse:0},{preset:"razor",spread:.52,phaser:.56,sparse:.5},{preset:"wave",spread:1.02,phaser:.32,sparse:0},{preset:"apex",spread:.68,phaser:.44,sparse:0}],o=.06,a=.55,l=.34,c=function(f,p,v){return f<p?p:f>v?v:f},u=function(f,p){return f<=0?1:1-Math.exp(-p/f)};function h(f,p){var v=p&&p.type||"idle";if(v==="standby")return"standby";if(f&&f.ballad)return v==="sing"||v==="climax"||f.climax?"balladLift":"calm";if(f&&f.climax)return"climax";if(v==="lyric"||v==="calm"||v==="gap"||v==="intro"){var m=p.next&&f?p.next.t0-f.t:1/0,g=f&&f.beatP?8*f.beatP:3;if(v!=="calm"&&m>0&&m<=g&&(p.next.type==="sing"||p.next.type==="climax"))return"build";if(v==="lyric"&&f&&f.cue==="listen")return"calm"}return t[v]?v:"idle"}function d(f){var p=!!(f&&f.reduce),v={cue:"standby",preset:"standby",colorMode:"primary",truss:0,mh:0,up:0,back:0,boom:0,follow:0,cageCone:0,pod:0,beamSpread:1,goboDepth:0,goboSpin:0,spinPhase:0,sweep:0,chase:0,sparse:0,phaser:0,prism:0,barMode:0,solo:0,blinderThermal:0,strobe:0,laserGain:0,blackout:0,energy:0,c1:null,c2:null,laserCol:null},m=i.map(function(){return 0}),g=0,S=0,w=null,b=-99,M=null,x=null,y=0,_=0,I=null,A=null;function P(){for(var B=0;B<m.length;B++)m[B]=0,v[i[B]]=0;v.cue="standby",v.preset="standby",v.colorMode="primary",v.pod=v.blinderThermal=v.strobe=v.laserGain=v.blackout=v.energy=v.chase=v.sparse=0,v.phaser=v.prism=v.barMode=v.solo=0,v.c1=v.c2=v.laserCol=null,w=null,b=-99,M=null,x=null,y=0,_=0,I=null,A=null}function O(B,D,$,H,q){B=B||{},D=D||{type:"idle"},$=$||0,H=c(H||0,0,.1);var mt=B.t||0,st=B.playing===!1,z=D.type!=="standby"&&B.songId&&n[B.songId]?n[B.songId]:null,L=z?s(z,mt):null,ut=L?L.cue:h(B,D),gt=!L&&ut==="idle"&&typeof D.key=="number"?(D.key%e.length+e.length)%e.length:-1,nt=L||(gt>=0?e[gt]:t[ut]);M!=null&&(mt<M-.05||mt>M+1.5)&&(mt<M-.05&&(b=-99,I=null),w=null,A=null),M=mt;var Q=L?B.songId+"@"+L.t0:D.key!=null?D.key:D.type+"@"+(D.t0||0);Q!==x&&(x!=null&&!B.ballad&&(L&&L.flash?_=.42:!L&&D.tr==="flash"&&(_=.9)),x=Q,y=0),y+=H,_=Math.max(0,_-H);var tt=!L&&!B.ballad&&ut!=="standby"&&!!(q&&q.active),At=tt&&!st,ot=0,Gt=0;if(At&&q.luma!=null&&Number.isFinite(+q.luma)){var re=c(+q.luma,0,1);re<.024&&!B.climax&&ut!=="climax"&&(ot=1),A!=null&&re-A>.24&&!p&&mt-b>=l&&(Gt=1,_=Math.max(_,.36)),A=re}else A=null;if(L)v.blackout=!st&&L.blackout?1:0;else{var Vt=D.next&&D.next.tr==="flash"?D.next.t0-mt:-1;Vt>0&&B.toClimax>0&&(Vt=Math.min(Vt,B.toClimax));var Ut=!st&&!B.ballad&&!B.climax&&Vt>0&&Vt<=c(B.beatP||.35,.25,.6);v.blackout=Ut||ot?1:0}for(var oe=0,Lt=ut==="climax"||_>0||L&&L.flash||Gt>0,Wt=0;Wt<i.length;Wt++){var qt=nt.lv[Wt];m[Wt]+=(qt-m[Wt])*u(qt>m[Wt]?Lt?.05:.22:L?.26:.45,H),Math.abs(m[Wt]-qt)<.002&&(m[Wt]=qt),v[i[Wt]]=v.blackout?0:m[Wt],oe+=v[i[Wt]]}v.energy=oe/i.length,v.pod=v.blackout?0:c(v.truss*.55+v.mh*.6,0,1);var te=!L&&ut==="lyric"&&typeof D.key=="number"?r[(D.key%r.length+r.length)%r.length]:null;v.cue=ut,v.colorMode=nt.color,v.preset=te?te.preset:nt.preset,L&&L.c1?(v.c1=L.c1,v.c2=L.c2||null,v.laserCol=L.laserCol||null):tt&&q.vivid&&q.luma!=null&&Number.isFinite(+q.luma)&&+q.luma>.24&&q.c1?(v.c1=q.c1,v.c2=q.c2||null,v.laserCol=nt.laser>.2?q.c2||q.c1:null):v.c1=v.c2=v.laserCol=null,v.sparse=te?te.sparse:nt.sparse?nt.sparse:0,v.phaser=p||st||v.blackout?0:te?te.phaser:nt.phaser||0;var Yt=p||v.blackout?0:nt.prism||0;v.prism+=(Yt-v.prism)*u(.28,H),Yt===0&&v.prism<.01&&(v.prism=0),v.solo=L&&L.solo?L.solo:ut==="gap"&&!B.ballad?-1:0,v.barMode=v.blackout?L&&L.bar===0?0:4:nt.bar!=null?nt.bar:0,v.beamSpread+=((te?te.spread:nt.spread)-v.beamSpread)*u(L?.18:.35,H),v.goboDepth+=(nt.gobo-v.goboDepth)*u(.4,H),v.goboSpin=p?0:nt.spin,p||(S+=H*nt.speed*(st?.4:1),g+=H*nt.spin),v.sweep=S,v.spinPhase=g,v.chase=!p&&!st&&(v.preset==="chase"||v.preset==="ballyhoo"||v.preset==="razor")?1:0;var me=!B.ballad&&ut!=="calm"&&ut!=="standby"&&ut!=="blackout",Qt=0;me&&(Qt=nt.blind,!L&&ut==="sing"?Qt=c(.5+(B.hit||0)*.13,.45,.65):!L&&ut==="climax"?Qt=y<1.2||B.down&&!p?1:nt.blind:!L&&ut==="outro"&&(Qt=nt.blind*Math.exp(-y/5)),st&&(Qt*=.4),Qt=Math.max(Qt,_>0?L||Gt?.72:1:0,c($*1.2,0,1)),v.blackout&&(Qt=0)),v.blinderThermal+=(Qt-v.blinderThermal)*u(Qt>v.blinderThermal?o:a,H),Qt===0&&v.blinderThermal<.004&&(v.blinderThermal=0),v.strobe*=Math.exp(-H/.055),v.strobe<.02&&(v.strobe=0);var Kt=B.beatP>0,le=null;!p&&!st&&!v.blackout&&me&&((Gt||L&&L.flash&&Q!==I)&&mt-b>=l&&(v.strobe=1,b=mt),Kt&&(L&&L.strobe?L.strobe==="half"?le=Math.floor(B.swing*2):L.strobe==="beat"?le=Math.floor(B.swing):L.strobe==="bar"&&(le=Math.floor(B.swing/4)):L||(ut==="climax"?le=Math.floor(B.swing*2):ut==="chart"&&(le=B.cue==="jump"?Math.floor(B.swing):Math.floor(B.swing/4))))),I=Q,le!==null&&w!==null&&le!==w&&mt-b>=l&&(v.strobe=1,b=mt),w=le,(p||!me||v.blackout)&&(v.strobe=0);var ae=!me||v.blackout?0:nt.laser;return v.laserGain+=(ae-v.laserGain)*u(ae>v.laserGain?.12:.25,H),ae===0&&(v.laserGain<.01||v.blackout)&&(v.laserGain=0),v}return{step:O,reset:P,state:v}}return{GROUPS:i,CUES:t,SONG_SCRIPTS:n,FLASH_GAP:l,cueName:h,createLighting:d}})});var sg=Fp((ig,lh)=>{(function(i,t){typeof lh=="object"&&lh.exports?lh.exports=t():i.ADO_DIRECTOR=t()})(typeof globalThis<"u"?globalThis:ig,function(){"use strict";var i={call:1,clap:1,offbeat:1,jump:1,wave:1,gesture:1},t={tunnel:0,kaleido:1,lasers:2,burst:3,eq:4},e={m:"flow"},n={m:"crowd"},s={m:"chart"},r={m:"lyric"},o=function(M){return{m:"vj",vj:M}},a={standby:{wall:e,strip:e,panel:e,riser:e,box:e},idle:{wall:e,strip:e,panel:e,riser:o(4),box:e},intro:{wall:o(1),strip:e,panel:o(4),riser:o(0),box:e},lyric:{wall:r,strip:e,panel:e,riser:r,box:e},lyric2:{wall:o(1),strip:e,panel:e,riser:r,box:e},calm:{wall:e,strip:e,panel:e,riser:r,box:e},sing:{wall:n,strip:o(4),panel:o(1),riser:r,box:e},chart:{wall:s,strip:o(4),panel:o(2),riser:s,box:o(3)},climax:{wall:n,strip:o(3),panel:o(3),riser:o(3),box:o(3)},gap:{wall:o(0),strip:o(4),panel:o(2),riser:o(4),box:e},outro:{wall:n,strip:e,panel:o(1),riser:o(4),box:e}},l=["wall","strip","panel","riser","box"],c=function(M,x){return(M%x+x)%x},u=function(M){var x=Math.imul((M|0)^2654435769,2246822507);return x^=x>>>13,x=Math.imul(x,3266489909),(x^x>>>16)>>>0};function h(M){if(!M)return"";if(M.listen)return"listen";var x=M.acts&&M.acts.length?M.acts[0]:"";return x==="clap"&&M.call&&String(M.call).indexOf("\u53CD\u62CD")>=0?"offbeat":x}function d(M,x,y){var _=M.lines[x],I=M.lines[x+1];return _.dur!=null?_.t+_.dur:I?Math.min(I.t,_.t+10):Math.min(y,_.t+6)}function f(M){return M.beat?{P:60/M.beat[0],b0:+M.beat[1]||0,bars:!!M.beat[2]}:null}function p(M){return function(x){if(!M)return x;var y=Math.round((x-M.b0)/M.P),_=M.b0+y*M.P;if(M.bars){var I=Math.round((x-M.b0)/(4*M.P))*4,A=M.b0+I*M.P;Math.abs(A-x)<=.75*M.P&&(_=A)}return Math.max(0,_)}}function v(M,x){var y=f(M),_=[];return x=x||1e9,M.lines.forEach(function(I,A){var P=h(I);if(i[P]){var O=d(M,A,x),B=_.length;if(y&&(P==="clap"||P==="offbeat"||P==="jump"||P==="wave"))for(var D=Math.ceil((I.t-y.b0)/y.P-.3),$=Math.floor((O-.05-y.b0)/y.P),H=D;H<=$&&_.length-B<64;H++)P==="offbeat"&&c(H,2)!==1||P==="wave"&&c(H,2)!==0||_.push({t:y.b0+H*y.P,kind:P,len:0,label:"",line:A,first:_.length===B});_.length===B&&_.push({t:I.t,kind:P,len:Math.max(0,Math.min(O-I.t,6)),label:P==="call"?String(I.call||""):"",line:A,first:!0})}}),_.sort(function(I,A){return I.t-A.t})}function m(M,x){x=x||{};var y=M.lines||[],_=y.length,I=f(M),A=p(I),P=_?d(M,_-1,1/0):0,O=x.dur>0?x.dur:_?P+6:60,B=function(wt){return I?wt*I.P:wt*.5},D=I?Math.min(3,Math.max(1.5,B(4))):2,$=I?Math.max(3,B(8)):3.5,H=I?Math.max(6,B(16)):8,q=[];y.forEach(function(wt,Nt){var Jt=h(wt),F=d(M,Nt,O);i[Jt]?q.push({t0:Math.max(0,wt.t-D),t1:F+.3,type:"chart",pri:3,line:Nt}):q.push({t0:wt.t,t1:F,type:Jt==="sing"?"sing":Jt==="listen"||M.ballad?"calm":"lyric",pri:Jt==="sing"?2:1,line:Nt})}),M.climax!=null&&M.climax<O&&q.push({t0:M.climax,t1:Math.min(O,M.climax+Math.max(4,B(8))),type:"climax",pri:4,line:-1});var mt=[0,O];q.forEach(function(wt){mt.push(Math.min(O,Math.max(0,wt.t0)),Math.min(O,Math.max(0,wt.t1)))}),mt.sort(function(wt,Nt){return wt-Nt});for(var st=_?y[0].t:O,z=[],L=0;L<mt.length-1;L++){var ut=mt[L],gt=mt[L+1];if(!(gt-ut<.001)){var nt=(ut+gt)/2,Q=null;q.forEach(function(wt){nt>=wt.t0&&nt<wt.t1&&(!Q||wt.pri>Q.pri||wt.pri===Q.pri&&wt.t0>Q.t0)&&(Q=wt)});var tt=Q?Q.type:nt<st?"intro":nt>=P?"outro":"gap";z.push({t0:ut,t1:gt,type:tt,line:Q?Q.line:-1,starts:Q&&Q.type!=="chart"&&Q.type!=="climax"&&Math.abs(ut-y[Q.line].t)<.001?[ut]:[]})}}var At=Math.max(2.5,B(4)),ot=[];z.forEach(function(wt){var Nt=ot[ot.length-1];if(Nt&&Nt.type===wt.type){Nt.t1=wt.t1,Nt.starts=Nt.starts.concat(wt.starts);return}ot.push({t0:wt.t0,t1:wt.t1,type:wt.type,line:wt.line,starts:wt.starts.slice()})});var Gt=function(wt){return wt.type==="chart"||wt.type==="climax"};for(L=1;L<ot.length-1;L++)!Gt(ot[L])&&ot[L-1].type==="chart"&&ot[L+1].type==="chart"&&ot[L].t1-ot[L].t0<At&&(ot[L-1].t1=ot[L+1].t1,ot.splice(L,2),L--);var re=function(wt){return wt&&(wt.type==="lyric"||wt.type==="calm"||wt.type==="sing")};for(L=0;L<ot.length;L++){var Vt=ot[L];Vt.type!=="gap"||Vt.t1-Vt.t0>=$||(re(ot[L-1])?(ot[L-1].t1=Vt.t1,ot.splice(L,1),L--):re(ot[L+1])&&(ot[L+1].t0=Vt.t0,ot.splice(L,1),L--))}for(L=1;L<ot.length;L++)ot[L].type===ot[L-1].type&&ot[L].type!=="climax"&&(ot[L-1].t1=ot[L].t1,ot[L-1].starts=ot[L-1].starts.concat(ot[L].starts),ot.splice(L,1),L--);for(var Ut=0,oe=!0;oe&&Ut<200;Ut++){for(oe=!1,L=0;L<ot.length;L++){var Lt=ot[L];if(!(Gt(Lt)||Lt.t1-Lt.t0>=$||ot.length===1)){var Wt=ot[L-1],qt=ot[L+1];Wt&&!Gt(Wt)?(Wt.t1=Lt.t1,Wt.starts=Wt.starts.concat(Lt.starts)):qt&&!Gt(qt)?(qt.t0=Lt.t0,qt.starts=Lt.starts.concat(qt.starts)):Wt?Wt.t1=Lt.t1:qt.t0=Lt.t0,ot.splice(L,1),oe=!0;break}}for(L=1;L<ot.length;L++)ot[L].type===ot[L-1].type&&ot[L].type!=="climax"&&(ot[L-1].t1=ot[L].t1,ot[L-1].starts=ot[L-1].starts.concat(ot[L].starts),ot.splice(L,1),L--,oe=!0)}for(L=1;L<ot.length;L++){var te=A(ot[L].t0);te>ot[L-1].t0+.2&&te<ot[L].t1-.2?(ot[L-1].t1=te,ot[L].t0=te):ot[L].t0=ot[L-1].t1}var Yt=[];ot.forEach(function(wt){if(Gt(wt)||wt.t1-wt.t0<=H){Yt.push(me(wt,wt.t0,wt.t1,0));return}for(var Nt=wt.starts.map(A).filter(function(ct){return ct>wt.t0+$-.001&&ct<wt.t1-$+.001}),Jt=wt.t0,F=0;wt.t1-Jt>H;){var T=Nt.filter(function(ct){return ct>=Jt+$-.001&&ct<=Jt+H+.001}),V=T.length?T[T.length-1]:A(Jt+H);if(V<=Jt+.5||wt.t1-V<$*.75)break;Yt.push(me(wt,Jt,V,F++)),Jt=V}Yt.push(me(wt,Jt,wt.t1,F))});function me(wt,Nt,Jt,F){return{t0:Nt,t1:Jt,type:wt.type,line:wt.line,part:F}}var Qt=0,Kt="",le=["pan","push","low"],ae=[t.tunnel,t.lasers,t.eq,t.kaleido];Yt.forEach(function(wt,Nt){var Jt,F,T="",V=(Qt>>1)%2,ct;if(wt.type==="chart")Jt=F={m:"chart"};else if(wt.type==="climax"){var ht=q.some(function(xt){return xt.type==="chart"&&xt.t0<wt.t1&&xt.t1>wt.t0});Jt={m:"crowd"},F=ht?{m:"chart"}:{m:"vj",vj:t.burst},T="crane"}else if(wt.type==="sing")ct={m:"crowd"},T=wt.part%2?"pan":"crane",Jt=V?ct:{m:"lyric"},F=V?{m:"lyric"}:ct,Qt++;else if(wt.type==="lyric"||wt.type==="calm")ct=Qt%2?{m:"vj",vj:wt.type==="calm"?t.kaleido:ae[(Qt>>1)%4]}:{m:"crowd"},Jt=V?ct:{m:"lyric"},F=V?{m:"lyric"}:ct,Qt++;else if(wt.type==="outro")Jt={m:"crowd"},F={m:"vj",vj:t.eq},T="crane",wt.part%2&&(Jt={m:"vj",vj:t.kaleido},F={m:"crowd"},T="pan");else{var Et=wt.type==="intro"?wt.part%2?t.tunnel:t.kaleido:wt.part%2?t.lasers:t.eq;Jt=wt.part%2?{m:"crowd"}:{m:"vj",vj:Et},F=wt.part%2?{m:"vj",vj:Et}:{m:"crowd"}}(Jt.m==="crowd"||F.m==="crowd")&&!T&&(T=le[u(Nt*31+Qt)%3],T===Kt&&(T=le[(le.indexOf(T)+1)%3])),T&&(Kt=T);var Ot=Yt[Nt-1];wt.tr=Ot?wt.type==="climax"?"flash":wt.type==="chart"?"glitch":Ot.type==="chart"||Ot.type==="climax"?"wipe":wt.type==="calm"||M.ballad?"fade":Qt%4===3?"wipe":"cut":"cut",wt.L=Jt,wt.R=F,wt.cam=T,wt.looks=a[wt.type==="lyric"&&(Qt>>1)%2?"lyric2":wt.type]||a.idle});var K=[],be=Math.min(20,O*.15),xe=function(wt){var Nt={sing:3,outro:2,gap:1.5,lyric:1,calm:1,intro:.5}[wt.type]||0,Jt=(wt.t0+wt.t1)/2/O;return Nt+(Jt>.3&&Jt<.75?1:0)+Math.min(1,(wt.t1-wt.t0)/H)*.5},pe=Yt.map(function(wt,Nt){return{s:wt,idx:Nt}}).filter(function(wt){var Nt=wt.s;return Nt.type!=="climax"&&(Nt.L.m==="crowd"||Nt.R.m==="crowd")&&Nt.t1-Nt.t0>=Math.min($,4)&&Nt.t0>=be}).sort(function(wt,Nt){return xe(Nt.s)-xe(wt.s)||wt.s.t0-Nt.s.t0});if(pe[0]&&K.push(pe[0].idx),O>150){var Dt=pe.filter(function(wt){return Math.abs(wt.s.t0-pe[0].s.t0)>=60})[0];Dt&&K.push(Dt.idx)}return K.forEach(function(wt){Yt[wt].cam="you"}),{dur:O,segs:Yt,you:K.sort(function(wt,Nt){return wt-Nt})}}function g(M,x){var y=M.segs,_=0,I=y.length-1;if(!y.length)return-1;if(x<y[0].t0)return 0;for(;_<I;){var A=_+I+1>>1;y[A].t0<=x?_=A:I=A-1}return _}var S=[{L:{m:"crowd"},R:{m:"vj",vj:t.kaleido},cam:"pan",tr:"cut"},{L:{m:"vj",vj:t.lasers},R:{m:"crowd"},cam:"low",tr:"wipe"},{L:{m:"crowd"},R:{m:"vj",vj:t.tunnel},cam:"crane",tr:"cut"},{L:{m:"vj",vj:t.eq},R:{m:"crowd"},cam:"push",tr:"glitch"}];function w(M){var x=Math.floor(M/8),y=S[c(x,S.length)];return{key:x,t0:x*8,t1:x*8+8,type:"idle",L:y.L,R:y.R,cam:y.cam,tr:y.tr,line:-1,looks:a.idle}}function b(){return{key:"standby",t0:0,t1:1/0,type:"standby",L:o(1),R:o(1),cam:"",tr:"fade",line:-1,looks:a.standby}}return{POP:i,VJ:t,LOOK:a,ROLES:l,lineEnd:d,kindOf:h,notes:v,plan:m,at:g,idle:w,standby:b}})});var sr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},rr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},S0=0,Nf=1,w0=2;var $a=1,T0=2,Ro=3,$n=0,Xn=1,qe=2,Ns=0,Po=1,Rn=2,Ff=3,Uf=4,uu=5;var ds=100,A0=101,E0=102,C0=103,R0=104,hu=200,Ja=201,P0=202,I0=203,ja=204,Of=205,L0=206,D0=207,N0=208,zf=209,F0=210,U0=211,O0=212,z0=213,B0=214,Rc=0,Pc=1,Ic=2,fo=3,Lc=4,Dc=5,Nc=6,Fc=7,fu=0,k0=1,H0=2,$i=0,Bf=1,kf=2,Hf=3,Gf=4,Vf=5,Qa=6,Wf=7;var Xf=300,Ir=301,Io=302,du=303,pu=304,Xi=1e3,Di=1001,Uc=1002,ei=1003,G0=1004;var tl=1005;var Bn=1006,mu=1007;var Fs=1008;var fi=1009,Yf=1010,qf=1011,Lo=1012,gu=1013,os=1014,Ji=1015,zi=1016,vu=1017,xu=1018,Lr=1020,Kf=35902,Zf=35899,$f=1021,Jf=1022,as=1023,Ps=1026,Us=1027,yu=1028,_u=1029,or=1030,Mu=1031;var bu=1033,el=33776,nl=33777,il=33778,sl=33779,Su=35840,wu=35841,Tu=35842,Au=35843,Eu=36196,Cu=37492,Ru=37496,Pu=37488,Iu=37489,rl=37490,Lu=37491,Du=37808,Nu=37809,Fu=37810,Uu=37811,Ou=37812,zu=37813,Bu=37814,ku=37815,Hu=37816,Gu=37817,Vu=37818,Wu=37819,Xu=37820,Yu=37821,qu=36492,Ku=36494,Zu=36495,$u=36283,Ju=36284,ol=36285,ju=36286;var _a=2300,Oc=2301,Ec=2302,Mf=2303,bf=2400,Sf=2401,wf=2402;var V0=3200;var Do=0,W0=1,Os="",rn="srgb",Ma="srgb-linear",ba="linear",mn="srgb";var Cc=7680;var X0=519,Y0=512,q0=513,K0=514,jf=515,Z0=516,$0=517,Qf=518,td=519,ed=35044;var nd="300 es",Wi=2e3,po=2001;function o1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function a1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function J0(){let i=Sa("canvas");return i.style.display="block",i}var Op={},mo=null;function wa(...i){let t="THREE."+i.shift();mo?mo("log",t,...i):console.log(t,...i)}function j0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ne(...i){i=j0(i);let t="THREE."+i.shift();if(mo)mo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Fe(...i){i=j0(i);let t="THREE."+i.shift();if(mo)mo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ma(...i){let t=i.join(" ");t in Op||(Op[t]=!0,Ne(...i))}function Q0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var tm={[Rc]:Rc,[Ic]:Nc,[Lc]:Lc,[fo]:Dc,[Pc]:Pc,[Nc]:Ic,[Fc]:Fc,[Dc]:fo},rs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zp=1234567,ga=Math.PI/180,go=180/Math.PI;function zs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ui[i&255]+ui[i>>8&255]+ui[i>>16&255]+ui[i>>24&255]+"-"+ui[t&255]+ui[t>>8&255]+"-"+ui[t>>16&15|64]+ui[t>>24&255]+"-"+ui[e&63|128]+ui[e>>8&255]+"-"+ui[e>>16&255]+ui[e>>24&255]+ui[n&255]+ui[n>>8&255]+ui[n>>16&255]+ui[n>>24&255]).toLowerCase()}function Ve(i,t,e){return Math.max(t,Math.min(e,i))}function id(i,t){return(i%t+t)%t}function l1(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function c1(i,t,e){return i!==t?(e-i)/(t-i):0}function va(i,t,e){return(1-e)*i+e*t}function u1(i,t,e,n){return va(i,t,1-Math.exp(-e*n))}function h1(i,t=1){return t-Math.abs(id(i,t*2)-t)}function f1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function d1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function p1(i,t){return i+Math.floor(Math.random()*(t-i+1))}function m1(i,t){return i+Math.random()*(t-i)}function g1(i){return i*(.5-Math.random())}function v1(i){i!==void 0&&(zp=i);let t=zp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function x1(i){return i*ga}function y1(i){return i*go}function _1(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function M1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function sd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function b1(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*u,a*c);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rd(i,t){if(t.constructor===Float32Array)return i;let e=Qu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function od(i,t){if(t.constructor===Float32Array)return i;let e=Qu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var En={DEG2RAD:ga,RAD2DEG:go,generateUUID:zs,clamp:Ve,euclideanModulo:id,mapLinear:l1,inverseLerp:c1,lerp:va,damp:u1,pingpong:h1,smoothstep:f1,smootherstep:d1,randInt:p1,randFloat:m1,randFloatSpread:g1,seededRandom:v1,degToRad:x1,radToDeg:y1,isPowerOfTwo:_1,ceilPowerOfTwo:M1,floorPowerOfTwo:sd,setQuaternionFromProperEuler:b1,normalize:od,denormalize:rd},fd=class fd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ve(this.x,t.x,e.x),this.y=Ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ve(this.x,t,e),this.y=Ve(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fd.prototype.isVector2=!0;var ie=fd,An=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(h!==v||l!==d||c!==f||u!==p){let m=l*d+c*f+u*p+h*v;m<0&&(d=-d,f=-f,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){let S=Math.acos(m),w=Math.sin(S);g=Math.sin(g*S)/w,a=Math.sin(a*S)/w,l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+v*a}else{l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+v*a;let S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+u*h+l*f-c*d,t[e+1]=l*p+u*d+c*h-a*f,t[e+2]=c*p+u*f+a*d-l*h,t[e+3]=u*p-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},dd=class dd{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ve(this.x,t.x,e.x),this.y=Ve(this.y,t.y,e.y),this.z=Ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ve(this.x,t,e),this.y=Ve(this.y,t,e),this.z=Ve(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $h.copy(this).projectOnVector(t),this.sub($h)}reflect(t){return this.sub($h.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};dd.prototype.isVector3=!0;var X=dd,$h=new X,Bp=new An,pd=class pd{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],v=s[0],m=s[3],g=s[6],S=s[1],w=s[4],b=s[7],M=s[2],x=s[5],y=s[8];return r[0]=o*v+a*S+l*M,r[3]=o*m+a*w+l*x,r[6]=o*g+a*b+l*y,r[1]=c*v+u*S+h*M,r[4]=c*m+u*w+h*x,r[7]=c*g+u*b+h*y,r[2]=d*v+f*S+p*M,r[5]=d*m+f*w+p*x,r[8]=d*g+f*b+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,p=e*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=h*v,t[1]=(s*c-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ma("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jh.makeScale(t,e)),this}rotate(t){return ma("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jh.makeRotation(-t)),this}translate(t,e){return ma("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};pd.prototype.isMatrix3=!0;var ze=pd,Jh=new ze,kp=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hp=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function S1(){let i={enabled:!0,workingColorSpace:Ma,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mn&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mn&&(s.r=uo(s.r),s.g=uo(s.g),s.b=uo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Os?ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ma]:{primaries:t,whitePoint:n,transfer:ba,toXYZ:kp,fromXYZ:Hp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:mn,toXYZ:kp,fromXYZ:Hp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var tn=S1();function Rs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function uo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Yr,zc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Yr===void 0&&(Yr=Sa("canvas")),Yr.width=t.width,Yr.height=t.height;let s=Yr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Yr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Sa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Rs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Rs(e[n]/255)*255):e[n]=Rs(e[n]);return{data:e,width:t.width,height:t.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},w1=0,vo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jh(s[o].image)):r.push(jh(s[o]))}else r=jh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function jh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var T1=0,Qh=new X,ri=class i extends rs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Di,s=Di,r=Bn,o=Fs,a=as,l=fi,c=i.DEFAULT_ANISOTROPY,u=Os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:T1++}),this.uuid=zs(),this.name="",this.source=new vo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qh).x}get height(){return this.source.getSize(Qh).y}get depth(){return this.source.getSize(Qh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case Uc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case Uc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ri.DEFAULT_IMAGE=null;ri.DEFAULT_MAPPING=Xf;ri.DEFAULT_ANISOTROPY=1;var md=class md{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(f+1)/2,M=(g+1)/2,x=(u+d)/4,y=(h+v)/4,_=(p+m)/4;return w>b&&w>M?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=x/n,r=y/n):b>M?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=x/s,r=_/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=y/r,s=_/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-p)*(m-p)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(m-p)/S,this.y=(h-v)/S,this.z=(d-u)/S,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ve(this.x,t.x,e.x),this.y=Ve(this.y,t.y,e.y),this.z=Ve(this.z,t.z,e.z),this.w=Ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ve(this.x,t,e),this.y=Ve(this.y,t,e),this.z=Ve(this.z,t,e),this.w=Ve(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};md.prototype.isVector4=!0;var un=md,Bc=class extends rs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new un(0,0,t,e),this.scissorTest=!1,this.viewport=new un(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ri({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new vo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends Bc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ta=class extends ri{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var kc=class extends ri{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var cu=class cu{constructor(t,e,n,s,r,o,a,l,c,u,h,d,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,f,p,v,m)}set(t,e,n,s,r,o,a,l,c,u,h,d,f,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cu().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/qr.setFromMatrixColumn(t,0).length(),r=1/qr.setFromMatrixColumn(t,1).length(),o=1/qr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,f=o*h,p=a*u,v=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+p*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,p=c*u,v=c*h;e[0]=d+v*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-p,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,p=c*u,v=c*h;e[0]=d-v*a,e[4]=-o*h,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*u,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,f=o*h,p=a*u,v=a*h;e[0]=l*u,e[4]=p*c-f,e[8]=d*c+v,e[1]=l*h,e[5]=v*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*u,e[4]=v-d*h,e[8]=p*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+p,e[10]=d-v*h}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+v,e[5]=o*u,e[9]=f*h-p,e[2]=p*h-f,e[6]=a*u,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(A1,t,E1)}lookAt(t,e,n){let s=this.elements;return Pi.subVectors(t,e),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),Zs.crossVectors(n,Pi),Zs.lengthSq()===0&&(Math.abs(n.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),Zs.crossVectors(n,Pi)),Zs.normalize(),Ql.crossVectors(Pi,Zs),s[0]=Zs.x,s[4]=Ql.x,s[8]=Pi.x,s[1]=Zs.y,s[5]=Ql.y,s[9]=Pi.y,s[2]=Zs.z,s[6]=Ql.z,s[10]=Pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],S=n[3],w=n[7],b=n[11],M=n[15],x=s[0],y=s[4],_=s[8],I=s[12],A=s[1],P=s[5],O=s[9],B=s[13],D=s[2],$=s[6],H=s[10],q=s[14],mt=s[3],st=s[7],z=s[11],L=s[15];return r[0]=o*x+a*A+l*D+c*mt,r[4]=o*y+a*P+l*$+c*st,r[8]=o*_+a*O+l*H+c*z,r[12]=o*I+a*B+l*q+c*L,r[1]=u*x+h*A+d*D+f*mt,r[5]=u*y+h*P+d*$+f*st,r[9]=u*_+h*O+d*H+f*z,r[13]=u*I+h*B+d*q+f*L,r[2]=p*x+v*A+m*D+g*mt,r[6]=p*y+v*P+m*$+g*st,r[10]=p*_+v*O+m*H+g*z,r[14]=p*I+v*B+m*q+g*L,r[3]=S*x+w*A+b*D+M*mt,r[7]=S*y+w*P+b*$+M*st,r[11]=S*_+w*O+b*H+M*z,r[15]=S*I+w*B+b*q+M*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],p=t[3],v=t[7],m=t[11],g=t[15],S=l*f-c*d,w=a*f-c*h,b=a*d-l*h,M=o*f-c*u,x=o*d-l*u,y=o*h-a*u;return e*(v*S-m*w+g*b)-n*(p*S-m*M+g*x)+s*(p*w-v*M+g*y)-r*(p*b-v*x+m*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],p=t[12],v=t[13],m=t[14],g=t[15],S=e*a-n*o,w=e*l-s*o,b=e*c-r*o,M=n*l-s*a,x=n*c-r*a,y=s*c-r*l,_=u*v-h*p,I=u*m-d*p,A=u*g-f*p,P=h*m-d*v,O=h*g-f*v,B=d*g-f*m,D=S*B-w*O+b*P+M*A-x*I+y*_;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/D;return t[0]=(a*B-l*O+c*P)*$,t[1]=(s*O-n*B-r*P)*$,t[2]=(v*y-m*x+g*M)*$,t[3]=(d*x-h*y-f*M)*$,t[4]=(l*A-o*B-c*I)*$,t[5]=(e*B-s*A+r*I)*$,t[6]=(m*b-p*y-g*w)*$,t[7]=(u*y-d*b+f*w)*$,t[8]=(o*O-a*A+c*_)*$,t[9]=(n*A-e*O-r*_)*$,t[10]=(p*x-v*b+g*S)*$,t[11]=(h*b-u*x-f*S)*$,t[12]=(a*I-o*P-l*_)*$,t[13]=(e*P-n*I+s*_)*$,t[14]=(v*w-p*M-m*S)*$,t[15]=(u*M-h*w+d*S)*$,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,p=r*h,v=o*u,m=o*h,g=a*h,S=l*c,w=l*u,b=l*h,M=n.x,x=n.y,y=n.z;return s[0]=(1-(v+g))*M,s[1]=(f+b)*M,s[2]=(p-w)*M,s[3]=0,s[4]=(f-b)*x,s[5]=(1-(d+g))*x,s[6]=(m+S)*x,s[7]=0,s[8]=(p+w)*y,s[9]=(m-S)*y,s[10]=(1-(d+v))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=qr.set(s[0],s[1],s[2]).length(),a=qr.set(s[4],s[5],s[6]).length(),l=qr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ns.copy(this);let c=1/o,u=1/a,h=1/l;return ns.elements[0]*=c,ns.elements[1]*=c,ns.elements[2]*=c,ns.elements[4]*=u,ns.elements[5]*=u,ns.elements[6]*=u,ns.elements[8]*=h,ns.elements[9]*=h,ns.elements[10]*=h,e.setFromRotationMatrix(ns),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Wi,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Wi)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===po)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Wi,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Wi)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===po)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};cu.prototype.isMatrix4=!0;var De=cu,qr=new X,ns=new De,A1=new X(0,0,0),E1=new X(1,1,1),Zs=new X,Ql=new X,Pi=new X,Gp=new De,Vp=new An,Yi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vp.setFromEuler(this),this.setFromQuaternion(Vp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yi.DEFAULT_ORDER="XYZ";var xo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},C1=0,Wp=new X,Kr=new An,Ss=new De,tc=new X,ra=new X,R1=new X,P1=new An,Xp=new X(1,0,0),Yp=new X(0,1,0),qp=new X(0,0,1),Kp={type:"added"},I1={type:"removed"},Zr={type:"childadded",child:null},tf={type:"childremoved",child:null},on=class i extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:C1++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Yi,n=new An,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new ze}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Kr.setFromAxisAngle(t,e),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(t,e){return Kr.setFromAxisAngle(t,e),this.quaternion.premultiply(Kr),this}rotateX(t){return this.rotateOnAxis(Xp,t)}rotateY(t){return this.rotateOnAxis(Yp,t)}rotateZ(t){return this.rotateOnAxis(qp,t)}translateOnAxis(t,e){return Wp.copy(t).applyQuaternion(this.quaternion),this.position.add(Wp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xp,t)}translateY(t){return this.translateOnAxis(Yp,t)}translateZ(t){return this.translateOnAxis(qp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?tc.copy(t):tc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(ra,tc,this.up):Ss.lookAt(tc,ra,this.up),this.quaternion.setFromRotationMatrix(Ss),s&&(Ss.extractRotation(s.matrixWorld),Kr.setFromRotationMatrix(Ss),this.quaternion.premultiply(Kr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kp),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(I1),tf.child=t,this.dispatchEvent(tf),tf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kp),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,t,R1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,P1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};on.DEFAULT_UP=new X(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var en=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},L1={type:"move"},yo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(L1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},em={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$s={h:0,s:0,l:0},ec={h:0,s:0,l:0};function ef(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,tn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=tn.workingColorSpace){return this.r=t,this.g=e,this.b=n,tn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=tn.workingColorSpace){if(t=id(t,1),e=Ve(e,0,1),n=Ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ef(o,r,t+1/3),this.g=ef(o,r,t),this.b=ef(o,r,t-1/3)}return tn.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=em[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}copyLinearToSRGB(t){return this.r=uo(t.r),this.g=uo(t.g),this.b=uo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return tn.workingToColorSpace(hi.copy(this),t),Math.round(Ve(hi.r*255,0,255))*65536+Math.round(Ve(hi.g*255,0,255))*256+Math.round(Ve(hi.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=tn.workingColorSpace){tn.workingToColorSpace(hi.copy(this),e);let n=hi.r,s=hi.g,r=hi.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=tn.workingColorSpace){return tn.workingToColorSpace(hi.copy(this),e),t.r=hi.r,t.g=hi.g,t.b=hi.b,t}getStyle(t=rn){tn.workingToColorSpace(hi.copy(this),t);let e=hi.r,n=hi.g,s=hi.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($s),this.setHSL($s.h+t,$s.s+e,$s.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($s),t.getHSL(ec);let n=va($s.h,ec.h,e),s=va($s.s,ec.s,e),r=va($s.l,ec.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new Zt;Zt.NAMES=em;var Aa=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Zt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Is=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},is=new X,ws=new X,nf=new X,Ts=new X,$r=new X,Jr=new X,Zp=new X,sf=new X,rf=new X,of=new X,af=new un,lf=new un,cf=new un,Cs=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),is.subVectors(t,e),s.cross(is);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){is.subVectors(s,e),ws.subVectors(n,e),nf.subVectors(t,e);let o=is.dot(is),a=is.dot(ws),l=is.dot(nf),c=ws.dot(ws),u=ws.dot(nf),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ts.x),l.addScaledVector(o,Ts.y),l.addScaledVector(a,Ts.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return af.setScalar(0),lf.setScalar(0),cf.setScalar(0),af.fromBufferAttribute(t,e),lf.fromBufferAttribute(t,n),cf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(af,r.x),o.addScaledVector(lf,r.y),o.addScaledVector(cf,r.z),o}static isFrontFacing(t,e,n,s){return is.subVectors(n,e),ws.subVectors(t,e),is.cross(ws).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return is.subVectors(this.c,this.b),ws.subVectors(this.a,this.b),is.cross(ws).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;$r.subVectors(s,n),Jr.subVectors(r,n),sf.subVectors(t,n);let l=$r.dot(sf),c=Jr.dot(sf);if(l<=0&&c<=0)return e.copy(n);rf.subVectors(t,s);let u=$r.dot(rf),h=Jr.dot(rf);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector($r,o);of.subVectors(t,r);let f=$r.dot(of),p=Jr.dot(of);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Jr,a);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return Zp.subVectors(r,s),a=(h-u)/(h-u+(f-p)),e.copy(s).addScaledVector(Zp,a);let g=1/(m+v+d);return o=v*g,a=d*g,e.copy(n).addScaledVector($r,o).addScaledVector(Jr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hs=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ss.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ss.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ss.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ss):ss.fromBufferAttribute(r,o),ss.applyMatrix4(t.matrixWorld),this.expandByPoint(ss);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),nc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nc.copy(n.boundingBox)),nc.applyMatrix4(t.matrixWorld),this.union(nc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ss),ss.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oa),ic.subVectors(this.max,oa),jr.subVectors(t.a,oa),Qr.subVectors(t.b,oa),to.subVectors(t.c,oa),Js.subVectors(Qr,jr),js.subVectors(to,Qr),br.subVectors(jr,to);let e=[0,-Js.z,Js.y,0,-js.z,js.y,0,-br.z,br.y,Js.z,0,-Js.x,js.z,0,-js.x,br.z,0,-br.x,-Js.y,Js.x,0,-js.y,js.x,0,-br.y,br.x,0];return!uf(e,jr,Qr,to,ic)||(e=[1,0,0,0,1,0,0,0,1],!uf(e,jr,Qr,to,ic))?!1:(sc.crossVectors(Js,js),e=[sc.x,sc.y,sc.z],uf(e,jr,Qr,to,ic))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ss).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ss).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(As[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),As[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),As[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),As[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),As[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),As[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),As[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),As[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(As),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},As=[new X,new X,new X,new X,new X,new X,new X,new X],ss=new X,nc=new hs,jr=new X,Qr=new X,to=new X,Js=new X,js=new X,br=new X,oa=new X,ic=new X,sc=new X,Sr=new X;function uf(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Sr.fromArray(i,r);let a=s.x*Math.abs(Sr.x)+s.y*Math.abs(Sr.y)+s.z*Math.abs(Sr.z),l=t.dot(Sr),c=e.dot(Sr),u=n.dot(Sr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Vn=new X,rc=new ie,D1=0,Wn=class extends rs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:D1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ed,this.updateRanges=[],this.gpuType=Ji,this.version=0,this._normalizationScale=t!==void 0?Qu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)rc.fromBufferAttribute(this,e),rc.applyMatrix3(t),this.setXY(e,rc.x,rc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyMatrix3(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyMatrix4(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyNormalMatrix(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.transformDirection(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):od(t,this.array)}};var Ea=class extends Wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ca=class extends Wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ke=class extends Wn{constructor(t,e,n){super(new Float32Array(t),e,n)}},N1=new hs,aa=new X,hf=new X,Ls=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):N1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;aa.subVectors(t,this.center);let e=aa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(aa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(aa.copy(t.center).add(hf)),this.expandByPoint(aa.copy(t.center).sub(hf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},F1=0,Vi=new De,ff=new on,eo=new X,Ii=new hs,la=new hs,ti=new X,gn=class i extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:F1++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(o1(t)?Ca:Ea)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vi.makeRotationFromQuaternion(t),this.applyMatrix4(Vi),this}rotateX(t){return Vi.makeRotationX(t),this.applyMatrix4(Vi),this}rotateY(t){return Vi.makeRotationY(t),this.applyMatrix4(Vi),this}rotateZ(t){return Vi.makeRotationZ(t),this.applyMatrix4(Vi),this}translate(t,e,n){return Vi.makeTranslation(t,e,n),this.applyMatrix4(Vi),this}scale(t,e,n){return Vi.makeScale(t,e,n),this.applyMatrix4(Vi),this}lookAt(t){return ff.lookAt(t),ff.updateMatrix(),this.applyMatrix4(ff.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ke(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ii.setFromBufferAttribute(r),this.morphTargetsRelative?(ti.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint(ti),ti.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(ti)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(Ii.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];la.setFromBufferAttribute(a),this.morphTargetsRelative?(ti.addVectors(Ii.min,la.min),Ii.expandByPoint(ti),ti.addVectors(Ii.max,la.max),Ii.expandByPoint(ti)):(Ii.expandByPoint(la.min),Ii.expandByPoint(la.max))}Ii.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ti.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ti));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ti.fromBufferAttribute(a,c),l&&(eo.fromBufferAttribute(t,c),ti.add(eo)),s=Math.max(s,n.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Wn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new X,l[I]=new X;let u=new X,h=new X,d=new X,f=new ie,p=new ie,v=new ie,m=new X,g=new X;function S(I,A,P){c[I]=c[A]=c[P]=1,u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,P),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,A),v.fromBufferAttribute(r,P),h.sub(u),d.sub(u),p.sub(f),v.sub(f);let O=1/(p.x*v.y-v.x*p.y);isFinite(O)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(O),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(O),a[I].add(m),a[A].add(m),a[P].add(m),l[I].add(g),l[A].add(g),l[P].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,A=w.length;I<A;++I){let P=w[I],O=P.start,B=P.count;for(let D=O,$=O+B;D<$;D+=3)S(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let b=new X,M=new X,x=new X,y=new X;function _(I){x.fromBufferAttribute(s,I),y.copy(x);let A=a[I];b.copy(A),b.sub(x.multiplyScalar(x.dot(A))).normalize(),M.crossVectors(y,A);let O=M.dot(l[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,O)}for(let I=0,A=n.count;I<A;++I)c[I]&&_(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new X,r=new X,o=new X,a=new X,l=new X,c=new X,u=new X,h=new X;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ti.fromBufferAttribute(t,e),ti.normalize(),t.setXYZ(e,ti.x,ti.y,ti.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let g=0;g<u;g++)d[p++]=c[f++]}return new Wn(d,u,h)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ed,this.updateRanges=[],this.version=0,this.uuid=zs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=$p(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=$p(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function $p(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=zs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var vi=new X,Ra=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Qu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)vi.fromBufferAttribute(this,e),vi.applyMatrix4(t),this.setXYZ(e,vi.x,vi.y,vi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vi.fromBufferAttribute(this,e),vi.applyNormalMatrix(t),this.setXYZ(e,vi.x,vi.y,vi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vi.fromBufferAttribute(this,e),vi.transformDirection(t),this.setXYZ(e,vi.x,vi.y,vi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){wa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Wn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){wa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):od(t,this.data.array)}},df=new X,U1=new X,O1=new ze,Li=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=df.subVectors(n,e).cross(U1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(df),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||O1.getNormalMatrix(t),s=this.coplanarPoint(df).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},z1=0,qi=class extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=Po,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ja,this.blendDst=Of,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=X0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cc,this.stencilZFail=Cc,this.stencilZPass=Cc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Li().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ie().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ni=class extends qi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},no,ca=new X,io=new X,so=new X,ro=new ie,ua=new ie,nm=new De,oc=new X,ha=new X,ac=new X,Jp=new ie,pf=new ie,jp=new ie,Ki=class extends on{constructor(t=new Ni){if(super(),this.isSprite=!0,this.type="Sprite",no===void 0){no=new gn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hc(e,5);no.setIndex([0,1,2,0,2,3]),no.setAttribute("position",new Ra(n,3,0,!1)),no.setAttribute("uv",new Ra(n,2,3,!1))}this.geometry=no,this.material=t,this.center=new ie(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Fe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),io.setFromMatrixScale(this.matrixWorld),nm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),so.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&io.multiplyScalar(-so.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;lc(oc.set(-.5,-.5,0),so,o,io,s,r),lc(ha.set(.5,-.5,0),so,o,io,s,r),lc(ac.set(.5,.5,0),so,o,io,s,r),Jp.set(0,0),pf.set(1,0),jp.set(1,1);let a=t.ray.intersectTriangle(oc,ha,ac,!1,ca);if(a===null&&(lc(ha.set(-.5,.5,0),so,o,io,s,r),pf.set(0,1),a=t.ray.intersectTriangle(oc,ac,ha,!1,ca),a===null))return;let l=t.ray.origin.distanceTo(ca);l<t.near||l>t.far||e.push({distance:l,point:ca.clone(),uv:Cs.getInterpolation(ca,oc,ha,ac,Jp,pf,jp,new ie),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function lc(i,t,e,n,s,r){ro.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ua.x=r*ro.x-s*ro.y,ua.y=s*ro.x+r*ro.y):ua.copy(ro),i.copy(t),i.x+=ua.x,i.y+=ua.y,i.applyMatrix4(nm)}var Es=new X,mf=new X,cc=new X,uc=new X,tr=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Es.copy(this.origin).addScaledVector(this.direction,e),Es.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){mf.copy(t).add(e).multiplyScalar(.5),cc.copy(e).sub(t).normalize(),uc.copy(this.origin).sub(mf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(cc),a=uc.dot(this.direction),l=-uc.dot(cc),c=uc.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(mf).addScaledVector(cc,d),f}intersectSphere(t,e){if(t.radius<0)return null;Es.subVectors(t.center,this.origin);let n=Es.dot(this.direction),s=Es.dot(Es)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Es)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,v=e.y-o.y,m=e.z-o.z,g=n.x-o.x,S=n.y-o.y,w=n.z-o.z,b=Math.abs(l),M=Math.abs(c),x=Math.abs(u),y,_,I,A,P,O,B,D,$,H,q,mt;if(b>=M&&b>=x?(I=l,O=h,$=p,mt=g,l>=0?(y=c,_=u,A=d,P=f,B=v,D=m,H=S,q=w):(y=u,_=c,A=f,P=d,B=m,D=v,H=w,q=S)):M>=x?(I=c,O=d,$=v,mt=S,c>=0?(y=u,_=l,A=f,P=h,B=m,D=p,H=w,q=g):(y=l,_=u,A=h,P=f,B=p,D=m,H=g,q=w)):(I=u,O=f,$=m,mt=w,u>=0?(y=l,_=c,A=h,P=d,B=p,D=v,H=g,q=S):(y=c,_=l,A=d,P=h,B=v,D=p,H=S,q=g)),I===0)return null;let st=y/I,z=_/I,L=1/I,ut=A-st*O,gt=P-z*O,nt=B-st*$,Q=D-z*$,tt=H-st*mt,At=q-z*mt,ot=tt*Q-At*nt,Gt=ut*At-gt*tt,re=nt*gt-Q*ut;if(s){if(ot<0||Gt<0||re<0)return null}else if((ot<0||Gt<0||re<0)&&(ot>0||Gt>0||re>0))return null;let Vt=ot+Gt+re;if(Vt===0)return null;let Ut=L*(ot*O+Gt*$+re*mt);return(Vt>0?Ut<0:Ut>0)?null:this.at(Ut/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ce=class extends qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qp=new De,wr=new tr,hc=new Ls,t0=new X,fc=new X,dc=new X,pc=new X,gf=new X,mc=new X,e0=new X,gc=new X,se=class extends on{constructor(t=new gn,e=new Ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){mc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(gf.fromBufferAttribute(h,t),o?mc.addScaledVector(gf,u):mc.addScaledVector(gf.sub(e),u))}e.add(mc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(r),wr.copy(t.ray).recast(t.near),!(hc.containsPoint(wr.origin)===!1&&(wr.intersectSphere(hc,t0)===null||wr.origin.distanceToSquared(t0)>(t.far-t.near)**2))&&(Qp.copy(r).invert(),wr.copy(t.ray).applyMatrix4(Qp),!(n.boundingBox!==null&&wr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,wr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=o[m.materialIndex],S=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=S,M=w;b<M;b+=3){let x=a.getX(b),y=a.getX(b+1),_=a.getX(b+2);s=vc(this,g,t,n,c,u,h,x,y,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let S=a.getX(m),w=a.getX(m+1),b=a.getX(m+2);s=vc(this,o,t,n,c,u,h,S,w,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=o[m.materialIndex],S=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=S,M=w;b<M;b+=3){let x=b,y=b+1,_=b+2;s=vc(this,g,t,n,c,u,h,x,y,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let S=m,w=m+1,b=m+2;s=vc(this,o,t,n,c,u,h,S,w,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function B1(i,t,e,n,s,r,o,a){let l;if(t.side===Xn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===$n,a),l===null)return null;gc.copy(a),gc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(gc);return c<e.near||c>e.far?null:{distance:c,point:gc.clone(),object:i}}function vc(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,fc),i.getVertexPosition(l,dc),i.getVertexPosition(c,pc);let u=B1(i,t,e,n,fc,dc,pc,e0);if(u){let h=new X;Cs.getBarycoord(e0,fc,dc,pc,h),s&&(u.uv=Cs.getInterpolatedAttribute(s,a,l,c,h,new ie)),r&&(u.uv1=Cs.getInterpolatedAttribute(r,a,l,c,h,new ie)),o&&(u.normal=Cs.getInterpolatedAttribute(o,a,l,c,h,new X),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new X,materialIndex:0};Cs.getNormal(fc,dc,pc,d.normal),u.face=d,u.barycoord=h}return u}var Ar=class extends ri{constructor(t=null,e=1,n=1,s,r,o,a,l,c=ei,u=ei,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nn=class extends Wn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},oo=new De,n0=new De,xc=[],i0=new hs,k1=new De,fa=new se,da=new Ls,Qe=class extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new nn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,k1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,oo),i0.copy(t.boundingBox).applyMatrix4(oo),this.boundingBox.union(i0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ls),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,oo),da.copy(t.boundingSphere).applyMatrix4(oo),this.boundingSphere.union(da)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(fa.geometry=this.geometry,fa.material=this.material,fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),da.copy(this.boundingSphere),da.applyMatrix4(n),t.ray.intersectsSphere(da)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,oo),n0.multiplyMatrices(n,oo),fa.matrixWorld=n0,fa.raycast(t,xc);for(let o=0,a=xc.length;o<a;o++){let l=xc[o];l.instanceId=r,l.object=this,e.push(l)}xc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new nn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ar(new Float32Array(s*this.count),s,this.count,yu,Ji));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Tr=new Ls,H1=new ie(.5,.5),yc=new X,fs=class{constructor(t=new Li,e=new Li,n=new Li,s=new Li,r=new Li,o=new Li){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],S=r[12],w=r[13],b=r[14],M=r[15];if(s[0].setComponents(c-o,f-u,g-p,M-S).normalize(),s[1].setComponents(c+o,f+u,g+p,M+S).normalize(),s[2].setComponents(c+a,f+h,g+v,M+w).normalize(),s[3].setComponents(c-a,f-h,g-v,M-w).normalize(),n)s[4].setComponents(l,d,m,b).normalize(),s[5].setComponents(c-l,f-d,g-m,M-b).normalize();else if(s[4].setComponents(c-l,f-d,g-m,M-b).normalize(),e===Wi)s[5].setComponents(c+l,f+d,g+m,M+b).normalize();else if(e===po)s[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Tr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(t){Tr.center.set(0,0,0);let e=H1.distanceTo(t.center);return Tr.radius=.7071067811865476+e,Tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yc.x=s.normal.x>0?t.max.x:t.min.x,yc.y=s.normal.y>0?t.max.y:t.min.y,yc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},s0=new De,Gc=class i{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];s0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new fs),n[s].setFromProjectionMatrix(s0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new fs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var _o=class extends qi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},r0=new De,Tf=new tr,_c=new Ls,Mc=new X,Er=class extends on{constructor(t=new gn,e=new _o){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_c.copy(n.boundingSphere),_c.applyMatrix4(s),_c.radius+=r,t.ray.intersectsSphere(_c)===!1)return;r0.copy(s).invert(),Tf.copy(t.ray).applyMatrix4(r0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,v=f;p<v;p++){let m=c.getX(p);Mc.fromBufferAttribute(h,m),o0(Mc,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,v=f;p<v;p++)Mc.fromBufferAttribute(h,p),o0(Mc,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function o0(i,t,e,n,s,r,o){let a=Tf.distanceSqToPoint(i);if(a<e){let l=new X;Tf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Pa=class extends ri{constructor(t=[],e=Ir,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xn=class extends ri{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ds=class extends ri{constructor(t,e,n=os,s,r,o,a=ei,l=ei,c,u=Ps,h=1){if(u!==Ps&&u!==Us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ia=class extends Ds{constructor(t,e=os,n=Ir,s,r,o=ei,a=ei,l,c=Ps){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},La=class extends ri{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Re=class i extends gn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(h,2));function p(v,m,g,S,w,b,M,x,y,_,I){let A=b/y,P=M/_,O=b/2,B=M/2,D=x/2,$=y+1,H=_+1,q=0,mt=0,st=new X;for(let z=0;z<H;z++){let L=z*P-B;for(let ut=0;ut<$;ut++){let gt=ut*A-O;st[v]=gt*S,st[m]=L*w,st[g]=D,c.push(st.x,st.y,st.z),st[v]=0,st[m]=0,st[g]=x>0?1:-1,u.push(st.x,st.y,st.z),h.push(ut/y),h.push(1-z/_),q+=1}}for(let z=0;z<_;z++)for(let L=0;L<y;L++){let ut=d+L+$*z,gt=d+L+$*(z+1),nt=d+(L+1)+$*(z+1),Q=d+(L+1)+$*z;l.push(ut,gt,Q),l.push(gt,nt,Q),mt+=6}a.addGroup(f,mt,I),f+=mt,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ln=class i extends gn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,v=[],m=n/2,g=0;S(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new ke(h,3)),this.setAttribute("normal",new ke(d,3)),this.setAttribute("uv",new ke(f,2));function S(){let b=new X,M=new X,x=0,y=(e-t)/n;for(let _=0;_<=r;_++){let I=[],A=_/r,P=A*(e-t)+t;for(let O=0;O<=s;O++){let B=O/s,D=B*l+a,$=Math.sin(D),H=Math.cos(D);M.x=P*$,M.y=-A*n+m,M.z=P*H,h.push(M.x,M.y,M.z),b.set($,y,H).normalize(),d.push(b.x,b.y,b.z),f.push(B,1-A),I.push(p++)}v.push(I)}for(let _=0;_<s;_++)for(let I=0;I<r;I++){let A=v[I][_],P=v[I+1][_],O=v[I+1][_+1],B=v[I][_+1];(t>0||I!==0)&&(u.push(A,P,B),x+=3),(e>0||I!==r-1)&&(u.push(P,O,B),x+=3)}c.addGroup(g,x,0),g+=x}function w(b){let M=p,x=new ie,y=new X,_=0,I=b===!0?t:e,A=b===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),p++;let P=p;for(let O=0;O<=s;O++){let D=O/s*l+a,$=Math.cos(D),H=Math.sin(D);y.x=I*H,y.y=m*A,y.z=I*$,h.push(y.x,y.y,y.z),d.push(0,A,0),x.x=$*.5+.5,x.y=H*.5*A+.5,f.push(x.x,x.y),p++}for(let O=0;O<s;O++){let B=M+O,D=P+O;b===!0?u.push(D,D+1,B):u.push(D+1,D,B),_+=3}c.addGroup(g,_,b===!0?1:2),g+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Da=class i extends ln{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ne("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ie:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new X,s=[],r=[],o=[],a=new X,l=new De;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new X)}r[0]=new X,o[0]=new X;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ve(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ve(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Mo=class extends Fi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ie){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Vc=class extends Mo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ad(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var a0=new X,l0=new X,vf=new ad,xf=new ad,yf=new ad,Wc=class extends Fi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(l0.subVectors(s[0],s[1]).add(s[0]),c=l0);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(a0.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=a0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),vf.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,v,m),xf.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,v,m),yf.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(vf.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),xf.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),yf.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(vf.calc(l),xf.calc(l),yf.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function c0(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function G1(i,t){let e=1-i;return e*e*t}function V1(i,t){return 2*(1-i)*i*t}function W1(i,t){return i*i*t}function xa(i,t,e,n){return G1(i,t)+V1(i,e)+W1(i,n)}function X1(i,t){let e=1-i;return e*e*e*t}function Y1(i,t){let e=1-i;return 3*e*e*i*t}function q1(i,t){return 3*(1-i)*i*i*t}function K1(i,t){return i*i*i*t}function ya(i,t,e,n,s){return X1(i,t)+Y1(i,e)+q1(i,n)+K1(i,s)}var Na=class extends Fi{constructor(t=new ie,e=new ie,n=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ie){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ya(t,s.x,r.x,o.x,a.x),ya(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xc=class extends Fi{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ya(t,s.x,r.x,o.x,a.x),ya(t,s.y,r.y,o.y,a.y),ya(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fa=class extends Fi{constructor(t=new ie,e=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ie){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ie){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yc=class extends Fi{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends Fi{constructor(t=new ie,e=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ie){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(xa(t,s.x,r.x,o.x),xa(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qc=class extends Fi{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(xa(t,s.x,r.x,o.x),xa(t,s.y,r.y,o.y),xa(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends Fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ie){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(c0(a,l.x,c.x,u.x,h.x),c0(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ie().fromArray(s))}return this}},u0=Object.freeze({__proto__:null,ArcCurve:Vc,CatmullRomCurve3:Wc,CubicBezierCurve:Na,CubicBezierCurve3:Xc,EllipseCurve:Mo,LineCurve:Fa,LineCurve3:Yc,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:qc,SplineCurve:Oa}),Kc=class extends Fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new u0[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new u0[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},za=class extends Kc{constructor(t){super(),this.type="Path",this.currentPoint=new ie,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Fa(this.currentPoint.clone(),new ie(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ua(this.currentPoint.clone(),new ie(t,e),new ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Na(this.currentPoint.clone(),new ie(t,e),new ie(n,s),new ie(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Oa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Mo(t,e,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},bo=class extends za{constructor(t){super(t),this.uuid=zs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new za().fromJSON(s))}return this}};function Z1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=im(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=tx(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let u=a,h=l;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Ba(r,o,e,a,l,c,0),o}function im(i,t,e,n,s){let r;if(s===hx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=h0(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=h0(o/n|0,i[o],i[o+1],r);return r&&So(r,r.next)&&(Ha(r),r=r.next),r}function Cr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(So(e,e.next)||In(e.prev,e,e.next)===0)){if(Ha(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ba(i,t,e,n,s,r,o){if(!i)return;!o&&r&&rx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?J1(i,n,s,r):$1(i)){t.push(l.i,i.i,c.i),Ha(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=j1(Cr(i),t),Ba(i,t,e,n,s,r,2)):o===2&&Q1(i,t,e,n,s,r):Ba(Cr(i),t,e,n,s,r,1);break}}}function $1(i){let t=i.prev,e=i,n=i.next;if(In(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&pa(s,a,r,l,o,c,p.x,p.y)&&In(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function J1(i,t,e,n){let s=i.prev,r=i,o=i.next;if(In(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(u,h,d),v=Math.max(a,l,c),m=Math.max(u,h,d),g=Af(f,p,t,e,n),S=Af(v,m,t,e,n),w=i.prevZ,b=i.nextZ;for(;w&&w.z>=g&&b&&b.z<=S;){if(w.x>=f&&w.x<=v&&w.y>=p&&w.y<=m&&w!==s&&w!==o&&pa(a,u,l,h,c,d,w.x,w.y)&&In(w.prev,w,w.next)>=0||(w=w.prevZ,b.x>=f&&b.x<=v&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&pa(a,u,l,h,c,d,b.x,b.y)&&In(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;w&&w.z>=g;){if(w.x>=f&&w.x<=v&&w.y>=p&&w.y<=m&&w!==s&&w!==o&&pa(a,u,l,h,c,d,w.x,w.y)&&In(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;b&&b.z<=S;){if(b.x>=f&&b.x<=v&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&pa(a,u,l,h,c,d,b.x,b.y)&&In(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function j1(i,t){let e=i;do{let n=e.prev,s=e.next.next;!So(n,s)&&rm(n,e,e.next,s)&&ka(n,s)&&ka(s,n)&&(t.push(n.i,e.i,s.i),Ha(e),Ha(e.next),e=i=s),e=e.next}while(e!==i);return Cr(e)}function Q1(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&lx(o,a)){let l=om(o,a);o=Cr(o,o.next),l=Cr(l,l.next),Ba(o,t,e,n,s,r,0),Ba(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function tx(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=im(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ax(c))}s.sort(ex);for(let r=0;r<s.length;r++)e=nx(s[r],e);return e}function ex(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function nx(i,t){let e=ix(i,t);if(!e)return t;let n=om(e,i);return Cr(n,n.next),Cr(e,e.next)}function ix(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(So(i,e))return e;do{if(So(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&sm(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);ka(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&sx(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function sx(i,t){return In(i.prev,i,t.prev)<0&&In(t.next,i,i.next)<0}function rx(i,t,e,n){let s=i;do s.z===0&&(s.z=Af(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ox(s)}function ox(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Af(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ax(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function sm(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function pa(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&sm(i,t,e,n,s,r,o,a)}function lx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!cx(i,t)&&(ka(i,t)&&ka(t,i)&&ux(i,t)&&(In(i.prev,i,t.prev)||In(i,t.prev,t))||So(i,t)&&In(i.prev,i,i.next)>0&&In(t.prev,t,t.next)>0)}function In(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function So(i,t){return i.x===t.x&&i.y===t.y}function rm(i,t,e,n){let s=Sc(In(i,t,e)),r=Sc(In(i,t,n)),o=Sc(In(e,n,i)),a=Sc(In(e,n,t));return!!(s!==r&&o!==a||s===0&&bc(i,e,t)||r===0&&bc(i,n,t)||o===0&&bc(e,i,n)||a===0&&bc(e,t,n))}function bc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Sc(i){return i>0?1:i<0?-1:0}function cx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&rm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ka(i,t){return In(i.prev,i,i.next)<0?In(i,t,i.next)>=0&&In(i,i.prev,t)>=0:In(i,t,i.prev)<0||In(i,i.next,t)<0}function ux(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function om(i,t){let e=Ef(i.i,i.x,i.y),n=Ef(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function h0(i,t,e,n){let s=Ef(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ha(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ef(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Cf=class{static triangulate(t,e,n=2){return Z1(t,e,n)}},ho=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];f0(t),d0(n,t);let o=t.length;e.forEach(f0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,d0(n,e[l]);let a=Cf.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function f0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function d0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ga=class i extends gn{constructor(t=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ve(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new X,d=new ie,f=new X,p=new X,v=new X,m=0,g=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,g=t[S+1].y-t[S].y,f.x=g*1,f.y=-m,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[S+1].x-t[S].x,g=t[S+1].y-t[S].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let S=0;S<=e;S++){let w=n+S*u*s,b=Math.sin(w),M=Math.cos(w);for(let x=0;x<=t.length-1;x++){h.x=t[x].x*b,h.y=t[x].y,h.z=t[x].x*M,o.push(h.x,h.y,h.z),d.x=S/e,d.y=x/(t.length-1),a.push(d.x,d.y);let y=l[3*x+0]*b,_=l[3*x+1],I=l[3*x+0]*M;c.push(y,_,I)}}for(let S=0;S<e;S++)for(let w=0;w<t.length-1;w++){let b=w+S*t.length,M=b,x=b+t.length,y=b+t.length+1,_=b+1;r.push(M,x,_),r.push(y,_,x)}this.setIndex(r),this.setAttribute("position",new ke(o,3)),this.setAttribute("uv",new ke(a,2)),this.setAttribute("normal",new ke(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Be=class i extends gn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,f=[],p=[],v=[],m=[];for(let g=0;g<u;g++){let S=g*d-o;for(let w=0;w<c;w++){let b=w*h-r;p.push(b,-S,0),v.push(0,0,1),m.push(w/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<a;S++){let w=S+c*g,b=S+c*(g+1),M=S+1+c*(g+1),x=S+1+c*g;f.push(w,b,x),f.push(b,M,x)}this.setIndex(f),this.setAttribute("position",new ke(p,3)),this.setAttribute("normal",new ke(v,3)),this.setAttribute("uv",new ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Va=class i extends gn{constructor(t=new bo([new ie(0,.5),new ie(-.5,-.5),new ie(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ke(s,3)),this.setAttribute("normal",new ke(r,3)),this.setAttribute("uv",new ke(o,2));function c(u){let h=s.length/3,d=u.extractPoints(e),f=d.shape,p=d.holes;ho.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let S=p[m];ho.isClockWise(S)===!0&&(p[m]=S.reverse())}let v=ho.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let S=p[m];f=f.concat(S)}for(let m=0,g=f.length;m<g;m++){let S=f[m];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let m=0,g=v.length;m<g;m++){let S=v[m],w=S[0]+h,b=S[1]+h,M=S[2]+h;n.push(w,b,M),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return fx(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function fx(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ui=class i extends gn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new X,d=new X,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let S=[],w=g/n,b=o+w*a,M=t*Math.cos(b),x=Math.sqrt(t*t-M*M),y=0;g===0&&o===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let _=0;_<=e;_++){let I=_/e,A=s+I*r;h.x=-x*Math.cos(A),h.y=M,h.z=x*Math.sin(A),p.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(I+y,1-w),S.push(c++)}u.push(S)}for(let g=0;g<n;g++)for(let S=0;S<e;S++){let w=u[g][S+1],b=u[g][S],M=u[g+1][S],x=u[g+1][S+1];(g!==0||o>0)&&f.push(w,b,x),(g!==n-1||l<Math.PI)&&f.push(b,M,x)}this.setIndex(f),this.setAttribute("position",new ke(p,3)),this.setAttribute("normal",new ke(v,3)),this.setAttribute("uv",new ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Dr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(p0(s))s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(p0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function di(i){let t={};for(let e=0;e<i.length;e++){let n=Dr(i[e]);for(let s in n)t[s]=n[s]}return t}function p0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function dx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ld(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:tn.workingColorSpace}var am={clone:Dr,merge:di},px=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=px,this.fragmentShader=mx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Dr(t.uniforms),this.uniformsGroups=dx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ie().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new un().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new De().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Zc=class extends Le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Me=class extends qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Cn=class extends qi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=fu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$c=class extends qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=V0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jc=class extends qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Rr=class extends qi{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Zt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ao(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var er=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jc=class extends er{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bf,endingEnd:bf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sf:r=t,a=2*e-n;break;case wf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sf:o=t,l=2*n-e;break;case wf:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,S=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,w=(-1-f)*m+(1.5+f)*v+.5*p,b=f*m-f*v;for(let M=0;M!==a;++M)r[M]=g*o[u+M]+S*o[c+M]+w*o[l+M]+b*o[h+M];return r}},Qc=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},tu=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},eu=class extends er{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-e)/(s-e),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let v=o[c+p],m=o[l+p],g=f*d+p*2,S=h[g],w=h[g+1],b=t*d+p*2,M=u[b],x=u[b+1],y=vx(n,e,S,M,s);r[p]=lm(y,v,w,x,m)}return r}};function lm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function gx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function vx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=lm(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=gx(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Oi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ao(e,this.TimeBufferType),this.values=ao(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ao(t.times,Array),values:ao(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),wc(t.settings)&&(n.settings={inTangents:ao(t.settings.inTangents,Array),outTangents:ao(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new tu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new eu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _a:e=this.InterpolantFactoryMethodDiscrete;break;case Oc:e=this.InterpolantFactoryMethodLinear;break;case Ec:e=this.InterpolantFactoryMethodSmooth;break;case Mf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ne("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _a;case this.InterpolantFactoryMethodLinear:return Oc;case this.InterpolantFactoryMethodSmooth:return Ec;case this.InterpolantFactoryMethodBezier:return Mf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;wc(this.settings)&&(m0(this.settings.inTangents,t),m0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;wc(this.settings)&&(g0(this.settings.inTangents,t),g0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Fe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Fe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Fe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&a1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Fe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ec,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let v=e[h+p];if(v!==e[d+p]||v!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,wc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function m0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function g0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Oi.prototype.ValueTypeName="";Oi.prototype.TimeBufferType=Float32Array;Oi.prototype.ValueBufferType=Float32Array;Oi.prototype.DefaultInterpolation=Oc;var nr=class extends Oi{constructor(t,e,n){super(t,e,n)}};nr.prototype.ValueTypeName="bool";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=_a;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var nu=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}};nu.prototype.ValueTypeName="color";var iu=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}};iu.prototype.ValueTypeName="number";var su=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)An.slerpFlat(r,0,o,c-a,o,c,l);return r}},Wa=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new su(this.times,this.values,this.getValueSize(),t)}};Wa.prototype.ValueTypeName="quaternion";Wa.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends Oi{constructor(t,e,n){super(t,e,n)}};ir.prototype.ValueTypeName="string";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=_a;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var ru=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}};ru.prototype.ValueTypeName="vector";var ou=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cm=new ou,au=class{constructor(t){this.manager=t!==void 0?t:cm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};au.DEFAULT_MATERIAL_NAME="__DEFAULT";var wo=class extends on{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Xa=class extends wo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},_f=new De,v0=new X,x0=new X,Ya=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new un(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;v0.setFromMatrixPosition(t.matrixWorld),e.position.copy(v0),x0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(x0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){_f.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(_f,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===po||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(_f)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Tc=new X,Ac=new An,us=new X,qa=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Tc,Ac,us),us.x===1&&us.y===1&&us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tc,Ac,us.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Tc,Ac,us),us.x===1&&us.y===1&&us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tc,Ac,us.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qs=new X,y0=new ie,_0=new ie,Zn=class extends qa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return go*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qs.x,Qs.y).multiplyScalar(-t/Qs.z),Qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qs.x,Qs.y).multiplyScalar(-t/Qs.z)}getViewSize(t,e){return this.getViewBounds(t,y0,_0),e.subVectors(_0,y0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ga*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Rf=class extends Ya{constructor(){super(new Zn(90,1,.5,500)),this.isPointLightShadow=!0}},To=class extends wo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Rf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Pr=class extends qa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Pf=class extends Ya{constructor(){super(new Pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ao=class extends wo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new Pf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zi=class extends gn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var lo=-90,co=1,Eo=class extends on{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zn(lo,co,t,e);s.layers=this.layers,this.add(s);let r=new Zn(lo,co,t,e);r.layers=this.layers,this.add(r);let o=new Zn(lo,co,t,e);o.layers=this.layers,this.add(o);let a=new Zn(lo,co,t,e);a.layers=this.layers,this.add(a);let l=new Zn(lo,co,t,e);l.layers=this.layers,this.add(l);let c=new Zn(lo,co,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===po)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},lu=class extends Zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var cd="\\[\\]\\.:\\/",xx=new RegExp("["+cd+"]","g"),ud="[^"+cd+"]",yx="[^"+cd.replace("\\.","")+"]",_x=/((?:WC+[\/:])*)/.source.replace("WC",ud),Mx=/(WCOD+)?/.source.replace("WCOD",yx),bx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ud),Sx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ud),wx=new RegExp("^"+_x+Mx+bx+Sx+"$"),Tx=["material","materials","bones","map"],If=class{constructor(t,e,n){let s=n||Tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Tn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xx,"")}static parseTrackName(t){let e=wx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Fe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tn.Composite=If;Tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tn.prototype.GetterByBindingType=[Tn.prototype._getValue_direct,Tn.prototype._getValue_array,Tn.prototype._getValue_arrayElement,Tn.prototype._getValue_toArray];Tn.prototype.SetterByBindingTypeAndVersioning=[[Tn.prototype._setValue_direct,Tn.prototype._setValue_direct_setNeedsUpdate,Tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_array,Tn.prototype._setValue_array_setNeedsUpdate,Tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_arrayElement,Tn.prototype._setValue_arrayElement_setNeedsUpdate,Tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_fromArray,Tn.prototype._setValue_fromArray_setNeedsUpdate,Tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p3=new Float32Array(1);var M0=new De,Ka=class{constructor(t,e,n=0,s=1/0){this.ray=new tr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new xo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Fe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return M0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(M0),this}intersectObject(t,e=!0,n=[]){return Lf(t,this,n,e),n.sort(b0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Lf(t[s],this,n,e);return n.sort(b0),n}};function b0(i,t){return i.distance-t.distance}function Lf(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Lf(r[o],t,e,!0)}}var Co=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ve(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ve(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var gd=class gd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};gd.prototype.isMatrix2=!0;var Df=gd;var Za=class extends rs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function hd(i,t,e,n){let s=Ax(n);switch(e){case $f:return i*t;case yu:return i*t/s.components*s.byteLength;case _u:return i*t/s.components*s.byteLength;case or:return i*t*2/s.components*s.byteLength;case Mu:return i*t*2/s.components*s.byteLength;case Jf:return i*t*3/s.components*s.byteLength;case as:return i*t*4/s.components*s.byteLength;case bu:return i*t*4/s.components*s.byteLength;case el:case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case il:case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wu:case Au:return Math.max(i,16)*Math.max(t,8)/4;case Su:case Tu:return Math.max(i,8)*Math.max(t,8)/2;case Eu:case Cu:case Pu:case Iu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ru:case rl:case Lu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Du:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fu:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Uu:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ou:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ku:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Gu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Yu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qu:case Ku:case Zu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $u:case Ju:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ol:case ju:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ax(i){switch(i){case fi:case Yf:return{byteLength:1,components:1};case Lo:case qf:case zi:return{byteLength:2,components:1};case vu:case xu:return{byteLength:2,components:4};case os:case gu:case Ji:return{byteLength:4,components:1};case Kf:case Zf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Im(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Cx(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],v=h[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let v=h[f];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Rx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Px=`#ifdef USE_ALPHAHASH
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
#endif`,Ix=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fx=`#ifdef USE_AOMAP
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
#endif`,Ux=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ox=`#ifdef USE_BATCHING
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
#endif`,zx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gx=`#ifdef USE_IRIDESCENCE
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
#endif`,Vx=`#ifdef USE_BUMPMAP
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
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jx=`#define PI 3.141592653589793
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
} // validated`,Qx=`vec3 transformedNormal = objectNormal;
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
#endif`,ty=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ey=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ny=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sy="gl_FragColor = linearToOutputTexel( gl_FragColor );",ry=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,oy=`#ifdef USE_ENVMAP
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
#endif`,ay=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ly=`#ifdef USE_ENVMAP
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
#endif`,cy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uy=`#ifdef USE_ENVMAP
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
#endif`,hy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,py=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,my=`#ifdef USE_GRADIENTMAP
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
}`,gy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_y=`#ifdef USE_ENVMAP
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
#endif`,My=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,by=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ty=`PhysicalMaterial material;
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
#endif`,Ay=`uniform sampler2D dfgLUT;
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
}`,Ey=`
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
#endif`,Cy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ry=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Py=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Iy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ly=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ny=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Oy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zy=`#if defined( USE_POINTS_UV )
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
#endif`,By=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ky=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wy=`#ifdef USE_MORPHTARGETS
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
#endif`,Xy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$y=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jy=`#ifdef USE_NORMALMAP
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
#endif`,jy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d2=`float getShadowMask() {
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
}`,p2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m2=`#ifdef USE_SKINNING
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
#endif`,g2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v2=`#ifdef USE_SKINNING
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
#endif`,x2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b2=`#ifdef USE_TRANSMISSION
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
#endif`,S2=`#ifdef USE_TRANSMISSION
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
#endif`,w2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R2=`uniform sampler2D t2D;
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
}`,P2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I2=`uniform float backgroundBlurriness;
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
}`,L2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N2=`#include <common>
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
}`,F2=`#if DEPTH_PACKING == 3200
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
}`,U2=`#define DISTANCE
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
}`,O2=`#define DISTANCE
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
}`,z2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k2=`uniform float scale;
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
}`,H2=`uniform vec3 diffuse;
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
}`,G2=`#include <common>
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
}`,V2=`uniform vec3 diffuse;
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
}`,W2=`#define LAMBERT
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
}`,X2=`#define LAMBERT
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
}`,Y2=`#define MATCAP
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
}`,q2=`#define MATCAP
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
}`,K2=`#define NORMAL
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
}`,Z2=`#define NORMAL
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
}`,$2=`#define PHONG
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
}`,J2=`#define PHONG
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
}`,j2=`#define STANDARD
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
}`,Q2=`#define STANDARD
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
}`,t_=`#define TOON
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
}`,e_=`#define TOON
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
}`,n_=`uniform float size;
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#include <common>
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
}`,r_=`uniform vec3 color;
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
}`,o_=`uniform float rotation;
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
}`,a_=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Rx,alphahash_pars_fragment:Px,alphamap_fragment:Ix,alphamap_pars_fragment:Lx,alphatest_fragment:Dx,alphatest_pars_fragment:Nx,aomap_fragment:Fx,aomap_pars_fragment:Ux,batching_pars_vertex:Ox,batching_vertex:zx,begin_vertex:Bx,beginnormal_vertex:kx,bsdfs:Hx,iridescence_fragment:Gx,bumpmap_pars_fragment:Vx,clipping_planes_fragment:Wx,clipping_planes_pars_fragment:Xx,clipping_planes_pars_vertex:Yx,clipping_planes_vertex:qx,color_fragment:Kx,color_pars_fragment:Zx,color_pars_vertex:$x,color_vertex:Jx,common:jx,defaultnormal_vertex:Qx,displacementmap_pars_vertex:ty,displacementmap_vertex:ey,emissivemap_fragment:ny,emissivemap_pars_fragment:iy,colorspace_fragment:sy,colorspace_pars_fragment:ry,envmap_fragment:oy,envmap_common_pars_fragment:ay,envmap_pars_fragment:ly,envmap_pars_vertex:cy,envmap_physical_pars_fragment:_y,envmap_vertex:uy,fog_vertex:hy,fog_pars_vertex:fy,fog_fragment:dy,fog_pars_fragment:py,gradientmap_pars_fragment:my,lightmap_pars_fragment:gy,lights_lambert_fragment:vy,lights_lambert_pars_fragment:xy,lights_pars_begin:yy,lights_toon_fragment:My,lights_toon_pars_fragment:by,lights_phong_fragment:Sy,lights_phong_pars_fragment:wy,lights_physical_fragment:Ty,lights_physical_pars_fragment:Ay,lights_fragment_begin:Ey,lights_fragment_maps:Cy,lights_fragment_end:Ry,lightprobes_pars_fragment:Py,logdepthbuf_fragment:Iy,logdepthbuf_pars_fragment:Ly,logdepthbuf_pars_vertex:Dy,logdepthbuf_vertex:Ny,map_fragment:Fy,map_pars_fragment:Uy,map_particle_fragment:Oy,map_particle_pars_fragment:zy,metalnessmap_fragment:By,metalnessmap_pars_fragment:ky,morphinstance_vertex:Hy,morphcolor_vertex:Gy,morphnormal_vertex:Vy,morphtarget_pars_vertex:Wy,morphtarget_vertex:Xy,normal_fragment_begin:Yy,normal_fragment_maps:qy,normal_pars_fragment:Ky,normal_pars_vertex:Zy,normal_vertex:$y,normalmap_pars_fragment:Jy,clearcoat_normal_fragment_begin:jy,clearcoat_normal_fragment_maps:Qy,clearcoat_pars_fragment:t2,iridescence_pars_fragment:e2,opaque_fragment:n2,packing:i2,premultiplied_alpha_fragment:s2,project_vertex:r2,dithering_fragment:o2,dithering_pars_fragment:a2,roughnessmap_fragment:l2,roughnessmap_pars_fragment:c2,shadowmap_pars_fragment:u2,shadowmap_pars_vertex:h2,shadowmap_vertex:f2,shadowmask_pars_fragment:d2,skinbase_vertex:p2,skinning_pars_vertex:m2,skinning_vertex:g2,skinnormal_vertex:v2,specularmap_fragment:x2,specularmap_pars_fragment:y2,tonemapping_fragment:_2,tonemapping_pars_fragment:M2,transmission_fragment:b2,transmission_pars_fragment:S2,uv_pars_fragment:w2,uv_pars_vertex:T2,uv_vertex:A2,worldpos_vertex:E2,background_vert:C2,background_frag:R2,backgroundCube_vert:P2,backgroundCube_frag:I2,cube_vert:L2,cube_frag:D2,depth_vert:N2,depth_frag:F2,distance_vert:U2,distance_frag:O2,equirect_vert:z2,equirect_frag:B2,linedashed_vert:k2,linedashed_frag:H2,meshbasic_vert:G2,meshbasic_frag:V2,meshlambert_vert:W2,meshlambert_frag:X2,meshmatcap_vert:Y2,meshmatcap_frag:q2,meshnormal_vert:K2,meshnormal_frag:Z2,meshphong_vert:$2,meshphong_frag:J2,meshphysical_vert:j2,meshphysical_frag:Q2,meshtoon_vert:t_,meshtoon_frag:e_,points_vert:n_,points_frag:i_,shadow_vert:s_,shadow_frag:r_,sprite_vert:o_,sprite_frag:a_},ye={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},ms={basic:{uniforms:di([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:di([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:di([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:di([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:di([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:di([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:di([ye.points,ye.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:di([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:di([ye.common,ye.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:di([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:di([ye.sprite,ye.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:di([ye.common,ye.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:di([ye.lights,ye.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};ms.physical={uniforms:di([ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var th={r:0,b:0,g:0},l_=new De,Lm=new ze;Lm.set(-1,0,0,0,1,0,0,0,1);function c_(i,t,e,n,s,r){let o=new Zt(0),a=s===!0?0:1,l,c,u=null,h=0,d=null;function f(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let b=S.backgroundBlurriness>0;w=t.get(w,b)}return w}function p(S){let w=!1,b=f(S);b===null?m(o,a):b&&b.isColor&&(m(b,1),w=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,w){let b=f(w);b&&b.isCubeTexture?(c===void 0&&(c=new se(new Re(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:Dr(ms.backgroundCube.uniforms),vertexShader:ms.backgroundCube.vertexShader,fragmentShader:ms.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,x,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(l_.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lm),c.material.toneMapped=tn.getTransfer(b.colorSpace)!==mn,(u!==b||h!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,h=b.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new se(new Be(2,2),new Le({name:"BackgroundMaterial",uniforms:Dr(ms.background.uniforms),vertexShader:ms.background.vertexShader,fragmentShader:ms.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=tn.getTransfer(b.colorSpace)!==mn,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||h!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,h=b.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,w){S.getRGB(th,ld(i)),e.buffers.color.setClear(th.r,th.g,th.b,w,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,w=1){o.set(S),a=w,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,m(o,a)},render:p,addToRenderList:v,dispose:g}}function u_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(P,O,B,D,$){let H=!1,q=h(P,D,B,O);r!==q&&(r=q,c(r.object)),H=f(P,D,B,$),H&&p(P,D,B,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,b(P,O,B,D),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function h(P,O,B,D){let $=D.wireframe===!0,H=n[O.id];H===void 0&&(H={},n[O.id]=H);let q=P.isInstancedMesh===!0?P.id:0,mt=H[q];mt===void 0&&(mt={},H[q]=mt);let st=mt[B.id];st===void 0&&(st={},mt[B.id]=st);let z=st[$];return z===void 0&&(z=d(l()),st[$]=z),z}function d(P){let O=[],B=[],D=[];for(let $=0;$<e;$++)O[$]=0,B[$]=0,D[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:B,attributeDivisors:D,object:P,attributes:{},index:null}}function f(P,O,B,D){let $=r.attributes,H=O.attributes,q=0,mt=B.getAttributes();for(let st in mt)if(mt[st].location>=0){let L=$[st],ut=H[st];if(ut===void 0&&(st==="instanceMatrix"&&P.instanceMatrix&&(ut=P.instanceMatrix),st==="instanceColor"&&P.instanceColor&&(ut=P.instanceColor)),L===void 0||L.attribute!==ut||ut&&L.data!==ut.data)return!0;q++}return r.attributesNum!==q||r.index!==D}function p(P,O,B,D){let $={},H=O.attributes,q=0,mt=B.getAttributes();for(let st in mt)if(mt[st].location>=0){let L=H[st];L===void 0&&(st==="instanceMatrix"&&P.instanceMatrix&&(L=P.instanceMatrix),st==="instanceColor"&&P.instanceColor&&(L=P.instanceColor));let ut={};ut.attribute=L,L&&L.data&&(ut.data=L.data),$[st]=ut,q++}r.attributes=$,r.attributesNum=q,r.index=D}function v(){let P=r.newAttributes;for(let O=0,B=P.length;O<B;O++)P[O]=0}function m(P){g(P,0)}function g(P,O){let B=r.newAttributes,D=r.enabledAttributes,$=r.attributeDivisors;B[P]=1,D[P]===0&&(i.enableVertexAttribArray(P),D[P]=1),$[P]!==O&&(i.vertexAttribDivisor(P,O),$[P]=O)}function S(){let P=r.newAttributes,O=r.enabledAttributes;for(let B=0,D=O.length;B<D;B++)O[B]!==P[B]&&(i.disableVertexAttribArray(B),O[B]=0)}function w(P,O,B,D,$,H,q){q===!0?i.vertexAttribIPointer(P,O,B,$,H):i.vertexAttribPointer(P,O,B,D,$,H)}function b(P,O,B,D){v();let $=D.attributes,H=B.getAttributes(),q=O.defaultAttributeValues;for(let mt in H){let st=H[mt];if(st.location>=0){let z=$[mt];if(z===void 0&&(mt==="instanceMatrix"&&P.instanceMatrix&&(z=P.instanceMatrix),mt==="instanceColor"&&P.instanceColor&&(z=P.instanceColor)),z!==void 0){let L=z.normalized,ut=z.itemSize,gt=t.get(z);if(gt===void 0)continue;let nt=gt.buffer,Q=gt.type,tt=gt.bytesPerElement,At=Q===i.INT||Q===i.UNSIGNED_INT||z.gpuType===gu;if(z.isInterleavedBufferAttribute){let ot=z.data,Gt=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,re=z.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let Vt=0;Vt<st.locationSize;Vt++)g(st.location+Vt,ot.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Vt=0;Vt<st.locationSize;Vt++)m(st.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let Vt=0;Vt<st.locationSize;Vt++)w(st.location+Vt,ut/st.locationSize,Q,L,Gt*tt,(re+ut/st.locationSize*Vt)*tt,At)}else{if(z.isInstancedBufferAttribute){for(let ot=0;ot<st.locationSize;ot++)g(st.location+ot,z.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ot=0;ot<st.locationSize;ot++)m(st.location+ot);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let ot=0;ot<st.locationSize;ot++)w(st.location+ot,ut/st.locationSize,Q,L,ut*tt,ut/st.locationSize*ot*tt,At)}}else if(q!==void 0){let L=q[mt];if(L!==void 0)switch(L.length){case 2:i.vertexAttrib2fv(st.location,L);break;case 3:i.vertexAttrib3fv(st.location,L);break;case 4:i.vertexAttrib4fv(st.location,L);break;default:i.vertexAttrib1fv(st.location,L)}}}}S()}function M(){I();for(let P in n){let O=n[P];for(let B in O){let D=O[B];for(let $ in D){let H=D[$];for(let q in H)u(H[q].object),delete H[q];delete D[$]}}delete n[P]}}function x(P){if(n[P.id]===void 0)return;let O=n[P.id];for(let B in O){let D=O[B];for(let $ in D){let H=D[$];for(let q in H)u(H[q].object),delete H[q];delete D[$]}}delete n[P.id]}function y(P){for(let O in n){let B=n[O];for(let D in B){let $=B[D];if($[P.id]===void 0)continue;let H=$[P.id];for(let q in H)u(H[q].object),delete H[q];delete $[P.id]}}}function _(P){for(let O in n){let B=n[O],D=P.isInstancedMesh===!0?P.id:0,$=B[D];if($!==void 0){for(let H in $){let q=$[H];for(let mt in q)u(q[mt].object),delete q[mt];delete $[H]}delete B[D],Object.keys(B).length===0&&delete n[O]}}}function I(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:A,dispose:M,releaseStatesOfGeometry:x,releaseStatesOfObject:_,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function h_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function f_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==as&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let _=y===zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==fi&&y!==Ji&&!_&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Ne("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),x=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:b,maxSamples:M,samples:x}}function d_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Li,a=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let S=r?0:n,w=S*4,b=g.clippingState||null;l.value=b,b=u(p,d,w,f);for(let M=0;M!==w;++M)b[M]=e[M];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,p){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=f+v*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,b=f;w!==v;++w,b+=4)o.copy(h[w]).applyMatrix4(S,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var cl=class extends oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Pa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Re(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:Dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:Ns});r.uniforms.tEquirect.value=e;let o=new se(s,r),a=e.minFilter;return e.minFilter===Fs&&(e.minFilter=Bn),new Eo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},um=256,p_=3,m_=20,Dm=256,Nm=16,g_=3,v_=new X,x_=new Zt,Fo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Eo(1,10,null),this._boxMesh=new se(new Re(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=v_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(x_));let m=new Eo(n,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(um,sd(t))}_fromTexture(t,e){t.mapping===Ir||t.mapping===Io?this._setSize(t.image.length===0?um:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=hm(t,!1,!1),n=Math.log2(t)-p_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ir||t.mapping===Io?(this._cubemapMaterial===null&&(this._cubemapMaterial=dm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fm()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=y_(),this._integrationMaterial=__());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Nm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-g_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Dm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=M_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function hm(i,t,e){return new cl(i,{minFilter:Fs,generateMipmaps:t,type:zi,colorSpace:Ma,depthBuffer:e})}function ul(i,t,e){return new Le({name:i,uniforms:t,vertexShader:Ke.cube_vert,fragmentShader:e,side:Xn,blending:Ns,depthTest:!1,depthWrite:!1})}function y_(){return ul("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dm}u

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
	`)}function __(){return ul("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nm}},`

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
	`)}function M_(){return ul("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${m_}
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
	`)}function fm(){return ul("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dm(){return ul("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function b_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===du||f===pu)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new cl(p.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===du||f===pu,v=f===Ir||f===Io;if(p||v){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Fo(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let S=d.image;return p&&S&&S.height>0||v&&S&&l(S)?(n===null&&(n=new Fo(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===du?d.mapping=Ir:f===pu&&(d.mapping=Io),d}function l(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function S_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ma("WebGLRenderer: "+n+" extension not supported."),s}}}function w_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function h(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let S=v!==null?v.array.length:m.array.length/3-1,w=m.count>=65535?Ca:Ea,b=new w(Math.ceil(S/3)*6,1),M=b.array;if(v!==null){let y=v.array;g=v.version;for(let _=0,I=0;_<S;_+=3){let A=y[_+0],P=y[_+1],O=y[_+2];M[I++]=A,M[I++]=P,M[I++]=P,M[I++]=O,M[I++]=O,M[I++]=A}}else{g=m.version;for(let y=0,_=0;y<S;y+=3){let I=y+0,A=y+1,P=y+2;M[_++]=I,M[_++]=A,M[_++]=A,M[_++]=P,M[_++]=P,M[_++]=I}}b.version=g;let x=r.get(p);x&&t.remove(x),r.set(p,b)}function d(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function T_(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*o),e.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),e.update(d,n,f))}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function A_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Fe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function E_(i,t,e){let n=new WeakMap,s=new un;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let I=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),v===!0&&(w=3);let b=a.attributes.position.count*w,M=1;b>t.maxTextureSize&&(M=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let x=new Float32Array(b*M*4*h),y=new Ta(x,b,M,h);y.type=Ji,y.needsUpdate=!0;let _=w*4;for(let A=0;A<h;A++){let P=m[A],O=g[A],B=S[A],D=b*M*4*A;for(let $=0;$<P.count;$++){let H=$*_;f===!0&&(s.fromBufferAttribute(P,$),x[D+H+0]=s.x,x[D+H+1]=s.y,x[D+H+2]=s.z,x[D+H+3]=0),p===!0&&(s.fromBufferAttribute(O,$),x[D+H+4]=s.x,x[D+H+5]=s.y,x[D+H+6]=s.z,x[D+H+7]=0),v===!0&&(s.fromBufferAttribute(B,$),x[D+H+8]=s.x,x[D+H+9]=s.y,x[D+H+10]=s.z,x[D+H+11]=B.itemSize===4?s.w:1)}}d={count:h,texture:y,size:new ie(b,M)},n.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function C_(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var R_={[Bf]:"LINEAR_TONE_MAPPING",[kf]:"REINHARD_TONE_MAPPING",[Hf]:"CINEON_TONE_MAPPING",[Gf]:"ACES_FILMIC_TONE_MAPPING",[Qa]:"AGX_TONE_MAPPING",[Wf]:"NEUTRAL_TONE_MAPPING",[Vf]:"CUSTOM_TONE_MAPPING"};function P_(i,t,e,n,s,r){let o=new oi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new gn;u.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ke([0,2,0,0,2,0],2));let h=new Zc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new se(u,h),f=new Pr(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,S=null,w=[],b=!1;this.setSize=function(M,x){o.setSize(M,x),a!==null&&a.setSize(M,x),l!==null&&l.setSize(M,x);for(let y=0;y<w.length;y++){let _=w[y];_.setSize&&_.setSize(M,x)}},this.setEffects=function(M){w=M,b=w.length>0&&w[0].isRenderPass===!0;let x=o.width,y=o.height;w.length>0&&a===null&&(a=new oi(x,y,{type:zi,depthBuffer:!1,stencilBuffer:!1}),l=new oi(x,y,{type:zi,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&w.some(I=>I.needsDepthTexture===!0);_!==(o.depthTexture!==null)&&(_===!0&&c===null&&(c=new Ds(x,y),r===!0&&(c.format=Us,c.type=Lr)),o.dispose(),o.depthTexture=_?c:null,o.resolveDepthBuffer=_,o.storeMultisampledDepthBuffer=_);for(let I=0;I<w.length;I++){let A=w[I];A.setSize&&A.setSize(x,y),_&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(M,x){if(m||M.toneMapping===$i&&w.length===0)return!1;if(S=x,x!==null){let y=x.width,_=x.height;(o.width!==y||o.height!==_)&&this.setSize(y,_)}return b===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=$i,!0},this.hasRenderPass=function(){return b},this.end=function(M,x){M.toneMapping=g,m=!0;let y=o,_=a;for(let I=0;I<w.length;I++){let A=w[I];A.enabled!==!1&&(A.render(M,_,y,x),A.needsSwap!==!1&&(y=_,_=_===a?l:a))}if(p!==M.outputColorSpace||v!==M.toneMapping){p=M.outputColorSpace,v=M.toneMapping,h.defines={},tn.getTransfer(p)===mn&&(h.defines.SRGB_TRANSFER="");let I=R_[v];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,M.setRenderTarget(S),M.render(d,f),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Fm=new ri,Um=new Ds(1,1),Om=new Ia(1),zm=new Ta,Bm=new kc,km=new Pa,pm=[],mm=[],gm=new Float32Array(16),vm=new Float32Array(9),xm=new Float32Array(4);function Uo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=pm[s];if(r===void 0&&(r=new Float32Array(s),pm[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Jn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function jn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ih(i,t){let e=mm[t];e===void 0&&(e=new Int32Array(t),mm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function I_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Jn(e,t))return;i.uniform2fv(this.addr,t),jn(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Jn(e,t))return;i.uniform3fv(this.addr,t),jn(e,t)}}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Jn(e,t))return;i.uniform4fv(this.addr,t),jn(e,t)}}function F_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Jn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),jn(e,t)}else{if(Jn(e,n))return;xm.set(n),i.uniformMatrix2fv(this.addr,!1,xm),jn(e,n)}}function U_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Jn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),jn(e,t)}else{if(Jn(e,n))return;vm.set(n),i.uniformMatrix3fv(this.addr,!1,vm),jn(e,n)}}function O_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Jn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),jn(e,t)}else{if(Jn(e,n))return;gm.set(n),i.uniformMatrix4fv(this.addr,!1,gm),jn(e,n)}}function z_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Jn(e,t))return;i.uniform2iv(this.addr,t),jn(e,t)}}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Jn(e,t))return;i.uniform3iv(this.addr,t),jn(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Jn(e,t))return;i.uniform4iv(this.addr,t),jn(e,t)}}function G_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Jn(e,t))return;i.uniform2uiv(this.addr,t),jn(e,t)}}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Jn(e,t))return;i.uniform3uiv(this.addr,t),jn(e,t)}}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Jn(e,t))return;i.uniform4uiv(this.addr,t),jn(e,t)}}function sh(i){return i.version===0&&(i.compareFunction=td,i.needsUpdate=!0),i}function Y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sh(Um):r=Fm,e.setTexture2D(t||r,s)}function q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bm,s)}function K_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sh(Om):r=km,e.setTextureCube(t||r,s)}function Z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zm,s)}function $_(i){switch(i){case 5126:return I_;case 35664:return L_;case 35665:return D_;case 35666:return N_;case 35674:return F_;case 35675:return U_;case 35676:return O_;case 5124:case 35670:return z_;case 35667:case 35671:return B_;case 35668:case 35672:return k_;case 35669:case 35673:return H_;case 5125:return G_;case 36294:return V_;case 36295:return W_;case 36296:return X_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return q_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return Z_}}function J_(i,t){i.uniform1fv(this.addr,t)}function j_(i,t){let e=Uo(t,this.size,2);i.uniform2fv(this.addr,e)}function Q_(i,t){let e=Uo(t,this.size,3);i.uniform3fv(this.addr,e)}function tM(i,t){let e=Uo(t,this.size,4);i.uniform4fv(this.addr,e)}function eM(i,t){let e=Uo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function nM(i,t){let e=Uo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function iM(i,t){let e=Uo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sM(i,t){i.uniform1iv(this.addr,t)}function rM(i,t){i.uniform2iv(this.addr,t)}function oM(i,t){i.uniform3iv(this.addr,t)}function aM(i,t){i.uniform4iv(this.addr,t)}function lM(i,t){i.uniform1uiv(this.addr,t)}function cM(i,t){i.uniform2uiv(this.addr,t)}function uM(i,t){i.uniform3uiv(this.addr,t)}function hM(i,t){i.uniform4uiv(this.addr,t)}function fM(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);Jn(n,r)||(i.uniform1iv(this.addr,r),jn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=sh(Um):o=Fm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function dM(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);Jn(n,r)||(i.uniform1iv(this.addr,r),jn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Bm,r[o])}function pM(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);Jn(n,r)||(i.uniform1iv(this.addr,r),jn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=sh(Om):o=km;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function mM(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);Jn(n,r)||(i.uniform1iv(this.addr,r),jn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||zm,r[o])}function gM(i){switch(i){case 5126:return J_;case 35664:return j_;case 35665:return Q_;case 35666:return tM;case 35674:return eM;case 35675:return nM;case 35676:return iM;case 5124:case 35670:return sM;case 35667:case 35671:return rM;case 35668:case 35672:return oM;case 35669:case 35673:return aM;case 5125:return lM;case 36294:return cM;case 36295:return uM;case 36296:return hM;case 35678:case 36198:case 36298:case 36306:case 35682:return fM;case 35679:case 36299:case 36307:return dM;case 35680:case 36300:case 36308:case 36293:return pM;case 36289:case 36303:case 36311:case 36292:return mM}}var yd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$_(e.type)}},_d=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gM(e.type)}},Md=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},vd=/(\w+)(\])?(\[|\.)?/g;function ym(i,t){i.seq.push(t),i.map[t.id]=t}function vM(i,t,e){let n=i.name,s=n.length;for(vd.lastIndex=0;;){let r=vd.exec(n),o=vd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ym(e,c===void 0?new yd(a,i,t):new _d(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Md(a),ym(e,h)),e=h}}}var No=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);vM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function _m(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var xM=37297,yM=0;function _M(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Mm=new ze;function MM(i){tn._getMatrix(Mm,tn.workingColorSpace,i);let t=`mat3( ${Mm.elements.map(e=>e.toFixed(4))} )`;switch(tn.getTransfer(i)){case ba:return[t,"LinearTransferOETF"];case mn:return[t,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+_M(i.getShaderSource(t),a)}else return r}function bM(i,t){let e=MM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var SM={[Bf]:"Linear",[kf]:"Reinhard",[Hf]:"Cineon",[Gf]:"ACESFilmic",[Qa]:"AgX",[Wf]:"Neutral",[Vf]:"Custom"};function wM(i,t){let e=SM[t];return e===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var eh=new X;function TM(){tn.getLuminanceCoefficients(eh);let i=eh.x.toFixed(4),t=eh.y.toFixed(4),e=eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function AM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ll).join(`
`)}function EM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function CM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ll(i){return i!==""}function Sm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var RM=/^[ \t]*#include +<([\w\d./]+)>/gm;function bd(i){return i.replace(RM,PM)}function PM(i,t){let e=Ke[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bd(e)}var IM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tm(i){return i.replace(IM,LM)}function LM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Am(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var DM={[$a]:"SHADOWMAP_TYPE_PCF",[Ro]:"SHADOWMAP_TYPE_VSM"};function NM(i){return DM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var FM={[Io]:"ENVMAP_MODE_REFRACTION"};function UM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":FM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var OM={[fu]:"ENVMAP_BLENDING_MULTIPLY",[k0]:"ENVMAP_BLENDING_MIX",[H0]:"ENVMAP_BLENDING_ADD"};function zM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":OM[i.combine]||"ENVMAP_BLENDING_NONE"}function BM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=NM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=UM(e),h=zM(e),d=AM(e),f=EM(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ll).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ll).join(`
`),m.length>0&&(m+=`
`)):(v=[Am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ll).join(`
`),m=[Am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?Ke.tonemapping_pars_fragment:"",e.toneMapping!==$i?wM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,bM("linearToOutputTexel",e.outputColorSpace),TM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ll).join(`
`)),o=bd(o),o=Sm(o,e),o=wm(o,e),a=bd(a),a=Sm(a,e),a=wm(a,e),o=Tm(o),a=Tm(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===nd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+v+o,w=g+m+a,b=_m(s,s.VERTEX_SHADER,S),M=_m(s,s.FRAGMENT_SHADER,w);s.attachShader(p,b),s.attachShader(p,M),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function x(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(b)||"",B=s.getShaderInfoLog(M)||"",D=P.trim(),$=O.trim(),H=B.trim(),q=!0,mt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,M);else{let st=bm(s,b,"vertex"),z=bm(s,M,"fragment");Fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+st+`
`+z)}else D!==""?Ne("WebGLProgram: Program Info Log:",D):($===""||H==="")&&(mt=!1);mt&&(A.diagnostics={runnable:q,programLog:D,vertexShader:{log:$,prefix:v},fragmentShader:{log:H,prefix:m}})}s.deleteShader(b),s.deleteShader(M),y=new No(s,p),_=CM(s,p)}let y;this.getUniforms=function(){return y===void 0&&x(this),y};let _;this.getAttributes=function(){return _===void 0&&x(this),_};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,xM)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=M,this}var kM=0,Sd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wd(t),e.set(t,n)),n}},wd=class{constructor(t){this.id=kM++,this.code=t,this.usedTimes=0}};function HM(i){return i===or||i===rl||i===ol}function GM(i,t,e,n,s,r){let o=new xo,a=new Sd,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,_,I,A,P,O){let B=A.fog,D=P.geometry,$=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,q=t.get(y.envMap||$,H),mt=d[y.type],st=n.precision;y.precision!==null&&(st=n.getMaxPrecision(y.precision),st!==y.precision&&Ne("WebGLProgram.getParameters:",y.precision,"not supported, using",st,"instead."));let z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,L=z!==void 0?z.length:0,ut=0;D.morphAttributes.position!==void 0&&(ut=1),D.morphAttributes.normal!==void 0&&(ut=2),D.morphAttributes.color!==void 0&&(ut=3);let gt,nt,Q,tt;if(mt){let Rt=ms[mt];gt=Rt.vertexShader,nt=Rt.fragmentShader}else{gt=y.vertexShader,nt=y.fragmentShader;let Rt=a.getVertexShaderStage(y),Z=a.getFragmentShaderStage(y);a.update(y,Rt,Z),Q=Rt.id,tt=Z.id}let At=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),Gt=P.isInstancedMesh===!0,re=P.isBatchedMesh===!0,Vt=!!y.map,Ut=!!y.matcap,oe=!!q,Lt=oe&&q.isPMREMTexture===!0,Wt=!!y.aoMap,qt=!!y.lightMap,te=!!y.bumpMap&&y.wireframe===!1,Yt=!!y.normalMap,me=!!y.displacementMap,Qt=!!y.emissiveMap,Kt=!!y.metalnessMap,le=!!y.roughnessMap,ae=y.anisotropy>0,K=y.clearcoat>0,be=y.diffuseRoughness>0,xe=y.dispersion>0,pe=y.retroreflectivity>0,Dt=y.iridescence>0,wt=y.sheen>0,Nt=y.transmission>0,Jt=ae&&!!y.anisotropyMap,F=K&&!!y.clearcoatMap,T=K&&!!y.clearcoatNormalMap,V=K&&!!y.clearcoatRoughnessMap,ct=be&&!!y.diffuseRoughnessMap,ht=Dt&&!!y.iridescenceMap,Et=Dt&&!!y.iridescenceThicknessMap,Ot=wt&&!!y.sheenColorMap,xt=wt&&!!y.sheenRoughnessMap,St=!!y.specularMap,zt=!!y.specularColorMap,W=!!y.specularIntensityMap,Tt=Nt&&!!y.transmissionMap,C=Nt&&!!y.thicknessMap,U=!!y.gradientMap,j=!!y.alphaMap,J=y.alphaTest>0,N=!!y.alphaHash,ft=!!y.extensions,at=$i;y.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(at=i.toneMapping);let vt=Lt?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Ct={shaderID:mt,shaderType:y.type,shaderName:y.name,vertexShader:gt,fragmentShader:nt,defines:y.defines,customVertexShaderID:Q,customFragmentShaderID:tt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:st,batching:re,batchingColor:re&&P._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&P.instanceColor!==null,instancingMorph:Gt&&P.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:tn.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Vt,matcap:Ut,envMap:oe,envMapMode:oe&&q.mapping,envMapPMREM:Lt,envMapMaxLod:Lt?vt.length-1:null,envMapSize:Lt?vt[0].width:null,aoMap:Wt,lightMap:qt,bumpMap:te,normalMap:Yt,displacementMap:me,emissiveMap:Qt,normalMapObjectSpace:Yt&&y.normalMapType===W0,normalMapTangentSpace:Yt&&y.normalMapType===Do,packedNormalMap:Yt&&y.normalMapType===Do&&HM(y.normalMap.format),metalnessMap:Kt,roughnessMap:le,anisotropy:ae,anisotropyMap:Jt,clearcoat:K,clearcoatMap:F,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:be,diffuseRoughnessMap:ct,dispersion:xe,retroreflection:pe,iridescence:Dt,iridescenceMap:ht,iridescenceThicknessMap:Et,sheen:wt,sheenColorMap:Ot,sheenRoughnessMap:xt,specularMap:St,specularColorMap:zt,specularIntensityMap:W,transmission:Nt,transmissionMap:Tt,thicknessMap:C,gradientMap:U,opaque:y.transparent===!1&&y.blending===Po&&y.alphaToCoverage===!1,alphaMap:j,alphaTest:J,alphaHash:N,combine:y.combine,mapUv:Vt&&f(y.map.channel),aoMapUv:Wt&&f(y.aoMap.channel),lightMapUv:qt&&f(y.lightMap.channel),bumpMapUv:te&&f(y.bumpMap.channel),normalMapUv:Yt&&f(y.normalMap.channel),displacementMapUv:me&&f(y.displacementMap.channel),emissiveMapUv:Qt&&f(y.emissiveMap.channel),metalnessMapUv:Kt&&f(y.metalnessMap.channel),roughnessMapUv:le&&f(y.roughnessMap.channel),anisotropyMapUv:Jt&&f(y.anisotropyMap.channel),clearcoatMapUv:F&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:xt&&f(y.sheenRoughnessMap.channel),specularMapUv:St&&f(y.specularMap.channel),specularColorMapUv:zt&&f(y.specularColorMap.channel),specularIntensityMapUv:W&&f(y.specularIntensityMap.channel),transmissionMapUv:Tt&&f(y.transmissionMap.channel),thicknessMapUv:C&&f(y.thicknessMap.channel),alphaMapUv:j&&f(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Yt||ae),vertexNormals:!!D.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(Vt||j),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||D.attributes.normal===void 0&&Yt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ot,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:ut,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:O.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Vt&&y.map.isVideoTexture===!0&&tn.getTransfer(y.map.colorSpace)===mn,decodeVideoTextureEmissive:Qt&&y.emissiveMap.isVideoTexture===!0&&tn.getTransfer(y.emissiveMap.colorSpace)===mn,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===qe,flipSided:y.side===Xn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ft&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&y.extensions.multiDraw===!0||re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function v(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)_.push(I),_.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(m(_,y),g(_,y),_.push(i.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function m(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapPMREM),y.push(_.envMapMaxLod),y.push(_.envMapSize),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.diffuseRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.numSunLights),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numSunLightShadows),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.numLightProbeGrids),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function g(y,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function S(y){let _=d[y.type],I;if(_){let A=ms[_];I=am.clone(A.uniforms)}else I=y.uniforms;return I}function w(y,_){let I=u.get(_);return I!==void 0?++I.usedTimes:(I=new BM(i,_,y,s),c.push(I),u.set(_,I)),I}function b(y){if(--y.usedTimes===0){let _=c.indexOf(y);c[_]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function M(y){a.remove(y)}function x(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:S,acquireProgram:w,releaseProgram:b,releaseShaderCache:M,programs:c,dispose:x}}function VM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function WM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Em(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,v,m,g){let S=i[t];return S===void 0?(S={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},i[t]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=p,S.materialVariant=o(d),S.groupOrder=v,S.renderOrder=d.renderOrder,S.z=m,S.group=g),t++,S}function l(d,f,p,v,m,g,S){S.reversedDepth===!0&&(m=-m);let w=a(d,f,p,v,m,g);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):e.push(w)}function c(d,f,p,v,m,g){let S=a(d,f,p,v,m,g);p.transmission>0?n.unshift(S):p.transparent===!0?s.unshift(S):e.unshift(S)}function u(d,f){e.length>1&&e.sort(d||WM),n.length>1&&n.sort(f||Em),s.length>1&&s.sort(f||Em)}function h(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function XM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Cm,i.set(n,[o])):s>=r.length?(o=new Cm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function YM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new Zt};break;case"SpotLight":e={position:new X,direction:new X,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function qM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var KM=0;function ZM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $M(i){let t=new YM,e=qM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let s=new X,r=new De,o=new De;function a(c){let u=0,h=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let f=0,p=0,v=0,m=0,g=0,S=0,w=0,b=0,M=0,x=0,y=0,_=0,I=0,A=0;c.sort(ZM);for(let O=0,B=c.length;O<B;O++){let D=c[O],$=D.color,H=D.intensity,q=D.distance,mt=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===or?mt=D.shadow.map.texture:mt=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=$.r*H,h+=$.g*H,d+=$.b*H;else if(D.isLightProbe){for(let st=0;st<9;st++)n.probe[st].addScaledVector(D.sh.coefficients[st],H);A++}else if(D.isSunLight){let st=t.get(D);if(st.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let z=D.shadow,L=e.get(D);L.shadowIntensity=z.intensity,L.shadowBias=z.bias,L.shadowNormalBias=z.normalBias,L.shadowRadius=z.radius,L.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[p]=L,n.sunShadowMap[p]=mt;let ut=z.getViewportCount();for(let gt=0;gt<ut;gt++)n.sunShadowMatrix[v+gt]=z.getMatrix(gt),n.sunShadowCascade[v+gt]=z._cascadeData[gt];v+=ut,p++}n.sun[f]=st,f++}else if(D.isDirectionalLight){let st=t.get(D);if(st.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let z=D.shadow,L=e.get(D);L.shadowIntensity=z.intensity,L.shadowBias=z.bias,L.shadowNormalBias=z.normalBias,L.shadowRadius=z.radius,L.shadowMapSize=z.mapSize,n.directionalShadow[m]=L,n.directionalShadowMap[m]=mt,n.directionalShadowMatrix[m]=D.shadow.matrix,M++}n.directional[m]=st,m++}else if(D.isSpotLight){let st=t.get(D);st.position.setFromMatrixPosition(D.matrixWorld),st.color.copy($).multiplyScalar(H),st.distance=q,st.coneCos=Math.cos(D.angle),st.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),st.decay=D.decay,n.spot[S]=st;let z=D.shadow;if(D.map&&(n.spotLightMap[_]=D.map,_++,z.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[S]=z.matrix,D.castShadow){let L=e.get(D);L.shadowIntensity=z.intensity,L.shadowBias=z.bias,L.shadowNormalBias=z.normalBias,L.shadowRadius=z.radius,L.shadowMapSize=z.mapSize,n.spotShadow[S]=L,n.spotShadowMap[S]=mt,y++}S++}else if(D.isRectAreaLight){let st=t.get(D);st.color.copy($).multiplyScalar(H),st.halfWidth.set(D.width*.5,0,0),st.halfHeight.set(0,D.height*.5,0),n.rectArea[w]=st,w++}else if(D.isPointLight){let st=t.get(D);if(st.color.copy(D.color).multiplyScalar(D.intensity),st.distance=D.distance,st.decay=D.decay,D.castShadow){let z=D.shadow,L=e.get(D);L.shadowIntensity=z.intensity,L.shadowBias=z.bias,L.shadowNormalBias=z.normalBias,L.shadowRadius=z.radius,L.shadowMapSize=z.mapSize,L.shadowCameraNear=z.camera.near,L.shadowCameraFar=z.camera.far,n.pointShadow[g]=L,n.pointShadowMap[g]=mt,n.pointShadowMatrix[g]=D.shadow.matrix,x++}n.point[g]=st,g++}else if(D.isHemisphereLight){let st=t.get(D);st.skyColor.copy(D.color).multiplyScalar(H),st.groundColor.copy(D.groundColor).multiplyScalar(H),n.hemi[b]=st,b++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let P=n.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==S||P.rectAreaLength!==w||P.hemiLength!==b||P.numSunShadows!==p||P.numDirectionalShadows!==M||P.numPointShadows!==x||P.numSpotShadows!==y||P.numSpotMaps!==_||P.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=m,n.spot.length=S,n.rectArea.length=w,n.point.length=g,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+_-I,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=A,P.sunLength=f,P.directionalLength=m,P.pointLength=g,P.spotLength=S,P.rectAreaLength=w,P.hemiLength=b,P.numSunShadows=p,P.numDirectionalShadows=M,P.numPointShadows=x,P.numSpotShadows=y,P.numSpotMaps=_,P.numLightProbes=A,n.version=KM++)}function l(c,u){let h=0,d=0,f=0,p=0,v=0,m=0,g=u.matrixWorldInverse;for(let S=0,w=c.length;S<w;S++){let b=c[S];if(b.isSunLight){let M=n.sun[h];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),h++}else if(b.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(b.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let M=n.rectArea[v];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Rm(i){let t=new $M(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function JM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Rm(i),t.set(s,[a])):r>=o.length?(a=new Rm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var jM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,QM=`uniform sampler2D shadow_pass;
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
}`,tb=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],eb=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Pm=new De,al=new X,xd=new X;function nb(i,t,e){let n=new fs,s=new ie,r=new ie,o=new un,a=new $c,l=new Jc,c={},u=e.maxTextureSize,h={[$n]:Xn,[Xn]:$n,[qe]:qe},d=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:jM,fragmentShader:QM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new gn;p.setAttribute("position",new Wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new se(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$a;let g=this.type;this.render=function(x,y,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||x.length===0)return;this.type===T0&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$a);let I=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ns),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let B=g!==this.type;B&&y.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach($=>$.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,$=x.length;D<$;D++){let H=x[D],q=H.shadow;if(q===void 0){Ne("WebGLShadowMap:",H,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let mt=q.getFrameExtents();s.multiply(mt),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/mt.x),s.x=r.x*mt.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/mt.y),s.y=r.y*mt.y,q.mapSize.y=r.y));let st=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=st,q.map===null||B===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Ro){if(H.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new oi(s.x,s.y,{format:or,type:zi,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),q.map.texture.name=H.name+".shadowMap",q.map.depthTexture=new Ds(s.x,s.y,Ji),q.map.depthTexture.name=H.name+".shadowMapDepth",q.map.depthTexture.format=Ps,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=ei,q.map.depthTexture.magFilter=ei}else H.isPointLight?(q.map=new cl(s.x),q.map.depthTexture=new Ia(s.x,os)):(q.map=new oi(s.x,s.y),q.map.depthTexture=new Ds(s.x,s.y,os)),q.map.depthTexture.name=H.name+".shadowMap",q.map.depthTexture.format=Ps,this.type===$a?(q.map.depthTexture.compareFunction=st?Qf:jf,q.map.depthTexture.minFilter=Bn,q.map.depthTexture.magFilter=Bn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=ei,q.map.depthTexture.magFilter=ei);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let z=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();H.isPointLight!==!0&&q.updateMatrices(H,_);let L=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:_.layers;for(let ut=0;ut<z;ut++){let gt=q.getCamera(ut);if(H.isPointLight){let nt=q.camera,Q=q.matrix,tt=H.distance||nt.far;tt!==nt.far&&(nt.far=tt,nt.updateProjectionMatrix()),al.setFromMatrixPosition(H.matrixWorld),nt.position.copy(al),xd.copy(nt.position),xd.add(tb[ut]),nt.up.copy(eb[ut]),nt.lookAt(xd),nt.updateMatrixWorld(),Q.makeTranslation(-al.x,-al.y,-al.z),Pm.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Pm,nt.coordinateSystem,nt.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,ut),i.clear();else{ut===0&&(i.setRenderTarget(q.map),i.clear());let nt=q.getViewport(ut);o.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),O.viewport(o)}n=q.getFrustum(ut),b(y,_,gt,H,L,this.type)}q.isPointLightShadow!==!0&&this.type===Ro&&S(q,_),q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,A,P)};function S(x,y){let _=t.update(v);d.defines.VSM_SAMPLES!==x.blurSamples&&(d.defines.VSM_SAMPLES=x.blurSamples,f.defines.VSM_SAMPLES=x.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),x.mapPass===null?x.mapPass=new oi(s.x,s.y,{format:or,type:zi}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),d.uniforms.shadow_pass.value=x.map.depthTexture,d.uniforms.resolution.value.set(x.map.width,x.map.height),d.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(y,null,_,d,v,null),f.uniforms.shadow_pass.value=x.mapPass.texture,f.uniforms.resolution.value.set(x.map.width,x.map.height),f.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(y,null,_,f,v,null)}function w(x,y,_,I){let A=null,P=_.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(P!==void 0)A=P;else if(A=_.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let O=A.uuid,B=y.uuid,D=c[O];D===void 0&&(D={},c[O]=D);let $=D[B];$===void 0&&($=A.clone(),D[B]=$,y.addEventListener("dispose",M)),A=$}if(A.visible=y.visible,A.wireframe=y.wireframe,I===Ro?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:h[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,_.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=i.properties.get(A);O.light=_}return A}function b(x,y,_,I,A,P){if(x.visible===!1)return;if(x.layers.test(A)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&P===Ro)&&(!x.frustumCulled||x.intersectsFrustum(n))){x.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,x.matrixWorld);let D=t.update(x),$=x.material;if(Array.isArray($)){let H=D.groups;for(let q=0,mt=H.length;q<mt;q++){let st=H[q],z=$[st.materialIndex];if(z&&z.visible){let L=w(x,z,I,P);x.onBeforeShadow(i,x,y,_,D,L,st),i.renderBufferDirect(_,null,D,L,x,st),x.onAfterShadow(i,x,y,_,D,L,st)}}}else if($.visible){let H=w(x,$,I,P);x.onBeforeShadow(i,x,y,_,D,H,null),i.renderBufferDirect(_,null,D,H,x,null),x.onAfterShadow(i,x,y,_,D,H,null)}}let B=x.children;for(let D=0,$=B.length;D<$;D++)b(B[D],y,_,I,A,P)}function M(x){x.target.removeEventListener("dispose",M);for(let _ in c){let I=c[_],A=x.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function ib(i,t){function e(){let W=!1,Tt=new un,C=null,U=new un(0,0,0,0);return{setMask:function(j){C!==j&&!W&&(i.colorMask(j,j,j,j),C=j)},setLocked:function(j){W=j},setClear:function(j,J,N,ft,at){at===!0&&(j*=ft,J*=ft,N*=ft),Tt.set(j,J,N,ft),U.equals(Tt)===!1&&(i.clearColor(j,J,N,ft),U.copy(Tt))},reset:function(){W=!1,C=null,U.set(-1,0,0,0)}}}function n(){let W=!1,Tt=!1,C=null,U=null,j=null;return{setReversed:function(J){if(Tt!==J){let N=t.get("EXT_clip_control");J?N.clipControlEXT(N.LOWER_LEFT_EXT,N.ZERO_TO_ONE_EXT):N.clipControlEXT(N.LOWER_LEFT_EXT,N.NEGATIVE_ONE_TO_ONE_EXT),Tt=J;let ft=j;j=null,this.setClear(ft)}},getReversed:function(){return Tt},setTest:function(J){J?ot(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(J){C!==J&&!W&&(i.depthMask(J),C=J)},setFunc:function(J){if(Tt&&(J=tm[J]),U!==J){switch(J){case Rc:i.depthFunc(i.NEVER);break;case Pc:i.depthFunc(i.ALWAYS);break;case Ic:i.depthFunc(i.LESS);break;case fo:i.depthFunc(i.LEQUAL);break;case Lc:i.depthFunc(i.EQUAL);break;case Dc:i.depthFunc(i.GEQUAL);break;case Nc:i.depthFunc(i.GREATER);break;case Fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}U=J}},setLocked:function(J){W=J},setClear:function(J){j!==J&&(j=J,Tt&&(J=1-J),i.clearDepth(J))},reset:function(){W=!1,C=null,U=null,j=null,Tt=!1}}}function s(){let W=!1,Tt=null,C=null,U=null,j=null,J=null,N=null,ft=null,at=null;return{setTest:function(vt){W||(vt?ot(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(vt){Tt!==vt&&!W&&(i.stencilMask(vt),Tt=vt)},setFunc:function(vt,Ct,Rt){(C!==vt||U!==Ct||j!==Rt)&&(i.stencilFunc(vt,Ct,Rt),C=vt,U=Ct,j=Rt)},setOp:function(vt,Ct,Rt){(J!==vt||N!==Ct||ft!==Rt)&&(i.stencilOp(vt,Ct,Rt),J=vt,N=Ct,ft=Rt)},setLocked:function(vt){W=vt},setClear:function(vt){at!==vt&&(i.clearStencil(vt),at=vt)},reset:function(){W=!1,Tt=null,C=null,U=null,j=null,J=null,N=null,ft=null,at=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],v=null,m=!1,g=null,S=null,w=null,b=null,M=null,x=null,y=null,_=new Zt(0,0,0),I=0,A=!1,P=null,O=null,B=null,D=null,$=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,mt=0,st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(mt=parseFloat(/^WebGL (\d)/.exec(st)[1]),q=mt>=1):st.indexOf("OpenGL ES")!==-1&&(mt=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),q=mt>=2);let z=null,L={},ut=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),nt=new un().fromArray(ut),Q=new un().fromArray(gt);function tt(W,Tt,C,U){let j=new Uint8Array(4),J=i.createTexture();i.bindTexture(W,J),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let N=0;N<C;N++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(Tt,0,i.RGBA,1,1,U,0,i.RGBA,i.UNSIGNED_BYTE,j):i.texImage2D(Tt+N,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,j);return J}let At={};At[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(i.DEPTH_TEST),o.setFunc(fo),te(!1),Yt(Nf),ot(i.CULL_FACE),Wt(Ns);function ot(W){u[W]!==!0&&(i.enable(W),u[W]=!0)}function Gt(W){u[W]!==!1&&(i.disable(W),u[W]=!1)}function re(W,Tt){return d[W]!==Tt?(i.bindFramebuffer(W,Tt),d[W]=Tt,W===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Tt),W===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Tt),!0):!1}function Vt(W,Tt){let C=p,U=!1;if(W){C=f.get(Tt),C===void 0&&(C=[],f.set(Tt,C));let j=W.textures;if(C.length!==j.length||C[0]!==i.COLOR_ATTACHMENT0){for(let J=0,N=j.length;J<N;J++)C[J]=i.COLOR_ATTACHMENT0+J;C.length=j.length,U=!0}}else C[0]!==i.BACK&&(C[0]=i.BACK,U=!0);U&&i.drawBuffers(C)}function Ut(W){return v!==W?(i.useProgram(W),v=W,!0):!1}let oe={[ds]:i.FUNC_ADD,[A0]:i.FUNC_SUBTRACT,[E0]:i.FUNC_REVERSE_SUBTRACT};oe[C0]=i.MIN,oe[R0]=i.MAX;let Lt={[hu]:i.ZERO,[Ja]:i.ONE,[P0]:i.SRC_COLOR,[ja]:i.SRC_ALPHA,[F0]:i.SRC_ALPHA_SATURATE,[N0]:i.DST_COLOR,[L0]:i.DST_ALPHA,[I0]:i.ONE_MINUS_SRC_COLOR,[Of]:i.ONE_MINUS_SRC_ALPHA,[zf]:i.ONE_MINUS_DST_COLOR,[D0]:i.ONE_MINUS_DST_ALPHA,[U0]:i.CONSTANT_COLOR,[O0]:i.ONE_MINUS_CONSTANT_COLOR,[z0]:i.CONSTANT_ALPHA,[B0]:i.ONE_MINUS_CONSTANT_ALPHA};function Wt(W,Tt,C,U,j,J,N,ft,at,vt){if(W===Ns){m===!0&&(Gt(i.BLEND),m=!1);return}if(m===!1&&(ot(i.BLEND),m=!0),W!==uu){if(W!==g||vt!==A){if((S!==ds||M!==ds)&&(i.blendEquation(i.FUNC_ADD),S=ds,M=ds),vt)switch(W){case Po:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rn:i.blendFunc(i.ONE,i.ONE);break;case Ff:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Fe("WebGLState: Invalid blending: ",W);break}else switch(W){case Po:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ff:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uf:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",W);break}w=null,b=null,x=null,y=null,_.set(0,0,0),I=0,g=W,A=vt}return}j=j||Tt,J=J||C,N=N||U,(Tt!==S||j!==M)&&(i.blendEquationSeparate(oe[Tt],oe[j]),S=Tt,M=j),(C!==w||U!==b||J!==x||N!==y)&&(i.blendFuncSeparate(Lt[C],Lt[U],Lt[J],Lt[N]),w=C,b=U,x=J,y=N),(ft.equals(_)===!1||at!==I)&&(i.blendColor(ft.r,ft.g,ft.b,at),_.copy(ft),I=at),g=W,A=!1}function qt(W,Tt){W.side===qe?Gt(i.CULL_FACE):ot(i.CULL_FACE);let C=W.side===Xn;Tt&&(C=!C),te(C),W.blending===Po&&W.transparent===!1?Wt(Ns):Wt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let U=W.stencilWrite;a.setTest(U),U&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Qt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(W){P!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),P=W)}function Yt(W){W!==S0?(ot(i.CULL_FACE),W!==O&&(W===Nf?i.cullFace(i.BACK):W===w0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),O=W}function me(W){W!==B&&(q&&i.lineWidth(W),B=W)}function Qt(W,Tt,C){W?(ot(i.POLYGON_OFFSET_FILL),(D!==Tt||$!==C)&&(D=Tt,$=C,o.getReversed()&&(Tt=-Tt,C=-C),i.polygonOffset(Tt,C))):Gt(i.POLYGON_OFFSET_FILL)}function Kt(W){W?ot(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function le(W){W===void 0&&(W=i.TEXTURE0+H-1),z!==W&&(i.activeTexture(W),z=W)}function ae(W,Tt,C){C===void 0&&(z===null?C=i.TEXTURE0+H-1:C=z);let U=L[C];U===void 0&&(U={type:void 0,texture:void 0},L[C]=U),(U.type!==W||U.texture!==Tt)&&(z!==C&&(i.activeTexture(C),z=C),i.bindTexture(W,Tt||At[W]),U.type=W,U.texture=Tt)}function K(){let W=L[z];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function be(){try{i.compressedTexImage2D(...arguments)}catch(W){Fe("WebGLState:",W)}}function xe(){try{i.compressedTexImage3D(...arguments)}catch(W){Fe("WebGLState:",W)}}function pe(){try{i.texSubImage2D(...arguments)}catch(W){Fe("WebGLState:",W)}}function Dt(){try{i.texSubImage3D(...arguments)}catch(W){Fe("WebGLState:",W)}}function wt(){try{i.compressedTexSubImage2D(...arguments)}catch(W){Fe("WebGLState:",W)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(W){Fe("WebGLState:",W)}}function Jt(){try{i.texStorage2D(...arguments)}catch(W){Fe("WebGLState:",W)}}function F(){try{i.texStorage3D(...arguments)}catch(W){Fe("WebGLState:",W)}}function T(){try{i.texImage2D(...arguments)}catch(W){Fe("WebGLState:",W)}}function V(){try{i.texImage3D(...arguments)}catch(W){Fe("WebGLState:",W)}}function ct(W){return h[W]!==void 0?h[W]:i.getParameter(W)}function ht(W,Tt){h[W]!==Tt&&(i.pixelStorei(W,Tt),h[W]=Tt)}function Et(W){nt.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),nt.copy(W))}function Ot(W){Q.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),Q.copy(W))}function xt(W,Tt){let C=c.get(Tt);C===void 0&&(C=new WeakMap,c.set(Tt,C));let U=C.get(W);U===void 0&&(U=i.getUniformBlockIndex(Tt,W.name),i.uniformBlockBinding(Tt,U,U),C.set(W,U))}function St(W,Tt,C){let j=c.get(Tt).get(W);l[j]!==C&&(i.bindBufferBase(i.UNIFORM_BUFFER,j,C),l[j]=C)}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},z=null,L={},d={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,S=null,w=null,b=null,M=null,x=null,y=null,_=new Zt(0,0,0),I=0,A=!1,P=null,O=null,B=null,D=null,$=null,nt.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:Gt,bindFramebuffer:re,drawBuffers:Vt,useProgram:Ut,setBlending:Wt,setMaterial:qt,setFlipSided:te,setCullFace:Yt,setLineWidth:me,setPolygonOffset:Qt,setScissorTest:Kt,activeTexture:le,bindTexture:ae,unbindTexture:K,compressedTexImage2D:be,compressedTexImage3D:xe,texImage2D:T,texImage3D:V,pixelStorei:ht,getParameter:ct,updateUBOMapping:xt,uniformBlockBinding:St,texStorage2D:Jt,texStorage3D:F,texSubImage2D:pe,texSubImage3D:Dt,compressedTexSubImage2D:wt,compressedTexSubImage3D:Nt,scissor:Et,viewport:Ot,reset:zt}}function sb(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(F=>p.delete(F)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,T){return m?new OffscreenCanvas(F,T):Sa("canvas")}function S(F,T,V){let ct=1,ht=Jt(F);if((ht.width>V||ht.height>V)&&(ct=V/Math.max(ht.width,ht.height)),ct<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Et=Math.floor(ct*ht.width),Ot=Math.floor(ct*ht.height);d===void 0&&(d=g(Et,Ot));let xt=T?g(Et,Ot):d;return xt.width=Et,xt.height=Ot,xt.getContext("2d").drawImage(F,0,0,Et,Ot),Ne("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+Et+"x"+Ot+")."),xt}else return"data"in F&&Ne("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),F;return F}function w(F){return F.generateMipmaps}function b(F){i.generateMipmap(F)}function M(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(F,T,V,ct,ht,Et=!1){if(F!==null){if(i[F]!==void 0)return i[F];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Ot;ct&&(Ot=t.get("EXT_texture_norm16"),Ot||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xt=T;if(T===i.RED&&(V===i.FLOAT&&(xt=i.R32F),V===i.HALF_FLOAT&&(xt=i.R16F),V===i.UNSIGNED_BYTE&&(xt=i.R8),V===i.UNSIGNED_SHORT&&Ot&&(xt=Ot.R16_EXT),V===i.SHORT&&Ot&&(xt=Ot.R16_SNORM_EXT)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(xt=i.R8UI),V===i.UNSIGNED_SHORT&&(xt=i.R16UI),V===i.UNSIGNED_INT&&(xt=i.R32UI),V===i.BYTE&&(xt=i.R8I),V===i.SHORT&&(xt=i.R16I),V===i.INT&&(xt=i.R32I)),T===i.RG&&(V===i.FLOAT&&(xt=i.RG32F),V===i.HALF_FLOAT&&(xt=i.RG16F),V===i.UNSIGNED_BYTE&&(xt=i.RG8),V===i.UNSIGNED_SHORT&&Ot&&(xt=Ot.RG16_EXT),V===i.SHORT&&Ot&&(xt=Ot.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(xt=i.RG8UI),V===i.UNSIGNED_SHORT&&(xt=i.RG16UI),V===i.UNSIGNED_INT&&(xt=i.RG32UI),V===i.BYTE&&(xt=i.RG8I),V===i.SHORT&&(xt=i.RG16I),V===i.INT&&(xt=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(xt=i.RGB8UI),V===i.UNSIGNED_SHORT&&(xt=i.RGB16UI),V===i.UNSIGNED_INT&&(xt=i.RGB32UI),V===i.BYTE&&(xt=i.RGB8I),V===i.SHORT&&(xt=i.RGB16I),V===i.INT&&(xt=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(xt=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(xt=i.RGBA16UI),V===i.UNSIGNED_INT&&(xt=i.RGBA32UI),V===i.BYTE&&(xt=i.RGBA8I),V===i.SHORT&&(xt=i.RGBA16I),V===i.INT&&(xt=i.RGBA32I)),T===i.RGB&&(V===i.UNSIGNED_SHORT&&Ot&&(xt=Ot.RGB16_EXT),V===i.SHORT&&Ot&&(xt=Ot.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(xt=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(xt=i.R11F_G11F_B10F)),T===i.RGBA){let St=Et?ba:tn.getTransfer(ht);V===i.FLOAT&&(xt=i.RGBA32F),V===i.HALF_FLOAT&&(xt=i.RGBA16F),V===i.UNSIGNED_BYTE&&(xt=St===mn?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&Ot&&(xt=Ot.RGBA16_EXT),V===i.SHORT&&Ot&&(xt=Ot.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(xt=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(xt=i.RGB5_A1)}return(xt===i.R16F||xt===i.R32F||xt===i.RG16F||xt===i.RG32F||xt===i.RGBA16F||xt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),xt}function y(F,T){let V;return F?T===null||T===os||T===Lr?V=i.DEPTH24_STENCIL8:T===Ji?V=i.DEPTH32F_STENCIL8:T===Lo&&(V=i.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===os||T===Lr?V=i.DEPTH_COMPONENT24:T===Ji?V=i.DEPTH_COMPONENT32F:T===Lo&&(V=i.DEPTH_COMPONENT16),V}function _(F,T){return w(F)===!0||F.isFramebufferTexture&&F.minFilter!==ei&&F.minFilter!==Bn?Math.log2(Math.max(T.width,T.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?T.mipmaps.length:1}function I(F){let T=new WeakRef(F);n.get(F).__ref=T,p.add(T),v.register(F,T,T)}function A(F){let T=n.get(F).__ref;T!==void 0&&(p.delete(T),v.unregister(T))}function P(F){B(F.target)}function O(F){D(F.target)}function B(F){F.removeEventListener("dispose",P),A(F),H(F),F.isVideoTexture&&u.delete(F),F.isHTMLTexture&&h.delete(F)}function D(F){F.removeEventListener("dispose",O),A(F),mt(F)}function $(){for(let F of p){let T=F.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):B(T))}p.clear(),h.clear()}function H(F){let T=n.get(F);if(T.__webglInit===void 0)return;let V=F.source,ct=f.get(V);if(ct){let ht=ct[T.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&q(F),Object.keys(ct).length===0&&f.delete(V)}n.remove(F)}function q(F){let T=n.get(F);i.deleteTexture(T.__webglTexture);let V=F.source,ct=f.get(V);delete ct[T.__cacheKey],o.memory.textures--}function mt(F){let T=n.get(F);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=F.depthTexture;if(V&&V.renderTarget===F&&B(V),F.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(T.__webglFramebuffer[ht]))for(let Et=0;Et<T.__webglFramebuffer[ht].length;Et++)i.deleteFramebuffer(T.__webglFramebuffer[ht][Et]);else i.deleteFramebuffer(T.__webglFramebuffer[ht]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ht])}else{if(Array.isArray(T.__webglFramebuffer))for(let ht=0;ht<T.__webglFramebuffer.length;ht++)i.deleteFramebuffer(T.__webglFramebuffer[ht]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ht=0;ht<T.__webglColorRenderbuffer.length;ht++)T.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ht]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ct=F.textures;for(let ht=0,Et=ct.length;ht<Et;ht++){let Ot=n.get(ct[ht]);Ot.__webglTexture&&(i.deleteTexture(Ot.__webglTexture),o.memory.textures--),n.remove(ct[ht])}n.remove(F)}let st=0;function z(){st=0}function L(){return st}function ut(F){st=F}function gt(){let F=st;return F>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),st+=1,F}function nt(F){let T=[];return T.push(F.wrapS),T.push(F.wrapT),T.push(F.wrapR||0),T.push(F.magFilter),T.push(F.minFilter),T.push(F.anisotropy),T.push(F.internalFormat),T.push(F.format),T.push(F.type),T.push(F.generateMipmaps),T.push(F.mipmapsAutoUpdate),T.push(F.premultiplyAlpha),T.push(F.flipY),T.push(F.unpackAlignment),T.push(F.colorSpace),T.join()}function Q(F,T){let V=n.get(F);if(F.isVideoTexture&&wt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&V.__version!==F.version){let ct=F.image;if(ct===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{qt(V,F,T);return}}else F.isExternalTexture&&(V.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function tt(F,T){let V=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&V.__version!==F.version){qt(V,F,T);return}else F.isExternalTexture&&(V.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function At(F,T){let V=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&V.__version!==F.version){qt(V,F,T);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function ot(F,T){let V=n.get(F);if(F.version>0&&V.__version!==F.version){te(V,F,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}let Gt={[Xi]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[Uc]:i.MIRRORED_REPEAT},re={[ei]:i.NEAREST,[G0]:i.NEAREST_MIPMAP_NEAREST,[tl]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[mu]:i.LINEAR_MIPMAP_NEAREST,[Fs]:i.LINEAR_MIPMAP_LINEAR},Vt={[Y0]:i.NEVER,[td]:i.ALWAYS,[q0]:i.LESS,[jf]:i.LEQUAL,[K0]:i.EQUAL,[Qf]:i.GEQUAL,[Z0]:i.GREATER,[$0]:i.NOTEQUAL};function Ut(F,T){if(T.type===Ji&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Bn||T.magFilter===mu||T.magFilter===tl||T.magFilter===Fs||T.minFilter===Bn||T.minFilter===mu||T.minFilter===tl||T.minFilter===Fs)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,Gt[T.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Gt[T.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Gt[T.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,re[T.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,re[T.minFilter]),T.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,Vt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ei||T.minFilter!==tl&&T.minFilter!==Fs||T.type===Ji&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function oe(F,T){let V=!1;F.__webglInit===void 0&&(F.__webglInit=!0,T.addEventListener("dispose",P),I(T));let ct=T.source,ht=f.get(ct);ht===void 0&&(ht={},f.set(ct,ht));let Et=nt(T);if(Et!==F.__cacheKey){ht[Et]===void 0&&(ht[Et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ht[Et].usedTimes++;let Ot=ht[F.__cacheKey];Ot!==void 0&&(ht[F.__cacheKey].usedTimes--,Ot.usedTimes===0&&q(T)),F.__cacheKey=Et,F.__webglTexture=ht[Et].texture}return V}function Lt(F,T,V){return Math.floor(Math.floor(F/V)/T)}function Wt(F,T,V,ct){let Et=F.updateRanges;if(Et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,V,ct,T.data);else{Et.sort((W,Tt)=>W.start-Tt.start);let Ot=0;for(let W=1;W<Et.length;W++){let Tt=Et[Ot],C=Et[W],U=Tt.start+Tt.count,j=Lt(C.start,T.width,4),J=Lt(Tt.start,T.width,4);C.start<=U+1&&j===J&&Lt(C.start+C.count-1,T.width,4)===j?Tt.count=Math.max(Tt.count,C.start+C.count-Tt.start):(++Ot,Et[Ot]=C)}Et.length=Ot+1;let xt=e.getParameter(i.UNPACK_ROW_LENGTH),St=e.getParameter(i.UNPACK_SKIP_PIXELS),zt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let W=0,Tt=Et.length;W<Tt;W++){let C=Et[W],U=Math.floor(C.start/4),j=Math.ceil(C.count/4),J=U%T.width,N=Math.floor(U/T.width),ft=j,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,J,N,ft,at,V,ct,T.data)}F.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,xt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,St),e.pixelStorei(i.UNPACK_SKIP_ROWS,zt)}}function qt(F,T,V){let ct=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ct=i.TEXTURE_3D);let ht=oe(F,T),Et=T.source;e.bindTexture(ct,F.__webglTexture,i.TEXTURE0+V);let Ot=n.get(Et);if(Et.version!==Ot.__version||ht===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let at=tn.getPrimaries(tn.workingColorSpace),vt=T.colorSpace===Os?null:tn.getPrimaries(T.colorSpace),Ct=T.colorSpace===Os||at===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let St=S(T.image,!1,s.maxTextureSize);St=Nt(T,St);let zt=r.convert(T.format,T.colorSpace),W=r.convert(T.type),Tt=x(T.internalFormat,zt,W,T.normalized,T.colorSpace,T.isVideoTexture);Ut(ct,T);let C,U=T.mipmaps,j=T.isVideoTexture!==!0,J=Ot.__version===void 0||ht===!0,N=Et.dataReady,ft=_(T,St);if(T.isDepthTexture)Tt=y(T.format===Us,T.type),J&&(j?e.texStorage2D(i.TEXTURE_2D,1,Tt,St.width,St.height):e.texImage2D(i.TEXTURE_2D,0,Tt,St.width,St.height,0,zt,W,null));else if(T.isDataTexture)if(U.length>0){j&&J&&e.texStorage2D(i.TEXTURE_2D,ft,Tt,U[0].width,U[0].height);for(let at=0,vt=U.length;at<vt;at++)C=U[at],j?N&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,C.width,C.height,zt,W,C.data):e.texImage2D(i.TEXTURE_2D,at,Tt,C.width,C.height,0,zt,W,C.data);T.generateMipmaps=!1}else j?(J&&e.texStorage2D(i.TEXTURE_2D,ft,Tt,St.width,St.height),N&&Wt(T,St,zt,W)):e.texImage2D(i.TEXTURE_2D,0,Tt,St.width,St.height,0,zt,W,St.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){j&&J&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Tt,U[0].width,U[0].height,St.depth);for(let at=0,vt=U.length;at<vt;at++)if(C=U[at],T.format!==as)if(zt!==null)if(j){if(N)if(T.layerUpdates.size>0){let Ct=hd(C.width,C.height,T.format,T.type);for(let Rt of T.layerUpdates){let Z=C.data.subarray(Rt*Ct/C.data.BYTES_PER_ELEMENT,(Rt+1)*Ct/C.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,Rt,C.width,C.height,1,zt,Z)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,C.width,C.height,St.depth,zt,C.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,Tt,C.width,C.height,St.depth,0,C.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,C.width,C.height,St.depth,zt,W,C.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,Tt,C.width,C.height,St.depth,0,zt,W,C.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{j&&J&&e.texStorage2D(i.TEXTURE_2D,ft,Tt,U[0].width,U[0].height);for(let at=0,vt=U.length;at<vt;at++)C=U[at],T.format!==as?zt!==null?j?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,C.width,C.height,zt,C.data):e.compressedTexImage2D(i.TEXTURE_2D,at,Tt,C.width,C.height,0,C.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?N&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,C.width,C.height,zt,W,C.data):e.texImage2D(i.TEXTURE_2D,at,Tt,C.width,C.height,0,zt,W,C.data)}else if(T.isDataArrayTexture)if(j){if(J&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Tt,St.width,St.height,St.depth),N)if(T.layerUpdates.size>0){let at=hd(St.width,St.height,T.format,T.type);for(let vt of T.layerUpdates){let Ct=St.data.subarray(vt*at/St.data.BYTES_PER_ELEMENT,(vt+1)*at/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,vt,St.width,St.height,1,zt,W,Ct)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,zt,W,St.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Tt,St.width,St.height,St.depth,0,zt,W,St.data);else if(T.isData3DTexture)j?(J&&e.texStorage3D(i.TEXTURE_3D,ft,Tt,St.width,St.height,St.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,zt,W,St.data)):e.texImage3D(i.TEXTURE_3D,0,Tt,St.width,St.height,St.depth,0,zt,W,St.data);else if(T.isFramebufferTexture){if(J)if(j)e.texStorage2D(i.TEXTURE_2D,ft,Tt,St.width,St.height);else{let at=St.width,vt=St.height;for(let Ct=0;Ct<ft;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,Tt,at,vt,0,zt,W,null),at>>=1,vt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let at=i.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),St.parentNode!==at){at.appendChild(St),h.add(T),at.onpaint=vt=>{let Ct=vt.changedElements;for(let Rt of h)Ct.includes(Rt.image)&&(Rt.needsUpdate=!0)},at.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,St);else{let Ct=i.RGBA,Rt=i.RGBA,Z=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ct,Rt,Z,St)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(U.length>0){if(j&&J){let at=Jt(U[0]);e.texStorage2D(i.TEXTURE_2D,ft,Tt,at.width,at.height)}for(let at=0,vt=U.length;at<vt;at++)C=U[at],j?N&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,zt,W,C):e.texImage2D(i.TEXTURE_2D,at,Tt,zt,W,C);T.generateMipmaps=!1}else if(j){if(J){let at=Jt(St);e.texStorage2D(i.TEXTURE_2D,ft,Tt,at.width,at.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,zt,W,St)}else e.texImage2D(i.TEXTURE_2D,0,Tt,zt,W,St);w(T)&&T.mipmapsAutoUpdate===!0&&b(ct),Ot.__version=Et.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function te(F,T,V){if(T.image.length!==6)return;let ct=oe(F,T),ht=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+V);let Et=n.get(ht);if(ht.version!==Et.__version||ct===!0){e.activeTexture(i.TEXTURE0+V);let Ot=tn.getPrimaries(tn.workingColorSpace),xt=T.colorSpace===Os?null:tn.getPrimaries(T.colorSpace),St=T.colorSpace===Os||Ot===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let zt=T.isCompressedTexture||T.image[0].isCompressedTexture,W=T.image[0]&&T.image[0].isDataTexture,Tt=[];for(let Rt=0;Rt<6;Rt++)!zt&&!W?Tt[Rt]=S(T.image[Rt],!0,s.maxCubemapSize):Tt[Rt]=W?T.image[Rt].image:T.image[Rt],Tt[Rt]=Nt(T,Tt[Rt]);let C=Tt[0],U=r.convert(T.format,T.colorSpace),j=r.convert(T.type),J=x(T.internalFormat,U,j,T.normalized,T.colorSpace),N=T.isVideoTexture!==!0,ft=Et.__version===void 0||ct===!0,at=ht.dataReady,vt=_(T,C);Ut(i.TEXTURE_CUBE_MAP,T);let Ct;if(T.isDepthTexture){if(J=y(T.format===Us,T.type),ft)if(N)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,J,C.width,C.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,J,C.width,C.height,0,U,j,null)}else if(zt){N&&ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,J,C.width,C.height);for(let Rt=0;Rt<6;Rt++){Ct=Tt[Rt].mipmaps;for(let Z=0;Z<Ct.length;Z++){let dt=Ct[Z];T.format!==as?U!==null?N?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Z,0,0,dt.width,dt.height,U,dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Z,J,dt.width,dt.height,0,dt.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Z,0,0,dt.width,dt.height,U,j,dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Z,J,dt.width,dt.height,0,U,j,dt.data)}}}else{if(Ct=T.mipmaps,N&&ft){Ct.length>0&&vt++;let Rt=Jt(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,J,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(W){N?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,Tt[Rt].width,Tt[Rt].height,U,j,Tt[Rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,J,Tt[Rt].width,Tt[Rt].height,0,U,j,Tt[Rt].data);for(let Z=0;Z<Ct.length;Z++){let rt=Ct[Z].image[Rt].image;N?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Z+1,0,0,rt.width,rt.height,U,j,rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Z+1,J,rt.width,rt.height,0,U,j,rt.data)}}else{N?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,U,j,Tt[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,J,U,j,Tt[Rt]);for(let Z=0;Z<Ct.length;Z++){let dt=Ct[Z];N?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Z+1,0,0,U,j,dt.image[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Z+1,J,U,j,dt.image[Rt])}}}w(T)&&T.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Et.__version=ht.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function Yt(F,T,V,ct,ht,Et){let Ot=r.convert(V.format,V.colorSpace),xt=r.convert(V.type),St=x(V.internalFormat,Ot,xt,V.normalized,V.colorSpace),zt=n.get(T),W=n.get(V);if(W.__renderTarget=T,!zt.__hasExternalTextures){let Tt=Math.max(1,T.width>>Et),C=Math.max(1,T.height>>Et);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,Et,St,Tt,C,T.depth,0,Ot,xt,null):e.texImage2D(ht,Et,St,Tt,C,0,Ot,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),Dt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,ht,W.__webglTexture,0,pe(T)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,ht,W.__webglTexture,Et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(F,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,F),T.depthBuffer){let ct=T.depthTexture,ht=ct&&ct.isDepthTexture?ct.type:null,Et=y(T.stencilBuffer,ht),Ot=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Dt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(T),Et,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(T),Et,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Et,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,F)}else{let ct=T.textures;for(let ht=0;ht<ct.length;ht++){let Et=ct[ht],Ot=r.convert(Et.format,Et.colorSpace),xt=r.convert(Et.type),St=x(Et.internalFormat,Ot,xt,Et.normalized,Et.colorSpace);Dt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(T),St,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(T),St,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,St,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qt(F,T,V){let ct=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=n.get(T.depthTexture);ht.__renderTarget=T;let Et=ct?T.depthTexture.image[0]:T.depthTexture.image;(!ht.__webglTexture||Et.width!==T.width||Et.height!==T.height)&&(Et.width=T.width,Et.height=T.height,T.depthTexture.needsUpdate=!0),ct?ot(T.depthTexture,0):Q(T.depthTexture,0);let Ot=ht.__webglTexture,xt=pe(T),St=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,zt=T.depthTexture.format===Us?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ps)Dt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,zt,St,Ot,0,xt):i.framebufferTexture2D(i.FRAMEBUFFER,zt,St,Ot,0);else if(T.depthTexture.format===Us)Dt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,zt,St,Ot,0,xt):i.framebufferTexture2D(i.FRAMEBUFFER,zt,St,Ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kt(F){let T=n.get(F),V=F.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==F.depthTexture){let ct=F.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ct){let ht=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ct.removeEventListener("dispose",ht)};ct.addEventListener("dispose",ht),T.__depthDisposeCallback=ht}T.__boundDepthTexture=ct}if(F.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let ct=0;ct<6;ct++)Qt(T.__webglFramebuffer[ct],F,ct);else F.texture.mipmaps.length>0?Qt(T.__webglFramebuffer[0],F,0):Qt(T.__webglFramebuffer,F,0);else if(V){T.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ct]),T.__webglDepthbuffer[ct]===void 0)T.__webglDepthbuffer[ct]=i.createRenderbuffer(),me(T.__webglDepthbuffer[ct],F,!1);else{let ht=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=T.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,Et)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),me(T.__webglDepthbuffer,F,!1);else{let ht=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,Et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function le(F,T,V){let ct=n.get(F);T!==void 0&&Yt(ct.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Kt(F)}function ae(F){let T=F.texture,V=n.get(F),ct=n.get(T);F.addEventListener("dispose",O),I(F);let ht=F.textures,Et=F.isWebGLCubeRenderTarget===!0,Ot=ht.length>1;if(Ot||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=T.version,o.memory.textures++),Et){V.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(T.mipmaps.length>0){V.__webglFramebuffer[xt]=[];for(let St=0;St<T.mipmaps.length;St++)V.__webglFramebuffer[xt][St]=i.createFramebuffer()}else V.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let xt=0;xt<T.mipmaps.length;xt++)V.__webglFramebuffer[xt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let xt=0,St=ht.length;xt<St;xt++){let zt=n.get(ht[xt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&Dt(F)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let xt=0;xt<ht.length;xt++){let St=ht[xt];V.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[xt]);let zt=r.convert(St.format,St.colorSpace),W=r.convert(St.type),Tt=x(St.internalFormat,zt,W,St.normalized,St.colorSpace,F.isXRRenderTarget===!0),C=pe(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,C,Tt,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,V.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),me(V.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Et){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,T);for(let xt=0;xt<6;xt++)if(T.mipmaps.length>0)for(let St=0;St<T.mipmaps.length;St++)Yt(V.__webglFramebuffer[xt][St],F,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,St);else Yt(V.__webglFramebuffer[xt],F,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);w(T)?b(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Ot){for(let xt=0,St=ht.length;xt<St;xt++){let zt=ht[xt],W=n.get(zt),Tt=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Tt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,W.__webglTexture),Ut(Tt,zt),Yt(V.__webglFramebuffer,F,zt,i.COLOR_ATTACHMENT0+xt,Tt,0),w(zt)&&b(Tt)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(xt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,ct.__webglTexture),Ut(xt,T),T.mipmaps.length>0)for(let St=0;St<T.mipmaps.length;St++)Yt(V.__webglFramebuffer[St],F,T,i.COLOR_ATTACHMENT0,xt,St);else Yt(V.__webglFramebuffer,F,T,i.COLOR_ATTACHMENT0,xt,0);w(T)?b(xt):T.mipmaps.length>0&&i.texParameteri(xt,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&Kt(F)}function K(F){let T=F.textures;for(let V=0,ct=T.length;V<ct;V++){let ht=T[V];if(w(ht)&&ht.mipmapsAutoUpdate===!0){let Et=M(F),Ot=n.get(ht).__webglTexture;e.bindTexture(Et,Ot),b(Et),e.unbindTexture()}}}let be=[];function xe(F){if(F.samples>0){if(Dt(F)===!1){let T=F.textures,V=F.width,ct=F.height,ht=i.COLOR_BUFFER_BIT,Et=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=n.get(F),xt=T.length>1;if(xt)for(let zt=0;zt<T.length;zt++)e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let zt=0;zt<T.length;zt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[zt]);let W=n.get(T[zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,W,0)}i.blitFramebuffer(0,0,V,ct,0,0,V,ct,ht,i.NEAREST),l===!0&&(be.length=0,be.push(i.COLOR_ATTACHMENT0+zt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&be.push(Et),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let zt=0;zt<T.length;zt++){e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[zt]);let W=n.get(T[zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,W,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let T=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function pe(F){return Math.min(s.maxSamples,F.samples)}function Dt(F){let T=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function wt(F){let T=o.render.frame;u.get(F)!==T&&(u.set(F,T),F.update())}function Nt(F,T){let V=F.colorSpace,ct=F.format,ht=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||V!==Ma&&V!==Os&&(tn.getTransfer(V)===mn?(ct!==as||ht!==fi)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",V)),T}function Jt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=gt,this.resetTextureUnits=z,this.getTextureUnits=L,this.setTextureUnits=ut,this.setTexture2D=Q,this.setTexture2DArray=tt,this.setTexture3D=At,this.setTextureCube=ot,this.rebindTextures=le,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=Yt,this.useMultisampledRTT=Dt,this.dispose=$}function rb(i,t){function e(n,s=Os){let r,o=tn.getTransfer(s);if(n===fi)return i.UNSIGNED_BYTE;if(n===vu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yf)return i.BYTE;if(n===qf)return i.SHORT;if(n===Lo)return i.UNSIGNED_SHORT;if(n===gu)return i.INT;if(n===os)return i.UNSIGNED_INT;if(n===Ji)return i.FLOAT;if(n===zi)return i.HALF_FLOAT;if(n===$f)return i.ALPHA;if(n===Jf)return i.RGB;if(n===as)return i.RGBA;if(n===Ps)return i.DEPTH_COMPONENT;if(n===Us)return i.DEPTH_STENCIL;if(n===yu)return i.RED;if(n===_u)return i.RED_INTEGER;if(n===or)return i.RG;if(n===Mu)return i.RG_INTEGER;if(n===bu)return i.RGBA_INTEGER;if(n===el||n===nl||n===il||n===sl)if(o===mn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===el)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===el)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===nl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===il)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Su||n===wu||n===Tu||n===Au)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Su)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Au)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Eu||n===Cu||n===Ru||n===Pu||n===Iu||n===rl||n===Lu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Eu||n===Cu)return o===mn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ru)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pu)return r.COMPRESSED_R11_EAC;if(n===Iu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===rl)return r.COMPRESSED_RG11_EAC;if(n===Lu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Du||n===Nu||n===Fu||n===Uu||n===Ou||n===zu||n===Bu||n===ku||n===Hu||n===Gu||n===Vu||n===Wu||n===Xu||n===Yu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Du)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nu)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fu)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uu)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ou)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zu)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bu)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ku)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hu)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gu)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vu)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wu)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xu)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yu)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qu||n===Ku||n===Zu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qu)return o===mn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ku)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$u||n===Ju||n===ol||n===ju)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$u)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ju)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ju)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ob=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ab=`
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

}`,Td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new La(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:ob,fragmentShader:ab,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Be(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ad=class extends rs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new Td,g={},S=e.getContextAttributes(),w=null,b=null,M=[],x=[],y=new ie,_=null,I=null,A=new Zn;A.viewport=new un;let P=new Zn;P.viewport=new un;let O=[A,P],B=new lu,D=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let Q=M[nt];return Q===void 0&&(Q=new yo,M[nt]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(nt){let Q=M[nt];return Q===void 0&&(Q=new yo,M[nt]=Q),Q.getGripSpace()},this.getHand=function(nt){let Q=M[nt];return Q===void 0&&(Q=new yo,M[nt]=Q),Q.getHandSpace()};function H(nt){let Q=x.indexOf(nt.inputSource);if(Q===-1)return;let tt=M[Q];tt!==void 0&&(tt.update(nt.inputSource,nt.frame,c||o),tt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function q(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",mt);for(let nt=0;nt<M.length;nt++){let Q=x[nt];Q!==null&&(x[nt]=null,M[nt].disconnect(Q))}D=null,$=null,m.reset();for(let nt in g)delete g[nt];if(t.setRenderTarget(w),f=null,d=null,h=null,s=null,b=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(y.width,y.height,!1),I!==null){let nt=I.camera;nt.fov=I.fov,nt.zoom=I.zoom,nt.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",q),s.addEventListener("inputsourceschange",mt),S.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,At=null,ot=null;S.depth&&(ot=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=S.stencil?Us:Ps,At=S.stencil?Lr:os);let Gt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new oi(d.textureWidth,d.textureHeight,{format:as,type:fi,depthTexture:new Ds(d.textureWidth,d.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let tt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new oi(f.framebufferWidth,f.framebufferHeight,{format:as,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),gt.setContext(s),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function mt(nt){for(let Q=0;Q<nt.removed.length;Q++){let tt=nt.removed[Q],At=x.indexOf(tt);At>=0&&(x[At]=null,M[At].disconnect(tt))}for(let Q=0;Q<nt.added.length;Q++){let tt=nt.added[Q],At=x.indexOf(tt);if(At===-1){for(let Gt=0;Gt<M.length;Gt++)if(Gt>=x.length){x.push(tt),At=Gt;break}else if(x[Gt]===null){x[Gt]=tt,At=Gt;break}if(At===-1)break}let ot=M[At];ot&&ot.connect(tt)}}function st(nt,Q){Q===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(Q.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let Q=nt.near,tt=nt.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(tt=m.depthFar)),B.near=P.near=A.near=Q,B.far=P.far=A.far=tt,(D!==B.near||$!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),D=B.near,$=B.far),B.layers.mask=nt.layers.mask|6,A.layers.mask=B.layers.mask&-5,P.layers.mask=B.layers.mask&-3;let At=nt.parent,ot=B.cameras;st(B,At);for(let Gt=0;Gt<ot.length;Gt++)st(ot[Gt],At);B.projectionMatrix.copy(A.projectionMatrix),B.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&nt.isPerspectiveCamera&&(I={camera:nt,fov:nt.fov,zoom:nt.zoom}),z(nt,B,At)};function z(nt,Q,tt){tt===null?nt.matrix.copy(Q.matrixWorld):(nt.matrix.copy(tt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(Q.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(Q.projectionMatrix),nt.projectionMatrixInverse.copy(Q.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=go*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(nt){l=nt,d!==null&&(d.fixedFoveation=nt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=nt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(nt){return g[nt]};let L=null;function ut(nt,Q){if(u=Q.getViewerPose(c||o),p=Q,u!==null){let tt=u.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let At=!1;tt.length!==B.cameras.length&&(B.cameras.length=0,At=!0);for(let Vt=0;Vt<tt.length;Vt++){let Ut=tt[Vt],oe=null;if(f!==null)oe=f.getViewport(Ut);else{let Wt=h.getViewSubImage(d,Ut);oe=Wt.viewport,Vt===0&&(t.setRenderTargetTextures(b,Wt.colorTexture,Wt.depthStencilTexture),t.setRenderTarget(b))}let Lt=O[Vt];Lt===void 0&&(Lt=new Zn,Lt.layers.enable(Vt),Lt.viewport=new un,O[Vt]=Lt),Lt.matrix.fromArray(Ut.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(Ut.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(oe.x,oe.y,oe.width,oe.height),Vt===0&&(B.matrix.copy(Lt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),At===!0&&B.cameras.push(Lt)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let Vt=h.getDepthInformation(tt[0]);Vt&&Vt.isValid&&Vt.texture&&m.init(Vt,s.renderState)}if(ot&&ot.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let Vt=0;Vt<tt.length;Vt++){let Ut=tt[Vt].camera;if(Ut){let oe=g[Ut];oe||(oe=new La,g[Ut]=oe);let Lt=h.getCameraImage(Ut);oe.sourceTexture=Lt}}}}for(let tt=0;tt<M.length;tt++){let At=x[tt],ot=M[tt];At!==null&&ot!==void 0&&ot.update(At,Q,c||o)}L&&L(nt,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),p=null}let gt=new Im;gt.setAnimationLoop(ut),this.setAnimationLoop=function(nt){L=nt},this.dispose=function(){}}},lb=new De,Hm=new ze;Hm.set(-1,0,0,0,1,0,0,0,1);function cb(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,ld(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,S,w,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,S,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Xn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Xn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=t.get(g),w=S.envMap,b=S.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(lb.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Hm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let S=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ub(i,t,e,n){let s={},r={};function o(S,w){let b=w.program;n.uniformBlockBinding(S,b,s[S.id])}function a(S,w){let b=s[S.id];b===void 0&&(p(S),b=l(S),s[S.id]=b,S.addEventListener("dispose",m));let M=w.program;n.updateUBOMapping(S,M);let x=t.render.frame;r[S.id]!==x&&(c(S),r[S.id]=x)}function l(S){let w=i.createBuffer(),b=S.__size,M=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(S){let w=s[S.id],b=S.uniforms,M=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let x=0,y=b.length;x<y;x++){let _=b[x];if(Array.isArray(_))for(let I=0,A=_.length;I<A;I++)u(_[I],x,I,M);else u(_,x,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,w,b,M){if(d(S,w,b,M)===!0){let x=S.__offset,y=S.value;if(Array.isArray(y)){let _=0;for(let I=0;I<y.length;I++){let A=y[I],P=v(A,!0);h(A,S.__data,_),_+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,S.__data)}}function h(S,w,b){typeof S=="number"||typeof S=="boolean"?w[b]=S:S.isMatrix3?(w[b]=S.elements[0],w[b+1]=S.elements[1],w[b+2]=S.elements[2],w[b+3]=0,w[b+4]=S.elements[3],w[b+5]=S.elements[4],w[b+6]=S.elements[5],w[b+7]=0,w[b+8]=S.elements[6],w[b+9]=S.elements[7],w[b+10]=S.elements[8],w[b+11]=0):ArrayBuffer.isView(S)?w.set(S.subarray(0,w.length-b),b):S.toArray(w,b)}function d(S,w,b,M){let x=S.value,y=w+"_"+b;if(Array.isArray(x)){M[y]===void 0&&(M[y]=[]);let _=M[y],I=!1;for(let A=0;A<x.length;A++)f(x[A],_,A)===!0&&(I=!0);return I}return f(x,M,y)}function f(S,w,b){if(w[b]===void 0)return typeof S=="number"||typeof S=="boolean"?w[b]=S:ArrayBuffer.isView(S)?w[b]=S.slice():w[b]=S.clone(),!0;{let M=w[b];if(typeof S=="number"||typeof S=="boolean"){if(M!==S)return w[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(M.equals(S)===!1)return M.copy(S),!0}}return!1}function p(S){let w=S.uniforms,b=0,M=16;for(let y=0,_=w.length;y<_;y++){let I=Array.isArray(w[y])?w[y]:[w[y]];for(let A=0,P=I.length;A<P;A++){let O=I[A],B=Array.isArray(O.value)?O.value:[O.value],D=Array.isArray(w[y])||Array.isArray(O.value),$=b;for(let q=0,mt=B.length;q<mt;q++){let st=B[q],z=v(st,D),L=b%M,ut=L%z.boundary,gt=L+ut;b+=ut,gt!==0&&M-gt<z.storage&&(b+=M-gt),q===0&&($=b),b+=z.storage}let H=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new H((b-$)/Float32Array.BYTES_PER_ELEMENT),O.__offset=$}}let x=b%M;return x>0&&(b+=M-x),S.__size=b,S.__cache={},this}function v(S,w){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",S),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(S){let w=S.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:g}}var hb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ps=null;function fb(){return ps===null&&(ps=new Ar(hb,16,16,or,zi),ps.name="DFG_LUT",ps.minFilter=Bn,ps.magFilter=Bn,ps.wrapS=Di,ps.wrapT=Di,ps.generateMipmaps=!1,ps.needsUpdate=!0),ps}var nh=class{constructor(t={}){let{canvas:e=J0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=fi}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=f,m=new Set([bu,Mu,_u]),g=new Set([fi,os,Lo,Lr,vu,xu]),S=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},M=null,x=null,y=[],_=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,O=null,B=null,D=null,$=null;this._outputColorSpace=rn;let H=0,q=0,mt=null,st=-1,z=null,L=new un,ut=new un,gt=null,nt=new Zt(0),Q=0,tt=e.width,At=e.height,ot=1,Gt=null,re=null,Vt=new un(0,0,tt,At),Ut=new un(0,0,tt,At),oe=!1,Lt=new fs,Wt=new Gc,qt=!1,te=!1,Yt=new De,me=new X,Qt=new un,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function ae(){return mt===null?ot:1}let K=n;function be(R,lt){return e.getContext(R,lt)}let xe,pe,Dt,wt,Nt,Jt,F,T,V,ct,ht,Et,Ot,xt,St,zt,W,Tt,C,U,j,J,N;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),K===null){let lt="webgl2";if(K=be(lt,R),K===null)throw be(lt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ft()}catch(R){throw e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Fe("WebGLRenderer: "+R.message),R}function ft(){xe=new S_(K),xe.init(),j=new rb(K,xe),pe=new f_(K,xe,t,j),Dt=new ib(K,xe),pe.reversedDepthBuffer&&d&&Dt.buffers.depth.setReversed(!0),B=K.createFramebuffer(),D=K.createFramebuffer(),$=K.createFramebuffer(),wt=new A_(K),Nt=new VM,Jt=new sb(K,xe,Dt,Nt,pe,j,wt),F=new b_(A),T=new Cx(K),J=new u_(K,T),V=new w_(K,T,wt,J),ct=new C_(K,V,T,J,wt),Tt=new E_(K,pe,Jt),St=new d_(Nt),ht=new GM(A,F,xe,pe,J,St),Et=new cb(A,Nt),Ot=new XM,xt=new JM(xe),W=new c_(A,F,Dt,ct,p,l),zt=new nb(A,ct,pe),N=new ub(K,wt,pe,Dt),C=new h_(K,xe,wt),U=new T_(K,xe,wt),wt.programs=ht.programs,A.capabilities=pe,A.extensions=xe,A.properties=Nt,A.renderLists=Ot,A.shadowMap=zt,A.state=Dt,A.info=wt}v!==fi&&(I=new P_(v,e.width,e.height,a,s,r));let at=new Ad(A,K);this.xr=at,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let R=xe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=xe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(R){R!==void 0&&(ot=R,this.setSize(tt,At,!1))},this.getSize=function(R){return R.set(tt,At)},this.setSize=function(R,lt,Pt=!0){if(at.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=R,At=lt,e.width=Math.floor(R*ot),e.height=Math.floor(lt*ot),Pt===!0&&(e.style.width=R+"px",e.style.height=lt+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,R,lt)},this.getDrawingBufferSize=function(R){return R.set(tt*ot,At*ot).floor()},this.setDrawingBufferSize=function(R,lt,Pt){tt=R,At=lt,ot=Pt,e.width=Math.floor(R*Pt),e.height=Math.floor(lt*Pt),this.setViewport(0,0,R,lt)},this.setEffects=function(R){if(v===fi){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let lt=0;lt<R.length;lt++)if(R[lt].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(Vt)},this.setViewport=function(R,lt,Pt,Mt){R.isVector4?Vt.set(R.x,R.y,R.z,R.w):Vt.set(R,lt,Pt,Mt),Dt.viewport(L.copy(Vt).multiplyScalar(ae()).round())},this.getScissor=function(R){return R.copy(Ut)},this.setScissor=function(R,lt,Pt,Mt){R.isVector4?Ut.set(R.x,R.y,R.z,R.w):Ut.set(R,lt,Pt,Mt),Dt.scissor(ut.copy(Ut).multiplyScalar(ae()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(R){Dt.setScissorTest(oe=R)},this.setOpaqueSort=function(R){Gt=R},this.setTransparentSort=function(R){re=R},this.getClearColor=function(R){return R.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(R=!0,lt=!0,Pt=!0){let Mt=0;if(R){let bt=!1;if(mt!==null){let ce=mt.texture.format;bt=m.has(ce)}if(bt){let ce=mt.texture.type,_e=g.has(ce),ue=W.getClearColor(),ge=W.getClearAlpha(),Ee=ue.r,ve=ue.g,Xe=ue.b;_e?(S[0]=Ee,S[1]=ve,S[2]=Xe,S[3]=ge,K.clearBufferuiv(K.COLOR,0,S)):(w[0]=Ee,w[1]=ve,w[2]=Xe,w[3]=ge,K.clearBufferiv(K.COLOR,0,w))}else Mt|=K.COLOR_BUFFER_BIT}lt&&(Mt|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Pt&&(Mt|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Mt!==0&&K.clear(Mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),O=R},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),W.dispose(),Ot.dispose(),xt.dispose(),Jt.dispose(),Nt.dispose(),F.dispose(),ct.dispose(),V.dispose(),J.dispose(),N.dispose(),ht.dispose(),at.dispose(),at.removeEventListener("sessionstart",Ft),at.removeEventListener("sessionend",Y),ee.stop()};function vt(R){R.preventDefault(),wa("WebGLRenderer: Context Lost."),P=!0}function Ct(){wa("WebGLRenderer: Context Restored."),P=!1;let R=wt.autoReset,lt=zt.enabled,Pt=zt.autoUpdate,Mt=zt.needsUpdate,bt=zt.type;ft(),wt.autoReset=R,zt.enabled=lt,zt.autoUpdate=Pt,zt.needsUpdate=Mt,zt.type=bt}function Rt(R){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Z(R){let lt=R.target;lt.removeEventListener("dispose",Z),dt(lt)}function dt(R){rt(R),Nt.remove(R)}function rt(R){let lt=Nt.get(R).programs;lt!==void 0&&(lt.forEach(function(Pt){ht.releaseProgram(Pt)}),R.isShaderMaterial&&ht.releaseShaderCache(R))}this.renderBufferDirect=function(R,lt,Pt,Mt,bt,ce){lt===null&&(lt=Kt);let _e=bt.isMesh&&bt.matrixWorld.determinantAffine()<0,ue=sn(R,lt,Pt,Mt,bt);Dt.setMaterial(Mt,_e);let ge=Pt.index,Ee=1;if(Mt.wireframe===!0){if(ge=V.getWireframeAttribute(Pt),ge===void 0)return;Ee=2}let ve=Pt.drawRange,Xe=Pt.attributes.position,Se=ve.start*Ee,Ze=(ve.start+ve.count)*Ee;ce!==null&&(Se=Math.max(Se,ce.start*Ee),Ze=Math.min(Ze,(ce.start+ce.count)*Ee)),ge!==null?(Se=Math.max(Se,0),Ze=Math.min(Ze,ge.count)):Xe!=null&&(Se=Math.max(Se,0),Ze=Math.min(Ze,Xe.count));let Pn=Ze-Se;if(Pn<0||Pn===1/0)return;J.setup(bt,Mt,ue,Pt,ge);let vn,fn=C;if(ge!==null&&(vn=T.get(ge),fn=U,fn.setIndex(vn)),bt.isMesh)Mt.wireframe===!0?(Dt.setLineWidth(Mt.wireframeLinewidth*ae()),fn.setMode(K.LINES)):fn.setMode(K.TRIANGLES);else if(bt.isLine){let Un=Mt.linewidth;Un===void 0&&(Un=1),Dt.setLineWidth(Un*ae()),bt.isLineSegments?fn.setMode(K.LINES):bt.isLineLoop?fn.setMode(K.LINE_LOOP):fn.setMode(K.LINE_STRIP)}else bt.isPoints?fn.setMode(K.POINTS):bt.isSprite&&fn.setMode(K.TRIANGLES);if(bt.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))fn.renderMultiDraw(bt._multiDrawStarts,bt._multiDrawCounts,bt._multiDrawCount);else{let Un=bt._multiDrawStarts,Te=bt._multiDrawCounts,ni=bt._multiDrawCount,je=ge?T.get(ge).bytesPerElement:1,mi=Nt.get(Mt).currentProgram.getUniforms();for(let Kn=0;Kn<ni;Kn++)mi.setValue(K,"_gl_DrawID",Kn),fn.render(Un[Kn]/je,Te[Kn])}else if(bt.isInstancedMesh)fn.renderInstances(Se,Pn,bt.count);else if(Pt.isInstancedBufferGeometry){let Un=Pt._maxInstanceCount!==void 0?Pt._maxInstanceCount:1/0,Te=Math.min(Pt.instanceCount,Un);fn.renderInstances(Se,Pn,Te)}else fn.render(Se,Pn)};function G(R,lt,Pt,Mt){O!==null&&R.isNodeMaterial&&O.setObject(Mt,R),qt===!0&&St.setState(R,Pt,!1),R.transparent===!0&&R.side===qe&&R.forceSinglePass===!1?(R.side=Xn,R.needsUpdate=!0,de(R,lt,Mt),R.side=$n,R.needsUpdate=!0,de(R,lt,Mt),R.side=qe):de(R,lt,Mt)}this.compile=function(R,lt,Pt=null){Pt===null&&(Pt=R),O!==null&&O.renderStart(R,lt,Pt),x=xt.get(Pt),x.init(lt),_.push(x),Pt.traverseVisible(function(bt){bt.isLight&&bt.layers.test(lt.layers)&&(x.pushLight(bt),bt.castShadow&&x.pushShadow(bt))}),R!==Pt&&R.traverseVisible(function(bt){bt.isLight&&bt.layers.test(lt.layers)&&(x.pushLight(bt),bt.castShadow&&x.pushShadow(bt))}),x.setupLights(),O!==null&&O.updateLights(x.state.lightsArray),te=this.localClippingEnabled,qt=St.init(this.clippingPlanes,te),qt===!0&&St.setGlobalState(this.clippingPlanes,lt),O!==null&&zt.render(x.state.shadowsArray,Pt,lt);let Mt=new Set;return R.traverse(function(bt){if(!(bt.isMesh||bt.isPoints||bt.isLine||bt.isSprite))return;let ce=bt.material;if(ce)if(Array.isArray(ce))for(let _e=0;_e<ce.length;_e++){let ue=ce[_e];G(ue,Pt,lt,bt),Mt.add(ue)}else G(ce,Pt,lt,bt),Mt.add(ce)}),x=_.pop(),O!==null&&O.renderEnd(),Mt},this.compileAsync=function(R,lt,Pt=null){let Mt=this.compile(R,lt,Pt);return new Promise(bt=>{function ce(){if(Mt.forEach(function(_e){let ge=Nt.get(_e).currentProgram;(ge===void 0||ge.isReady())&&Mt.delete(_e)}),Mt.size===0){bt(R);return}setTimeout(ce,10)}xe.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let it=null;function _t(R){it&&it(R)}function Ft(){ee.stop()}function Y(){ee.start()}let ee=new Im;ee.setAnimationLoop(_t),typeof self<"u"&&ee.setContext(self),this.setAnimationLoop=function(R){it=R,at.setAnimationLoop(R),R===null?ee.stop():ee.start()},at.addEventListener("sessionstart",Ft),at.addEventListener("sessionend",Y),this.render=function(R,lt){if(lt!==void 0&&lt.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;O!==null&&O.renderStart(R,lt);let Pt=at.enabled===!0&&at.isPresenting===!0,Mt=I!==null&&(mt===null||Pt)&&I.begin(A,mt);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),lt.parent===null&&lt.matrixWorldAutoUpdate===!0&&lt.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(lt),lt=at.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,lt,mt),x=xt.get(R,_.length),x.init(lt),x.state.textureUnits=Jt.getTextureUnits(),_.push(x),Yt.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),lt.isArrayCamera?Wt.setFromArrayCamera(lt):Lt.setFromProjectionMatrix(Yt,Wi,lt.reversedDepth),te=this.localClippingEnabled,qt=St.init(this.clippingPlanes,te),M=Ot.get(R,y.length),M.init(),y.push(M),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let _e=A.xr.getDepthSensingMesh();_e!==null&&Ht(_e,lt,-1/0,A.sortObjects)}Ht(R,lt,0,A.sortObjects),M.finish(),O!==null&&O.updateLights(x.state.lightsArray),A.sortObjects===!0&&M.sort(Gt,re),le=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,le&&W.addToRenderList(M,R),this.info.autoReset===!0&&this.info.reset(),qt===!0&&St.beginShadows();let bt=x.state.shadowsArray;if(zt.render(bt,R,lt),qt===!0&&St.endShadows(),(Mt&&I.hasRenderPass())===!1){let _e=M.opaque,ue=M.transmissive;if(x.setupLights(),lt.isArrayCamera){let ge=lt.cameras;if(ue.length>0)for(let Ee=0,ve=ge.length;Ee<ve;Ee++){let Xe=ge[Ee];kt(_e,ue,R,Xe)}le&&W.render(R);for(let Ee=0,ve=ge.length;Ee<ve;Ee++){let Xe=ge[Ee];$t(M,R,Xe,Xe.viewport)}}else ue.length>0&&kt(_e,ue,R,lt),le&&W.render(R),$t(M,R,lt)}mt!==null&&q===0&&(Jt.updateMultisampleRenderTarget(mt),Jt.updateRenderTargetMipmap(mt)),Mt&&I.end(A),R.isScene===!0&&R.onAfterRender(A,R,lt),J.resetDefaultState(),st=-1,z=null,_.pop(),_.length>0?(x=_[_.length-1],Jt.setTextureUnits(x.state.textureUnits),qt===!0&&St.setGlobalState(A.clippingPlanes,x.state.camera)):x=null,y.pop(),y.length>0?M=y[y.length-1]:M=null,O!==null&&O.renderEnd()};function Ht(R,lt,Pt,Mt){if(R.visible===!1)return;if(R.layers.test(lt.layers)){if(R.isGroup)Pt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(lt);else if(R.isLight)x.pushLight(R),R.castShadow&&x.pushShadow(R);else if(R.isSprite){let _e=lt.isArrayCamera?Wt:Lt;if(!R.frustumCulled||R.intersectsFrustum(_e)){Mt&&Qt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Yt);let ue=ct.update(R),ge=R.material;ge.visible&&M.push(R,ue,ge,Pt,Qt.z,null,lt)}}else if(R.isMesh||R.isLine||R.isPoints){let _e=lt.isArrayCamera?Wt:Lt;if(!R.frustumCulled||R.intersectsFrustum(_e)){let ue=ct.update(R),ge=R.material;if(Mt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Qt.copy(R.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Qt.copy(ue.boundingSphere.center)),Qt.applyMatrix4(R.matrixWorld).applyMatrix4(Yt)),Array.isArray(ge)){let Ee=ue.groups;for(let ve=0,Xe=Ee.length;ve<Xe;ve++){let Se=Ee[ve],Ze=ge[Se.materialIndex];Ze&&Ze.visible&&M.push(R,ue,Ze,Pt,Qt.z,Se,lt)}}else ge.visible&&M.push(R,ue,ge,Pt,Qt.z,null,lt)}}}let ce=R.children;for(let _e=0,ue=ce.length;_e<ue;_e++)Ht(ce[_e],lt,Pt,Mt)}function $t(R,lt,Pt,Mt){let{opaque:bt,transmissive:ce,transparent:_e}=R;x.setupLightsView(Pt),qt===!0&&St.setGlobalState(A.clippingPlanes,Pt),Mt&&Dt.viewport(L.copy(Mt)),bt.length>0&&Xt(bt,lt,Pt),ce.length>0&&Xt(ce,lt,Pt),_e.length>0&&Xt(_e,lt,Pt),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function kt(R,lt,Pt,Mt){if((Pt.isScene===!0?Pt.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[Mt.id]===void 0){let Se=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[Mt.id]=new oi(1,1,{generateMipmaps:!0,type:Se?zi:fi,minFilter:Fs,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tn.workingColorSpace})}let ce=x.state.transmissionRenderTarget[Mt.id],_e=Mt.viewport||L;ce.setSize(_e.z*A.transmissionResolutionScale,_e.w*A.transmissionResolutionScale);let ue=A.getRenderTarget(),ge=A.getActiveCubeFace(),Ee=A.getActiveMipmapLevel();A.setRenderTarget(ce),A.getClearColor(nt),Q=A.getClearAlpha(),Q<1&&A.setClearColor(16777215,.5),A.clear(),le&&W.render(Pt);let ve=A.toneMapping;A.toneMapping=$i;let Xe=Mt.viewport;if(Mt.viewport!==void 0&&(Mt.viewport=void 0),x.setupLightsView(Mt),qt===!0&&St.setGlobalState(A.clippingPlanes,Mt),Xt(R,Pt,Mt),Jt.updateMultisampleRenderTarget(ce),Jt.updateRenderTargetMipmap(ce),xe.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Ze=0,Pn=lt.length;Ze<Pn;Ze++){let vn=lt[Ze],{object:fn,geometry:Un,material:Te,group:ni}=vn;if(Te.side===qe&&fn.layers.test(Mt.layers)){let je=Te.side;Te.side=Xn,Te.needsUpdate=!0,ne(fn,Pt,Mt,Un,Te,ni),Te.side=je,Te.needsUpdate=!0,Se=!0}}Se===!0&&(Jt.updateMultisampleRenderTarget(ce),Jt.updateRenderTargetMipmap(ce))}A.setRenderTarget(ue,ge,Ee),A.setClearColor(nt,Q),Xe!==void 0&&(Mt.viewport=Xe),A.toneMapping=ve}function Xt(R,lt,Pt){let Mt=lt.isScene===!0?lt.overrideMaterial:null;for(let bt=0,ce=R.length;bt<ce;bt++){let _e=R[bt],{object:ue,geometry:ge,group:Ee}=_e,ve=_e.material;ve.allowOverride===!0&&Mt!==null&&(ve=Mt),ue.layers.test(Pt.layers)&&ne(ue,lt,Pt,ge,ve,Ee)}}function ne(R,lt,Pt,Mt,bt,ce){O!==null&&bt.isNodeMaterial&&O.setObject(R,bt),R.onBeforeRender(A,lt,Pt,Mt,bt,ce),R.modelViewMatrix.multiplyMatrices(Pt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),bt.onBeforeRender(A,lt,Pt,Mt,R,ce),bt.transparent===!0&&bt.side===qe&&bt.forceSinglePass===!1?(bt.side=Xn,bt.needsUpdate=!0,A.renderBufferDirect(Pt,lt,Mt,bt,R,ce),bt.side=$n,bt.needsUpdate=!0,A.renderBufferDirect(Pt,lt,Mt,bt,R,ce),bt.side=qe):A.renderBufferDirect(Pt,lt,Mt,bt,R,ce),R.onAfterRender(A,lt,Pt,Mt,bt,ce)}function he(R){let lt=0;for(let Pt of R)Pt.texture!==null&&lt++;return lt}function de(R,lt,Pt){lt.isScene!==!0&&(lt=Kt);let Mt=Nt.get(R),bt=x.state.lights,ce=x.state.shadowsArray,_e=bt.state.version,ue=ht.getParameters(R,bt.state,ce,lt,Pt,x.state.lightProbeGridArray),ge=ht.getProgramCacheKey(ue),Ee=Mt.programs;Mt.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?lt.environment:null,Mt.fog=lt.fog;let ve=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Mt.envMap=F.get(R.envMap||Mt.environment,ve),Mt.envMapRotation=Mt.environment!==null&&R.envMap===null?lt.environmentRotation:R.envMapRotation,Ee===void 0&&(R.addEventListener("dispose",Z),Ee=new Map,Mt.programs=Ee,Mt.programVariants=new Map);let Xe=Ee.get(ge);if(Xe!==void 0){if(Mt.currentProgram===Xe&&Mt.lightsStateVersion===_e)return We(R,ue),Xe}else ue.uniforms=ht.getUniforms(R),O!==null&&R.isNodeMaterial&&O.build(R,Pt,ue),R.onBeforeCompile(ue,A),Xe=ht.acquireProgram(ue,ge),Ee.set(ge,Xe),Mt.uniforms=ue.uniforms;let Se=Mt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Se.clippingPlanes=St.uniform),We(R,ue),Mt.needsLights=qn(R),Mt.lightsStateVersion=_e,Mt.needsLights&&(Se.ambientLightColor.value=bt.state.ambient,Se.lightProbe.value=bt.state.probe,Se.sunLights.value=bt.state.sun,Se.sunLightShadows.value=bt.state.sunShadow,Se.directionalLights.value=bt.state.directional,Se.directionalLightShadows.value=bt.state.directionalShadow,Se.spotLights.value=bt.state.spot,Se.spotLightShadows.value=bt.state.spotShadow,Se.rectAreaLights.value=bt.state.rectArea,Se.ltc_1.value=bt.state.rectAreaLTC1,Se.ltc_2.value=bt.state.rectAreaLTC2,Se.pointLights.value=bt.state.point,Se.pointLightShadows.value=bt.state.pointShadow,Se.hemisphereLights.value=bt.state.hemi,Se.sunShadowMatrix.value=bt.state.sunShadowMatrix,Se.sunShadowCascade.value=bt.state.sunShadowCascade,Se.directionalShadowMatrix.value=bt.state.directionalShadowMatrix,Se.spotLightMatrix.value=bt.state.spotLightMatrix,Se.spotLightMap.value=bt.state.spotLightMap,Se.pointShadowMatrix.value=bt.state.pointShadowMatrix),Mt.numLightProbeGrids=he(x.state.lightProbeGridArray),Mt.currentProgram=Xe,Mt.uniformsList=null,Xe}function fe(R,lt,Pt,Mt,bt){let ce=Nt.get(R),_e=ce.currentProgram.id+","+Mt+","+bt,ue=ce.programVariants.get(_e);return ue===void 0?(ue=de(R,lt,Pt),ce.programVariants.set(_e,ue)):(ce.currentProgram=ue,ce.uniformsList=null,ce.outputColorSpace=Mt,ce.toneMapping=bt),ue}function jt(R){if(R.uniformsList===null){let lt=R.currentProgram.getUniforms();R.uniformsList=No.seqWithValue(lt.seq,R.uniforms)}return R.uniformsList}function We(R,lt){let Pt=Nt.get(R);Pt.outputColorSpace=lt.outputColorSpace,Pt.batching=lt.batching,Pt.batchingColor=lt.batchingColor,Pt.instancing=lt.instancing,Pt.instancingColor=lt.instancingColor,Pt.instancingMorph=lt.instancingMorph,Pt.skinning=lt.skinning,Pt.morphTargets=lt.morphTargets,Pt.morphNormals=lt.morphNormals,Pt.morphColors=lt.morphColors,Pt.morphTargetsCount=lt.morphTargetsCount,Pt.numClippingPlanes=lt.numClippingPlanes,Pt.numIntersection=lt.numClipIntersection,Pt.vertexAlphas=lt.vertexAlphas,Pt.vertexTangents=lt.vertexTangents,Pt.toneMapping=lt.toneMapping}function sn(R,lt,Pt,Mt,bt){lt.isScene!==!0&&(lt=Kt),Jt.resetTextureUnits();let ce=lt.fog,_e=Mt.isMeshStandardMaterial||Mt.isMeshLambertMaterial||Mt.isMeshPhongMaterial?lt.environment:null,ue=mt===null?A.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:tn.workingColorSpace,ge=Mt.isMeshStandardMaterial||Mt.isMeshLambertMaterial&&!Mt.envMap||Mt.isMeshPhongMaterial&&!Mt.envMap,Ee=F.get(Mt.envMap||_e,ge),ve=Mt.vertexColors===!0&&!!Pt.attributes.color&&Pt.attributes.color.itemSize===4,Xe=!!Pt.attributes.tangent&&(!!Mt.normalMap||Mt.anisotropy>0),Se=!!Pt.morphAttributes.position,Ze=!!Pt.morphAttributes.normal,Pn=!!Pt.morphAttributes.color,vn=$i;Mt.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(vn=A.toneMapping);let fn=Pt.morphAttributes.position||Pt.morphAttributes.normal||Pt.morphAttributes.color,Un=fn!==void 0?fn.length:0,Te=Nt.get(Mt),ni=x.state.lights;if(qt===!0&&(te===!0||R!==z)){let Mn=R===z&&Mt.id===st;St.setState(Mt,R,Mn)}let je=!1,mi=!1;Mt.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==ni.state.version||bt.isBatchedMesh&&Te.batching===!1||!bt.isBatchedMesh&&Te.batching===!0||bt.isBatchedMesh&&Te.batchingColor===!0&&bt._colorsTexture===null||bt.isBatchedMesh&&Te.batchingColor===!1&&bt._colorsTexture!==null||bt.isInstancedMesh&&Te.instancing===!1||!bt.isInstancedMesh&&Te.instancing===!0||bt.isSkinnedMesh&&Te.skinning===!1||!bt.isSkinnedMesh&&Te.skinning===!0||bt.isInstancedMesh&&Te.instancingColor===!0&&bt.instanceColor===null||bt.isInstancedMesh&&Te.instancingColor===!1&&bt.instanceColor!==null||bt.isInstancedMesh&&Te.instancingMorph===!0&&bt.morphTexture===null||bt.isInstancedMesh&&Te.instancingMorph===!1&&bt.morphTexture!==null||Te.envMap!==Ee||Mt.fog===!0&&Te.fog!==ce||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==St.numPlanes||Te.numIntersection!==St.numIntersection)||Te.vertexAlphas!==ve||Te.vertexTangents!==Xe||Te.morphTargets!==Se||Te.morphNormals!==Ze||Te.morphColors!==Pn||Te.morphTargetsCount!==Un||Te.numLightProbeGrids!==he(x.state.lightProbeGridArray)?je=!0:(Te.outputColorSpace!==ue||Te.toneMapping!==vn)&&(mi=!0):(je=!0,Te.__version=Mt.version);let Kn=Te.currentProgram;(je===!0||mi===!0)&&(Kn=mi===!0?fe(Mt,lt,bt,ue,vn):de(Mt,lt,bt),O&&Mt.isNodeMaterial&&O.onUpdateProgram(Mt,Kn,Te));let dr=!1,_n=!1,vs=!1,Ye=Kn.getUniforms(),On=Te.uniforms;if(Dt.useProgram(Kn.program)&&(dr=!0,_n=!0,vs=!0),Mt.id!==st&&(st=Mt.id,_n=!0),dr||z!==R){Dt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ye.setValue(K,"projectionMatrix",R.projectionMatrix),Ye.setValue(K,"viewMatrix",R.matrixWorldInverse);let zn=Ye.map.cameraPosition;zn!==void 0&&zn.setValue(K,me.setFromMatrixPosition(R.matrixWorld)),pe.logarithmicDepthBuffer&&Ye.setValue(K,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Mt.isMeshPhongMaterial||Mt.isMeshToonMaterial||Mt.isMeshLambertMaterial||Mt.isMeshBasicMaterial||Mt.isMeshStandardMaterial||Mt.isShaderMaterial)&&Ye.setValue(K,"isOrthographic",R.isOrthographicCamera===!0),z!==R&&(z=R,_n=!0,vs=!0)}if(Te.needsLights&&(ni.state.sunShadowMap.length>0&&Ye.setValue(K,"sunShadowMap",ni.state.sunShadowMap,Jt),ni.state.directionalShadowMap.length>0&&Ye.setValue(K,"directionalShadowMap",ni.state.directionalShadowMap,Jt),ni.state.spotShadowMap.length>0&&Ye.setValue(K,"spotShadowMap",ni.state.spotShadowMap,Jt),ni.state.pointShadowMap.length>0&&Ye.setValue(K,"pointShadowMap",ni.state.pointShadowMap,Jt)),bt.isSkinnedMesh){Ye.setOptional(K,bt,"bindMatrix"),Ye.setOptional(K,bt,"bindMatrixInverse");let Mn=bt.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Ye.setValue(K,"boneTexture",Mn.boneTexture,Jt))}bt.isBatchedMesh&&(Ye.setOptional(K,bt,"batchingTexture"),Ye.setValue(K,"batchingTexture",bt._matricesTexture,Jt),Ye.setOptional(K,bt,"batchingIdTexture"),Ye.setValue(K,"batchingIdTexture",bt._indirectTexture,Jt),Ye.setOptional(K,bt,"batchingColorTexture"),bt._colorsTexture!==null&&Ye.setValue(K,"batchingColorTexture",bt._colorsTexture,Jt));let Hn=Pt.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&Tt.update(bt,Pt,Kn),(_n||Te.receiveShadow!==bt.receiveShadow)&&(Te.receiveShadow=bt.receiveShadow,Ye.setValue(K,"receiveShadow",bt.receiveShadow)),(Mt.isMeshStandardMaterial||Mt.isMeshLambertMaterial||Mt.isMeshPhongMaterial)&&Mt.envMap===null&&lt.environment!==null&&(On.envMapIntensity.value=lt.environmentIntensity),On.dfgLUT!==void 0&&(On.dfgLUT.value=fb()),_n){if(Ye.setValue(K,"toneMappingExposure",A.toneMappingExposure),Te.needsLights&&yn(On,vs),ce&&Mt.fog===!0&&Et.refreshFogUniforms(On,ce),Et.refreshMaterialUniforms(On,Mt,ot,At,x.state.transmissionRenderTarget[R.id]),Te.needsLights&&Te.numLightProbeGrids>0){let Mn=b,zn=0;for(let Ei of x.state.lightProbeGridArray)Ei.texture!==null&&(Mn.textures[zn]=Ei.texture,Mn.min[zn]=Ei.boundingBox.min,Mn.max[zn]=Ei.boundingBox.max,Mn.resolution[zn]=Ei.resolution,zn++);for(let Ei in Mn)Mn[Ei].length=zn;On.probesSH.value=Mn.textures,On.probesMin.value=Mn.min,On.probesMax.value=Mn.max,On.probesResolution.value=Mn.resolution}No.upload(K,jt(Te),On,Jt)}if(Mt.isShaderMaterial&&Mt.uniformsNeedUpdate===!0&&(No.upload(K,jt(Te),On,Jt),Mt.uniformsNeedUpdate=!1),Mt.isSpriteMaterial&&Ye.setValue(K,"center",bt.center),Ye.setValue(K,"modelViewMatrix",bt.modelViewMatrix),Ye.setValue(K,"normalMatrix",bt.normalMatrix),Ye.setValue(K,"modelMatrix",bt.matrixWorld),Mt.uniformsGroups!==void 0){let Mn=Mt.uniformsGroups;for(let zn=0,Ei=Mn.length;zn<Ei;zn++){let Mi=Mn[zn];N.update(Mi,Kn),N.bind(Mi,Kn)}}return Kn}function yn(R,lt){R.ambientLightColor.needsUpdate=lt,R.lightProbe.needsUpdate=lt,R.sunLights.needsUpdate=lt,R.sunLightShadows.needsUpdate=lt,R.directionalLights.needsUpdate=lt,R.directionalLightShadows.needsUpdate=lt,R.pointLights.needsUpdate=lt,R.pointLightShadows.needsUpdate=lt,R.spotLights.needsUpdate=lt,R.spotLightShadows.needsUpdate=lt,R.rectAreaLights.needsUpdate=lt,R.hemisphereLights.needsUpdate=lt}function qn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return mt},this.setRenderTargetTextures=function(R,lt,Pt){let Mt=Nt.get(R);Mt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Mt.__autoAllocateDepthBuffer===!1&&(Mt.__useRenderToTexture=!1),Nt.get(R.texture).__webglTexture=lt,Nt.get(R.depthTexture).__webglTexture=Mt.__autoAllocateDepthBuffer?void 0:Pt,Mt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,lt){let Pt=Nt.get(R);Pt.__webglFramebuffer=lt,Pt.__useDefaultFramebuffer=lt===void 0},this.setRenderTarget=function(R,lt=0,Pt=0){mt=R,H=lt,q=Pt;let Mt=null,bt=!1,ce=!1;if(R){let ue=Nt.get(R);if(ue.__useDefaultFramebuffer!==void 0){Dt.bindFramebuffer(K.FRAMEBUFFER,ue.__webglFramebuffer),L.copy(R.viewport),ut.copy(R.scissor),gt=R.scissorTest,Dt.viewport(L),Dt.scissor(ut),Dt.setScissorTest(gt),st=-1;return}else if(ue.__webglFramebuffer===void 0)Jt.setupRenderTarget(R);else if(ue.__hasExternalTextures)Jt.rebindTextures(R,Nt.get(R.texture).__webglTexture,Nt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ve=R.depthTexture;if(ue.__boundDepthTexture!==ve){if(ve!==null&&Nt.has(ve)&&(R.width!==ve.image.width||R.height!==ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(R)}}let ge=R.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(ce=!0);let Ee=Nt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ee[lt])?Mt=Ee[lt][Pt]:Mt=Ee[lt],bt=!0):R.samples>0&&Jt.useMultisampledRTT(R)===!1?Mt=Nt.get(R).__webglMultisampledFramebuffer:Array.isArray(Ee)?Mt=Ee[Pt]:Mt=Ee,L.copy(R.viewport),ut.copy(R.scissor),gt=R.scissorTest}else L.copy(Vt).multiplyScalar(ot).floor(),ut.copy(Ut).multiplyScalar(ot).floor(),gt=oe;if(Pt!==0&&(Mt=B),Dt.bindFramebuffer(K.FRAMEBUFFER,Mt)&&Dt.drawBuffers(R,Mt),Dt.viewport(L),Dt.scissor(ut),Dt.setScissorTest(gt),bt){let ue=Nt.get(R.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ue.__webglTexture,Pt)}else if(ce){let ue=lt;for(let ge=0;ge<R.textures.length;ge++){let Ee=Nt.get(R.textures[ge]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+ge,Ee.__webglTexture,Pt,ue)}}else if(R!==null&&Pt!==0){let ue=Nt.get(R.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,ue.__webglTexture,Pt)}st=-1};function kn(R){let lt=Nt.get(R);return(lt.__readFormat!==R.format||lt.__readType!==R.type)&&(lt.__readFormat=R.format,lt.__readType=R.type,lt.__formatReadable=pe.textureFormatReadable(R.format),lt.__typeReadable=pe.textureTypeReadable(R.type)),lt}this.readRenderTargetPixels=function(R,lt,Pt,Mt,bt,ce,_e,ue=0){if(!(R&&R.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_e!==void 0&&(ge=ge[_e],Array.isArray(ge)&&(ge=ge[0])),ge){Dt.bindFramebuffer(K.FRAMEBUFFER,ge);try{let Ee=R.textures[ue],ve=Ee.format,Xe=Ee.type;R.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+ue);let Se=kn(Ee);if(Se.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}lt>=0&&lt<=R.width-Mt&&Pt>=0&&Pt<=R.height-bt&&K.readPixels(lt,Pt,Mt,bt,j.convert(ve),j.convert(Xe),ce)}finally{let Ee=mt!==null?Nt.get(mt).__webglFramebuffer:null;Dt.bindFramebuffer(K.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(R,lt,Pt,Mt,bt,ce,_e,ue=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_e!==void 0&&(ge=ge[_e],Array.isArray(ge)&&(ge=ge[0])),ge)if(lt>=0&&lt<=R.width-Mt&&Pt>=0&&Pt<=R.height-bt){Dt.bindFramebuffer(K.FRAMEBUFFER,ge);let Ee=R.textures[ue],ve=Ee.format,Xe=Ee.type;R.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+ue);let Se=kn(Ee);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Ze),K.bufferData(K.PIXEL_PACK_BUFFER,ce.byteLength,K.STREAM_READ),K.readPixels(lt,Pt,Mt,bt,j.convert(ve),j.convert(Xe),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);let Pn=mt!==null?Nt.get(mt).__webglFramebuffer:null;Dt.bindFramebuffer(K.FRAMEBUFFER,Pn);let vn=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await Q0(K,vn,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Ze),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,ce),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(Ze),K.deleteSync(vn),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,lt=null,Pt=0){let Mt=Math.pow(2,-Pt),bt=Math.floor(R.image.width*Mt),ce=Math.floor(R.image.height*Mt),_e=lt!==null?lt.x:0,ue=lt!==null?lt.y:0;Jt.setTexture2D(R,0),K.copyTexSubImage2D(K.TEXTURE_2D,Pt,0,0,_e,ue,bt,ce),Dt.unbindTexture()},this.copyTextureToTexture=function(R,lt,Pt=null,Mt=null,bt=0,ce=0){let _e,ue,ge,Ee,ve,Xe,Se,Ze,Pn,vn=R.isCompressedTexture?R.mipmaps[ce]:R.image;if(Pt!==null)_e=Pt.max.x-Pt.min.x,ue=Pt.max.y-Pt.min.y,ge=Pt.isBox3?Pt.max.z-Pt.min.z:1,Ee=Pt.min.x,ve=Pt.min.y,Xe=Pt.isBox3?Pt.min.z:0;else{let Ye=Math.pow(2,-bt);_e=Math.floor(vn.width*Ye),ue=Math.floor(vn.height*Ye),R.isDataArrayTexture?ge=vn.depth:R.isData3DTexture?ge=Math.floor(vn.depth*Ye):ge=1,Ee=0,ve=0,Xe=0}Mt!==null?(Se=Mt.x,Ze=Mt.y,Pn=Mt.z):(Se=0,Ze=0,Pn=0);let fn=j.convert(lt.format),Un=j.convert(lt.type),Te;lt.isData3DTexture?(Jt.setTexture3D(lt,0),Te=K.TEXTURE_3D):lt.isDataArrayTexture||lt.isCompressedArrayTexture?(Jt.setTexture2DArray(lt,0),Te=K.TEXTURE_2D_ARRAY):(Jt.setTexture2D(lt,0),Te=K.TEXTURE_2D),Dt.activeTexture(K.TEXTURE0),Dt.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,lt.flipY),Dt.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,lt.premultiplyAlpha),Dt.pixelStorei(K.UNPACK_ALIGNMENT,lt.unpackAlignment);let ni=Dt.getParameter(K.UNPACK_ROW_LENGTH),je=Dt.getParameter(K.UNPACK_IMAGE_HEIGHT),mi=Dt.getParameter(K.UNPACK_SKIP_PIXELS),Kn=Dt.getParameter(K.UNPACK_SKIP_ROWS),dr=Dt.getParameter(K.UNPACK_SKIP_IMAGES);Dt.pixelStorei(K.UNPACK_ROW_LENGTH,vn.width),Dt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,vn.height),Dt.pixelStorei(K.UNPACK_SKIP_PIXELS,Ee),Dt.pixelStorei(K.UNPACK_SKIP_ROWS,ve),Dt.pixelStorei(K.UNPACK_SKIP_IMAGES,Xe);let _n=R.isDataArrayTexture||R.isData3DTexture,vs=lt.isDataArrayTexture||lt.isData3DTexture;if(R.isDepthTexture){let Ye=Nt.get(R),On=Nt.get(lt),Hn=Nt.get(Ye.__renderTarget),Mn=Nt.get(On.__renderTarget);Dt.bindFramebuffer(K.READ_FRAMEBUFFER,Hn.__webglFramebuffer),Dt.bindFramebuffer(K.DRAW_FRAMEBUFFER,Mn.__webglFramebuffer);for(let zn=0;zn<ge;zn++)_n&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Nt.get(R).__webglTexture,bt,Xe+zn),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Nt.get(lt).__webglTexture,ce,Pn+zn)),K.blitFramebuffer(Ee,ve,Ee+_e,ve+ue,Se,Ze,Se+_e,Ze+ue,K.DEPTH_BUFFER_BIT,K.NEAREST);Dt.bindFramebuffer(K.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(bt!==0||R.isRenderTargetTexture||Nt.has(R)){let Ye=Nt.get(R),On=Nt.get(lt);Dt.bindFramebuffer(K.READ_FRAMEBUFFER,D),Dt.bindFramebuffer(K.DRAW_FRAMEBUFFER,$);for(let Hn=0;Hn<ge;Hn++)_n?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ye.__webglTexture,bt,Xe+Hn):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ye.__webglTexture,bt),vs?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,On.__webglTexture,ce,Pn+Hn):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,On.__webglTexture,ce),bt!==0?K.blitFramebuffer(Ee,ve,Ee+_e,ve+ue,Se,Ze,Se+_e,Ze+ue,K.COLOR_BUFFER_BIT,K.NEAREST):vs?K.copyTexSubImage3D(Te,ce,Se,Ze,Pn+Hn,Ee,ve,_e,ue):K.copyTexSubImage2D(Te,ce,Se,Ze,Ee,ve,_e,ue);Dt.bindFramebuffer(K.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else vs?R.isDataTexture||R.isData3DTexture?K.texSubImage3D(Te,ce,Se,Ze,Pn,_e,ue,ge,fn,Un,vn.data):lt.isCompressedArrayTexture?K.compressedTexSubImage3D(Te,ce,Se,Ze,Pn,_e,ue,ge,fn,vn.data):K.texSubImage3D(Te,ce,Se,Ze,Pn,_e,ue,ge,fn,Un,vn):R.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,ce,Se,Ze,_e,ue,fn,Un,vn.data):R.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,ce,Se,Ze,vn.width,vn.height,fn,vn.data):K.texSubImage2D(K.TEXTURE_2D,ce,Se,Ze,_e,ue,fn,Un,vn);Dt.pixelStorei(K.UNPACK_ROW_LENGTH,ni),Dt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,je),Dt.pixelStorei(K.UNPACK_SKIP_PIXELS,mi),Dt.pixelStorei(K.UNPACK_SKIP_ROWS,Kn),Dt.pixelStorei(K.UNPACK_SKIP_IMAGES,dr),ce===0&&lt.generateMipmaps===!0&&lt.mipmapsAutoUpdate===!0&&K.generateMipmap(Te),Dt.unbindTexture()},this.initRenderTarget=function(R){Nt.get(R).__webglFramebuffer===void 0&&Jt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Jt.setTextureCube(R,0):R.isData3DTexture?Jt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Jt.setTexture2DArray(R,0):Jt.setTexture2D(R,0),Dt.unbindTexture()},this.resetState=function(){H=0,q=0,mt=null,Dt.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=tn._getDrawingBufferColorSpace(t),e.unpackColorSpace=tn._getUnpackColorSpace()}};var Gm={type:"change"},Cd={type:"start"},Wm={type:"end"},rh=new tr,Vm=new Li,db=Math.cos(70*En.DEG2RAD),Qn=new X,wi=2*Math.PI,hn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ed=1e-6,oh=class extends Za{constructor(t,e=null){super(t,e),this.state=hn.NONE,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:sr.ROTATE,MIDDLE:sr.DOLLY,RIGHT:sr.PAN},this.touches={ONE:rr.ROTATE,TWO:rr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new An,this._lastTargetPosition=new X,this._quat=new An().setFromUnitVectors(t.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Co,this._sphericalDelta=new Co,this._scale=1,this._panOffset=new X,this._rotateStart=new ie,this._rotateEnd=new ie,this._rotateDelta=new ie,this._panStart=new ie,this._panEnd=new ie,this._panDelta=new ie,this._dollyStart=new ie,this._dollyEnd=new ie,this._dollyDelta=new ie,this._dollyDirection=new X,this._mouse=new ie,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=mb.bind(this),this._onPointerDown=pb.bind(this),this._onPointerUp=gb.bind(this),this._onContextMenu=Sb.bind(this),this._onMouseWheel=yb.bind(this),this._onKeyDown=_b.bind(this),this._onTouchStart=Mb.bind(this),this._onTouchMove=bb.bind(this),this._onMouseDown=vb.bind(this),this._onMouseMove=xb.bind(this),this._interceptControlDown=wb.bind(this),this._interceptControlUp=Tb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=hn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Gm),this.update(),this.state=hn.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Qn.copy(e).sub(this.target),Qn.applyQuaternion(this._quat),this._spherical.setFromVector3(Qn),this.autoRotate&&this.state===hn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=wi:n>Math.PI&&(n-=wi),s<-Math.PI?s+=wi:s>Math.PI&&(s-=wi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Qn.setFromSpherical(this._spherical),Qn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Qn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Qn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new X(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new X(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Qn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(rh.origin.copy(this.object.position),rh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(rh.direction))<db?this.object.lookAt(this.target):(Vm.setFromNormalAndCoplanarPoint(this.object.up,this.target),rh.intersectPlane(Vm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ed||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ed||this._lastTargetPosition.distanceToSquared(this.target)>Ed?(this.dispatchEvent(Gm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?wi/60*this.autoRotateSpeed*t:wi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Qn.setFromMatrixColumn(e,0),Qn.multiplyScalar(-t),this._panOffset.add(Qn)}_panUp(t,e){this.screenSpacePanning===!0?Qn.setFromMatrixColumn(e,1):(Qn.setFromMatrixColumn(e,0),Qn.crossVectors(this.object.up,Qn)),Qn.multiplyScalar(t),this._panOffset.add(Qn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Qn.copy(s).sub(this.target);let r=Qn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(wi*this._rotateDelta.x/e.clientHeight),this._rotateUp(wi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(wi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-wi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(wi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-wi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(wi*this._rotateDelta.x/e.clientHeight),this._rotateUp(wi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ie,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function pb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function mb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function gb(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wm),this.state=hn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function vb(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case sr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=hn.DOLLY;break;case sr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=hn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=hn.ROTATE}break;case sr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=hn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=hn.PAN}break;default:this.state=hn.NONE}this.state!==hn.NONE&&this.dispatchEvent(Cd)}function xb(i){switch(this.state){case hn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case hn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case hn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function yb(i){this.enabled===!1||this.enableZoom===!1||this.state!==hn.NONE||(i.preventDefault(),this.dispatchEvent(Cd),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Wm))}function _b(i){this.enabled!==!1&&this._handleKeyDown(i)}function Mb(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case rr.ROTATE:if(this.enableRotate===!1){this.state=hn.NONE;break}this._handleTouchStartRotate(i),this.state=hn.TOUCH_ROTATE;break;case rr.PAN:if(this.enablePan===!1){this.state=hn.NONE;break}this._handleTouchStartPan(i),this.state=hn.TOUCH_PAN;break;default:this.state=hn.NONE}break;case 2:switch(this.touches.TWO){case rr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=hn.TOUCH_DOLLY_PAN;break;case rr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=hn.TOUCH_DOLLY_ROTATE;break;default:this.state=hn.NONE}break;default:this.state=hn.NONE}this.state!==hn.NONE&&this.dispatchEvent(Cd)}function bb(i){switch(this._trackPointer(i),this.state){case hn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case hn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case hn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case hn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=hn.NONE}}function Sb(i){this.enabled!==!1&&i.preventDefault()}function wb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Tb(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var sv=Up(Ym(),1);var ai=`
  uniform float uFog;
  float fogK(float d) { return exp(-uFog * uFog * d * d); }
`;var Ti={transparent:!0,depthWrite:!1,blending:uu,blendEquation:ds,blendSrc:ja,blendDst:Ja,blendEquationAlpha:ds,blendSrcAlpha:hu,blendDstAlpha:Ja},hl=`
  // \u8584\u9727\u7684 Mie \u6563\u5C04\uFF1Ac \u662F\u5149\u8D70\u7684\u65B9\u5411\u548C\u300C\u5F80\u93E1\u982D\u300D\u65B9\u5411\u7684\u593E\u89D2\u9918\u5F26\uFF0C\u5149\u671D\u4F60\u4F86\u6700\u4EAE\uFF0C\u5074\u9762\u8207\u5F8C\u65B9\u5EA7\u4F4D\u4ECD\u770B\u5F97\u5230\u67D4\u548C\u5149\u67F1
  // \u4E09\u9805\u6B0A\u91CD\u5408\u8A08 1\uFF08\u80FD\u91CF\u5B88\u6046\uFF09\uFF1A\u524D\u5411 HG\uFF08g = 0.62\uFF090.72\uFF0B\u5FAE\u5F31\u80CC\u5411 HG\uFF08g = -0.25\uFF090.16\uFF0B\u5747\u52FB\u6D6E\u5875 0.12
  // \u6700\u5F8C\u4E00\u884C\u5C0D\u9F4A\u539F\u672C\u5074\u770B\u7684\u4EAE\u5EA6\uFF08c = 0 \u7D04 0.61\uFF09\uFF0C\u4E26\u7528\u5E73\u6ED1\u80A9\u90E8\u53D6\u4EE3\u786C\u622A\u65B7\uFF0C\u5149\u675F\u6383\u904E\u93E1\u982D\u6642\u4E0D\u6703\u7A81\u7136\u8DF3\u4EAE
  float hazePhase(float c) {
    c = clamp(c, -1.0, 1.0);
    float fwd = 0.6156 / pow(max(1.3844 - 1.24 * c, 1e-4), 1.5);
    float back = 0.9375 / pow(max(1.0625 + 0.5 * c, 1e-4), 1.5);
    float p = 0.72 * fwd + 0.16 * back + 0.12;
    return 1.27 * p / (1.0 + 0.2 * p);
  }
  // \u76F4\u8996\u5149\u675F\u7684\u8EF8\u6642\u5713\u9310\u5074\u9762\u6703\u584C\u6210\u7A7A\u5FC3\u74B0\uFF1A\u6DE1\u6389\uFF0C\u4EA4\u7D66\u71C8\u53E3\u7729\u5149
  float axialFade(float c) { return 1.0 - smoothstep(0.84, 0.988, abs(c)); }
  // \u96D9\u5C64\u96FB\u5149\u8272\u5F69\uFF1A\u5916\u5C64\u7DAD\u6301\u6975\u9AD8\u98FD\u548C\u96FB\u5149\u7D14\u8272\uFF0C\u53EA\u6709\u6700\u7A84\u6838\u5FC3\u63A8\u5411\u71BE\u4EAE\uFF0C\u907F\u514D\u591A\u675F\u4EA4\u932F\u767C\u767D\u6D17\u6DE1
  vec3 beamColor(vec3 col, float core, float hdrGain) {
    float hot = pow(max(clamp(core, 0.0, 1.0), 1e-4), 4.5);
    vec3 vivid = pow(max(col, vec3(1e-4)), vec3(1.12)) * 1.32;
    vec3 c = mix(vivid, mix(col * 1.55, vec3(1.08), 0.38), hot * 0.58);
    return mix(c / (1.0 + 0.32 * max(c.r, max(c.g, c.b))) * 1.38, c * 1.24, hdrGain);
  }
`;function qm(){return{uTime:{value:0},uSwing:{value:0},uAmp:{value:.08},uHit:{value:0},uRaise:{value:0},uFog:{value:.018},uC1:{value:new Zt("#02b4f5")},uC2:{value:new Zt("#f8fafc")},uC3:{value:new Zt("#02b4f5")},uPal:{value:Array.from({length:8},()=>new Zt("#5d9dfe"))},uNCol:{value:1},uColIdx:{value:0},uBright:{value:1},uClap:{value:0},uClapPulse:{value:0},uJump:{value:0},uFireT:{value:-99},uFireK:{value:0},uCen:{value:[0,0]},uStageCol:{value:new Zt("#02b4f5")},uWarmHeat:{value:0},uBeamSweep:{value:0},uStrobeK:{value:0},uBlackout:{value:0},uHdr:{value:0},uReduce:{value:0},uStand:{value:1},uHouse:{value:0},uSkipA:{value:[1e9,1e9,1e9]},uSkipB:{value:[1e9,1e9,1e9]}}}function Km(i,t){let e=t&&t.length?t:["#02b4f5","#f8fafc"];return i.uC1.value.set(e[0]),i.uC2.value.set(e[1]||e[0]),i.uC3.value.set(e[2]||e[0]),i.uPal.value.forEach((n,s)=>n.set(e[s%e.length])),i.uNCol.value=Math.min(8,e.length),e}function Zm(i,t){i.uTime.value=t.t,i.uSwing.value=t.swing,i.uAmp.value=t.amp,i.uHit.value=t.hit,i.uRaise.value=t.raise,i.uColIdx.value=t.colIdx||0,i.uBright.value=t.bright==null?1:t.bright,i.uClap.value=t.clap||0,i.uClapPulse.value=t.clapPulse||0,i.uJump.value=t.jump||0}function Ab(){let i=new gn;return i.setAttribute("position",new ke([-1,-1,0,3,-1,0,-1,3,0],3)),i.setAttribute("uv",new ke([0,0,2,0,0,2],2)),i}var fl=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,Eb=`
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
`,Cb=`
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
`,Rb=`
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
`,Pb=`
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
`,Ib=`
  uniform sampler2D tScene;
  uniform sampler2D tBloom;
  uniform sampler2D tStreak;
  uniform float uBloomStrength, uStreakStrength, uExposure, uVignette, uShow, uTime, uReduce;
  uniform vec2 uStageUv;
  uniform vec3 uHazeCol;
  uniform float uStageFacing, uHazeAmt, uAspect;
  varying vec2 vUv;

  // AgX \u98A8\u683C\u7684\u4FDD\u5F69\u5EA6\u9AD8\u5149\u6EFE\u964D\uFF1A\u4EAE\u90E8\u5148\u6CBF\u8457\u539F\u672C\u7684\u8272\u76F8\u8B8A\u4EAE\uFF0C\u53EA\u6709\u758A\u4E86\u5F88\u591A\u675F\u7684\u6700\u6838\u5FC3\u624D\u5E73\u9806\u5730\u892A\u6210\u767D
  float curve(float x) { return clamp(x * (2.51 * x + 0.03) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
  vec3 filmic(vec3 x) {
    x = clamp(x * uExposure, 0.0, 64.0);
    float peak = max(max(x.r, max(x.g, x.b)), 1e-4);
    float tp = curve(peak);
    // \u9010\u901A\u9053\u66F2\u7DDA\uFF08\u4E2D\u9593\u8ABF\u8DDF\u539F\u672C\u4E00\u6A23\uFF09\u6DF7\u5165\u4FDD\u8272\u76F8\u66F2\u7DDA\uFF1A\u4EAE\u90E8\u7684\u85CD\uFF0F\u9752\uFF0F\u7D05\uFF0F\u91D1\u4E0D\u6703\u6B6A\u8272\u3001\u4E5F\u4E0D\u6703\u4E09\u500B\u901A\u9053\u4E00\u8D77\u649E\u9802
    vec3 perCh = vec3(curve(x.r), curve(x.g), curve(x.b));
    vec3 col = mix(perCh, x / peak * tp, 0.55 * smoothstep(0.25, 1.4, peak));
    // \u4E2D\u9AD8\u4EAE\u5EA6\u88DC\u4E00\u9EDE\u98FD\u548C\u5EA6\uFF0C\u8D8A\u63A5\u8FD1\u9802\u7AEF\u88DC\u5F97\u8D8A\u5C11\uFF0C\u907F\u514D\u786C\u908A\u88C1\u5207
    float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col = mix(vec3(l), col, 1.0 + 0.16 * uShow * (1.0 - tp * tp));
    // \u4EE5\u5C0D\u6578\u4EAE\u5EA6\uFF08\u66DD\u5149\u6A94\u6578\uFF09\u6C7A\u5B9A\u892A\u767D\uFF1A\u7D04 1.3 \u6A94\u958B\u59CB\u30014 \u6A94\u4EE5\u4E0A\u5E7E\u4E4E\u5168\u767D
    float white = smoothstep(1.3, 4.2, log2(peak));
    return clamp(mix(col, vec3(tp), white * 0.94), 0.0, 1.0);
  }

  // \u4E09\u89D2\u5206\u5E03\u96DC\u8A0A\uFF08-1 \u5230 1\uFF09\uFF0C\u6BCF\u79D2\u63DB 24 \u6B21\uFF0C\u50CF\u5E95\u7247\u9846\u7C92
  float h12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float grain() {
    vec2 p = gl_FragCoord.xy + floor(uTime * 24.0) * vec2(5.3, 9.7);
    return h12(p) - h12(p + 47.13);
  }

  // \u8584\u9727\u7684\u524D\u5411\u6563\u5C04\uFF1A\u770B\u5411\u821E\u53F0\u6642\u7A7A\u6C23\u5FAE\u5FAE\u767C\u4EAE\uFF0C\u96E2\u821E\u53F0\u5149\u4E2D\u5FC3\u8D8A\u9060\u8D8A\u6DE1\uFF08Henyey-Greenstein \u98A8\u683C\u7684\u5BEC\u7DE9\u8870\u6E1B\uFF0C\u6C92\u6709\u5713\u5F62\u908A\u754C\uFF09
  // \u4E58\u4E0A\u9577\u5BEC\u6BD4\uFF0C\u5149\u6688\u5728\u756B\u9762\u4E0A\u662F\u6B63\u5713\uFF1B0.25 \u628A\u6B63\u4E2D\u592E\u5CF0\u503C\u58D3\u5728\u7D04 0.09\uFF0C\u6697\u90E8\u4FDD\u6301\u6DF1\u9ED1
  float hazeScatter() {
    vec2 d = (vUv - uStageUv) * vec2(uAspect, 1.0);
    float r2 = dot(d, d);
    return 0.25 * (0.045 / (0.14 + r2 * 2.2) + 0.022 / (0.55 + r2 * 0.8)) * uStageFacing * uHazeAmt * uShow;
  }

  void main() {
    vec4 sc = texture2D(tScene, vUv);
    vec3 bloom = texture2D(tBloom, vUv).rgb * uBloomStrength;
    vec3 streak = texture2D(tStreak, vUv).rgb * uStreakStrength;
    vec3 glow = bloom + streak;
    vec3 veil = uHazeCol * hazeScatter();

    // \u8F15\u5FAE\u96FB\u5F71\u6697\u89D2\uFF08\u53EA\u5728\u958B\u6F14\u6642\u958B\u555F\uFF0C\u805A\u7126\u4E2D\u592E\u821E\u53F0\u8207\u5149\u675F\uFF09
    vec2 q = vUv * 2.0 - 1.0;
    float vig = 1.0 - dot(q * vec2(0.85, 0.95), q * vec2(0.85, 0.95)) * uVignette * uShow;

    if (sc.a < 0.02) {
      // YouTube \u6316\u6D1E\u5340\uFF1A\u4FDD\u7559 alpha = 0 \u8B93\u5E95\u5C64\u5F71\u7247\u5B8C\u6574\u986F\u793A\uFF0C\u540C\u6642\u628A\u524D\u666F\u5149\u675F\uFF0F\u8584\u9727\u8207\u6CDB\u5149\u4EE5 premultiplied additive \u758A\u5728\u5F71\u7247\u4E0A
      vec3 spill = filmic(sc.rgb + glow * 0.42 + veil * 0.25);
      gl_FragColor = vec4(spill, 1.0);
      #include <colorspace_fragment>
      gl_FragColor = vec4(gl_FragColor.rgb * 0.55, 0.0);
      return;
    }

    vec3 hdr = (sc.rgb + glow + veil) * vig;
    vec3 col = filmic(hdr);
    gl_FragColor = vec4(col, sc.a);
    #include <colorspace_fragment>
    // \u9846\u7C92\u52A0\u5728 sRGB \u8F38\u51FA\u4E0A\u624D\u5C0D\u5F97\u5230 8-bit \u8272\u968E\uFF1B\u6697\u90E8\u8272\u5E36\u6700\u660E\u986F\u6240\u4EE5\u6700\u5F37\uFF0C\u6E1B\u5C11\u52D5\u614B\u6642\u95DC\u6389
    if (uReduce < 0.5) {
      float luma = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722));
      float amp = 0.009 * mix(1.0, 0.3, smoothstep(0.05, 0.6, luma)) * sc.a;
      gl_FragColor.rgb = clamp(gl_FragColor.rgb + grain() * amp, 0.0, 1.0);
    }
  }
`,$m=new Zt("#38b6ff"),Jm=i=>Number.isFinite(i)?Math.min(1,Math.max(0,i)):0;function jm(i,{mobile:t=!1}={}){let e=i.getContext(),n=!!i.capabilities.isWebGL2,s=!1;try{let H=e.getExtension("WEBGL_debug_renderer_info"),q=String(H?e.getParameter(H.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)||"");s=/swiftshader|llvmpipe|software|mesa offscreen/i.test(q)}catch{}let r=n&&!!(e.getExtension("EXT_color_buffer_half_float")||e.getExtension("EXT_color_buffer_float")),o=!s&&r,a=r?zi:fi,l=0;if(o&&!t&&typeof e.getInternalformatParameter=="function"&&e.RGBA16F)try{let H=e.getInternalformatParameter(e.RENDERBUFFER,e.RGBA16F,e.SAMPLES);H&&H.length&&H[0]>=2&&(l=2)}catch{}let c=new ie,u=new Pr(-1,1,1,-1,0,1),h=new Is,d=Ab(),f=new Le({uniforms:{tSrc:{value:null},uTexel:{value:new ie},uThreshold:{value:.88},uKnee:{value:.36}},vertexShader:fl,fragmentShader:Eb,depthTest:!1,depthWrite:!1}),p=new Le({uniforms:{tSrc:{value:null},uTexel:{value:new ie}},vertexShader:fl,fragmentShader:Cb,depthTest:!1,depthWrite:!1}),v=new Le({uniforms:{tSrc:{value:null},tPrev:{value:null},uTexel:{value:new ie},uWeight:{value:.85}},vertexShader:fl,fragmentShader:Rb,depthTest:!1,depthWrite:!1}),m=new Le({uniforms:{tSrc:{value:null},uTexel:{value:new ie},uPass:{value:0}},vertexShader:fl,fragmentShader:Pb,depthTest:!1,depthWrite:!1}),g=new Le({uniforms:{tScene:{value:null},tBloom:{value:null},tStreak:{value:null},uBloomStrength:{value:.58},uStreakStrength:{value:.32},uExposure:{value:1.12},uVignette:{value:.14},uShow:{value:1},uTime:{value:0},uReduce:{value:0},uStageUv:{value:new ie(.5,.5)},uStageFacing:{value:0},uHazeCol:{value:$m.clone()},uHazeAmt:{value:0},uAspect:{value:1.6}},vertexShader:fl,fragmentShader:Ib,depthTest:!1,depthWrite:!1}),S=new se(d,g);S.frustumCulled=!1,h.add(S);let w=null,b=[],M=[],x=null,y=null,_=0,I=0,A=1;function P(H,q,mt={}){return new oi(Math.max(1,H),Math.max(1,q),{type:a,minFilter:Bn,magFilter:Bn,wrapS:Di,wrapT:Di,depthBuffer:!!mt.depth,stencilBuffer:!1,samples:mt.samples||0})}function O(H){return Number.isFinite(H)&&(A=Math.min(1,Math.max(.65,H))),A}function B(H,q){if(!o||(H=Math.max(2,Math.round(H*A)),q=Math.max(2,Math.round(q*A)),H===_&&q===I&&w))return;D(),_=H,I=q,w=P(H,q,{depth:!0,samples:l}),b=[],M=[];let mt=Math.max(2,H>>1),st=Math.max(2,q>>1);for(let ut=0;ut<4;ut++)b.push(P(mt,st)),ut<3&&M.push(P(mt,st)),mt=Math.max(2,mt>>1),st=Math.max(2,st>>1);let z=Math.max(2,H>>2),L=Math.max(2,q>>2);x=P(z,L),y=P(z,L)}function D(){w&&(w.dispose(),w=null),b.forEach(H=>H.dispose()),b=[],M.forEach(H=>H.dispose()),M=[],x&&(x.dispose(),x=null),y&&(y.dispose(),y=null)}function $(H,q,{tier:mt=2,showK:st=1,energy:z=.5,thermal:L=0,strobe:ut=0,time:gt=0,reduce:nt=!1,renderScale:Q,stageUv:tt,stageFacing:At=0,hazeCol:ot,hazeAmt:Gt=0}={}){if(!o||mt<=0||st<.04)return i.render(H,q),!1;O(Q);let re=i.getDrawingBufferSize(c);if(B(re.x,re.y),!w)return i.render(H,q),!1;let Vt=i.toneMapping,Ut=i.autoClear;try{i.toneMapping=$i,i.autoClear=!0,i.setRenderTarget(w),i.render(H,q),S.material=f,f.uniforms.tSrc.value=w.texture,f.uniforms.uTexel.value.set(1/_,1/I),f.uniforms.uThreshold.value=.88-.08*Math.min(1,L+ut*.5),i.setRenderTarget(b[0]),i.render(h,u);let oe=mt>=2?4:3;S.material=p;for(let Yt=1;Yt<oe;Yt++){let me=b[Yt-1];p.uniforms.tSrc.value=me.texture,p.uniforms.uTexel.value.set(1/me.width,1/me.height),i.setRenderTarget(b[Yt]),i.render(h,u)}S.material=v;let Lt=b[oe-1];for(let Yt=oe-2;Yt>=0;Yt--)v.uniforms.tSrc.value=Lt.texture,v.uniforms.tPrev.value=b[Yt].texture,v.uniforms.uTexel.value.set(1/Lt.width,1/Lt.height),v.uniforms.uWeight.value=Yt===0?.92:.82,i.setRenderTarget(M[Yt]),i.render(h,u),Lt=M[Yt];let Wt=M[0].texture,qt=0;mt>=2&&(S.material=m,m.uniforms.tSrc.value=b[1].texture,m.uniforms.uTexel.value.set(1/b[1].width,1/b[1].height),m.uniforms.uPass.value=0,i.setRenderTarget(x),i.render(h,u),m.uniforms.tSrc.value=x.texture,m.uniforms.uTexel.value.set(1/x.width,1/x.height),m.uniforms.uPass.value=1,i.setRenderTarget(y),i.render(h,u),Wt=y.texture,qt=(.14+z*.09+L*.14+ut*.16)*st),S.material=g,g.uniforms.tScene.value=w.texture,g.uniforms.tBloom.value=M[0].texture,g.uniforms.tStreak.value=Wt,g.uniforms.uBloomStrength.value=(.26+z*.12+L*.1+ut*.1)*st,g.uniforms.uStreakStrength.value=qt,g.uniforms.uShow.value=st,g.uniforms.uTime.value=gt%60,g.uniforms.uReduce.value=nt?1:0;let te=!tt||Number.isFinite(tt.x)&&Number.isFinite(tt.y);tt&&te?g.uniforms.uStageUv.value.set(Math.min(5,Math.max(-4,tt.x)),Math.min(5,Math.max(-4,tt.y))):g.uniforms.uStageUv.value.set(.5,.5),g.uniforms.uStageFacing.value=te?Jm(At):0,g.uniforms.uHazeCol.value.set(ot??$m),g.uniforms.uHazeAmt.value=Jm(Gt),g.uniforms.uAspect.value=_/I,i.setRenderTarget(null),i.render(h,u)}finally{i.setRenderTarget(null),i.toneMapping=Vt,i.autoClear=Ut}return!0}return{supported:o,render:$,setScale:O,resize(H,q){w&&B(H,q)},dispose(){D(),d.dispose(),f.dispose(),p.dispose(),v.dispose(),m.dispose(),g.dispose()}}}var Qm=()=>({house:null,show:null,texture:null,dispose(){}});function Lb(i){let t=i.getContext();if(!t||t.isContextLost())return!1;let e=t.getExtension("WEBGL_debug_renderer_info"),n=String(t.getParameter(e?e.UNMASKED_RENDERER_WEBGL:t.RENDERER)||"");return/swiftshader|llvmpipe|software|mesa offscreen/i.test(n)?!1:!!(t.getExtension("EXT_color_buffer_half_float")||t.getExtension("EXT_color_buffer_float"))}function Db(i){let t=new Is,e=new Re(1,1,1),n=[];return i((r,o,[a,l,c],[u,h,d],f)=>{let p=new Ce({color:new Zt(r).multiplyScalar(o),fog:!1,toneMapped:!1});f!==void 0&&(p.side=f),n.push(p);let v=new se(e,p);v.scale.set(a,l,c),v.position.set(u,h,d),t.add(v)}),{scene:t,dispose(){e.dispose(),n.forEach(r=>r.dispose())}}}function Nb(i,t){if(i(t?"#0d1528":"#2b2d32",1,[24,12,24],[0,3,0],Xn),t)i("#1e3560",.9,[20,.1,20],[0,8.8,0]),i("#1e3560",1.6,[9,.1,9],[0,8.6,0]);else for(let e of[-7,-2.4,2.4,7])i("#ffe8cc",2.8,[15,.1,.55],[0,8.6,e]);for(let e of[-1,1])i("#85868a",.62,[.1,2.8,19],[e*11.5,1.2,1]),i("#77797e",.38,[.1,2,19],[e*11.3,3.8,1]);i("#85868a",.62,[20,2.8,.1],[0,1.2,11.5]),i("#77797e",.38,[20,2,.1],[0,3.8,11.3]),i("#606267",.4,[22,.1,22],[0,-2.8,0]),i("#1c3c74",.7,[12,3.2,.1],[0,1.8,-10.5])}function Fb(i,t){i(t?"#050912":"#040509",1,[24,12,24],[0,3,0],Xn),t&&i("#1e3560",.3,[18,.1,18],[0,8.8,0]),i("#8ad8ff",4.2,[5.4,3.2,.1],[0,1.8,-10.5]),i("#d6ecff",5,[13,.18,.3],[0,6.2,-9.4]);for(let s of[-1,1])i("#38b6ff",2.6,[3.6,2.6,.1],[s*5.4,1.6,-10.3]),i("#38b6ff",2,[.35,6,.35],[s*8.4,2.4,-9.6]);let e="#3f62c8",n="#b8703e";for(let s of[-1,1])[-5,0,5,10].forEach((r,o)=>{i((o+(s>0?1:0))%2?n:e,.42,[.1,1.7,4.6],[s*11.4,.35,r-.8])});[-8,-4,0,4,8].forEach((s,r)=>i(r%2?e:n,.42,[3.7,1.7,.1],[s,.35,11.4]))}function tg(i,{open:t=!1}={}){let e=null,n=null,s=null,r=[],o=()=>{r.splice(0).forEach(l=>l.dispose())},a=l=>{let c=Db(u=>l(u,t));try{let u=e.fromScene(c.scene,.04);return r.push(u),u.texture}finally{c.dispose()}};try{if(!Lb(i))return Qm();n=i.getRenderTarget(),s=[i.autoClear,i.autoClearColor,i.autoClearDepth,i.autoClearStencil],e=new Fo(i);let l=a(Nb),c=a(Fb);return{house:l,show:c,texture:l,dispose:o}}catch{return o(),s&&([i.autoClear,i.autoClearColor,i.autoClearDepth,i.autoClearStencil]=s,i.setRenderTarget(n)),Qm()}finally{e&&e.dispose()}}function eg(i){return new Le({uniforms:{...i,uMono:{value:0},uBarMode:{value:0},uBarAccent:{value:new Zt("#eef6ff")},uBarHalfW:{value:18}},vertexShader:"varying float vX; void main() { vX = position.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      varying float vX;
      uniform vec3 uC1, uC2, uC3, uStageCol, uBarAccent;
      uniform float uTime, uSwing, uHit, uRaise, uMono, uBarMode, uBarHalfW, uStrobeK, uWarmHeat, uHouse, uBlackout, uHdr, uReduce;
      vec3 hue(float h) { return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0); }
      void main() {
        float t = uReduce > 0.5 ? 0.0 : uTime;
        float sw = uReduce > 0.5 ? 0.0 : uSwing;
        float seg = floor(vX / .5), f = fract(vX / .5);
        float gap = smoothstep(.0, .09, f) * smoothstep(1.0, .91, f);
        float nx = clamp(abs(vX) / max(uBarHalfW, 1.0), 0.0, 1.0);
        vec3 c; float lvl;
        if (uHouse > 0.85 || uBarMode < 0.5) {
          // 0. \u7D93\u5178\u6D41\u52D5\u624B\u71C8\u8272\u5E36\uFF08\u5F85\u6A5F\uFF0F\u6292\u60C5\uFF09
          float ph = fract(seg * .035 - t * .22);
          vec3 pen = ph < .3333 ? mix(uC1, uC2, ph * 3.0) : ph < .6667 ? mix(uC2, uC3, ph * 3.0 - 1.0) : mix(uC3, uC1, ph * 3.0 - 2.0);
          c = mix(pen, hue(fract(seg * .025 - t * .1)), uMono);
          float cs = .5 + .5 * sin(seg * .55 - t * 3.2);
          float cs2 = cs * cs;
          float chase = .55 + .45 * cs2 * cs2 * cs2;
          lvl = chase * (.45 + uHit * .55 + uRaise * .3) * (1.0 - uBlackout * .96);
        } else if (uBarMode > 3.5) {
          // 4. \u786C\u9ED1\u5834\u62DB\u724C\u7D30\u7D05\u6C34\u5E73\u50CF\u7D20\u7DDA\uFF08That Band 0:42\uFF09\uFF1A\u5168\u5834\u6F06\u9ED1\u53EA\u7559\u5E7E\u6BB5\u4F4E\u8ABF\u8D64\u7D05\u9918\u706B
          float sparseSeg = step(0.55, fract(sin(seg * 12.9898) * 43758.5453));
          float pulse = 0.72 + 0.28 * sin(t * 2.4 + seg * 0.7);
          c = mix(uStageCol, vec3(1.0, 0.08, 0.12), 0.65);
          lvl = sparseSeg * pulse * 0.68;
        } else if (uBarMode < 1.5) {
          // 1. \u7D05\u767D\uFF0F\u4E3B\u526F\u8272\u4EA4\u932F\u50CF\u7D20\u8FFD\u9010\uFF08That Band 0:22 \u821E\u53F0\u524D\u7DE3\u689D\u71C8\uFF09
          float beatStep = floor(sw * 2.0);
          float alt = mod(seg + beatStep, 2.0);
          float activeCell = step(0.35, fract((seg * 0.22 - sw * 0.55)));
          c = mix(uStageCol * 1.2, uBarAccent * 1.15, alt);
          lvl = (0.28 + 0.95 * activeCell) * (0.65 + uHit * 0.55);
        } else if (uBarMode < 2.5) {
          // 2. grandMA3 Wings=2 \u4E2D\u5FC3\u5C0D\u7A31\u5916\u64F4\u50CF\u7D20\u6CE2\uFF08\u5F9E Ado \u7C60\u5B50\u6B63\u524D\u65B9\u5F80\u5169\u7FFC\u5954\u6D41\uFF09
          float ph = fract(sw * 0.5 - nx * 2.4);
          float wave = ph < 0.34 ? sin((ph / 0.34) * 3.14159265) : 0.0;
          c = mix(uStageCol * 1.25, uBarAccent * 1.25, wave * 0.72);
          lvl = 0.26 + wave * 1.15 + uHit * 0.38;
        } else {
          // 3. GLP JDC1 \u6DF7\u5408\u767D\u71B1\u983B\u9583\u689D\uFF0B\u9AD8\u98FD\u548C RGB \u5E95\u677F
          float ph = fract(sw * 1.0 - nx * 3.0);
          float pulse = ph < 0.4 ? 1.0 : 0.28;
          c = mix(uStageCol * 1.25, vec3(1.18, 1.2, 1.25), clamp(uStrobeK * 0.92 + uWarmHeat * 0.25 + pulse * 0.35, 0.0, 1.0));
          lvl = (0.55 + pulse * 0.75 + uStrobeK * 1.35 + uHit * 0.45);
        }
        c = mix(c, vec3(1.0, 0.72, 0.34), uWarmHeat * 0.35 * (1.0 - step(3.5, uBarMode)));
        float gain = mix(min(1.0, lvl), min(2.4, lvl * 1.35), uHdr);
        gl_FragColor = vec4(c * gap * gain, 1.0);
        #include <colorspace_fragment>
      }`})}function ng(i,t,e){return new Le({uniforms:{...i,uN:{value:t},uSize:{value:e}},transparent:!0,depthWrite:!1,blending:Rn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
        #include <colorspace_fragment>
      }`})}var ar=Up(sg(),1),rg={flow:0,crowd:1,chart:2,lyric:3,vj:4},Ub=["flow","crowd","chart","lyric","vj"],og={cut:0,glitch:1,flash:2,wipe:3,fade:4},Ob=[0,280,420,480,700],zb={call:0,clap:1,offbeat:2,jump:3,wave:4,gesture:5},ch=16,Nr='"Hiragino Sans", "Noto Sans JP", "PingFang TC", "Noto Sans TC", system-ui, sans-serif',Bb=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,dl=i=>{let t=Math.imul((i|0)^2654435769,2246822507);return t^=t>>>13,t=Math.imul(t,3266489909),((t^t>>>16)>>>0)/4294967296};function lg({renderer:i,scene:t,U:e,reduce:n=!1,mobile:s=!1,seats:r=[],stage:o}){let a=[],l=new Ar(new Uint8Array(4),1,1);l.needsUpdate=!0;let c={uLvl:{value:.22},uReduce:{value:n?1:0},uCrowd:{value:l},uCrowdAsp:{value:.56},uYou:{value:new un(.5,.5,0,0)},uYouTex:{value:l},uYouAsp:{value:3.2},uPopTex:{value:l},uPop:{value:0},uPopDim:{value:1},uNotes:{value:Array.from({length:ch},()=>new un(99,0,0,0))},uNoteN:{value:0},uSpan:{value:2.5},uBeatX:{value:-1},uBeatP:{value:.5},uIcons:{value:l}},u=ag(.6,!0,l),h=ag(5,!1,l),d=Gb(Z=>{c.uPopTex.value=Z}),f=Vb(Z=>{c.uYouTex.value=Z}),p=!1,v=!1;function m(){p||(p=!0,c.uIcons.value=Wb())}function g(Z,dt,rt){let G=rt.w/rt.h,it=G<1?u:h,_t=new Le({uniforms:{...e,...c,uLyTex:it.u.tex,uLyG:it.u.g,uLyN:it.u.n,uLyS:it.u.s,uLyT:it.u.t,uFrame:{value:new un(0,0,1,1)},uGAsp:{value:G},uAsp:{value:G},uMirror:{value:0},uModeA:{value:0},uModeB:{value:0},uVjA:{value:0},uVjB:{value:0},uTr:{value:1},uTrType:{value:0},uScreen:{value:dt==="side"||dt==="wall"?1:0},uDots:{value:dt==="side"?0:1},uSeed:{value:a.length*1.7}},vertexShader:Yb,fragmentShader:qb});Z.material=_t,Z.layers.set(2);let Ft={mesh:Z,mat:_t,role:dt,typo:it,side:rt.side||(rt.x>.5?"R":"L"),w:rt.w,h:rt.h,x:rt.x,y:rt.y,group:rt.group||null,cur:{m:"flow"},from:{m:"flow"},trAt:-1e9,trDur:0,delay:0};return a.push(Ft),_t}function S(){let Z=new Map;for(let rt of a)rt.group&&(Z.has(rt.group)||Z.set(rt.group,[]),Z.get(rt.group).push(rt));for(let rt of Z.values()){let G=Math.min(...rt.map(Y=>Y.x-Y.w/2)),it=Math.max(...rt.map(Y=>Y.x+Y.w/2)),_t=Math.min(...rt.map(Y=>Y.y-Y.h/2)),Ft=Math.max(...rt.map(Y=>Y.y+Y.h/2));for(let Y of rt)Y.mat.uniforms.uFrame.value.set((Y.x-Y.w/2-G)/(it-G),(Y.y-Y.h/2-_t)/(Ft-_t),Y.w/(it-G),Y.h/(Ft-_t)),Y.mat.uniforms.uGAsp.value=(it-G)/(Ft-_t)}for(let rt of a)rt.mat.uniforms.uMirror.value=!rt.group&&rt.x>.5?1:0,rt.delay=rt.role==="side"?0:Math.min(260,Math.abs(rt.x)*5);let dt=a.find(rt=>rt.role==="side");c.uCrowdAsp.value=Q.aspect=dt?dt.w/dt.h:.6,Q.updateProjectionMatrix()}let w=null,b=[],M=null,x={},y="",_="";function I(Z){if(!Z||!Z.lines){w=null,b=[],M=null,ct=null;return}M={lines:Z.lines,beat:Z.beat||null,climax:Z.climax!=null?+Z.climax:null,ballad:!!Z.ballad},w=ar.default.plan(M,{dur:Z.dur}),b=ar.default.notes(M,w.dur);let dt=M.beat?60/M.beat[0]:0;c.uSpan.value=dt?Math.min(3.2,Math.max(1.6,4*dt)):2.5,ct=null}function A(Z){Z=Z||{},Z.cues&&(x=Z.cues),Z.youTitle!=null&&(y=Z.youTitle,v=!0),Z.you!=null&&(_=Z.you,v=!0),c.uYouAsp.value=f.asp,mt=""}let P="",O=0,B=4,D="",$=null,H=!1,q=!1,mt="",st=!1,z="",L=-1e9;function ut(){if(!$||!H&&!q)return;let Z=!1,dt=!1;for(let rt=0;rt<a.length;rt++){let G=a[rt];(G.cur.m==="lyric"||G.trDur&&G.from.m==="lyric")&&(G.typo===u?Z=!0:dt=!0)}H&&Z&&(u.draw($.text,$.sub,$.style),H=!1),q&&dt&&(h.draw($.text,$.sub,$.style),q=!1)}function gt(Z){if(Z&&Z.line){let dt=(Z.idx!=null?Z.idx:"")+"|"+Z.line+"|"+(Z.sub||"");if(dt!==P){P=dt,D=Z.line.replace(/[(（][ぁ-ゖァ-ヺー・]+[)）]/g,"");let rt=M&&Z.idx!=null&&M.lines[Z.idx];O=rt?rt.t:0,B=rt?Math.max(.8,ar.default.lineEnd(M,Z.idx,w?w.dur:1e9)-rt.t):4;let G=M&&(M.ballad||ar.default.kindOf(rt)==="listen"),it=n||G?3:Math.floor(dl((Z.idx||0)*13+5)*3);$={text:D,sub:Z.sub||"",style:it},H=!0,q=!0,ut()}}st=!!(Z&&Z.pop),st&&nt(Z.pop,Z.popLabel||"",1)}function nt(Z,dt,rt){let G=Z+"|"+dt+"|"+rt;G!==mt&&(mt=G,z=Z,d.draw(Z,dt),c.uPopDim.value=rt,rt>=1&&(L=performance.now()))}let Q=new Zn(60,.6,.5,900);Q.layers.set(0),Q.layers.enable(3);let tt=null,At=0,ot=0,Gt=0,re=-1e9,Vt=0,Ut=0,oe=16.7,Lt="",Wt=0,qt=8,te=0,Yt=!1,me=!1,Qt=new X,Kt=new X,le=new X,ae=new X,K=new X,be=o&&o.cage?new X(o.cage.x,o.cage.y,o.cage.z):new X(0,5,(o?o.front:-20)-8),xe=null,pe=null;function Dt(){return pe||(pe=new Ki(new Ni({map:Xb(),color:"#ffd27a",transparent:!0,depthWrite:!1,blending:Rn})),pe.layers.set(3),pe.visible=!!xe,pe.scale.set(2.2,2.2,1),xe&&pe.position.copy(ae),t.add(pe),pe)}function wt(Z){xe=Z||null,Z&&ae.set(Z.x,Z.y+1.25,Z.z),pe&&(pe.visible=!!Z,Z&&pe.position.copy(ae))}let Nt=r.length?Array.from({length:6},(Z,dt)=>r[Math.floor(dl(dt*97+11)*r.length)]):[];function Jt(Z,dt,rt){let G=o,it=(G.front+G.back)/2,_t=G.back-G.front,Ft=G.width,Y=Ht=>Bb(Math.min(1,Math.max(0,Ht))),ee=60;if(Z==="cageLow"){let Ht=te>.5?1:-1,$t=Y(dt/Math.max(3.5,rt));Qt.set(be.x+Ht*(3.2-$t*1.4),be.y+(o.drum?.5:-.6)+$t*.4,be.z+6.5-$t*1.2),Kt.set(be.x,be.y+1.15,be.z),ee=38-6*$t}else if(Z==="cageOrbit"){let Ht=te>.5?1:-1,$t=Ht*(.42+dt*.09),kt=7.4;Qt.set(be.x+Math.sin($t)*kt,be.y+1.2+Math.sin(dt*.25)*.3,be.z+Math.cos($t)*kt),Kt.set(be.x,be.y+1.12,be.z),ee=36}else if(Z==="bandLow"){let Ht=te>.5?1:-1,$t=Y(dt/Math.max(4,rt));Qt.set(Ht*(8.5-$t*5),G.top+1.35,G.front-.6),Kt.set(-Ht*3.5,G.top+1.9,be.z+2.5),ee=44}else if(Z==="crane"){let Ht=Y(dt/3.5);Qt.set(Math.sin(dt*.12)*4,G.top+3+(G.truss+6-G.top-3)*Ht,G.front-1-4*Ht),Kt.set(0,0,G.front+_t*(.35+.15*Ht)),ee=72-8*Ht}else if(Z==="low"){let Ht=te>.5?1:-1;Qt.set(Ht*(5+dt*.4),1.25,G.front+1.2),Kt.set(-Ht*(2+dt*.6),2.4,G.front+Math.min(28,_t*.4)),ee=74}else if(Z==="push"&&Nt.length){let Ht=Nt[Math.floor(te*Nt.length)],$t=Y(dt/Math.max(4,rt));Qt.set(Ht.x*.15,G.top+2.6+$t*.5,G.front+.5+3*$t),Kt.set(Ht.x,Ht.y+1.2,Ht.z),ee=46-18*$t}else{let Ht=Math.sin(te*6.28+dt*.16);Qt.set(0,G.top+2.4,G.front+.6),Kt.set(Ht*Ft*.32,2.5+_t*.04,it),ee=58}if(Z==="you"&&xe){Jt("pan",dt,rt),K.copy(Kt);let Ht=Y((dt-.6)/1.1),$t=Y((dt-1.2)/1.8),kt=Qt.distanceTo(ae);return Kt.lerpVectors(K,ae,Ht),ee=58+(2*Math.atan(3.5/kt)*180/Math.PI-58)*$t,F=$t,ee}return ee}let F=0;function T(Z,dt,rt){let G=Math.max(0,dt-Wt);F=0;let it=Jt(Lt,n?4:G,qt);if(n||(Qt.x+=Math.sin(Z*.0011)*.05,Qt.y+=Math.sin(Z*.0017)*.04+rt*.04,Kt.x+=Math.sin(Z*7e-4)*.15),Q.position.copy(Qt),Q.fov=it,Q.updateProjectionMatrix(),Q.lookAt(Kt),Lt==="you"&&xe&&F>.05){(v||!f.ready())&&(v=!1,f.draw(y,_)),le.copy(ae).project(Q);let _t=le.z<1&&Math.abs(le.x)<1.2&&Math.abs(le.y)<1.2;c.uYou.value.set((le.x+1)/2,(le.y+1)/2,F,_t?1:0)}else c.uYou.value.w=0}let V=["cageLow","cageOrbit","bandLow"],ct=null,ht=null,Et=-1;function Ot(Z,dt){let rt=Z.role==="side"?Z.side==="R"?dt.R:dt.L:dt.looks&&dt.looks[Z.role]||{m:"flow"};return!me&&rt.m==="chart"&&(Z.role==="side"?rt=Z.side==="L"?{m:"crowd"}:{m:"vj",vj:0}:Z.role==="wall"?rt={m:"vj",vj:2}:Z.role==="riser"?rt={m:"vj",vj:0}:rt={m:"flow"}),rt}function xt(Z){if(!Z)return"";if(!me&&Z.type==="chart")return V[Math.floor(dl(Math.round(Z.t0*10)+17)*V.length)];if(!me&&Z.cam&&Z.cam!=="you"&&Z.cam!=="crane"){let dt=dl(Math.round(Z.t0*10)+29);if(dt<.55)return V[Math.floor(dt/.55*V.length)]}return Z.cam||""}function St(Z,dt,rt){ht=Z;let G=xt(Z);G&&(Lt!==G||Wt!==Z.t0)&&(Lt=G,Wt=Z.t0,qt=Z.t1-Z.t0,te=dl(Math.round(Z.t0*10)+3)),G||(Lt="");let it=og[Z.tr]||0;n&&it&&(it=og.fade);for(let _t of a){let Ft=Ot(_t,Z);if(Ft.m===_t.cur.m&&(Ft.vj||0)===(_t.cur.vj||0))continue;_t.from=_t.cur,_t.cur=Ft;let Y=_t.mat.uniforms;Y.uModeA.value=rg[_t.from.m],Y.uVjA.value=_t.from.vj||0,Y.uModeB.value=rg[Ft.m],Y.uVjB.value=Ft.vj||0,Y.uTrType.value=it,_t.trAt=dt,_t.trDur=Ob[it],Y.uTr.value=_t.trDur?0:1}}function zt(Z){me=!!Z,me&&m(),ct=null}function W(Z,dt,rt,G){let it=rt&&rt.t!=null?rt.t:Z/1e3,_t,Ft;G?w&&rt?(Et=ar.default.at(w,it),_t=w.segs[Et],Ft="b"+Et):(_t=ar.default.idle(Z/1e3),Ft="i"+_t.key,Et=-1):(_t=ar.default.standby(),Ft="standby",Et=-1),Ft!==ct&&(ct=Ft,St(_t,Z,it));for(let kt of a){if(!kt.trDur)continue;let Xt=(Z-kt.trAt-kt.delay)/kt.trDur;kt.mat.uniforms.uTr.value=Math.min(1,Math.max(0,Xt)),Xt>=1&&(kt.trDur=0)}Yt=a.some(kt=>kt.cur.m==="crowd"||kt.trDur&&kt.from.m==="crowd"),Yt?(Dt(),T(Z,w&&rt?it:Z/1e3,rt&&rt.hit||0)):c.uYou.value.w=0;let Y=M&&M.beat;c.uBeatX.value=Y?(it-Y[1])/(60/Y[0]):-1,c.uBeatP.value=Y?60/Y[0]:.5;let ee=0,Ht=null;if(b.length&&w&&rt){let kt=0,Xt=b.length;for(;kt<Xt;){let ne=kt+Xt>>1;b[ne].t+b[ne].len<it-.35?kt=ne+1:Xt=ne}for(let ne=kt;ne<b.length&&ee<ch;ne++){let he=b[ne];if(he.t>it+c.uSpan.value*1.05)break;c.uNotes.value[ee++].set(he.t-it,zb[he.kind]||0,he.len,he.first?1:0),!Ht&&he.t>it&&(Ht=he)}}c.uNoteN.value=ee,!st&&Ht&&x[Ht.kind]&&nt(Ht.kind==="call"&&Ht.label?Ht.label:x[Ht.kind],"NEXT",.55);let $t=st?1:Ht?.85:0;c.uPop.value+=($t-c.uPop.value)*Math.min(1,dt*($t>c.uPop.value?12:5)),!n&&st&&(c.uPop.value=Math.max(c.uPop.value,1+.25*Math.max(0,1-(Z-L)/300))),ut(),u.u.t.value.x=h.u.t.value.x=w&&rt?it-O:99,u.u.t.value.y=h.u.t.value.y=B}let Tt=new fs,C=new De,U=new X,j=s?[160,240,360]:[160,240,360,480,640];function J(Z,dt,rt,G){if(oe+=((rt||16.7)-oe)*.08,!Yt)return;C.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Tt.setFromProjectionMatrix(C);let it=0;for(let Y of a){if(Y.cur.m!=="crowd"&&!(Y.trDur&&Y.from.m==="crowd"))continue;Y.mesh.getWorldPosition(U),Y.mesh.geometry.boundingSphere||Y.mesh.geometry.computeBoundingSphere();let ee=Y.mesh.geometry.boundingSphere.radius*Math.max(Y.mesh.scale.x,Y.mesh.scale.y);if(!Tt.intersectsSphere({center:U,radius:ee}))continue;let Ht=Math.max(1,Z.position.distanceTo(U));it=Math.max(it,Y.h/(2*Ht*Math.tan(Z.fov*Math.PI/360))*dt)}if(it<24)return;let _t=j.find(Y=>Y>=it*1.1)||j[j.length-1];if(_t!==ot&&(ot=_t,Gt=G),!tt||_t!==At&&G-Gt>1e3){At=_t;let Y=Math.round(At*c.uCrowdAsp.value);tt?tt.setSize(Y,At):(tt=new oi(Y,At,{minFilter:Bn,magFilter:Bn,depthBuffer:!0}),c.uCrowd.value=tt.texture)}if(Ut=oe<18?s?20:30:oe<24?s?15:24:oe<33?12:8,it<140&&(Ut=Math.min(Ut,15)),G-re<1e3/Ut-2)return;re=G;let Ft=i.getRenderTarget();i.setRenderTarget(tt),i.render(t,Q),i.setRenderTarget(Ft),Vt++}let N={type:"standby",tr:"fade",key:"standby",t0:0,next:null};function ft(){return ht&&(N.type=ht.type,N.tr=ht.tr,N.t0=ht.t0,N.key=Et>=0?ct:ht.key),N.next=w&&Et>=0&&w.segs[Et+1]||null,N}function at(Z){c.uLvl.value=Z}let vt=()=>c.uLvl.value;function Ct(){let Z=rt=>a.filter(G=>G.role===rt),dt={};for(let rt of a)rt.role!=="side"&&!(rt.role in dt)&&(dt[rt.role]=rt.cur.m+(rt.cur.m==="vj"?rt.cur.vj:""));return{seg:Et,type:ht?ht.type:"",cam:Lt,chartMode:me,side:Z("side").map(rt=>rt.cur.m+(rt.cur.m==="vj"?rt.cur.vj:"")),roles:dt,count:a.length,tr:a.map(rt=>+rt.mat.uniforms.uTr.value.toFixed(2)),you:c.uYou.value.w>0?+c.uYou.value.z.toFixed(2):0,crowd:{renders:Vt,hz:Ut,res:tt?[tt.width,tt.height]:null},notes:c.uNoteN.value,pop:z,popLvl:+c.uPop.value.toFixed(2),lyric:D,segs:w?w.segs.length:0,board:w?w.segs.map(rt=>[+rt.t0.toFixed(2),rt.type,rt.cam]):null}}function Rt(){tt&&(tt.dispose(),tt=null),u.dispose(),h.dispose(),d.dispose(),f.dispose(),p&&c.uIcons.value&&c.uIcons.value!==l&&(c.uIcons.value.dispose(),c.uIcons.value=l),l.dispose(),pe&&(pe.material.map&&pe.material.map.dispose(),pe.material.dispose(),t.remove(pe),pe=null);for(let Z of a)Z.mat.dispose()}return{add:g,finalize:S,setSong:I,setInfo:A,setLine:gt,setSeat:wt,setLevel:at,level:vt,setChartMode:zt,currentSeg:ft,update:W,render:J,state:Ct,dispose:Rt,MODE_NAME:Ub}}function pl(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}var kb=new Set(Array.from("\u30FC\uFF0D\u2014\u2015\u301C\uFF5E\u2026\u2025\uFF08\uFF09()\u300C\u300D\u300E\u300F\u3010\u3011[]\u3008\u3009<>-~=\uFF1D")),Hb=new Set(Array.from("\u3001\u3002\uFF0C\uFF0E,."));function ag(i,t,e){let n=t?600:1600,s=Math.round(n/i),r=null,o=null,a=null,l={tex:{value:e},g:{value:new un(1,1,0,0)},n:{value:new un(0,0,0,0)},s:{value:new X(n,s,t?1:0)},t:{value:new un(99,4,0,0)}};function c(){a||([r,o]=pl(n,s),a=new xn(r),a.anisotropy=4,l.tex.value=a)}function u(f){let p=f.trim().split(/\s+/).filter(Boolean),v=Array.from(p.join("")),m=v.length;if(t){if(p.length>=2&&p.length<=4&&Math.max(...p.map(y=>Array.from(y).length))<=11)return p.map(y=>Array.from(y));let b=m<=7?1:m<=16?2:m<=27?3:4,M=Math.ceil(m/b),x=[];for(let y=0;y<m;y+=M)x.push(v.slice(y,y+M));return x}if(m<=12||p.length<2&&m<=16)return[v];let g=Math.ceil(m/2),S=0,w=1e9;for(let b=0;b<p.length-1;b++)S+=Array.from(p[b]).length,Math.abs(S-m/2)<w&&(w=Math.abs(S-m/2),g=S);return w>m*.25&&(g=Math.ceil(m/2)),[v.slice(0,g),v.slice(g)]}function h(f,p,v){c(),o.clearRect(0,0,n,s);let m=u(f).slice(0,4),g=m.reduce((x,y)=>x+y.length,0),S=Math.max(1,...m.map(x=>x.length)),w,b,M;if(t?(w=Math.min(s*.8/S,n*.9/(m.length*1.16),n*.42),b=w*1.16,M=s*.06):(w=Math.min(s*.66/m.length/1.1,n*.94/S),b=w*1.1,M=Math.max(s*.04,(s*.8-m.length*b)/2+(b-w)/2)),o.textAlign="center",o.textBaseline="middle",o.font=`800 ${Math.round(w*.86)}px ${Nr}`,o.fillStyle="#fff",m.forEach((x,y)=>x.forEach((_,I)=>{let A,P;t?(A=n/2+(m.length-1)/2*b-y*b,P=M+(I+.5)*w):(A=(n-x.length*w)/2+(I+.5)*w,P=M+y*b+w/2),o.save(),o.translate(A,P),t&&kb.has(_)&&o.rotate(Math.PI/2),t&&Hb.has(_)&&o.translate(w*.3,-w*.3),o.fillText(_,0,w*.04),o.restore()})),p){let x=Math.round(t?n*.06:s*.11);for(;o.font=`700 ${x}px ${Nr}`,!(o.measureText(p).width<=n*.92||x<=14);)x-=2;o.fillStyle="rgba(226,232,240,.92)",o.fillText(p,n/2,t?s*.93:s*.91,n*.94)}l.g.value.set(w,b,M,m.length),l.n.value.set(m[0]?m[0].length:0,m[1]?m[1].length:0,m[2]?m[2].length:0,m[3]?m[3].length:0),l.t.value.z=v,l.t.value.w=g,a.needsUpdate=!0}function d(){a&&(a.dispose(),a=null)}return{u:l,draw:h,dispose:d}}function Gb(i){let n=null,s=null,r=null;function o(l,c){r||([n,s]=pl(1024,256),r=new xn(n),i&&i(r)),s.clearRect(0,0,1024,256),s.textAlign="center",s.textBaseline="middle";let u=150;for(;s.font=`900 ${u}px ${Nr}`,!(s.measureText(l).width<=1024*.94||u<=40);)u-=6;s.lineJoin="round",s.shadowColor="rgba(0,0,0,.9)",s.shadowBlur=18,s.lineWidth=u*.09,s.strokeStyle="rgba(2,3,8,.8)",s.strokeText(l,1024/2,256*.62),s.fillStyle="#fff",s.fillText(l,1024/2,256*.62),c&&(s.font=`800 46px ${Nr}`,s.fillStyle="#ffe08a",s.fillText(c,1024/2,256*.15)),s.shadowBlur=0,r.needsUpdate=!0}function a(){r&&(r.dispose(),r=null)}return{tex:r,draw:o,dispose:a}}function Vb(i){let n=null,s=null,r=null;function o(l,c){r||([n,s]=pl(640,200),r=new xn(n),r.colorSpace=rn,i&&i(r)),s.clearRect(0,0,640,200),s.fillStyle="rgba(255,196,64,.95)";let u=40;s.beginPath(),s.moveTo(u,8),s.arcTo(632,8,632,192,u),s.arcTo(632,192,8,192,u),s.arcTo(8,192,8,8,u),s.arcTo(8,8,632,8,u),s.fill(),s.fillStyle="#1a1200",s.textAlign="center",s.textBaseline="middle",s.font=`900 78px ${Nr}`,s.fillText(l||"YOU",640/2,c?200*.38:200/2,640*.9),c&&(s.font=`700 44px ${Nr}`,s.fillText(c,640/2,200*.74,640*.9)),r.needsUpdate=!0}function a(){r&&(r.dispose(),r=null)}return{draw:o,ready:()=>!!r,asp:640/200,dispose:a}}function Wb(){let[t,e]=pl(768,128);e.textAlign="center",e.textBaseline="middle";let n=(r,o,a=78)=>{e.font=`${a}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`,e.fillText(r,o*128+128/2,128/2+4)};n("\u{1F4E3}",0),n("\u{1F44F}",1),n("\u{1F44F}",2,64),e.font=`900 30px ${Nr}`,e.fillStyle="#fff",e.fillText("2\xB74",256+128/2,128*.86),e.strokeStyle="#fff",e.lineWidth=13,e.lineCap="round",e.lineJoin="round";for(let r of[12,-18])e.beginPath(),e.moveTo(416,128/2+r+14),e.lineTo(448,128/2+r-14),e.lineTo(480,128/2+r+14),e.stroke();e.save(),e.translate(512+128/2,128/2+6),e.rotate(-.5),e.fillStyle="#fff",e.fillRect(-9,-44,18,62),e.fillStyle="#9aa3b2",e.fillRect(-11,18,22,26),e.restore(),e.lineWidth=7,e.beginPath(),e.arc(512+128/2,128*.95,52,Math.PI*1.2,Math.PI*1.8),e.stroke(),n("\u{1F64C}",5);let s=new xn(t);return s.colorSpace=rn,s}function Xb(){let[i,t]=pl(128,128),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,220,140,.95)"),e.addColorStop(.5,"rgba(255,170,60,.35)"),e.addColorStop(1,"rgba(255,140,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new xn(i);return n.colorSpace=rn,n}var Yb=`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV; varying float vD;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vW = wp.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    vV = normalize(cameraPosition - wp.xyz);
    vec4 mv = viewMatrix * wp;
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,qb=`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV; varying float vD;
  uniform vec3 uPal[8], uC1, uC2, uC3, uStageCol;
  uniform float uNCol, uColIdx, uTime, uSwing, uHit, uRaise, uFireK, uWarmHeat, uStrobeK, uBlackout, uHdr;
  uniform vec2 uCen;
  uniform vec4 uFrame; uniform float uGAsp, uAsp, uMirror, uModeA, uModeB, uVjA, uVjB, uTr, uTrType, uScreen, uDots, uSeed;
  uniform float uLvl, uReduce, uHouse;
  uniform sampler2D uCrowd; uniform float uCrowdAsp; uniform vec4 uYou; uniform sampler2D uYouTex; uniform float uYouAsp;
  uniform sampler2D uPopTex; uniform float uPop, uPopDim;
  uniform vec4 uNotes[${ch}]; uniform float uNoteN, uSpan, uBeatX, uBeatP; uniform sampler2D uIcons;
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
  // \u821E\u53F0\u8272\u8207\u624B\u71C8\u8272\u878D\u5408\uFF1A\u55AE\u66F2\u8173\u672C\u6216\u7FFB\u8272\u6642\u8B93\u5168\u5834 LED \u7246\u8207\u5149\u675F\u3001\u96F7\u5C04\u5B8C\u5168\u7D71\u4E00\u8272\u7CFB
  vec3 stagePrimary() {
    float sLen = dot(uStageCol, uStageCol);
    return sLen > 0.01 ? mix(uC1, uStageCol, 0.72) : uC1;
  }
  float inside(vec2 q) { return step(0.0, q.x) * step(q.x, 1.0) * step(0.0, q.y) * step(q.y, 1.0); }
  // \u8CBC\u5716\u7167\u6BD4\u4F8B\u653E\u9032\u9019\u584A\uFF08contain\uFF09\u3001\u586B\u6EFF\uFF08cover\uFF09\uFF1BunCover \u662F\u53CD\u904E\u4F86
  vec2 fitIn(vec2 uv, float a, float ta) { vec2 p = uv - .5; if (a > ta) p.x *= a / ta; else p.y *= ta / a; return p + .5; }
  float sq(float x) { return x * x; }
  vec2 fitCover(vec2 uv, float a, float ta) { vec2 p = uv - .5; if (a > ta) p.y *= ta / a; else p.x *= a / ta; return p + .5; }
  vec2 unCover(vec2 q, float a, float ta) { vec2 p = q - .5; if (a > ta) p.y /= ta / a; else p.x /= a / ta; return p + .5; }

  // \u5E73\u5E38\u7684 LED \u756B\u9762\uFF1A\u6DF1\u9083\u9ED1\u66DC\u77F3\u821E\u53F0\u57FA\u5E95\uFF0B\u5EFA\u7BC9\u611F\u659C\u5411\u6D41\u52D5\u5149\u5E55\uFF0B\u547C\u5438\u5730\u5E73\u7DDA\uFF0B\u63A7\u53F0\u523B\u5EA6\u7DDA\uFF08\u4E16\u754C\u5EA7\u6A19\uFF0C\u76F8\u9130\u677F\u5B50\u9023\u6210\u4E00\u6574\u9762\uFF09
  vec3 flow() {
    vec2 p = vW.xy - uCen;
    float t = uReduce > 0.5 ? 0.0 : uTime;
    vec3 pri = stagePrimary();
    vec3 acc = mix(uC2, vec3(0.88, 0.96, 1.0), 0.45);
    float n1 = noise(p * 0.13 + vec2(t * 0.16, -t * 0.09));
    float n2 = noise(p * 0.28 + vec2(n1 * 1.1 - t * 0.12, n1 * 0.9 + t * 0.15));
    float silk = smoothstep(0.3, 0.86, n1 * 0.52 + n2 * 0.48);
    float contour = smoothstep(0.56, 0.62, n2) * smoothstep(0.71, 0.63, n2);
    float horizon = exp(-sq(p.y * 0.13 + sin(p.x * 0.11 - t * 0.52) * 0.65) * 4.2);
    float h2 = horizon * horizon;
    // \u6975\u7D30\u5EFA\u7BC9\u683C\u7DDA\uFF08\u4E16\u754C\u5EA7\u6A19 2m \u9593\u9694\uFF09\u589E\u52A0\u5DE8\u578B\u821E\u53F0\u5DE5\u7A0B\u611F
    vec2 gLine = abs(fract(p * 0.5) - 0.5);
    float grid = smoothstep(0.492, 0.475, max(gLine.x, gLine.y));
    vec3 c = vec3(0.005, 0.009, 0.018) + pri * (silk * 0.18 + horizon * 0.34 + (1.0 - grid) * 0.045);
    c += acc * (contour * 0.42 + h2 * h2 * (0.35 + uHit * 0.55 + uRaise * 0.35));
    c = mix(c, vec3(1.0, 0.38, 0.1), uFireK * 0.65);
    return c * (0.68 + uHit * 0.42 + uRaise * 0.32 + uFireK * 0.48);
  }

  // \u73FE\u4EE3\u65E5\u7CFB\u5927\u578B Arena\uFF0F\u5DE8\u86CB\u6F14\u5531\u6703 LED \u8996\u89BA\uFF08\u540C\u6B65 uStageCol\u3001uSwing \u62CD\u9EDE\u8207 grandMA3 \u5C0D\u7A31\u7F8E\u5B78\uFF09\uFF1A
  //   0 \u5EFA\u7BC9\u611F\u5C0D\u7A31\u983B\u9583\u5149\u67F1\uFF08Kinetic Monoliths\uFF09  1 \u6C34\u58A8\u51B7\u7159\uFF0B\u96D9\u5C64\u96FB\u5149\u7B49\u9AD8\u7DDA\uFF08Smoked Ink Topography\uFF09
  //   2 \u900F\u8996\u7DDA\u6846\u96A7\u9053\uFF0B\u6383\u63CF\u5149\u5203\uFF08Lattice Corridor\uFF09 3 \u9AD8\u6F6E\u8755\u65E5\u653E\u5C04\u5149\u7206\uFF0B\u7BC0\u62CD\u885D\u64CA\u6CE2\uFF08Eclipse Nova\uFF09
  //   4 \u5C0D\u7A31\u7ACB\u9AD4\u8072\u6CE2\u983B\u8B5C\uFF0B\u5CF0\u503C\u767D\u9EDE\uFF08Spectrum Telemetry\uFF09
  vec3 vj(float k, vec2 g) {
    vec2 p = (g - .5) * vec2(uGAsp, 1.0);
    float t = uReduce > .5 ? 0.0 : uTime, hit = uReduce > .5 ? 0.0 : uHit;
    float sw = uReduce > .5 ? 0.0 : uSwing;
    vec3 pri = stagePrimary();
    vec3 c1 = mix(palAt(uColIdx), pri, 0.68);
    vec3 c2 = mix(palAt(uColIdx + 1.0), vec3(0.92, 0.97, 1.0), 0.48);
    vec3 bg = vec3(0.004, 0.007, 0.016), c = bg;
    float r = length(p) + 1e-3, a = atan(p.y, p.x + 1e-6);
    if (k < .5) {
      // 0: Kinetic Strobe Monoliths \u2014 grandMA3 Wings=2 \u4E2D\u5FC3\u5C0D\u7A31\u983B\u9583\u5EFA\u7BC9\u5149\u67F1\uFF0B\u767D\u71B1\u9802\u7DE3
      float cols = max(6.0, floor(8.0 * uGAsp + 4.0));
      float cx = floor(g.x * cols), fx = fract(g.x * cols);
      float bar = smoothstep(0.09, 0.2, fx) * smoothstep(0.91, 0.8, fx);
      float distC = abs((cx + 0.5) / cols - 0.5) * 2.0;
      float ph = fract(sw * 0.5 - distC * 1.15);
      float wingWave = ph < 0.36 ? sin((ph / 0.36) * 3.14159265) : 0.0;
      float hCol = 0.28 + 0.62 * (0.4 + 0.6 * wingWave + 0.22 * sin(cx * 1.7 + t * 2.4));
      float yDist = abs(g.y - 0.5) * 2.0;
      float body = smoothstep(hCol, hCol - 0.14, yDist);
      float cap = exp(-sq((yDist - hCol) * 36.0));
      float strobe = step(0.68, h11(cx * 4.3 + floor(sw * 2.0))) * hit;
      float scan = 0.82 + 0.18 * step(0.4, fract(g.y * 36.0 - t * 2.5));
      c += c1 * bar * body * scan * (0.28 + wingWave * 0.82);
      c += c2 * bar * (cap * 1.15 + strobe * 1.25 * smoothstep(1.0, 0.2, yDist));
      c += c1 * exp(-abs(g.y - 0.5) * 22.0) * (0.28 + hit * 0.65);
    } else if (k < 1.5) {
      // 1: Smoked Ink & Electric Contours \u2014 Ado \u98A8\u683C\u9ED1\u66DC\u77F3\u6C34\u58A8\uFF0B\u96D9\u5C64\u92B3\u5229\u96FB\u5149\u7B49\u9AD8\u7DDA
      vec2 q = p * 1.75;
      float w1 = noise(q + vec2(t * 0.15, -t * 0.11));
      float w2 = noise(q * 1.9 + vec2(w1 * 1.85 - t * 0.14, w1 * 1.35 + t * 0.09));
      float w3 = noise(q * 3.4 - vec2(w2 * 1.2 + t * 0.18, -t * 0.12));
      float ink = smoothstep(0.28, 0.82, w2 * 0.72 + w3 * 0.28);
      float ring1 = smoothstep(0.51, 0.555, w2) * smoothstep(0.61, 0.56, w2);
      float ring2 = smoothstep(0.68, 0.71, w2) * smoothstep(0.75, 0.715, w2);
      float vig = 1.0 - smoothstep(0.22, 1.25, r) * 0.55;
      c += c1 * ink * 0.36 * vig + c1 * ring1 * (0.95 + hit * 0.85) + c2 * ring2 * (1.2 + hit * 1.15);
    } else if (k < 2.5) {
      // 2: Perspective Lattice Corridor \u2014 \u900F\u8996\u7DDA\u6846\u5E7E\u4F55\u96A7\u9053\uFF08\u547C\u61C9 That Band \u9435\u5854\u5E7E\u4F55\u8996\u89BA\uFF09\uFF0B\u4EA4\u53C9\u6383\u63CF\u5149\u5203
      vec2 zUv = p / max(0.14, r);
      float depth = fract(0.65 / max(0.08, r) - sw * 0.28 - t * 0.35);
      float boxR = max(abs(p.x / max(uGAsp * 0.5, 0.35)), abs(p.y * 2.0));
      float frames = exp(-sq((fract(log(max(0.05, boxR)) * 1.9 - sw * 0.35 - t * 0.3) - 0.5) * 18.0));
      float spokes = exp(-sq(sin(a * 6.0 + sin(t * 0.4) * 0.4) * 14.0)) * smoothstep(0.06, 0.28, r);
      c += c1 * (frames * 0.65 + spokes * 0.42) * smoothstep(0.05, 0.35, r) * (0.7 + hit * 0.65);
      c += c2 * frames * depth * 0.55 * smoothstep(0.12, 0.55, r);
      for (int i = 0; i < 4; i++) {
        float fi = float(i);
        float ang = sin(t * (0.42 + fi * 0.11) + fi * 1.7 + uSeed) * 0.72;
        vec2 o = vec2((fi / 3.0 - 0.5) * uGAsp * 0.76, -0.56);
        vec2 d = vec2(sin(ang), cos(ang)), rel = p - o;
        float along = dot(rel, d), dist = abs(rel.x * d.y - rel.y * d.x);
        float beam = exp(-dist * dist * 680.0) * step(0.0, along) * (1.0 - smoothstep(0.45, 1.65, along));
        c += mix(c1, c2, step(1.5, fi)) * beam * (1.15 + hit * 0.95);
      }
      c += c1 * exp(-abs(g.y - 0.16) * 20.0) * (0.28 + hit * 0.52);
    } else if (k < 3.5) {
      // 3: Climax Eclipse Nova \u2014 \u6697\u9ED1\u65E5\u8755\u6838\u5FC3\uFF0B\u96D9\u5C64\u53CD\u5411\u65CB\u8F49\u653E\u5C04\u5149\u675F\uFF0B\u7BC0\u62CD\u64F4\u6563\u885D\u64CA\u6CE2\u74B0
      float rc1 = 0.5 + 0.5 * cos(a * 14.0 - t * 2.1), rc1_2 = rc1 * rc1, rc1_4 = rc1_2 * rc1_2;
      float rays1 = rc1_4 * rc1_4 * rc1_2 * exp(-r * 0.88);
      float rc2 = 0.5 + 0.5 * cos(a * 7.0 + t * 1.3), rc2_2 = rc2 * rc2, rc2_4 = rc2_2 * rc2_2, rc2_8 = rc2_4 * rc2_4;
      float rays2 = rc2_8 * rc2_8 * exp(-r * 0.58);
      float ringPh = fract(sw * 0.5);
      float shock = exp(-sq((r - ringPh * 1.15) * 26.0)) * (1.0 - ringPh);
      float eclipse = smoothstep(0.075, 0.11, r);
      float corona = exp(-sq((r - 0.11) * 22.0));
      c += (c1 * rays1 * (0.95 + hit * 1.15) + c2 * rays2 * 0.9) * eclipse;
      c += c2 * (corona * (1.1 + hit * 1.25) + shock * 1.25);
      c += vec3(1.0, 0.44, 0.14) * uFireK * (0.38 + rays1 * 0.9 + corona * 0.8);
    } else {
      // 4: Symmetrical Audio Spectrum & Telemetry \u2014 \u9AD8\u53CD\u5DEE\u5C0D\u7A31\u591A\u6BB5\u983B\u8B5C\uFF0B\u767D\u71B1\u5CF0\u503C\u9396\u5B9A\u9EDE\uFF0B\u63A7\u53F0\u523B\u5EA6
      float bands = max(12.0, floor(16.0 * uGAsp + 6.0));
      float bi = floor(g.x * bands), bf = fract(g.x * bands);
      float bMask = smoothstep(0.12, 0.24, bf) * smoothstep(0.88, 0.76, bf);
      float sym = abs((bi + 0.5) / bands - 0.5) * 2.0;
      float envS = 0.5 + 0.5 * sin(sym * 9.0 - sw * 1.5 - t * 2.2);
      float env = 0.16 + 0.62 * envS * envS * (1.0 - sym * 0.45);
      env += 0.24 * h11(bi * 2.7 + floor(sw * 2.0)) * (0.45 + 0.55 * hit);
      env = clamp(env * (0.72 + hit * 0.45 + uRaise * 0.25), 0.08, 0.92);
      float ySym = abs(g.y - 0.5) * 2.0;
      float segs = smoothstep(0.14, 0.34, fract(ySym * 14.0));
      float fill = step(ySym, env) * segs;
      float peak = exp(-sq((ySym - min(0.95, env + 0.055)) * 42.0));
      c += mix(c1, c2, ySym) * bMask * fill * (0.85 + hit * 0.65);
      c += c2 * bMask * peak * 1.35;
      // \u4E0A\u4E0B\u6975\u7D30\u523B\u5EA6\u7DDA\uFF08\u5C0E\u64AD\u6642\u9593\u78BC\u8996\u89BA\u611F\uFF09
      float tick = step(0.82, fract(g.x * 24.0)) * (step(0.955, g.y) + step(g.y, 0.045));
      c += c2 * tick * 0.38;
    }
    return c;
  }

  // \u821E\u53F0\uFF0F\u89C0\u773E\u5373\u6642\u8F49\u64AD\u93E1\u982D\uFF08IMAG\uFF09\uFF1A\u96FB\u5F71\u7D1A\u9AD8\u53CD\u5DEE\u8ABF\u8272\uFF0B\u8B8A\u5F62\u93E1\u982D\u6A6B\u5411\u9AD8\u5149\u7D72\uFF0B\u5FAE\u7D30\u8F49\u64AD\u53D6\u666F\u6846\u8207 LIVE \u6307\u793A\u9EDE
  vec3 crowd(vec2 uv) {
    vec2 q = fitCover(uv, uAsp, uCrowdAsp);
    vec3 raw = texture2D(uCrowd, q).rgb;
    // \u6A6B\u5411\u8B8A\u5F62\u93E1\u982D\u9AD8\u5149\u62C9\u7D72\uFF08Anamorphic streak\uFF09
    vec3 sL = texture2D(uCrowd, q - vec2(0.014, 0.0)).rgb;
    vec3 sR = texture2D(uCrowd, q + vec2(0.014, 0.0)).rgb;
    float hi = smoothstep(0.45, 1.0, max(raw.r, max(raw.g, raw.b)));
    vec3 pri = stagePrimary();
    vec3 streak = max(vec3(0.0), (sL + sR) * 0.5 - 0.34) * mix(pri, vec3(0.6, 0.88, 1.0), 0.5) * 0.72;
    // \u96FB\u5F71 S-curve \u9AD8\u53CD\u5DEE\uFF0B\u6697\u90E8\u58D3\u6DF1\u540C\u6B65\u7576\u524D\u821E\u53F0\u8272\u8ABF\uFF0B\u4EAE\u90E8\u6E05\u900F\u767D\u71B1
    vec3 c = raw * 1.32;
    c = smoothstep(vec3(0.022), vec3(0.95), c);
    vec3 gradeTint = mix(pri * 0.08 + vec3(0.008, 0.015, 0.032), vec3(0.96, 0.98, 1.0), c);
    c = mix(c, gradeTint, 0.34) + streak + pri * hi * 0.16;
    // \u7D30\u7DFB\u93E1\u982D\u6697\u89D2\uFF0B\u6975\u5FAE\u6709\u6A5F\u81A0\u7247\u9846\u7C92
    float vig = 1.0 - smoothstep(0.32, 0.86, length((uv - 0.5) * vec2(1.0, 1.12)));
    c *= 0.58 + 0.42 * vig;
    float grain = (h21(floor(uv * 320.0) + floor(uTime * (uReduce > 0.5 ? 0.0 : 18.0))) - 0.5) * 0.028;
    c += grain;
    // \u5DE8\u86CB\u5BE6\u6CC1\u8F49\u64AD\uFF08IMAG\uFF09\u6975\u7D30\u53D6\u666F\u56DB\u89D2\u7DDA\u8207\u5DE6\u4E0A\u89D2\u5FAE\u5C0F\u7D05\u9EDE LIVE \u6307\u793A\u71C8
    vec2 bDist = min(uv, 1.0 - uv) * vec2(uAsp, 1.0);
    float inM = step(0.026, min(bDist.x, bDist.y));
    float cornerBox = (1.0 - step(0.031, min(bDist.x, bDist.y))) * step(max(bDist.x, bDist.y), 0.095) * inM;
    c = mix(c, vec3(0.9, 0.95, 1.0), cornerBox * 0.32);
    vec2 recP = (uv - vec2(0.065, 0.945)) * vec2(uAsp, 1.0);
    float recBlink = uReduce > 0.5 ? 0.85 : (0.55 + 0.45 * sin(uTime * 4.5));
    float recDot = smoothstep(0.013, 0.008, length(recP)) * recBlink;
    c = mix(c, vec3(1.0, 0.16, 0.18), recDot * 0.85);
    if (uYou.w > .5) {
      vec2 f = unCover(uYou.xy, uAsp, uCrowdAsp);
      float k = uYou.z, h0 = .075 + .12 * (1.0 - k);
      vec2 half_ = vec2(h0 / uAsp, h0), d = abs(uv - f) / half_;
      float inBox = step(max(d.x, d.y), 1.0);
      c *= mix(1.0, .45, (1.0 - inBox) * k);
      float edge = step(.86, max(d.x, d.y)) * inBox * step(.55, min(d.x, d.y));
      vec3 amber = vec3(1.0, .78, .25);
      c = mix(c, amber * (uReduce > 0.5 ? 1.15 : (1.1 + .4 * sin(uTime * 8.0))), edge * smoothstep(.2, .6, k));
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
        col += c2 * bar * .25 * exp(-sq((A - Ak) * 180.0));
      }
    }
    float R = min(Bl / 3.0 * .34, (As - Aj) * .1), hitK = 0.0;
    for (int i = 0; i < ${ch}; i++) {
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
      col += nc * ring * fade * 1.3 + nc * exp(-sq(d / R - 1.0) * 6.0) * .25 * fade;
    }
    // \u5224\u5B9A\u7DDA
    float jl = exp(-sq((A - Aj) * 120.0));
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

  // \u6B4C\u8A5E\u52D5\u614B\u6392\u7248\uFF1A\u540C\u6B65\u821E\u53F0\u4E3B\u8272\u3001\u63DB\u53E5\u659C\u5207\u5149\u5203\u6383\u904E\u3001\u6DF1\u9083\u58A8\u8272\u80CC\u666F\uFF0B\u9713\u8679\u5B57\u7DE3\u767C\u5149
  vec3 lyric(vec2 uv) {
    vec3 pri = stagePrimary();
    vec3 c1 = mix(palAt(uColIdx), pri, 0.65), c2 = mix(palAt(uColIdx + 1.0), vec3(0.92, 0.97, 1.0), 0.45);
    float vig = 1.0 - smoothstep(0.25, 0.92, length(uv - 0.5));
    vec3 bg = vec3(.007, .009, .018) + mix(c1, c2, uv.y) * (.14 * (1.0 - uv.y) + .06 * vig);
    // \u63DB\u53E5\u77AC\u9593\u4E00\u9053\u659C\u5207\u96FB\u5149\u6383\u904E\u80CC\u666F
    float el0 = uLyT.x;
    if (el0 < 0.65 && uReduce < 0.5) {
      float slash = exp(-sq((uv.x * 0.8 + uv.y * 0.5 - el0 * 2.1 + 0.2) * 18.0)) * (1.0 - el0 / 0.65);
      bg += c2 * slash * 0.55;
    }
    bg *= .88 + uHit * .28;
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
    bg += c1 * echo * .09;
    ok = ok && grp > -.5 && grp < ngr - .5 && idx > -.5 && idx < gN - .5;
    if (!ok) { vec4 tr = texture2D(uLyTex, q); return mix(bg, tr.rgb, tr.a * clamp(uLyT.x * 2.0, 0.0, 1.0)); }
    float k = pre + idx, N = max(uLyT.w, 1.0), el = uLyT.x, du = max(uLyT.y, .6), style = uLyT.z;
    vec2 L = (px - o) / cell - .5;
    float stag = min(.09, du * .55 / N), r = clamp((el - k * stag) / .32, 0.0, 1.0);
    float fill = clamp(el / (du * .92) * N - k, 0.0, 1.0);
    float e = clamp((el - du + .25) / .35, 0.0, 1.0) * step(el, 98.0);
    float a = r, s = 1.0;
    float ir = max(0.0, 1.0 - r), ir3 = ir * ir * ir;
    if (uReduce > .5 || style > 2.5) { a = r; }
    else if (style < .5) { s = r < 1.0 ? mix(.15, 1.0, 1.0 - ir3) * (1.0 + .12 * sin(r * 3.1416)) : 1.0; }
    else if (style < 1.5) { L.y += ir3; a = step(.01, r); }
    else { L.x += (h21(vec2(k, floor(uTime * 24.0))) - .5) * .45 * (1.0 - r); a = step(h21(vec2(k * 3.1, floor(uTime * 30.0))), r * 1.4); }
    if (uReduce < .5) { L += vec2(h11(k) - .5, h11(k + 7.0) - .9) * e * .9; s *= 1.0 - e * .4; }
    a *= 1.0 - e;
    L /= s * (1.0 + uHit * .05 * (1.0 - uReduce));
    if (abs(L.x) > .5 || abs(L.y) > .5) return bg;
    vec2 tp = (o + (L + .5) * cell) / uLyS.xy;
    tp.y = 1.0 - tp.y;
    float gA = texture2D(uLyTex, tp).a, glow = texture2D(uLyTex, tp, 3.5).a;
    vec3 txt = mix(vec3(.66, .7, .78), vec3(1.08), fill);
    vec3 col = bg + mix(c1, c2, .35) * glow * a * (.42 + 1.05 * fill);
    return mix(col, txt, gA * a);
  }

  vec3 content(float m, float k, vec2 uv, vec2 g) {
    vec3 c;
    if (m < .5) c = flow();
    else if (m < 1.5) c = crowd(uv);
    else if (m < 2.5) c = chart(uv);
    else if (m < 3.5) c = lyric(uv);
    else c = vj(k, g);
    return c * (uScreen > .5 ? uLvl : .84);
  }

  void main() {
    vec2 g = uFrame.xy + vUv * uFrame.zw;
    if (uMirror > .5) g.x = 1.0 - g.x;
    vec3 c = content(uModeB, uVjB, vUv, g);
    if (uTr < 1.0) {
      float t = uTr;
      if (uTrType < 1.5) {
        // \u6545\u969C\uFF1A\u65B9\u584A\u932F\u4F4D\u3001\u6A6B\u5411\u6383\u63CF\u689D\u88C2\u958B\u8207 RGB \u8272\u5DEE
        vec2 blk = floor(vUv * vec2(10.0, 16.0));
        float rnd = h21(blk + floor(uTime * 30.0)), w = 1.0 - abs(t * 2.0 - 1.0);
        vec2 off = vec2((rnd - .5) * .22 * w, 0.0);
        vec3 a = content(uModeA, uVjA, vUv + off, g + off), b = content(uModeB, uVjB, vUv - off, g - off);
        c = h21(blk) < t ? b : a;
        c.r = mix(c.r, content(uModeB, uVjB, vUv + vec2(.014 * w, 0.0), g).r, w * .65);
        c.b = mix(c.b, content(uModeA, uVjA, vUv - vec2(.012 * w, 0.0), g).b, w * .5);
      } else if (uTrType < 2.5) {
        vec3 a = content(uModeA, uVjA, vUv, g);
        c = mix(a, c, step(.45, t)) + vec3(1.15) * (1.0 - abs(t * 2.2 - 1.0)) * 1.35 * (uScreen > .5 ? uLvl : .65);
      } else if (uTrType < 3.5) {
        float e = vUv.x * .7 + vUv.y * .3, x = t * 1.25 - .1;
        vec3 a = content(uModeA, uVjA, vUv, g);
        c = e < x ? c : a;
        c += mix(stagePrimary(), vec3(1.0), 0.45) * exp(-sq((e - x) * 64.0)) * 1.45 * (uScreen > .5 ? uLvl : .68);
      } else c = mix(content(uModeA, uVjA, vUv, g), c, t);
    }

    // \u540C\u6B65\u786C\u9ED1\u5834\u8207 JDC1 \u51B7\u767D\u983B\u9583\uFF0F\u6696\u76F2\u9583\u908A\u7DE3\u6688\u67D3
    float borderEdge = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
    if (uBlackout > 0.5 && uHouse < 0.5) {
      float rimLine = (1.0 - smoothstep(0.008, 0.025, borderEdge)) * 0.22;
      c = c * 0.05 + stagePrimary() * rimLine;
    } else if (uHouse < 0.5) {
      c += vec3(0.95, 0.98, 1.05) * uStrobeK * (0.28 + 0.35 * (1.0 - smoothstep(0.0, 0.12, borderEdge)));
      c += vec3(1.0, 0.68, 0.28) * uWarmHeat * 0.08 * (1.0 - smoothstep(0.0, 0.35, borderEdge));
    }

    // \u5BE6\u9AD4\u5DE1\u6F14 LED \u6A21\u7D44\u7BB1\u9AD4\uFF081.0m \xD7 0.5m ROE Cabinet\uFF09\uFF1A\u6975\u7D30\u62FC\u63A5\u9ED1\u7E2B\uFF0B\u6BCF\u7BB1 \xB12.5% \u5FAE\u6821\u8272\u5DEE
    vec2 cabIdx = floor(vec2(vW.x, vW.y * 2.0));
    vec2 cabUV = abs(fract(vec2(vW.x, vW.y * 2.0)) - 0.5);
    float seam = smoothstep(0.496, 0.472, max(cabUV.x, cabUV.y));
    float binJitter = 0.975 + 0.05 * h21(cabIdx + vec2(3.1, 7.3));
    vec3 binTint = mix(vec3(0.985, 0.995, 1.015), vec3(1.015, 0.995, 0.985), h21(cabIdx + vec2(11.7, 2.3)));
    c *= binJitter * binTint * (0.78 + 0.22 * seam);

    // \u8DDD\u96E2\u81EA\u9069\u61C9 SMD LED \u71C8\u73E0\uFF0B\u6297\u53CD\u5149\u6C34\u5E73\u767E\u8449\u906E\u5149\u689D\uFF08\u8FD1\u770B\u6E05\u695A\u3001\u9060\u770B\u5E73\u6ED1\u4E0D\u9583\u6469\u723E\u7D0B\uFF09
    float nearPx = smoothstep(52.0, 14.0, vD);
    if (uDots > .5) {
      float led = smoothstep(.48, .22, length(fract(vW.xy / .12) - .5));
      c *= mix(0.86, .34 + .66 * led, 0.45 + 0.55 * nearPx);
    } else if (nearPx > 0.02) {
      float louver = 0.88 + 0.12 * smoothstep(0.18, 0.52, fract(vW.y * 22.0));
      float pitch = 0.91 + 0.09 * smoothstep(0.46, 0.24, length(fract(vW.xy * 18.0) - 0.5));
      c *= mix(1.0, louver * pitch, nearPx * 0.72);
    }

    // \u659C\u89D2\u89C0\u770B\u7684 LED \u767E\u8449\u58D3\u6697\uFF08\u771F\u5BE6\u767E\u8449\u5728\u6975\u659C\u8996\u89D2\u6703\u7A0D\u5FAE\u5403\u6389\u4EAE\u5EA6\uFF09
    float ndv = clamp(abs(dot(normalize(vN), normalize(vV))), 1e-4, 0.9999);
    float viewK = 0.68 + 0.32 * pow(ndv, 0.48);
    c *= viewK;

    // \u5834\u71C8\u4EAE\u6642\u7684\u9727\u9762\u78B3\u9ED1 LED \u767E\u8449\u74B0\u5883\u53CD\u5149\uFF08\u5E36\u9802\u71C8\u65B9\u5411\u6027\u67D4\u548C\u5149\u6FA4\uFF0C\u907F\u514D\u5F85\u6A5F\u87A2\u5E55\u50CF\u5E73\u7070\u65B9\u584A\uFF09
    if (uHouse > 0.01) {
      float carbonSpec = pow(1.0 - ndv, 2.2) * 0.65 + (0.35 + 0.65 * vUv.y) * 0.35;
      c += vec3(0.036, 0.044, 0.058) * uHouse * (0.55 + 0.45 * seam) * (0.45 + 0.75 * carbonSpec);
    }

    // \u87A2\u5E55\u6700\u5916\u7DE3 1.2% \u58D3\u6697\u5D4C\u5165\u6697\u9ED1\u92C1\u6846\u5167\u51F9\u69FD\uFF08bezel shadow reveal\uFF09
    c *= smoothstep(0.0, .014, borderEdge);

    // \u7D71\u4E00\u7DDA\u6027\u8272\u57DF\u8F49\u63DB\uFF08HDR \u8207 SDR \u7686\u7D93 colorspace_fragment \u8F38\u51FA sRGB\uFF0C\u78BA\u4FDD\u5F85\u6A5F\uFF0F\u4E26\u6392\uFF0F\u7121 Bloom \u88DD\u7F6E\u8207 HDR \u6A21\u5F0F\u540C\u6A23\u6DF1\u9ED1\u92B3\u5229\uFF09
    c = pow(max(c, vec3(1e-5)), vec3(2.15)) * (uHdr > 0.5 ? (1.18 + uStrobeK * 0.35) : 1.0);
    gl_FragColor = vec4(c, 1.0);
    #include <colorspace_fragment>
  }`;var Kb=()=>{};function cg(i,t){let e=typeof t=="number"?Array.from({length:t},()=>({x:0,y:0,z:0,sx:1,sy:1})):t,n=e.length,s=new Be(1,1);s.translate(0,.5,0);let r=new Float32Array(n);for(let d=0;d<n;d++)r[d]=d;s.setAttribute("aSeed",new nn(r,1));let o=new Le({uniforms:{...i},transparent:!0,depthWrite:!1,blending:Rn,side:qe,vertexShader:`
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
      uniform float uFireT, uTime, uHdr, uReduce;
      void main() {
        float life = uFireT - mod(vS, 3.0) * .07;               // \u6BCF\u652F\u932F\u958B\u4E00\u9EDE\u9EDE\u5674
        if (life < 0.0 || life > 2.2) discard;
        float h = smoothstep(0.0, .15, life) * (1.0 - smoothstep(1.0, 1.9, life));
        float y = vUv.y / max(h, .01);
        if (y > 1.0) discard;
        float t = uReduce > 0.5 ? 0.0 : uTime;
        float n = sin(y * 11.0 - t * 18.0 + vS * 3.0) * .06 + sin(y * 27.0 - t * 29.0 + vS) * .03;
        float x = abs(vUv.x - .5 + n * y);
        float w = mix(.3, .03, pow(max(y, 1e-4), .8));
        float a = smoothstep(w, w * .25, x) * pow(max(1.0 - y, 1e-4), .5) * smoothstep(1.9, 1.2, life + y * .3);
        vec3 c = mix(vec3(1.0, .93, .72), vec3(1.0, .42, .08), smoothstep(.05, .55, y));
        c = mix(c, vec3(.75, .12, .02), smoothstep(.6, 1.0, y));
        float hdr = mix(1.0, 2.75, uHdr);
        gl_FragColor = vec4(c * hdr, a * .92);
        #include <colorspace_fragment>
      }`}),a=new Qe(s,o,Math.max(1,n));a.count=n;let l=new De,c=new X,u=new An,h=new X;for(let d=0;d<n;d++){let f=e[d];l.compose(c.set(f.x,f.y,f.z),u,h.set(f.sx,f.sy,1)),a.setMatrixAt(d,l)}return a.instanceMatrix.needsUpdate=!0,a.renderOrder=3,a.frustumCulled=!1,a.raycast=Kb,a}function ug(i,t){let e=t>=0&&t<2.4?Math.min(1,t*6)*(1-Math.min(1,Math.max(0,(t-1)/1.3))):0;return i.uFireT.value=t,i.uFireK.value=e,t>=0&&t<2.4}var Zb=["truss","pod","mh","up","back","boom","follow"],Rd={truss:28,pod:26,mh:34,up:26,back:30,boom:26,follow:44},Pd={truss:.92,pod:1.05,mh:1.25,up:1.05,back:1.35,boom:.88,follow:.55},lr={truss:[.11,2],pod:[.09,1.65],mh:[.045,.52],up:[.045,.72],back:[.045,.48],boom:[.06,.88],follow:[.12,1.3]},$b={truss:.62,pod:.58,mh:.64,up:.44,back:.58,boom:.58},hg={truss:[6,1],pod:[5,.9],mh:[3,.85],up:[4,.65],back:[3,.2],boom:[4,.8],follow:[3,0]},ml=32,Jb=new Zt("#ffeed6"),gl=new Zt("#f2f6ff"),uh=()=>{},fg=(i,t,e)=>Math.min(e,Math.max(t,i));function dg(i,t,e,{scale:n=1,tier:s=2,reduce:r=!1}={}){let o=[],a=[];for(let T of Zb){let V=e[T]||0;for(let ct=0;ct<V;ct++){let ht=o.length,Et=T!=="follow"?a.length:-1;Et>=0&&a.push(ht),o.push({position:new X,dir:new X(0,T==="truss"||T==="pod"?-1:1,0),userData:{kind:T,i:ct,n:V,x:V>1?ct/(V-1)*2-1:0,side:ct%2?1:-1,ph:ct*1.7,col:ct%3,idx:ht,lensIdx:Et}})}}let l=o.length,c=a.length,u={uTier:{value:s},uSpread:{value:1},uGobo:{value:0},uSpin:{value:0},uPrism:{value:0},uFloorY:{value:0}},h=new ln(1,1,1,24,1,!0);h.translate(0,-.5,0);let d=new Float32Array(l*4),f=new Float32Array(l*3),p=new Float32Array(l*2),v=new Float32Array(l*3);o.forEach(({userData:{kind:T,ph:V,side:ct}},ht)=>{d.set([lr[T][0],lr[T][1]*n,Rd[T]*n,Pd[T]],ht*4),v.set([hg[T][0],hg[T][1],V*ct],ht*3),p[ht*2]=Rd[T]*n});let m=new nn(f,3),g=new nn(p,2);h.setAttribute("aGeom",new nn(d,4)),h.setAttribute("aGobo",new nn(v,3)),h.setAttribute("aCol",m),h.setAttribute("aDyn",g);let S=new Le({uniforms:{...t,...u},...Ti,side:$n,vertexShader:`
      attribute vec4 aGeom; attribute vec3 aCol; attribute vec2 aDyn; attribute vec3 aGobo;
      uniform float uSpread;
      varying float vT; varying vec3 vN; varying vec3 vV; varying float vD; varying vec3 vAxis;
      varying vec3 vCol; varying float vI; varying float vAng; varying vec3 vW; varying vec3 vGobo; varying float vTau;
      void main() {
        if (aDyn.y * aGeom.w < 0.004) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
        float t = -position.y, len = aDyn.x;
        float slope = (aGeom.y * uSpread - aGeom.x) / aGeom.z;
        float r = aGeom.x + slope * t * len;
        vec4 w = modelMatrix * instanceMatrix * vec4(position.x * r, position.y * len, position.z * r, 1.0);
        vec4 mv = viewMatrix * w;
        mat3 nm = mat3(viewMatrix) * mat3(modelMatrix) * mat3(instanceMatrix);
        vT = t;
        vTau = 0.018 * t * len;                                       // \u5149\u5B78\u6DF1\u5EA6\uFF1A\u9727\u7684\u6D88\u5149\u4FC2\u6578 \xD7 \u96E2\u71C8\u53E3\u7684\u516C\u5C3A\u6578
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
      varying vec3 vCol; varying float vI; varying float vAng; varying vec3 vW; varying vec3 vGobo; varying float vTau;
      uniform float uTime, uTier, uSpread, uGobo, uSpin, uPrism, uFloorY, uHdr;
      ${ai}
      ${hl}
      float h21(vec2 p) { p = fract(p * vec2(0.1031, 0.1137)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 91.7); }
      float vn(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
      }
      void main() {
        vec3 V = normalize(vV), A = normalize(vAxis);
        float c = dot(A, V);
        float ndv = max(dot(normalize(vN), V), 1e-4);
        // \u96D9\u5C64\u8F2A\u5ED3\uFF1A\u7A84\u5149\u675F\uFF08uSpread < 0.65\uFF0C\u5982 Sharpy \u5243\u5200\u5149\uFF09\u6536\u7DCA\u5916\u6688\u4E26\u62C9\u9AD8\u767D\u71B1\u6838\u5FC3\u92B3\u5229\u5EA6
        float razorK = 1.0 - smoothstep(0.36, 0.68, uSpread);
        // \u5916\u6688\u5F80\u908A\u7DE3\u7DE9\u7DE9\u5316\u958B\u3001\u6838\u5FC3\u6536\u7D30\uFF1A\u4E09\u56DB\u675F\u4EA4\u932F\u6642\u758A\u8D77\u4F86\u4ECD\u662F\u7A7A\u6C23\u611F\u7684\u8584\u5149\uFF0C\u4E0D\u6703\u8B8A\u6210\u5BE6\u5FC3\u767D\u68CD
        float sheath = pow(ndv, mix(1.8, 2.15, razorK));
        float core = pow(ndv, mix(6.2, 8.0, razorK));
        float profile = sheath * mix(0.46, 0.28, razorK) + core * mix(0.94, 1.36, razorK);
        // \u71C8\u53E3\u51FA\u5149\u71B1\u9EDE\uFF08throat\uFF09\uFF0B\u5149\u675F\u64F4\u6563\u8870\u6E1B\uFF0BBeer-Lambert \u9727\u6C23\u6D88\u5149\uFF0B\u67D4\u5207\u5730\u677F
        // \u9060\u7AEF\u8B8A\u6697\u4E3B\u8981\u4EA4\u7D66\u6D88\u5149\uFF08\u8DDF\u5BE6\u969B\u516C\u5C3A\u6578\u6709\u95DC\uFF09\uFF0C\u64F4\u6563\u9805\u653E\u8F15\uFF0C\u534A\u7A7A\u4E2D\u7684\u5149\u67F1\u624D\u4E0D\u6703\u88AB\u6263\u5169\u6B21
        float throat = 1.1 + 1.25 * exp(-vT * 14.0);
        float fall = (1.0 - smoothstep(0.76, 1.0, vT)) * smoothstep(0.0, 0.014, vT) * throat * exp(-vTau) / (1.0 + vT * vT * 0.6);
        float ground = smoothstep(uFloorY - 0.15, uFloorY + 1.4, vW.y);
        // \u8584\u9727\u9AD8\u5EA6\uFF1A\u821E\u53F0\u5230\u6841\u67B6\u4E00\u5E36\u8F03\u6FC3\uFF0C\u8D8A\u5F80\u5C4B\u9802\u8D8A\u6DE1
        float air = mix(1.06, 0.72, smoothstep(10.0, 42.0, vW.y - uFloorY));
        float a = vI * profile * fall * ground * air * hazePhase(c) * axialFade(c) * mix(0.45, 1.0, fogK(vD)) * smoothstep(0.4, 2.8, vD);
        if (a < 0.004) discard;
        if (uTier > 0.5) {
          float dir = vGobo.z < 0.0 ? -1.0 : 1.0;
          float bars = smoothstep(0.16, 0.82, 0.5 + 0.5 * cos(vAng * vGobo.x + vGobo.z + uSpin * dir));
          a *= mix(1.0, 0.22 + 1.12 * bars, uGobo * vGobo.y * smoothstep(0.03, 0.18, vT));
          // Claypaky Sharpy / MegaPointe 6-8 \u9762\u65CB\u8F49\u7A1C\u93E1\u5206\u5149\uFF1A\u9AD8\u6F6E\u8207\u7368\u594F\u6642\u5C07\u55AE\u675F\u5149\u5206\u88C2\u6210\u65CB\u8F49\u661F\u8292\u591A\u9053\u7D30\u675F
          if (uPrism > 0.01 && vGobo.y > 0.1) {
            float facets = vGobo.x < 4.5 ? 6.0 : 8.0;
            float pWave = 0.5 + 0.5 * cos(vAng * facets + vGobo.z * 1.3 + uSpin * 1.65 * dir + vT * 2.2);
            float pRay = pWave * pWave * pWave * pWave;
            a *= mix(1.0, 0.24 + 1.62 * pRay, uPrism * vGobo.y * smoothstep(0.05, 0.24, vT));
          }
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
        // \u53EA\u6709\u5916\u6688\u7684\u5730\u65B9\u589E\u76CA\u518D\u4F4E\u4E00\u9EDE\uFF08\u5F88\u591A\u675F\u91CD\u758A\u7684\u5C31\u662F\u5916\u6688\uFF09\uFF0C\u6838\u5FC3\u548C\u71C8\u53E3\u5589\u90E8\u7DAD\u6301\u539F\u672C\u7684\u529B\u9053
        float hotK = clamp(core + exp(-vT * 14.0), 0.0, 1.0);
        float gain = mix(min(a * mix(0.84, 1.0, hotK), 0.66), min(a * mix(0.5, 0.66, hotK), 1.46), uHdr);
        vec3 col = beamColor(vCol, pow(ndv, 1.35), uHdr);
        gl_FragColor = vec4(col * gain, gain);
        #include <colorspace_fragment>
      }`}),w=new Qe(h,S,Math.max(1,l));w.count=l,w.frustumCulled=!1,w.raycast=uh,l>0&&i.add(w);let b=new ln(.18,.24,.52,8);b.translate(0,.24,0);let M=new Me({color:"#151923",metalness:.78,roughness:.32}),x=new Qe(b,M,Math.max(1,c));x.count=c,x.frustumCulled=!1,x.raycast=uh,c>0&&i.add(x);let y=new Be(1,1),_=new Float32Array(Math.max(1,c)*3),I=new Float32Array(Math.max(1,c)*4),A=new nn(_,3),P=new nn(I,4);y.setAttribute("aCol",A),y.setAttribute("aDir",P);let O=new Le({uniforms:{...t,...u},...Ti,vertexShader:`
      attribute vec3 aCol; attribute vec4 aDir;
      varying vec2 vP; varying vec3 vCol; varying float vI; varying float vFlare; varying float vD;
      void main() {
        float I = min(1.6, aDir.w);
        if (I < 0.01) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
        vec4 c = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float size = length(instanceMatrix[0].xyz);
        float align = max(0.0, dot(normalize(aDir.xyz + vec3(0.0, -1e-5, 0.0)), normalize(cameraPosition - c.xyz)));
        float a2 = align * align, a4 = a2 * a2;
        vFlare = a4 * a4 * I;
        vI = I * (0.38 + 0.62 * align);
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
      ${ai}
      void main() {
        float r = length(vP), core = 1.0 - smoothstep(0.24, 0.4, r), halo = exp(-r * r * 5.2);
        float edge = 1.0 - smoothstep(0.72, 1.0, r / (1.0 + 5.2 * vFlare));
        float a = (core * 1.15 + halo * 0.55) * vI + exp(-r * 1.35) * vFlare * 0.95;
        if (uTier > 0.5 && vFlare > 0.01) {
          float ang = atan(vP.y, vP.x + 1e-6);
          float ray = pow(max(abs(cos(ang * 3.0)), 1e-4), 44.0) * exp(-r * 0.95);
          float streak = exp(-abs(vP.y) * 8.5) * exp(-abs(vP.x) * 0.62);
          a += (ray * 0.72 + streak * 0.75) * vFlare;
        }
        a *= edge * mix(0.55, 1.0, fogK(vD));
        float gain = mix(min(1.0, a), min(3.4, a * 1.65), uHdr);
        vec3 col = mix(vCol * 1.25, vec3(1.15), clamp(core * 0.68 + vFlare * exp(-r * 1.9), 0.0, 0.94));
        gl_FragColor = vec4(col * gain, min(1.0, gain));
        #include <colorspace_fragment>
      }`}),B=new Qe(y,O,Math.max(1,c));B.count=c,B.renderOrder=3,B.frustumCulled=!1,B.raycast=uh,c>0&&i.add(B);let D=new Be(2,2),$=new Float32Array(ml*4),H=new Float32Array(ml*3),q=new nn($,4),mt=new nn(H,3);D.setAttribute("aCol",q),D.setAttribute("aGobo",mt);let st=new Le({uniforms:{...t,...u},...Ti,side:qe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`
      attribute vec4 aCol; attribute vec3 aGobo;
      varying vec2 vP; varying vec4 vCol; varying vec3 vGobo; varying float vD;
      void main() {
        vP = uv * 2.0 - 1.0; vCol = aCol; vGobo = aGobo;
        vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        vD = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec2 vP; varying vec4 vCol; varying vec3 vGobo; varying float vD;
      uniform float uTier, uGobo, uSpin, uPrism, uHdr;
      ${ai}
      ${hl}
      void main() {
        float r = length(vP);
        if (r > 1.0) discard;
        float body = 1.0 - smoothstep(0.45, 1.0, r), core = exp(-r * r * 3.8);
        float a = vCol.a * (body * 0.72 + core * 0.65);
        if (uTier > 1.5) {
          float dir = vGobo.z < 0.0 ? -1.0 : 1.0;
          float ang = atan(vP.y, vP.x + 1e-6);
          float bars = smoothstep(0.16, 0.82, 0.5 + 0.5 * cos(ang * vGobo.x + vGobo.z + uSpin * dir));
          a *= mix(1.0, 0.22 + 1.12 * bars, uGobo * vGobo.y * smoothstep(0.06, 0.32, r));
          if (uPrism > 0.01 && vGobo.y > 0.1) {
            float facets = vGobo.x < 4.5 ? 6.0 : 8.0;
            float pw = 0.5 + 0.5 * cos(ang * facets + vGobo.z * 1.3 + uSpin * 1.65 * dir);
            a *= mix(1.0, 0.28 + 1.55 * pw * pw * pw * pw, uPrism * vGobo.y * smoothstep(0.12, 0.42, r));
          }
        }
        a *= mix(0.45, 1.0, fogK(vD));
        float gain = mix(min(0.85, a), min(1.8, a * 1.15), uHdr);
        vec3 col = beamColor(vCol.rgb, core, uHdr);
        gl_FragColor = vec4(col * gain, min(1.0, gain));
        #include <colorspace_fragment>
      }`}),z=new Qe(D,st,ml);z.count=0,z.visible=!1,z.frustumCulled=!1,z.raycast=uh,i.add(z);let L=new X,ut=new X,gt=new De,nt=new An,Q=new An,tt=new X(1,1,1),At=new X(0,-1,0),ot=new X,Gt=new X,re=new X,Vt=new X,Ut=new X(0,1,0);function oe(){let T=Math.sqrt(n);a.forEach((V,ct)=>{let ht=o[V],Et=$b[ht.userData.kind]*T;L.copy(ht.position),(ht.userData.kind==="truss"||ht.userData.kind==="pod")&&(L.y-=.26),B.setMatrixAt(ct,gt.compose(L,Q,ut.set(Et,Et,Et)))}),B.instanceMatrix.needsUpdate=!0}let Lt=new Zt("#02b4f5"),Wt=new Zt("#ff2e7e"),qt=Lt.clone(),te=Wt.clone(),Yt=gl.clone(),me="",Qt=!0,Kt="",le={};function ae(T){let V=new Zt(T);return V.getHSL(le),le.s>.3&&le.l<.93?V.setHSL(le.h,Math.min(1,le.s*1.25),fg(le.l,.42,.54)):V}function K(T){let V=(T&&T.length?T:["#02b4f5"]).map(ae),ct=Et=>Et.getHSL(le).s>.3&&le.l>.12&&le.l<.93;Lt=V.find(ct)||V[0];let ht=V.find(Et=>ct(Et)&&Math.abs(Et.r-Lt.r)+Math.abs(Et.g-Lt.g)+Math.abs(Et.b-Lt.b)>.24);ht?Wt=ht:(Lt.getHSL(le),Wt=new Zt().setHSL((le.h+.09)%1,.95,.56)),Kt||(qt.copy(Lt),te.copy(Wt),Yt.copy(gl),Qt=!0)}function be(T,V){let ct=T?`${T}|${V||""}`:"";ct!==Kt&&(Kt=ct,T?(qt.copy(ae(T)),te.copy(V?ae(V):gl),Yt.copy(V?new Zt(V):gl)):(qt.copy(Lt),te.copy(Wt),Yt.copy(gl)),Qt=!0)}function xe(T){if(!(!Qt&&T===me)){me=T,Qt=!1;for(let V=0;V<l;V++){let{kind:ct,i:ht,x:Et,lensIdx:Ot}=o[V].userData,xt=qt;ct==="follow"?xt=Jb:ct==="back"?xt=ht%2&&T!=="primary"?Yt:qt:T==="whiteAccent"?xt=ct==="mh"||ct==="pod"&&ht%2===1||ct==="truss"&&ht%4===1?Yt:qt:T==="splitLR"?xt=Et<0?qt:te:T==="dual"&&(xt=ct==="mh"||ct==="boom"||ct==="pod"?te:qt),f.set([xt.r,xt.g,xt.b],V*3),Ot>=0&&_.set([xt.r,xt.g,xt.b],Ot*3)}m.needsUpdate=A.needsUpdate=!0}}function pe(T,V,ct,ht,Et,Ot){let{kind:xt,i:St,x:zt,side:W,ph:Tt}=V.userData,C=r?0:Math.sin(Et.swing*Math.PI*.5+Tt)*.045;if(xt==="truss"||xt==="pod"){let ft=xt==="pod",at=0,vt=ft?.28:.16;if(ct==="apex"){T.set(-zt*.35,-.78,.52).normalize();return}ct==="curtain"||ct==="standby"?(at=ft?zt*.12:0,vt=ft?.24:.16):ct==="razor"?(at=W*(St%3===0?.76:.34),vt=ft?.42:St%2?.52:.24):ct==="lattice"?(at=W*(ft?1.08:1.26)+zt*.12,vt=(ft?.62:.56)+.08*Math.sin(ht*1.1+Tt)):ct==="xcross"?(at=W*(ft?.92:1.18),vt=ft?.56:.52):ct==="chase"?(at=W*.55,vt=St%2?.66:.24):ct==="fanout"?(at=zt*(ft?1.05:.88),vt=(ft?.88:.8)+.12*Math.sin(ht*1.3+Tt)):ct==="wave"?(at=.4*Math.sin(ht*.85+zt*2.2),vt=.56+.38*Math.sin(ht+zt*2.4+(ft?1.2:0))):(at=.85*Math.sin(ht*1.9+Tt),vt=.58+.42*Math.sin(ht*1.15+Tt*.85)),at+=C,T.set(Math.sin(at)*Math.sin(vt),-Math.cos(vt),Math.cos(at)*Math.sin(vt));return}if(xt==="boom"){let ft=Math.floor(St/2),at=.04-ft*.1,vt=.12;if(ct==="razor")at=ft%2?.14:-.18,vt=.28;else if(ct==="lattice")at=-.22+ft*.18,vt=.68+.22*Math.sin(ht*1.15+ft);else if(ct==="xcross")at=ft%2?.32:-.18;else if(ct==="chase")at=-.22+ft*.24;else if(ct==="fanout")at=.18+ft*.11,vt=.95;else if(ct==="wave")at=.16*Math.sin(ht+ft*1.1);else if(ct==="apex"){T.subVectors(Ot,V.position).normalize();return}else ct==="ballyhoo"&&(at=.32*Math.sin(ht*1.7+Tt),vt=.38+.42*Math.sin(ht*1.2+ft));T.set(-W,at+C,vt).normalize();return}let U=xt==="back",j=xt==="up",J=0,N=U?.48:j?.28:.26;if(ct==="apex"){let ft=Gt.set(Ot.x,Ot.y+(xt==="mh"?9:6),Math.max(Ot.z+8,V.position.z+4));T.subVectors(ft,V.position).normalize();return}ct==="curtain"||ct==="standby"?J=U?zt*.22:j?zt*.08:zt*.12:ct==="razor"?(J=(St%3===0?0:W*(U?.34:.46))+zt*.08,N+=St%2?.14:.05):ct==="lattice"?(J=W*(U?.52:.66)+zt*.14,N+=.18+.08*Math.sin(ht*1.2+Tt)):ct==="xcross"?(J=W*(U?.38:.54),N+=.1):ct==="chase"?(J=W*(U?.22:.34)+zt*.14,N+=.14):ct==="fanout"?(J=zt*(U?.68:.86),N+=(U?.24:.44)+.08*Math.sin(ht*1.3+Tt)):ct==="wave"?(J=.3*Math.sin(ht+zt*2.8),N+=.16+.16*Math.sin(ht*.75+zt)):(J=W*(.24+.46*(.5+.5*Math.sin(ht*1.65+Math.floor(St/2)*.7)))+zt*.2,N+=.28+.32*Math.sin(ht*1.15+Tt)),J+=C,T.set(Math.sin(J),Math.cos(J)*Math.cos(N),Math.sin(N)).normalize()}let Dt=0;function wt(T,V,ct,ht){for(let Et of ht){let Ot=(T.y-Et.y)/-V.y,xt=T.x+V.x*Ot,St=T.z+V.z*Ot;if(Ot>0&&xt>Et.x0&&xt<Et.x1&&St>Et.z0&&St<Et.z1)return Dt=Et.y,Ot}return Dt=ct,(T.y-ct)/-V.y}function Nt(T,V,ct,ht,Et,Ot,xt,St,zt,W=!1){let Tt=Math.min(4.2,1/Math.max(.24,Math.abs(Et.y)));re.set(Et.x,0,Et.z),re.lengthSq()<1e-4&&re.set(1,0,0),re.normalize(),Vt.crossVectors(Ut,re),gt.makeBasis(re.multiplyScalar(Ot*Tt),Vt.multiplyScalar(Ot),Ut),gt.setPosition(V,ct+(W?-.18-T*.002:.035+T*.0012),ht),z.setMatrixAt(T,gt),$.set([f[xt],f[xt+1],f[xt+2],St],T*4),H.set([v[zt],v[zt+1],v[zt+2]],T*3)}function Jt(T,{light:V,dt:ct=.016,floorY:ht=0,decks:Et=[],apex:Ot,follow:xt,roofY:St=null,roofBounds:zt=null}){u.uSpread.value=V.beamSpread,u.uGobo.value=V.goboDepth,u.uSpin.value=V.spinPhase,u.uPrism.value=V.prism||0,u.uFloorY.value=ht,be(V.c1||null,V.c2||null),xe(V.colorMode);let W=V.preset==="ballyhoo"||V.preset==="razor"||V.preset==="lattice",Tt=r?1:1-Math.exp(-ct/(W?.1:.26)),C=T.hit||0,U=Math.floor(T.swing*(V.preset==="ballyhoo"?2:1)),j=V.phaser||0,J=V.preset==="ballyhoo"?.85:.5,N=V.sparse>0?.3:.44,ft=s>=2?18:s>=1?8:0,at=St&&s>=1?s>=2?14:6:0,vt=0,Ct=0,Rt=0;for(let Z=0;Z<l;Z++){let dt=o[Z],{kind:rt,i:G,x:it,lensIdx:_t}=dt.userData,Ft=Rd[rt]*n,Y=V[rt]!=null?V[rt]:V.truss,ee=Ft,Ht=Y*(rt==="follow"||rt==="back"?.88+C*.18:.78+C*.55);if(V.sparse>0&&(rt==="mh"||rt==="up"||rt==="truss"||rt==="pod")){let kt=((U>>1)+G)%3,Xt=Math.abs(it),ne=((T.swing*J-Xt*1.1)%1+1)%1,he=ne<N?Math.sin(ne/N*Math.PI):0,de=kt===0?1.15+.35*he*j:1-V.sparse*(.94-.38*he*j);Ht*=de}else if(j>.05&&(rt==="mh"||rt==="up"||rt==="truss"||rt==="pod"||rt==="boom")){let kt=Math.abs(it),Xt=((T.swing*J-kt*1.15)%1+1)%1,ne=Xt<N?Math.sin(Xt/N*Math.PI):0,he=1-j*.56+j*.96*ne;if(V.chase){let de=(U+(rt==="boom"?G>>1:G)&1)===0;he*=V.preset==="chase"?de?1.2:.14:de?1.1:.62}Ht*=he}else if(V.chase&&(rt==="mh"||rt==="up"||rt==="truss"||rt==="pod"||rt==="boom")){let kt=(U+(rt==="boom"?G>>1:G)&1)===0;Ht*=V.preset==="chase"?kt?1.25:.08:kt?1.12:.52}rt==="follow"?(xt(dt,T,Gt),dt.dir.subVectors(Gt,dt.position),ee=dt.dir.length()*1.12,dt.dir.normalize()):(pe(ot,dt,V.preset,V.sweep,T,Ot),dt.dir.lerp(ot,Tt),dt.dir.lengthSq()<1e-6&&dt.dir.copy(ot),dt.dir.normalize());let $t=dt.dir;if($t.y<-.08&&Ht>.004){let kt=wt(dt.position,$t,ht,Et);if(rt!=="follow"&&(ee=Math.min(Ft*1.55,kt*1.24)),Ct<ft&&vt<ml&&kt<Ft*1.55&&!(dt.userData.n>ft&&G%2)){let Xt=lr[rt][0]+(lr[rt][1]*n*V.beamSpread-lr[rt][0])*kt/Ft,ne=Ht*Pd[rt]*1.35*(.38+.62*-$t.y)/(.55+.38*Xt/2);Nt(vt,dt.position.x+$t.x*kt,Dt,dt.position.z+$t.z*kt,$t,Xt,Z*3,ne,Z*3,!1),vt++,Ct++}}else if(St&&$t.y>.18&&Ht>.08&&(rt==="mh"||rt==="up"||rt==="back")){let kt=St(dt.position.x,dt.position.z),Xt=(kt-dt.position.y)/$t.y;if(Xt>4&&Xt<Ft*2.4){let ne=dt.position.x+$t.x*Xt,he=dt.position.z+$t.z*Xt;if(kt=St(ne,he),Xt=(kt-dt.position.y)/$t.y,ne=dt.position.x+$t.x*Xt,he=dt.position.z+$t.z*Xt,(!zt||(zt.r?Math.hypot(ne-(zt.cx||0),he-(zt.cz||0))<zt.r:Math.abs(ne)<zt.x&&Math.abs(he)<zt.z))&&Xt>4&&Xt<Ft*2.4&&(ee=Math.min(ee,Xt*1.06),Rt<at&&vt<ml&&(G%2===0||s>=2))){let fe=Math.min(6.5*n,Math.max(1.2,(lr[rt][0]+(lr[rt][1]*n*V.beamSpread-lr[rt][0])*Xt/Ft)*1.35)),jt=Ht*Pd[rt]*.68*(.3+.7*$t.y)*Math.max(.2,1-Xt/(Ft*2.6));Nt(vt,ne,kt,he,$t,fe,Z*3,jt,Z*3,!0),vt++,Rt++}}}nt.setFromUnitVectors(At,$t),w.setMatrixAt(Z,gt.compose(dt.position,nt,tt)),p[Z*2]=ee,p[Z*2+1]=Ht,_t>=0&&(I.set([$t.x,$t.y,$t.z,Ht],_t*4),x.setMatrixAt(_t,gt.compose(dt.position,nt,tt)))}w.instanceMatrix.needsUpdate=g.needsUpdate=P.needsUpdate=!0,c>0&&(x.instanceMatrix.needsUpdate=!0),z.count=vt,z.visible=vt>0,vt&&(z.instanceMatrix.needsUpdate=q.needsUpdate=mt.needsUpdate=!0)}function F(T){s=fg(T,0,2),u.uTier.value=s,s||(z.visible=!1)}return{beams:o,beamMesh:w,headMesh:x,lensMesh:B,poolMesh:z,placeLenses:oe,setColors:K,setTier:F,update:Jt,state:()=>({beams:l,pools:z.visible?z.count:0,tier:s})}}var hh=()=>{},jb=`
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
  }`,Qb=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uC1, uC2; uniform float uTime, uWater, uHit, uHdr, uReduce;
  ${ai}
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
  }
  void main() {
    if (uWater <= 0.01) discard;
    float t = uReduce > 0.5 ? 0.0 : uTime;
    float x = abs(vUv.x - 0.5) * 2.0;
    float h = vUv.y;
    float maxH = 0.25 + 0.75 * uWater;
    float width = mix(0.24, 0.72, h) * (0.85 + 0.25 * uWater);
    float core = smoothstep(width, width * 0.18, x);
    float topFade = smoothstep(maxH, maxH * 0.55, h);
    float botFade = smoothstep(0.0, 0.08, h);
    float spray = noise(vec2(vUv.x * 10.0, h * 9.0 - t * 7.5)) * 0.65 + noise(vec2(vUv.x * 22.0, h * 18.0 - t * 12.0)) * 0.35;
    float a = core * topFade * botFade * (0.35 + 0.65 * spray) * uWater * 0.85 * mix(0.45, 1.0, fogK(vD));
    vec3 col = mix(mix(uC1, vec3(0.72, 0.92, 1.0), 0.55), vec3(1.15), smoothstep(0.45, 0.95, spray) * 0.72 + uHit * 0.22);
    float hdr = mix(1.0, 1.65, uHdr);
    gl_FragColor = vec4(col * hdr, a);
    #include <colorspace_fragment>
  }`,tS=`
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
  }`,eS=`
  varying float vT; varying float vD; varying float vAlt; varying float vCore;
  uniform vec3 uC1, uC2, uLaserCol; uniform float uI, uTime, uHdr, uLaserMix, uReduce;
  ${ai}
  void main() {
    // \u771F\u5BE6\u540C\u8ABF\u96F7\u5C04\uFF1A\u6975\u92B3\u5229\u767D\u71B1\u82AF\uFF0B\u9AD8\u98FD\u548C\u96FB\u5149\u8272\u908A\u7DE3\uFF1B\u652F\u63F4\u55AE\u66F2\u8173\u672C\u7368\u7ACB\u6307\u5B9A\u96F7\u5C04\u8272\uFF08\u5982\u7329\u7D05\u821E\u53F0\u4E0A\u7684\u51B0\u767D\u5E7E\u4F55\u96F7\u5C04\u7DB2\uFF09
    vec3 defCol = mix(uC1 * 1.35, mix(uC2 * 1.35, vec3(0.3, 0.92, 1.0), 0.35), vAlt);
    vec3 scriptCol = mix(uLaserCol * 1.35, vec3(1.12, 1.16, 1.22), vAlt * 0.38);
    vec3 base = mix(defCol, scriptCol, uLaserMix);
    float core = pow(max(clamp(vCore, 0.0, 1.0), 1e-4), 2.2);
    vec3 col = mix(base, vec3(1.15, 1.18, 1.25), core * 0.65);
    float shimmer = uReduce > 0.5 ? 0.93 : (0.86 + 0.14 * sin(vT * 38.0 - uTime * 14.0 + vAlt * 6.28));
    float a = uI * (0.45 + 0.85 * core) * shimmer * pow(max(1e-4, 1.0 - vT), 1.05) * smoothstep(0.0, 0.015, vT) * mix(0.45, 1.0, fogK(vD));
    float gain = mix(min(0.95, a), min(3.2, a * 2.35), uHdr);
    gl_FragColor = vec4(col * gain, min(1.0, gain));
    #include <colorspace_fragment>
  }`,pg=`
  attribute float aAlt;
  varying vec2 vUv; varying float vD; varying float vAlt;
  void main() {
    vUv = uv;
    vAlt = aAlt;
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,nS=`
  varying vec2 vUv; varying float vD; varying float vAlt;
  uniform vec3 uC1, uC2, uLaserCol; uniform float uI, uTime, uHdr, uLaserMix, uReduce;
  ${ai}
  void main() {
    // \u6247\u5F62\u5E7E\u4F55\uFF08\u5E95\u908A\u7A84\u3001\u4E0A\u908A\u5C55\u958B\uFF09\uFF1AvUv.y = 0 \u5728\u767C\u5C04\u7AEF\uFF0C1 \u5728\u9060\u7AEF
    float t = uReduce > 0.5 ? 0.0 : uTime;
    float spread = mix(0.06, 1.0, vUv.y);
    float x = (vUv.x - 0.5) * 2.0;
    if (abs(x) > spread) discard;
    float nx = x / max(spread, 0.01);
    float edge = 1.0 - smoothstep(0.75, 1.0, abs(nx));
    // \u9AD8\u983B\u6383\u63CF\u96F7\u5C04\u5149\u7DDA\u7D0B\uFF08\u591A\u9053\u7D30\u5C04\u7DDA\u5728\u8584\u9727\u6247\u9762\u4E2D\u9583\u52D5\uFF09
    float r1 = 0.5 + 0.5 * sin(nx * 28.0 + t * (1.8 + vAlt) + vAlt * 4.0), r1_2 = r1 * r1;
    float rays = r1_2 * r1_2;
    float f1 = 0.5 + 0.5 * sin(nx * 74.0 - t * 3.6), f1_2 = f1 * f1;
    float fine = f1_2 * f1_2 * f1_2;
    float fall = smoothstep(0.0, 0.04, vUv.y) * pow(max(1e-4, 1.0 - vUv.y), 1.25);
    vec3 defCol = mix(uC1 * 1.3, mix(uC2, vec3(0.25, 0.95, 1.0), 0.4), vAlt * 0.5);
    vec3 base = mix(defCol, uLaserCol * 1.28, uLaserMix);
    vec3 col = mix(base, vec3(1.15), fine * 0.55);
    float a = uI * edge * fall * (0.09 + 0.28 * rays + 0.32 * fine) * mix(0.45, 1.0, fogK(vD));
    float gain = mix(min(0.65, a), min(1.9, a * 1.45), uHdr);
    gl_FragColor = vec4(col * gain, min(1.0, gain));
    #include <colorspace_fragment>
  }`,iS=`
  varying vec2 vUv; varying float vD; varying float vAlt;
  uniform vec3 uC1, uC2, uLaserCol; uniform float uI, uHdr, uLaserMix;
  ${ai}
  void main() {
    float r = length(vUv * 2.0 - 1.0);
    if (r > 1.0) discard;
    float core = exp(-r * r * 14.0), halo = exp(-r * r * 3.2);
    vec3 base = mix(mix(uC1 * 1.35, vec3(0.4, 0.95, 1.0), vAlt), uLaserCol * 1.35, uLaserMix);
    vec3 col = mix(base, vec3(1.3), core * 0.85);
    float a = uI * (core * 1.25 + halo * 0.45) * mix(0.5, 1.0, fogK(vD));
    float gain = mix(min(1.0, a), min(3.4, a * 2.4), uHdr);
    gl_FragColor = vec4(col * gain, min(1.0, gain));
    #include <colorspace_fragment>
  }`;function sS({venue:i,seats:t=[],front:e,zBack:n}){let s=i&&i.floor&&i.floor.w?i.floor.w/2:48,r=i&&i.floor&&i.floor.d?i.floor.d/2:Math.abs(n||90),o=Math.max(0,r-s),a=1/0,l=0,c=!1;for(let b=0;b<t.length;b++){let M=t[b];if(M.kind!=="floor")continue;c=!0,M.z<a&&(a=M.z);let x=Math.max(-o,Math.min(o,M.z)),y=Math.hypot(M.x,M.z-x);y>l&&(l=y)}c||(l=s*.84,a=e+5);let u=Math.min(s-1.5,Math.max(l+1.5,(l+s)/2)),h=Math.min(a-2.2,(e+a)/2),d=Math.max(0,-o-h),f=Math.sqrt(Math.max(1,u*u-d*d)),p=Math.asin(Math.min(.95,d/u)),v=[],m=(b,M,x,y,_,I)=>{for(let A=0;A<I;A++){let P=y+(_-y)*(A/I);v.push([b+Math.cos(P)*x,M+Math.sin(P)*x])}};for(let b=0;b<24;b++)v.push([-f+2*f*b/24,h]);p>.01&&m(0,-o,u,-p,0,10);for(let b=0;b<24;b++)v.push([u,-o+2*o*b/24]);m(0,o,u,0,Math.PI,48);for(let b=0;b<24;b++)v.push([-u,o-2*o*b/24]);p>.01&&m(0,-o,u,Math.PI,Math.PI+p,10);let g=[0];for(let b=0;b<v.length;b++){let M=v[b],x=v[(b+1)%v.length];g.push(g[b]+Math.hypot(x[0]-M[0],x[1]-M[1]))}let S=g[v.length]||1;function w(b){let M=(b%1+1)%1*S,x=0,y=v.length;for(;y-x>1;){let O=x+y>>1;g[O]<=M?x=O:y=O}let _=v[x],I=v[(x+1)%v.length],A=g[x+1]-g[x]||1,P=(M-g[x])/A;return{x:_[0]+(I[0]-_[0])*P,z:_[1]+(I[1]-_[1])*P,yaw:Math.atan2(I[0]-_[0],I[1]-_[1])}}return{rx:u,zFront:h,total:S,at:w}}function rS({venue:i,front:t,zBack:e}){let n=Math.min(48,i.floor.w*.42),s=Math.min(54,(e-t)*.42),r=t+s+8;return{rx:n,rz:s,cz:r,at(o){let a=o*Math.PI*2;return{x:Math.sin(a)*n,y:22+Math.sin(a*2)*1.8,z:r-Math.cos(a)*s}}}}function mg({scene:i,stage:t,U:e,st:n,mainScreen:s,cagePos:r,front:o,trussY:a,zBack:l,venue:c,seats:u=[],fxCfg:h={},roofY:d=null,roofBounds:f=null,mobile:p=!1,reduce:v=!1,silhouetteTex:m,glowTex:g}){let S=h||{},w=new en;i.add(w);let b=new on,M=null,x=0;if(S.splitScreen&&s){let{sc:Lt,pos:Wt}=s,qt=Lt.w/2+.15,te=new Me({color:"#0b101d",roughness:.42,metalness:.55,emissive:"#152544",emissiveIntensity:.5}),Yt=new Ce({color:"#5fd4ff",transparent:!0,opacity:.8,blending:Rn}),me=Qt=>{let Kt=new en,le=new se(new Re(qt,Lt.h+.2,.14),te);Kt.add(le);let ae=new se(new Be(.18,Lt.h),Yt);return ae.position.set(-Qt*(qt/2-.09),0,.09),Kt.add(ae),Kt.position.set(Wt.x+Qt*(qt/2),Wt.y,Wt.z+.12),t.add(Kt),{g:Kt,side:Qt,x0:Wt.x+Qt*(qt/2),travel:qt+1.4}};M={list:[me(-1),me(1)],seamMat:Yt,doorMat:te}}let y={uWater:{value:0}},_=null,I=!1,A=0,P=0;function O(){if(I||!S.water)return;I=!0;let Lt=new Le({uniforms:{...e,...y},transparent:!0,depthWrite:!1,blending:Rn,side:qe,vertexShader:jb,fragmentShader:Qb}),Wt=new Be(1,1);Wt.translate(0,.5,0);let qt=p?4:6;_=new Qe(Wt,Lt,qt);for(let te=0;te<qt;te++){let Yt=(te+.5)/qt-.5;b.position.set(Yt*(n.w*.78),n.h,o-.45),b.rotation.set(0,0,0),b.scale.set(2.8,12.5,1),b.updateMatrix(),_.setMatrixAt(te,b.matrix)}_.instanceMatrix.needsUpdate=!0,_.visible=!1,_.frustumCulled=!1,_.raycast=hh,w.add(_)}let B={uI:{value:0},uLaserCol:{value:new Zt("#dceeff")},uLaserMix:{value:0}},D=null,$=null,H=null,q=[],mt=!1;function st(){if(mt||!S.lasers)return;mt=!0;let Lt=p?16:24,Wt=new ln(.04,.22,140,6,1,!0);Wt.translate(0,-70,0);let qt=new Float32Array(Lt);for(let Qt=0;Qt<Lt;Qt++){let Kt=Qt/(Lt-1)*2-1;qt[Qt]=Qt%2?1:0,q.push({k:Kt,x:Kt*(n.w*.48),y:a-.15,z:r.z+1.5})}Wt.setAttribute("aAlt",new nn(qt,1));let te=new Le({uniforms:{...e,...B},...Ti,side:qe,vertexShader:tS,fragmentShader:eS});D=new Qe(Wt,te,Lt),D.visible=!1,D.frustumCulled=!1,D.raycast=hh,w.add(D);let Yt=new Be(110,125);Yt.translate(0,62.5,0),Yt.setAttribute("aAlt",new nn(new Float32Array([0,.5,1]),1));let me=new Le({uniforms:{...e,...B},...Ti,side:qe,vertexShader:pg,fragmentShader:nS});if($=new Qe(Yt,me,3),$.visible=!1,$.frustumCulled=!1,$.raycast=hh,w.add($),d){let Qt=new Be(2.6,2.6);Qt.rotateX(Math.PI/2),Qt.setAttribute("aAlt",new nn(qt.slice(),1));let Kt=new Le({uniforms:{...e,...B},...Ti,side:qe,vertexShader:pg,fragmentShader:iS});H=new Qe(Qt,Kt,Lt),H.visible=!1,H.frustumCulled=!1,H.raycast=hh,w.add(H)}}let z=null,L=!1,ut=!1,gt=0,nt=null,Q=null,tt=null,At=null,ot=S.roam||"";function Gt(){if(!(L||!ot)){if(L=!0,ot==="balloon"){z=new en,Q=new Me({color:"#dbeafe",emissive:"#38c6ff",emissiveIntensity:.7,roughness:.35,metalness:.15,transparent:!0,opacity:.92});let Lt=new se(new Ui(4.2,20,14),Q);Lt.position.y=6.2,z.add(Lt),nt=new Ki(new Ni({map:g,color:"#5fd4ff",transparent:!0,opacity:.5,blending:Rn,depthWrite:!1})),nt.scale.set(14,14,1),nt.position.y=6.2,z.add(nt);let Wt=new Ce({color:"#cbd5e1"});for(let[Yt,me]of[[-.85,-.85],[.85,-.85],[-.85,.85],[.85,.85]]){let Qt=new se(new ln(.03,.03,3.2,4),Wt);Qt.position.set(Yt,2.5,me),z.add(Qt)}let qt=new se(new Re(2.1,1.1,2.1),new Me({color:"#1e293b",emissive:"#1e3a5f",emissiveIntensity:.5,roughness:.5}));qt.position.y=.55,z.add(qt);let te=new Ki(new Ni({map:m,transparent:!0,depthWrite:!1}));te.scale.set(1.12,1.68,1),te.position.set(0,1.48,0),z.add(te),z.visible=!1,i.add(z)}else if(ot==="cart"){tt=sS({venue:c,seats:u,front:o,zBack:l}),z=new en,Q=new Me({color:"#172033",emissive:"#38c6ff",emissiveIntensity:.55,roughness:.4,metalness:.5});let Lt=new se(new Re(2.2,1.4,3.4),Q);Lt.position.y=.7,z.add(Lt);let Wt=new se(new Re(2.35,.16,3.55),new Ce({color:"#7dd3fc"}));Wt.position.y=1.42,z.add(Wt),nt=new Ki(new Ni({map:g,color:"#5fd4ff",transparent:!0,opacity:.45,blending:Rn,depthWrite:!1})),nt.scale.set(8,8,1),nt.position.y=2.4,z.add(nt);let qt=new Ki(new Ni({map:m,transparent:!0,depthWrite:!1}));qt.scale.set(1.12,1.68,1),qt.position.set(0,2.25,0),z.add(qt),z.visible=!1,i.add(z)}}}function re(Lt){if(z){if(ot==="balloon"){At=At||rS({venue:c,front:o,zBack:l});let Wt=At.at(Lt);z.position.set(Wt.x,Wt.y,Wt.z)}else if(ot==="cart"&&tt){let Wt=tt.at(Lt);z.position.set(Wt.x,.05,Wt.z),z.rotation.y=Wt.yaw}}}function Vt(Lt){return ot?(ut=!!Lt,ut&&(Gt(),re(gt)),ut):!1}function Ut(Lt,Wt,qt,te,Yt=1,me=null){if(M){x+=((Wt?1:0)-x)*Math.min(1,Lt*(v?40:1.8));let le=x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;M.list.forEach(ae=>{ae.g.position.x=ae.x0+ae.side*ae.travel*le,ae.g.visible=x<.995}),M.seamMat.color.copy(e.uC1.value),M.seamMat.opacity=(1-le)*(.45+.45*(1-te))}let Qt=Wt||te<.98;if(S.water&&(Qt||A>.02)){O(),Qt&&e.uFireK.value>.1&&(P=Math.max(P,2.4)),P>0&&(P=Math.max(0,P-Lt));let Kt=Qt&&qt?Math.max(e.uFireK.value,P>0?Math.min(1,P*.8):0,qt.raise>.65?(qt.raise-.55)*1.6:0):0;A+=(Kt-A)*Math.min(1,Lt*(Kt>A?7:2.6)),y.uWater.value=A,_&&(_.visible=A>.02)}if(S.lasers&&(Qt||mt)){Qt&&st();let Kt=Qt&&qt,le=qt&&qt.t||0,ae=qt&&qt.hit||0,K=qt&&qt.raise||0,be=e.uFireK.value,xe=Kt?En.clamp(.24+ae*.36+K*.36+be*.45,0,1)*Yt:0;if(D){let pe=xe>.04;if(D.visible=pe,$&&($.visible=pe),H&&(H.visible=pe),B.uI.value=xe,me&&me.laserCol?(B.uLaserCol.value.set(me.laserCol),B.uLaserMix.value=1):B.uLaserMix.value=0,pe){let Dt=!!(me&&me.preset==="lattice");b.scale.set(1,1,1);for(let wt=0;wt<q.length;wt++){let Nt=q[wt],Jt=v?0:Math.sin(le*(Dt?1.15:.95)+Nt.k*2.2)*(Dt?.16:.32),F=wt%2?1:-1,T=Dt?-Math.PI*.61-wt%3*.085-Math.cos((v?0:le*.7)+wt)*.06:-Math.PI*.68-Math.cos((v?0:le*.58)+Math.abs(Nt.k)*1.6)*.16,V=Dt?F*(.72+Math.abs(Nt.k)*.34)+Jt:Nt.k*.58+Jt,ct=Dt?F*.52+Nt.k*.18:Nt.k*.4;if(b.position.set(Nt.x,Nt.y,Nt.z),b.rotation.set(T,V,ct),b.updateMatrix(),D.setMatrixAt(wt,b.matrix),H&&d){let ht=-b.matrix.elements[4],Et=-b.matrix.elements[5],Ot=-b.matrix.elements[6],xt=!1;if(Et>.08){let St=d(Nt.x,Nt.z+35),zt=Math.min(130,Math.max(10,(St-Nt.y)/Et)),W=Nt.x+ht*zt,Tt=Nt.z+Ot*zt;St=d(W,Tt),zt=Math.min(130,Math.max(10,(St-Nt.y)/Et)),W=Nt.x+ht*zt,Tt=Nt.z+Ot*zt,(!f||(f.r?Math.hypot(W-(f.cx||0),Tt-(f.cz||0))<f.r:Math.abs(W)<f.x&&Math.abs(Tt)<f.z))&&(b.position.set(W,d(W,Tt)-.25,Tt),b.rotation.set(0,0,0),b.scale.setScalar(1+ae*.5),b.updateMatrix(),H.setMatrixAt(wt,b.matrix),xt=!0)}xt||(b.position.set(0,-999,0),b.scale.setScalar(0),b.updateMatrix(),H.setMatrixAt(wt,b.matrix)),b.scale.set(1,1,1)}}if(D.instanceMatrix.needsUpdate=!0,H&&(H.instanceMatrix.needsUpdate=!0),$){let wt=v?0:le;for(let Nt=0;Nt<3;Nt++){let Jt=Nt-1;b.position.set(Jt*(n.w*.22),a-.3,r.z+1.8),b.rotation.set(Math.PI*.41+Math.sin(wt*.52+Nt*2.1)*.09,Jt*.24+Math.cos(wt*.38+Nt)*.14,Math.sin(wt*.45+Nt*1.7)*.18),b.scale.set(1,1,1),b.updateMatrix(),$.setMatrixAt(Nt,b.matrix)}$.instanceMatrix.needsUpdate=!0}}}}if(ot&&(ut||L)){let Kt=ut&&Qt;if(Kt&&Gt(),z&&(z.visible=Kt,Kt)){v||(gt=(gt+Lt/46)%1),re(gt);let le=e.uC1.value;Q&&Q.emissive.copy(le),nt&&nt.material.color.copy(le)}}}function oe(){S.water&&O(),S.lasers&&st()}return{update:Ut,setRoam:Vt,prewarm:oe,triggerWater(){S.water&&(O(),P=2.4)},isRoam:()=>ut&&!!ot,roamKind:()=>ot,state:()=>({doors:M?+x.toFixed(2):null,water:S.water?+A.toFixed(2):null,lasers:D&&D.visible?q.length:0,roam:ut&&ot?ot:null})}}var oS=`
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
  }`,aS=`
  uniform vec3 uStageCol; uniform float uFireK, uWarmHeat, uHdr;
  varying float vAlpha; varying float vD;
  ${ai}
  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    if (r > 1.0) discard;
    float g = exp(-r * r * 3.8);
    vec3 col = mix(mix(uStageCol, vec3(0.84, 0.95, 1.0), 0.45), vec3(1.0, 0.72, 0.35), uWarmHeat * 0.65);
    col = mix(col, vec3(1.0, 0.55, 0.22), uFireK * 0.65);
    float gain = mix(1.0, 1.6, uHdr);
    gl_FragColor = vec4(col * gain, g * vAlpha * fogK(vD));
    #include <colorspace_fragment>
  }`,gg=`
  varying vec2 vUv; varying float vD;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,lS=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uStageCol, uC2; uniform float uTime, uHit, uRaise, uFireK, uHouse, uLayer, uWarmHeat, uBlackout, uHdr;
  ${ai}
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
    vec3 col = mix(uStageCol, mix(uStageCol, uC2, 0.38), smoothstep(0.2, 0.8, vUv.x));
    col = mix(col, vec3(1.0, 0.68, 0.3), uWarmHeat * 0.55);
    col = mix(col, vec3(1.0, 0.46, 0.16), uFireK * 0.72);
    float a = edge * wisps * (0.16 + uHit * 0.09 + uRaise * 0.09 + uWarmHeat * 0.1 + uFireK * 0.16) * (1.0 - uHouse * 0.88) * (1.0 - uBlackout * 0.85);
    float gain = mix(1.0, 1.15, uHdr);
    gl_FragColor = vec4(col * gain, a * mix(0.45, 1.0, fogK(vD)));
    #include <colorspace_fragment>
  }`,cS=`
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
  }`,uS=`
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
  }`,hS=`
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
    vDir = pow(max(1e-4, dot(vec3(0.0, -0.25, 0.97), normalize(cameraPosition - w.xyz))), 1.5);
    mv.xy += position.xy * (aMode < 0.5 ? vec2(uSize * 2.15, uSize * 1.65) : vec2(uSize * 1.75, uSize * 0.72));
    gl_Position = projectionMatrix * mv;
  }`,fS=`
  varying vec2 vP; varying float vMode; varying float vD; varying float vDir;
  uniform vec3 uStageCol; uniform float uHouse, uThermal, uStrobe, uHdr;
  ${ai}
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
      float power = pow(max(uThermal, 1e-4), 1.5) * (0.14 + 0.86 * vDir);
      vec3 baseT = tungsten(uThermal);
      col = mix(baseT, vec3(1.0, 0.86, 0.56), bulb * uThermal * 0.65);
      a = bulb * min(1.15, power * 1.65 + uThermal * 0.22) + (halo * 0.48 + streak * 0.28 + wash * 0.24) * power;
      float hdrBoost = mix(1.0, 1.48, uHdr);
      a *= edge * (1.0 - uHouse) * mix(0.45, 1.0, fogK(vD));
      float gain = mix(min(1.0, a), min(2.15, a * hdrBoost), uHdr);
      gl_FragColor = vec4(col * gain, min(1.0, gain));
    } else {
      // JDC1 \u6DF7\u5408\u51B7\u767D\u983B\u9583\u689D\uFF1A\u8D85\u9AD8\u80FD\u6A6B\u5411\u9583\u5149\u7BA1\uFF0B\u96FB\u5149\u8272\u908A\u6688
      float by = vP.y * 8.5;
      float bar = exp(-by * by) * (1.0 - smoothstep(0.44, 0.58, abs(vP.x)));
      float halo = exp(-rr * 4.5);
      col = mix(mix(uStageCol, vec3(0.86, 0.94, 1.0), 0.55), vec3(1.15), bar);
      a = (bar * 1.35 + halo * 0.5) * uStrobe * (0.3 + 0.7 * vDir) * edge * (1.0 - uHouse) * mix(0.45, 1.0, fogK(vD));
      float gain = mix(min(1.0, a), min(3.6, a * 2.5), uHdr);
      gl_FragColor = vec4(col * gain, min(1.0, gain));
    }
    #include <colorspace_fragment>
  }`,dS=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uStageCol, uC2; uniform float uTime, uHit, uFireK, uHouse, uBack, uWarmHeat, uHdr;
  ${ai}
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
  }
  void main() {
    vec2 p = vec2(vUv.x * 2.0 - 1.0, vUv.y);
    float shape = exp(-p.x * p.x * 2.8) * smoothstep(0.0, 0.05, p.y) * pow(max(1e-4, 1.0 - p.y), 1.15) * (1.0 - smoothstep(0.82, 1.0, abs(p.x)));
    if (shape < 0.004) discard;
    // \u5F9E\u7C60\u5B50\u5F8C\u65B9\u4E2D\u5FC3\uFF08Ado \u80CC\u5F8C\uFF09\u5411\u5916\u767C\u6563\u7684\u4E01\u9054\u723E\u5149\u67F1\uFF08God Rays\uFF09
    vec2 fromAdo = vec2(p.x * 1.4, p.y - 0.16);
    float ang = atan(fromAdo.x, max(0.04, fromAdo.y));
    float rs = 0.5 + 0.5 * sin(ang * 14.0 + sin(uTime * 0.45) * 0.8);
    float rays = 0.65 + 0.35 * rs * rs;
    float coreBack = exp(-dot(fromAdo * vec2(2.2, 2.6), fromAdo * vec2(2.2, 2.6)));
    float m = vn(vec2(vUv.x * 5.0 + uTime * 0.06, vUv.y * 3.0 - uTime * 0.16)) * 0.62 + vn(vUv * vec2(11.0, 6.0) - uTime * vec2(0.08, 0.22)) * 0.38;
    vec3 col = mix(uStageCol * 1.25, vec3(1.05, 0.98, 0.94), coreBack * 0.55);
    col = mix(col, vec3(1.0, 0.72, 0.34), uWarmHeat * 0.25);
    col = mix(col, vec3(1.0, 0.5, 0.2), uFireK * 0.62);
    float a = (shape * (0.36 + 0.62 * m) * rays + coreBack * 0.34) * uBack * (0.36 + uHit * 0.1) * (1.0 - uHouse) * mix(0.5, 1.0, fogK(vD));
    float gain = mix(min(0.75, a), min(1.25, a * 1.05), uHdr);
    gl_FragColor = vec4(col * gain, min(1.0, gain));
    #include <colorspace_fragment>
  }`;function vg({scene:i,camera:t,U:e,st:n,front:s,trussY:r,zBack:o,venue:a,towers:l=[],backHaze:c=null,mobile:u=!1,reduce:h=!1,glowTex:d}){let f=u?180:380,p=u?140:280,v=!1,m=null,g=null,S=null,w=[],b=null,M=null,x=null,y=null,_=null,I=null,A=null,P=null,O=null,B=null,D=u?1:2,$=99,H=0,q="wave",mt=0,st=9,z=0,L=!1,ut=9,gt=9,nt=.34,Q=0,tt=0,At=9,ot=0,Gt=0,re=0,Vt={dy:0,dYaw:0,dPitch:0},Ut=-99,oe=new Zt,Lt=new Zt("#ffffff");function Wt(){v&&(m.visible=!h&&D>=1,g.setDrawRange(0,D>=2?f:Math.round(f*.55)),w[0].visible=D>=1,w[1].visible=D>=2,D<1&&I&&(I.visible=!1),b.instanceCount=D>=2?p:Math.round(p*.6))}function qt(){if(v)return;v=!0;let Kt=new en;i.add(Kt);let le=a.floor.w,ae=Math.min(95,Math.abs(o-s)+18),K=Math.max(16,r+4);g=new gn;let be=new Float32Array(f*3),xe=new Float32Array(f*3),pe=1337,Dt=()=>(pe=pe*16807%2147483647)/2147483647;for(let Y=0;Y<f;Y++)be[Y*3]=(Dt()-.5)*le*1.15,be[Y*3+1]=Dt()*K,be[Y*3+2]=s-6+Dt()*ae,xe[Y*3]=Dt(),xe[Y*3+1]=Dt(),xe[Y*3+2]=Dt();g.setAttribute("position",new Wn(be,3)),g.setAttribute("aSeed",new Wn(xe,3)),S={uPR:{value:1},uSpan:{value:[le,K]}};let wt=new Le({uniforms:{...e,...S},transparent:!0,depthWrite:!1,blending:Rn,vertexShader:oS,fragmentShader:aS});m=new Er(g,wt),m.frustumCulled=!1,m.layers.set(2),Kt.add(m);let Nt=Math.min(le*.95,n.w*1.85),Jt=Math.min(36,Math.max(20,ae*.42)),F=new Be(Nt,Jt);for(let Y=0;Y<2;Y++){let ee=new Le({uniforms:{...e,uLayer:{value:Y}},transparent:!0,depthWrite:!1,blending:Rn,side:qe,vertexShader:gg,fragmentShader:lS}),Ht=new se(F,ee);Ht.rotation.x=-Math.PI/2,Ht.position.set(0,n.h+.35+Y*1.75,s+Jt*.32-4),Ht.layers.set(2),Kt.add(Ht),w.push(Ht)}let T=new Be(1,1,1,6);b=new Zi,b.index=T.index,b.attributes.position=T.attributes.position;let V=new Float32Array(p*3),ct=new Float32Array(p*3),ht=new Float32Array(p*4);for(let Y=0;Y<p;Y++){let ee=Y%4-1.5;V[Y*3]=ee*(n.w*.24)+(Dt()-.5)*1.4,V[Y*3+1]=n.h+.3,V[Y*3+2]=s-.3,ct[Y*3]=ee*3.8+(Dt()-.5)*14,ct[Y*3+1]=14+Dt()*13,ct[Y*3+2]=9+Dt()*24,ht[Y*4]=Dt()*Math.PI*2,ht[Y*4+1]=3.2+Dt()*5.5,ht[Y*4+2]=Dt(),ht[Y*4+3]=Dt()*.28}b.setAttribute("aOrigin",new nn(V,3)),b.setAttribute("aVel",new nn(ct,3)),b.setAttribute("aMisc",new nn(ht,4)),b.instanceCount=p,M={uAge:{value:99}};let Et=new Le({uniforms:{...e,...M},transparent:!0,depthWrite:!1,side:qe,vertexShader:cS,fragmentShader:uS});x=new se(b,Et),x.frustumCulled=!1,x.visible=!1,Kt.add(x);let Ot=u?6:8,xt=u?3:5,St=Ot+xt+l.length,zt=new Be(2,2),W=new Zi;W.index=zt.index,W.attributes.position=zt.attributes.position,W.attributes.uv=zt.attributes.uv;let Tt=new Float32Array(St*3),C=new Float32Array(St);for(let Y=0;Y<Ot;Y++)Tt.set([((Y+.5)/Ot-.5)*n.w*.88,r+.12,s+.2],Y*3);for(let Y=0;Y<xt;Y++)Tt.set([((Y+.5)/xt-.5)*n.w*.7,r+.28,s-.15],(Ot+Y)*3);l.forEach((Y,ee)=>Tt.set(Y,(Ot+xt+ee)*3)),C.fill(1,Ot),W.setAttribute("aPos",new nn(Tt,3)),W.setAttribute("aMode",new nn(C,1)),W.instanceCount=St,_={uSize:{value:Math.max(1.8,Math.min(3,n.w*.06))},uThermal:{value:0},uStrobe:{value:0}};let U=new Le({uniforms:{...e,..._},...Ti,vertexShader:hS,fragmentShader:fS});y=new se(W,U),y.frustumCulled=!1,y.renderOrder=4,y.layers.set(2),Kt.add(y),c&&(A={uBack:{value:0}},I=new se(new Be(c.w,c.h),new Le({uniforms:{...e,...A},...Ti,side:qe,vertexShader:gg,fragmentShader:dS})),I.position.set(c.x,c.y+c.h/2,c.z),I.visible=!1,I.raycast=()=>{},Kt.add(I)),P=new en,P.visible=!1,P.layers.set(2);let j=new se(new ln(.0165,.0145,.13,24),new Me({color:"#121622",roughness:.55,metalness:.4}));j.position.y=.065;let J=new se(new ln(.0205,.0175,.022,28),new Me({color:"#cbd5e1",roughness:.24,metalness:.88}));J.position.y=.134;let N={uStickCol:{value:new Zt("#02b4f5")},uBoost:{value:0},uBright:e.uBright,uHdr:e.uHdr};O=new Le({uniforms:N,vertexShader:`
        varying vec2 vUv; varying vec3 vN; varying vec3 vV;
        void main() {
          vUv = uv;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vN = normalize(normalMatrix * normal);
          vV = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        varying vec2 vUv; varying vec3 vN; varying vec3 vV;
        uniform vec3 uStickCol; uniform float uBoost, uBright, uHdr;
        float h21(vec2 p) { vec3 q = fract(p.xyx * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
        float frost(vec2 p) {
          vec2 i = floor(p), f = p - i;
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y);
        }
        void main() {
          float ndv = clamp(abs(dot(normalize(vN), normalize(vV))), 1e-4, 0.9999);
          float y = clamp(vUv.y, 0.0, 1.0);
          // \u5E95\u90E8 LED \u71B1\u9EDE\u5F80\u4E0A\u67D4\u548C\u64F4\u6563\uFF1B\u7BA1\u82AF\u4EAE\u3001\u908A\u7DE3\u4E00\u5708\u78E8\u7802\u58D3\u514B\u529B\u7684\u83F2\u6D85\u723E\u5149
          float led = exp(-y * y * 42.0);
          float grad = 0.80 + 0.32 * exp(-y * 2.6) + 0.20 * led;
          float core = pow(max(ndv, 1e-4), 3.2);
          float edge = pow(max(1.0 - ndv, 1e-4), 3.0);
          // \u7D04 0.7mm \u7684\u78E8\u7802\u9846\u7C92\uFF0C\u5C0F\u65BC\u4E00\u500B\u50CF\u7D20\u5C31\u6DE1\u51FA\uFF0C\u63EE\u52D5\u6642\u4E0D\u9583
          vec2 g = vUv * vec2(170.0, 330.0);
          float grain = (frost(g) - 0.5) * 0.07 * (1.0 - smoothstep(0.6, 1.4, fwidth(g.y)));
          float dim = mix(0.45, 1.0, clamp(uBright, 0.0, 1.0));
          float white = min(core * (0.40 + uBoost * 0.28) + led * ndv * 0.28, 0.92) * dim;
          vec3 col = mix(uStickCol * mix(0.84, 1.14, ndv), vec3(1.0), white) * grad * (1.0 + grain)
            + mix(uStickCol, vec3(1.0), 0.55) * edge * 0.42;
          float gain = mix(1.0, 1.38 + uBoost * 0.45, uHdr) * dim;
          gl_FragColor = vec4(col * gain, 1.0);
          #include <colorspace_fragment>
        }`}),O.userData={u:N};let ft=.236,at=.0175,vt=.0188,Ct=.024,Rt=[new ie(at,0),new ie(at+6e-4,.03),new ie(vt-2e-4,.09),new ie(vt,.15)];for(let Y=0;Y<=10;Y++){let ee=Y/10*Math.PI/2;Rt.push(new ie(Y===10?0:vt*Math.cos(ee),ft-Ct+Ct*Math.sin(ee)))}let Z=new Ga(Rt,28),dt=Z.attributes.position,rt=Z.attributes.uv;for(let Y=0;Y<dt.count;Y++)rt.setY(Y,dt.getY(Y)/ft);let G=new se(Z,O);G.position.y=.1445,P.add(j,J,G),P.traverse(Y=>{Y.layers.set(2),Y.renderOrder=8}),t.add(P),B=new en,B.visible=!1;let it=new Me({color:"#151a28",roughness:.72,metalness:.12}),_t=new se(new ln(.036,.032,.11,12),it);_t.scale.set(1,1,.45),_t.position.y=.055;let Ft=new se(new ln(.026,.03,.14,10),it);Ft.position.y=-.06,B.add(_t,Ft),B.traverse(Y=>{Y.layers.set(2),Y.renderOrder=8}),t.add(B),t.parent||i.add(t),Wt()}function te(){h||(qt(),$=0,M.uAge.value=0,x.visible=!0)}function Yt(Kt="wave",le={}){let ae=Kt||"wave";q=ae,mt=1,H=Math.min(1,H+(ae==="sway"?.35:.78)),ae==="clap"?ut=0:ae==="jump"?(nt=le.stand===!1?.11:.34,gt>.24&&(gt=0),Q=Math.min(1,Q+.85)):ae==="raise"?Q=1:ae==="call"?(At=0,Q=Math.min(1,Q+.65)):ae==="sway"?Gt=1:st=0}function me(){Yt("wave")}function Qt(Kt,le,ae,{house:K,mode:be,cmp:xe,pr:pe,light:Dt}){let wt=le&&K<.92;if(Vt.dy=Vt.dYaw=Vt.dPitch=0,!v){if(!wt&&$>=11)return;qt()}S.uPR.value=pe||1,H=Math.max(0,H-Kt*3),mt=Math.max(0,mt-Kt*1.9),Q=Math.max(0,Q-Kt*1.4),Gt=Math.max(0,Gt-Kt*.85),st<2&&(st+=Kt),ut<2&&(ut+=Kt),gt<2&&(gt+=Kt),At<2&&(At+=Kt);let Nt=st<.44?st<.13?Math.sin(st/.13*(Math.PI/2)):Math.cos((st-.13)/.31*(Math.PI/2)):0;z+=(Nt-z)*Math.min(1,Kt*22),tt+=(Q-tt)*Math.min(1,Kt*8),re+=(Gt-re)*Math.min(1,Kt*6),$<11?($+=Kt,M.uAge.value=$,x.visible=$<10.6):x.visible=!1,_.uThermal.value=wt&&Dt?Dt.blinderThermal:0,_.uStrobe.value=wt&&Dt&&!h?Dt.strobe:0,y.visible=_.uThermal.value>0||_.uStrobe.value>0,I&&(A.uBack.value=Dt?Dt.back:0,I.visible=wt&&D>=1&&A.uBack.value>.02),D>=1&&(w[0].visible=wt,w[1].visible=wt&&D>=2),m.visible=wt&&!h&&D>=1,ae&&ae.t<Ut-1&&(Ut=-99),wt&&ae&&(ae.fire||ae.raise>.88&&ae.hit>.72)&&ae.t-Ut>15&&$>10.5&&(Ut=ae.t,te());let Jt=wt&&be==="seat"&&!xe;if(P.visible=Jt,Jt&&ae){let F=h?0:Math.sin(ae.swing*Math.PI),T=ae.hit||0,V=ae.raise||0,ct=.23,ht=-.305+F*.016+V*.022,Et=-.52-F*.008,Ot=-.1-F*.11-V*.06,xt=-.08,St=.12-F*.025;if(h)B.visible=!1;else{z>.002&&(ct-=z*.014,ht+=z*.085,Et-=z*.055,Ot-=z*.38,St+=z*.035);let U=gt<.48?gt<.39?Math.pow(Math.max(0,Math.sin(gt/.39*Math.PI)),.88):-Math.sin((gt-.39)/.09*Math.PI)*.12:0,j=tt*.13+Math.max(0,U)*.11;if(j>.002&&(ht+=j,ct-=j*.14,Et-=j*.12,Ot-=j*.95),gt<.48&&(Vt.dy+=U*nt,Vt.dPitch+=U*.022),At<.4){let N=Math.sin(At/.4*Math.PI);ct-=N*.018,ht+=N*.105,Et-=N*.09,Ot-=N*.48,Vt.dy+=N*.015}if(re>.004){ot+=Kt*2.8;let N=Math.sin(ot)*re;ct+=N*.075,ht+=Math.abs(N)*.02,St-=N*.24}let J=ut<.38?Math.sin(Math.min(1,ut/.065)*(Math.PI/2))*(1-Math.max(0,(ut-.1)/.28)):0;if(J>.01){if(ct+=(.055-ct)*J,ht+=(-.255-ht)*J,Et+=(-.46-Et)*J,Ot+=(.26-Ot)*J,xt+=(.26-xt)*J,St+=(.68-St)*J,B.visible=!0,B.position.set(-.32+.275*J,-.34+.105*J,-.49+.03*J),B.rotation.set(.24,-.24,-.3-.4*J),ut<.22){let N=Math.exp(-ut*20)*Math.sin(ut*36);Vt.dPitch-=N*.006,Vt.dy-=N*.012}}else B.visible=!1}P.position.set(ct,ht,Et),P.rotation.set(Ot,xt,St);let zt=e.uPal&&e.uPal.value,W=Math.max(1,Math.min(8,Math.round(e.uNCol?e.uNCol.value:1))),Tt=(Math.floor(e.uColIdx?e.uColIdx.value:0)%W+W)%W;oe.copy(zt&&zt[Tt]||e.uC1.value);let C=O.userData.u.uStickCol.value;!L||h?(C.copy(oe),L=!0):C.lerp(oe,Math.min(1,Kt*16)),O.userData.u.uBoost.value=Math.min(1,T*.35+z*.45+H*.45+tt*.25)}else L=!1,B&&(B.visible=!1)}return{update:Qt,launchConfetti:te,cheer:Yt,pump:me,getCamOffset:()=>Vt,cheerEnergy:()=>mt,setTier(Kt){D=Math.max(0,Math.min(2,Kt)),Wt()},state(){return{tier:D,confetti:v?x.visible:!1,blinders:v?y.visible:!1,thermal:v?+_.uThermal.value.toFixed(2):0,penlight:v?P.visible:!1,penlightColor:v?"#"+O.userData.u.uStickCol.value.getHexString():null,haze:v?w.filter(Kt=>Kt.visible).length:0,cheer:{action:q,energy:+mt.toFixed(2),jumping:gt<.48,clapping:ut<.38}}}}}var Id=new Be(1,1);function Dd(i,t){let e=new Zi;return e.index=Id.index,e.setAttribute("position",Id.getAttribute("position")),e.setAttribute("uv",Id.getAttribute("uv")),e.instanceCount=0,Object.entries(i).forEach(([n,s])=>e.setAttribute(n,new nn(new Float32Array(t*s),s))),e}var Ld=`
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
`,xg=`
  attribute vec2 aMeta;
  uniform vec3 uSkipA, uSkipB;
  vec3 billR(vec3 p) { vec3 to = cameraPosition - p; vec2 h = normalize(vec2(to.z, -to.x) + 1e-5); return vec3(h.x, 0.0, h.y); }
  vec3 faceF() { return vec3(sin(aMeta.x), 0.0, cos(aMeta.x)); }
  float headTop() { return aMeta.y * mix(.74, 1.0, uStand); }   // \u5750\u8457\u982D\u9802\u7D04\u662F\u8EAB\u9AD8\u7684 74%
  float bodySize() { return aMeta.y / 1.65; }                   // \u8207 headGeoC \u7684 aSeed.w \u4E00\u81F4\uFF0C\u78BA\u4FDD\u624B\u71C8\u8207\u624B\u81C2 1:1 \u9396\u5408
  bool isSkipped(vec3 p) { vec3 dA = p - uSkipA, dB = p - uSkipB; return dot(dA, dA) < 0.04 || dot(dB, dB) < 0.04; }
`,pS=`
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
`,mS=`
  float hairFar(vec2 p, float kind) {
    float h = sdE(p - vec2(0.0, .565), vec2(kind < .5 ? .098 : .105, .125));
    if (kind > .5) {
      // \u9B91\u4F2F\u3001\u9577\u76F4\u9AEE\u3001\u99AC\u5C3E\u90FD\u7528\u4E00\u584A\u5713\u89D2\u65B9\u7247\u4EE3\u8868\u5782\u4E0B\u4F86\u7684\u982D\u9AEE
      vec3 k = kind < 1.5 ? vec3(.5, .098, .105) : kind < 2.5 ? vec3(.42, .092, .175) : vec3(.45, .030, .125);
      h = min(h, sdR(p - vec2(0.0, k.x), k.yz, min(.05, k.y)));
    }
    return max(h, max(abs(p.x) - .105, p.y - .69));
  }
  float torsoFar(vec2 p, float lit) {
    float x = abs(p.x);
    vec2 q = vec2(dot(vec2(x - .04, p.y - .352), vec2(.3872, .922)), x - .250 - .012 * lit + .02 * clamp(1.0 - p.y * 5.0, 0.0, 1.0)) + .06;
    return min(max(x - .040, abs(p.y - .385) - .085), length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - .06);
  }
  float armFar(vec2 p, float side, vec2 hand) {
    vec2 sh = vec2(side * .202, .312), elbow = .5 * (sh + hand) + vec2(side * .037, -.054);
    return min(min(sdSeg(p, sh, elbow) - .028, sdSeg(p, elbow, hand) - .021), length(p - hand) - .023);
  }
`,gS=`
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
  // \u9060\u666F\uFF1A\u540C\u4E00\u5957\u9AEE\u8272\u3001\u819A\u8272\u3001\u8863\u670D\u984F\u8272\uFF0C\u7701\u6389\u9AEE\u7D72\u3001\u5149\u6FA4\u3001\u9818\u53E3\u8207\u7E2B\u7DDA
  vec3 dressedFar(vec2 p, float kind, float hair, float seed, float lit, vec3 amb) {
    vec3 hairCol = mix(vec3(.063, .071, .094), vec3(.145, .118, .102), fract(seed * 13.7 + lit * 3.1));
    if (hair < 0.0) return hairCol * (.62 + .5 * smoothstep(0.0, -.055, hair)) + amb * .05;
    if (p.y > .372 + 5.0 * p.x * p.x) return kind > .5 && kind < 2.5 ? hairCol * .6 : mix(vec3(.34, .242, .191), vec3(.476, .361, .293), fract(seed * 5.3 + lit));
    return wardrobe(fract(seed * 53.17 + lit * 17.9)) * (.9 + .2 * lit) * mix(.58, 1.04, smoothstep(0.0, .33, p.y)) + amb * smoothstep(.15, .3, p.y) * .05;
  }
`;function yg(i,{billboard:t=!1,base:e=[.012,.014,.022],lit:n=null}={}){let s=a=>`vec3(${a.map(l=>l.toFixed(3)).join(", ")})`,r=`
      void farMain(float kind) {
        float ax = abs(vP.x);
        float armShow = ${n?"1.0 - smoothstep(.35, .85, uHouse)":"1.0"};
        bool armOn = armShow > .02;
        // \u982D\u8207\u80A9\u8180\u7684\u5916\u6846\uFF08\u659C\u80A9\u5F80\u5916\u4E00\u8DEF\u964D\u4F4E\uFF09\u3001\u624B\u81C2\u7684\u5916\u6846
        bool inBody = vP.y < .694 && (ax < .108 || (ax < .272 && vP.y < .46 - .42 * ax));
        float side = handSide(vSeed);
        vec2 hand = mix(vec2(side * .24, .18), vHand, armShow);
        bool inArm = armOn && vP.y < hand.y + .027 && vP.y > .10 && (uClap > .05 || vP.x * side > min(hand.x * side, .17) - .04);
        if (!inBody && !inArm) { discard; return; }
        float hair = hairFar(vP, kind), body = min(hair, torsoFar(vP, vLit)), arm = 1.0;
        if (inArm) {
          arm = armFar(vP, side, hand);
          if (uClap > .05) arm = min(arm, armFar(vP, -side, mix(vec2(-side * .24, .18), vec2(-vHand.x, vHand.y), uClap * armShow)));
        }
        float d = min(body, arm);
        // \u9019\u9EBC\u9060\u67D4\u908A\u4E0D\u5230\u4E00\u500B\u50CF\u7D20\uFF0C\u53C8\u6703\u5BEB\u5165\u6DF1\u5EA6\u5728\u4EBA\u7FA4\u88E1\u7559\u4E0B\u9ED1\u9EDE\uFF0C\u6240\u4EE5\u76F4\u63A5\u786C\u5207
        if (d > 0.0) { discard; return; }
        vec3 col = vec3(0.0);
        ${n?"if (uHouse < 1.0) {":"{"}
          float edge = smoothstep(.5, .7, vP.y) + .5 * smoothstep(.18, .3, vP.y) * smoothstep(.4, .33, vP.y);
          float rim = clamp(1.0 + d * 33.0, 0.0, 1.0) * edge;
          float top = clamp(1.0 + d * 22.0, 0.0, 1.0) * clamp((vP.y - .35) * 2.94, 0.0, 1.0);
          vec2 hd = vP - vHand;
          float nearHand = max(0.0, 1.0 - dot(hd, hd) * 90.0) * armShow * clamp(1.0 + d * 55.0, 0.0, 1.0);
          if (arm < body + .01) top += clamp(1.0 + arm * 71.0, 0.0, 1.0) * .32;
          float wv = .5 + .5 * sin(vW.x * .085 + vW.z * .04 - uBeamSweep * 1.6);
          wv *= wv; wv *= wv;
          float stageFade = exp(-max(0.0, vW.z + 40.0) * .0085);
          vec3 wash = uStageCol * top * (.12 + .32 * wv + uHit * .12) * stageFade
            + vec3(1.0, .64, .24) * (top * .38 + rim * .14) * uWarmHeat * (.45 + .55 * stageFade)
            + vec3(.92, .96, 1.0) * top * uStrobeK * .52;
          col = ${s(e)} + vCol * (rim * (.16 + uRaise * .26 + uHit * .1) + nearHand * (.34 + uHit * .18)) * uBright * fogK(vD)
            + wash * (1.0 - uBlackout)${n?" * (1.0 - uHouse)":""};
        }
        ${n?`if (uHouse > 0.0) col = mix(col, body < arm ? dressedFar(vP, kind, hair, vSeed, vLit, ${s(n)}) : vec3(.10, .11, .14), uHouse);`:""}
        if (uHdr > 0.5) col = pow(max(col, vec3(1e-5)), vec3(2.2));
        gl_FragColor = vec4(col, 1.0);
      }`,o=t?`
        vec2 localP = vec2(position.x * .84, position.y * 1.06 + .51);
        vec2 o = localP * aSeed.w;
        vec3 b = aBase + vec3(0.0, headTop() - .69 * aSeed.w, 0.0);
        vec3 w = b + billR(b) * o.x + vec3(0.0, o.y, 0.0);`:`
        vec2 localP = vec2(position.x * .84, position.y * 1.06 + .51);
        vec3 w = aBase + vec3(localP, 0.0) * aSeed.w;`;return new Le({uniforms:i,...t?{transparent:!0,depthWrite:!0}:{},vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      varying vec2 vP; varying float vD; varying vec3 vCol; varying float vSeed; varying float vLit; varying vec3 vW;
      varying vec2 vHand;
      ${Ld}
      ${t?xg:""}
      void main() {
        ${t?"if (isSkipped(aBase)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }":""}
        ${o}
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
      ${ai}
      ${Ld}
      ${pS}
      ${t?mS:""}
      ${n?gS:""}
      ${t?r:""}
      void main() {
        float kind = hairKind(vSeed);
        ${t?"if (vD > 13.0) { farMain(kind); return; }":""}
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
        ${t?`// \u67D4\u908A\u5BEC\u5EA6\u8DDF\u8457\u8DDD\u96E2\u8D70\uFF1A\u8CBC\u8FD1\u93E1\u982D\u7D04 1.3cm\uFF08\u5931\u7126\uFF09\uFF0C3m \u5916\u6536\u5230 2.2mm\uFF1B\u5834\u71C8\u4EAE\u6642\u4E00\u5F8B\u4FDD\u6301\u4E7E\u6DE8\u7D30\u908A
        float show = ${n?"1.0 - uHouse":"1.0"};
        float fw = mix(.0025, mix(.013, .0022, smoothstep(.5, 3.0, vD)), show);
        float alpha = 1.0 - smoothstep(-fw, fw, d);
        if (alpha < .02) { discard; return; }
        float nearK = (1.0 - smoothstep(1.2, 3.5, vD)) * show;`:"if (d > 0.0) discard;"}
        // \u52FE\u908A\uFF1A\u982D\u9802\u3001\u80A9\u8180\u4E0A\u7DE3\u8207\u624B\u81C2\u5916\u5074\u8F2A\u5ED3
        float edge = smoothstep(.5, .7, vP.y) + .5 * smoothstep(.18, .3, vP.y) * smoothstep(.4, .33, vP.y);
        float rim = smoothstep(${t?"mix(-.03, -.022, nearK)":"-.03"}, 0.0, d) * edge;
        float closeGuard = smoothstep(0.6, 2.2, vD);
        float topEdge = smoothstep(${t?"mix(-.045, -.020, nearK)":"-.045"}, 0.0, d) * smoothstep(.35, .69, vP.y);
        // 1. \u81EA\u5DF1\u624B\u71C8\u7167\u4EAE\u5074\u81C9\u3001\u624B\u81C2\u5916\u7DE3\uFF08\u53EA\u52FE\u908A\uFF0C\u907F\u514D\u624B\u81C2\u4E2D\u9593\u6CDB\u6210\u5BE6\u5FC3\u4EAE\u584A\uFF09
        float nearHand = exp(-length(vP - vHand) * 16.0) * armShow;
        float outlineRim = smoothstep(-.018, 0.0, d);
        // \u62F3\u982D\u53EA\u6709 2cm \u5927\uFF0C\u52FE\u908A\u6703\u8B8A\u6210\u7A7A\u5FC3\u7684\u751C\u751C\u5708\uFF1A\u6539\u6210\u7531\u4E0A\u5F80\u4E0B\u3001\u6574\u9846\u67D4\u548C\u53D7\u5149\u3002
        // \u5F80\u624B\u8155\u65B9\u5411\u300112m \u524D\u90FD\u6DE1\u56DE\u52FE\u908A\uFF08\u63A5\u5F97\u4E0A\u624B\u81C2\u8207\u9060\u666F\u7C21\u5316\u7248\uFF09\uFF1B\u8EAB\u9AD4\u64CB\u4F4F\u7684\u90E8\u5206\u4E0D\u7B97
        float fistK = (1.0 - smoothstep(.022, .042, length(vP - vHand))) * smoothstep(-.034, -.006, vP.y - vHand.y) * smoothstep(-.004, .008, body) * armShow * (1.0 - smoothstep(6.0, 12.0, vD));
        float handSoft = mix(.35, 1.0, smoothstep(-.026, 0.0, d)) * smoothstep(-.03, .02, vP.y - vHand.y + .015) * (.55 + .45 * closeGuard);
        outlineRim = mix(outlineRim, handSoft, fistK);
        rim = mix(rim, handSoft * edge * .5, fistK);
        topEdge = mix(topEdge, handSoft * smoothstep(.35, .69, vP.y) * .5, fistK);
        vec3 glow = vCol * (rim * (.16 + uRaise * .26 + uHit * .1) + nearHand * (.34 + uHit * .18) * outlineRim) * uBright * fogK(vD);
        // 2. \u821E\u53F0\u5149\u8207\u6696\u93A2\u7D72\u76F2\u9583\u6383\u904E\u5168\u5834\u89C0\u773E\u5E2D\u982D\u9802\u3001\u80A9\u8180\u8207\u624B\u81C2\u6700\u5916\u7DE3\u8F2A\u5ED3\u7DDA
        float live = (1.0 - uBlackout)${n?" * (1.0 - uHouse)":""};
        float wv = 0.5 + 0.5 * sin(vW.x * 0.085 + vW.z * 0.04 - uBeamSweep * 1.6);
        float wave = wv * wv * wv * wv;
        float stageFade = exp(-max(0.0, vW.z + 40.0) * 0.0085);
        float armRim = smoothstep(-.014, 0.0, arm) * step(arm, body + .01) * .32 * (0.35 + 0.65 * closeGuard) * (1.0 - fistK * .7);
        vec3 stageWash = uStageCol * (topEdge + armRim) * (0.12 + 0.32 * wave + uHit * 0.12) * stageFade;
        vec3 warmWash = vec3(1.0, 0.64, 0.24) * ((topEdge + armRim * .45) * 0.38 + rim * 0.14) * uWarmHeat * (0.45 + 0.55 * stageFade) * (0.28 + 0.72 * closeGuard);
        vec3 strobeRim = vec3(0.92, 0.96, 1.0) * (topEdge + armRim) * uStrobeK * 0.52;
        ${t?`// \u8FD1\u8655\u7684\u4EBA\uFF1A\u8EAB\u9AD4\u5167\u5074\u58D3\u6697\u6210\u771F\u6B63\u7684\u526A\u5F71\uFF0C\u53EA\u7559\u9AEE\u969B\u8207\u80A9\u7DDA\u4E00\u9053\u7A84\u7A84\u7684\u821E\u53F0\u8272\u8F2A\u5ED3\u5149
        vec3 fill = ${s(e)} * mix(1.0, .38, nearK);
        stageWash += uStageCol * smoothstep(-.012, -.001, d) * edge * nearK * (1.0 - fistK * .7) * (.16 + .16 * wave + uHit * .1) * stageFade;`:`vec3 fill = ${s(e)};`}
        vec3 col = fill + glow + (stageWash + warmWash + strobeRim) * live;
        ${n?`if (uHouse > 0.0) { vec3 dr = body < arm ? dressed(vP, kind, hair, skin, torso, vSeed, vLit, vD, ${s(n)}) : vec3(.10, .11, .14); col = mix(col, dr, uHouse); }`:""}
        if (uHdr > 0.5) col = pow(max(col, vec3(1e-5)), vec3(2.2));
        gl_FragColor = vec4(col, ${t?"alpha":"1.0"});
      }`})}function _g(i,{billboard:t=!1,near:e=[9,16]}={}){let n=t?`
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
        vec3 w = grip + vec3(m.x * aSeed.w, 0.0, 0.0) + axis * (m.y * aSeed.w);`,s=t?" varying float vFar;":"";return new Le({uniforms:i,transparent:!0,depthWrite:!1,blending:Rn,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      uniform float uBright;
      varying vec2 vM; varying vec3 vCol; varying float vA;${s}
      const vec2 SIZE = vec2(.36, .36);
      ${ai}
      ${Ld}
      ${t?xg:""}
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
        if (uHdr > 0.5) { col = pow(max(col, vec3(1e-5)), vec3(1.75)) * (0.95 + core * 0.34 * ${t?"smoothstep(0.0, 0.25, vFar)":"1.0"}); a *= 0.84; }
        gl_FragColor = vec4(col, a);
      }`})}var vS=`
varying vec3 vTriW;
varying vec3 vTriN;
`,xS=`
vec4 triW = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
  triW = batchingMatrix * triW;
#endif
#ifdef USE_INSTANCING
  triW = instanceMatrix * triW;
#endif
vTriW = ( modelMatrix * triW ).xyz;
vTriN = inverseTransformDirection( transformedNormal, viewMatrix );
`,yS=`
varying vec3 vTriW;
varying vec3 vTriN;
// \u5E73\u6ED1 value noise\uFF080\u20131\uFF09\uFF1A\u56DB\u500B\u89D2\u7684\u96DC\u6E4A\u4E00\u6B21\u7528 vec4 \u7B97\u5B8C\uFF0C\u4E0D\u7528 sin\uFF0C\u5404\u5BB6\u986F\u5361\u7D50\u679C\u4E00\u81F4
float triNoise( vec2 p ) {
  vec2 i = floor( p ), f = p - i;
  f = f * f * ( 3.0 - 2.0 * f );
  vec4 a = fract( ( i.x + vec4( 0.0, 1.0, 0.0, 1.0 ) ) * 0.1031 );
  vec4 b = fract( ( i.y + vec4( 0.0, 0.0, 1.0, 1.0 ) ) * 0.1031 );
  vec4 d = a * ( b + 33.33 ) + b * ( a + 33.33 ) + a * ( a + 33.33 );
  vec4 h = fract( ( a + b + 2.0 * d ) * ( a + d ) );
  vec2 m = mix( h.xz, h.yw, f.x );
  return mix( m.x, m.y, f.y );
}
// \u6BCF\u9694 gap \u516C\u5C3A\u4E00\u689D\u534A\u5BEC hw \u7684\u7D30\u7E2B\uFF1Bfw \u662F\u4E00\u500B\u50CF\u7D20\u5E7E\u516C\u5C3A\uFF0C\u7E2B\u6BD4\u50CF\u7D20\u7D30\u6642\u6309\u6BD4\u4F8B\u8B8A\u6DE1\uFF0C\u9060\u770B\u4E0D\u9583
float triSeam( float x, float gap, float hw, float fw ) {
  float d = abs( fract( x / gap + 0.5 ) - 0.5 ) * gap;
  return ( 1.0 - smoothstep( hw, hw + fw, d ) ) * min( 1.0, 2.0 * hw / fw );
}
`,_S=(i,t,e)=>`
{
  vec3 triA = abs( vTriN );
  // \u6C34\u5E73\u8EF8\u523B\u610F\u504F\u4E00\u9EDE\uFF1A45 \u5EA6\u7684\u5E73\u7246\u624D\u4E0D\u6703\u56E0\u70BA\u5169\u8EF8\u4E00\u6A23\u5927\u800C\u9010\u50CF\u7D20\u8DF3\u8EF8
  bool triFloor = triA.y > max( triA.x, triA.z );
  vec2 triUv = triFloor ? vTriW.xz : ( triA.x * 1.037 > triA.z ? vTriW.zy : vTriW.xy );
  vec2 triFw = max( fwidth( triUv ), vec2( 1e-4 ) );
  float triPx = max( triFw.x, triFw.y );
  vec2 triP = triUv * ${i};
  // \u5927\u7247\u8272\u5DEE\uFF0B\u4E2D\u7B49\u6C34\u75D5\uFF0B\u7D30\u9846\u7C92\uFF1B\u7D30\u7684\u5169\u5C64\u5C0F\u65BC\u4E00\u500B\u50CF\u7D20\u524D\u5148\u6DE1\u51FA
  float triD = ( triNoise( triP ) - 0.5 ) * 0.9
    + ( triNoise( triP * 7.3 + 17.0 ) - 0.5 ) * 0.6 * ( 1.0 - smoothstep( 0.35, 0.9, triPx * ${i} * 7.3 ) )
    + ( triNoise( triP * 61.0 + 5.0 ) - 0.5 ) * 0.5 * ( 1.0 - smoothstep( 0.35, 0.9, triPx * ${i} * 61.0 ) );
  // \u6A21\u677F\u7E2B\u53EA\u756B\u5728\u7246\u9762\uFF1A\u6C34\u5E73\u7E2B\u6E05\u695A\u3001\u5782\u76F4\u63A5\u7E2B\u6DE1
  if ( ! triFloor ) triD -= triSeam( triUv.y, ${t}, 0.012, triFw.y ) * 1.5 + triSeam( triUv.x, 4.8, 0.008, triFw.x ) * 0.7;
  diffuseColor.rgb *= max( 0.0, 1.0 + triD * ${e} );
}
`;function Fr(i,{scale:t=.35,seamY:e=2.4,strength:n=.14}={}){let s=[t,e,n].map(r=>r.toFixed(4));return i.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>${vS}`).replace("#include <project_vertex>",`#include <project_vertex>${xS}`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>${yS}`).replace("#include <color_fragment>",`#include <color_fragment>${_S(...s)}`)},i.customProgramCacheKey=()=>`world-concrete-${s.join("-")}`,i.needsUpdate=!0,i}function Oo(i,t,e){let n=i.shell.roof;if(n.open||n.profile==="flat")return n.y0;let s=i.shell.plan&&i.shell.plan.center||[0,0],r=t-s[0],o=e-s[1],a=r*r+o*o;if(n.profile==="cap"){let l=n.y0-n.edgeY;if(l>0&&n.edgeR>0){let c=(n.edgeR*n.edgeR+l*l)/(2*l);return n.y0-c+Math.sqrt(Math.max(0,c*c-Math.min(a,c*c)))}}return n.y0+(n.k||0)*a}var vl=(i,t)=>i*65536+t;function fh(){let i=new Map;return{map:i,add(t,e,n){let s=vl(Math.floor(t/4),Math.floor(e/4)),r=i.get(s);r?(r.list.push(n),n.y<r.minY&&(r.minY=n.y),n.y>r.maxY&&(r.maxY=n.y)):i.set(s,{list:[n],minY:n.y,maxY:n.y})},near(t,e,n,s){let r=Math.floor((t-n)/4),o=Math.floor((t+n)/4),a=Math.floor((e-n)/4),l=Math.floor((e+n)/4);for(let c=r;c<=o;c++)for(let u=a;u<=l;u++){let h=i.get(vl(c,u));if(h){let d=h.list;for(let f=0;f<d.length;f++)if(s(d[f]))return!0}}return!1}}}var Mg=i=>`${i.block}|${i.yaw.toFixed(2)}`;function dh(i){let t=fh(),e=new Map;for(let x=0;x<i.length;x++){let y=i[x];if(t.add(y.x,y.z,y),y.kind==="floor")continue;let _=e.get(y.block);_||e.set(y.block,_=new Map);let I=Math.round(y.yaw*100),A=_.get(I);A||_.set(I,A={pk:Mg(y),byRow:new Map});let P=A.byRow.get(y.row);P||A.byRow.set(y.row,P={block:y.block,row:y.row,y:y.y,yaw:y.yaw,ax:Math.cos(y.yaw),az:-Math.sin(y.yaw),nx:Math.sin(y.yaw),nz:Math.cos(y.yaw),t0:1/0,t1:-1/0,v:0,n:0});let O=y.x*P.ax+y.z*P.az;O<P.t0&&(P.t0=O),O>P.t1&&(P.t1=O),P.v+=y.x*P.nx+y.z*P.nz,P.n++}let n=[],s=[];for(let x of e.values())for(let{pk:y,byRow:_}of x.values()){let I=[..._.values()].sort((P,O)=>P.y-O.y),A={key:y,rows:I};I.forEach((P,O)=>{P.v/=P.n,P.i=O,P.part=A,P.link=[null,null],P.grounded=!1,s.push(P)}),n.push(A)}let r=new Map;for(let x of s){let y=`${x.yaw.toFixed(2)}|${x.y.toFixed(1)}`,_=r.get(y);_?_.push(x):r.set(y,[x])}for(let x of s)x.inside=r.get(`${x.yaw.toFixed(2)}|${x.y.toFixed(1)}`).some(y=>y.part!==x.part&&Math.abs(y.v-x.v)<.25&&y.t0<x.t0&&y.t1>x.t1);for(let x of n)x.inside=x.rows.every(y=>y.inside);let o=(x,y,_=0)=>[x.ax*y+x.nx*(x.v+_),x.az*y+x.nz*(x.v+_)];function a(x,y,_,I,A,P){let O=Math.cos(_),B=-Math.sin(_),D=Math.sin(_),$=Math.cos(_),H=I+.25,q=A+.25,mt=P-.4,st=Math.abs(O)*H+Math.abs(D)*q+.05,z=Math.abs(B)*H+Math.abs($)*q+.05,L=Math.floor((x-st)/4),ut=Math.floor((x+st)/4),gt=Math.floor((y-z)/4),nt=Math.floor((y+z)/4),Q=t.map,tt=-1/0;for(let At=L;At<=ut;At++)for(let ot=gt;ot<=nt;ot++){let Gt=Q.get(vl(At,ot));if(!Gt||Gt.minY>mt||Gt.maxY<=tt)continue;let re=Gt.list;for(let Vt=0;Vt<re.length;Vt++){let Ut=re[Vt];if(Ut.y>mt||Ut.y<=tt)continue;let oe=Ut.x-x,Lt=Ut.z-y;Math.abs(oe*O+Lt*B)<H&&Math.abs(oe*D+Lt*$)<q&&(tt=Ut.y)}}return tt}function l(x,y,_,I,A,P,O){let B=Math.cos(_),D=-Math.sin(_),$=Math.sin(_),H=Math.cos(_),q=I+.23,mt=A+.2,st=Math.abs(B)*q+Math.abs($)*mt+.05,z=Math.abs(D)*q+Math.abs(H)*mt+.05,L=Math.floor((x-st)/4),ut=Math.floor((x+st)/4),gt=Math.floor((y-z)/4),nt=Math.floor((y+z)/4),Q=t.map;for(let tt=L;tt<=ut;tt++)for(let At=gt;At<=nt;At++){let ot=Q.get(vl(tt,At));if(!ot||ot.maxY+2.1<=P||ot.minY>=O)continue;let Gt=ot.list;for(let re=0;re<Gt.length;re++){let Vt=Gt[re];if(Vt.y+2.1<=P||Vt.y>=O)continue;let Ut=Vt.x-x,oe=Vt.z-y;if(Math.abs(Ut*B+oe*D)<q&&Math.abs(Ut*$+oe*H)<mt)return!0}}return!1}let c=fh(),u=1/0;for(let x of s){x.y<u&&(u=x.y);let y=Math.max(1,Math.ceil((x.t1-x.t0)/2));for(let _=0;_<=y;_++){let[I,A]=o(x,x.t0+(x.t1-x.t0)*_/y);c.add(I,A,{x:I,z:A,y:x.y})}}function h(x,y,_,I,A){let P=A-.4;if(u>P)return!1;let O=Math.cos(_),B=-Math.sin(_),D=Math.sin(_),$=Math.cos(_),H=36,q=H/2,mt=x-D*q,st=y-$*q,z=Math.abs(O)*I+Math.abs(D)*q,L=Math.abs(B)*I+Math.abs($)*q,ut=Math.floor((mt-z)/4),gt=Math.floor((mt+z)/4),nt=Math.floor((st-L)/4),Q=Math.floor((st+L)/4),tt=c.map;for(let At=ut;At<=gt;At++)for(let ot=nt;ot<=Q;ot++){let Gt=tt.get(vl(At,ot));if(!Gt||Gt.minY>P)continue;let re=Gt.list;for(let Vt=0;Vt<re.length;Vt++){let Ut=re[Vt];if(Ut.y>P)continue;let oe=Ut.x-x,Lt=Ut.z-y,Wt=-(oe*D+Lt*$);if(Wt>.3&&Wt<H&&Math.abs(oe*O+Lt*B)<I)return!0}}return!1}let d=x=>x.part.rows[0].y>=9;function f(x,y,_,I,A,P,O,B,D=!0){if(D&&a(x,y,_,I,A,P)===-1/0&&!h(x,y,_,I+(B?2.5:0),P))return{grounded:!0,h:P+.05};let $=a(x-Math.sin(_)*3,y-Math.cos(_)*3,_,I,A+3,P);return{grounded:!1,h:Math.min(P+.05,$===-1/0?2.2:Math.max(.35,O+.08,Math.min(2.2,P-$-2.1)))}}let p=[fh(),fh()];for(let x of s)x.end=[o(x,x.t0),o(x,x.t1)],p[0].add(x.end[0][0],x.end[0][1],x),p[1].add(x.end[1][0],x.end[1][1],x);function v(x,y){let[_,I]=x.end[y],A=y?1:-1,P=null,O=1/0;return p[1-y].near(_,I,11,B=>{if(B.part===x.part||Math.abs(B.y-x.y)>.36||B.nx*x.nx+B.nz*x.nz<.45)return!1;let D=B.end[1-y][0]-_,$=B.end[1-y][1]-I,H=Math.hypot(D,$),q=A*(D*x.ax+$*x.az),mt=Math.abs(D*x.nx+$*x.nz);if(H>11||q<.25||mt>.5+q*.6||H>9&&B.nx*x.nx+B.nz*x.nz>.995)return!1;let st=H+Math.abs(B.y-x.y)*3;return st<O&&(O=st,P=B),!1}),P}let m=[],g=new Map;for(let x of s)g.set(x,v(x,0));for(let x of s){let y=v(x,1);if(!y||g.get(y)!==x)continue;let[_,I]=x.end[1],[A,P]=y.end[0],O=A-_,B=P-I,D=Math.hypot(O,B),$=Math.atan2(-B,O),H=Math.min(x.y,y.y),q={a:x,b:y,x:(_+A)/2,z:(I+P)/2,yaw:$,ax:Math.cos($),az:-Math.sin($),nx:Math.sin($),nz:Math.cos($),dist:D,y:H,grounded:!1,next:null,prev:null};D>.7&&l(q.x,q.z,$,D/2-.3,.2,H-.3,H-.01)||(x.link[1]=y.link[0]=q,m.push(q))}for(let x of m){let y=x.a.part.rows[x.a.i+1],_=x.b.part.rows[x.b.i+1],I=y&&y.link[1]||null;I&&I.b.part===x.b.part?(x.next=I,I.prev=x):_&&_.link[0]&&_.link[0].a.part===x.a.part&&(x.next=_.link[0],_.link[0].prev=x)}let S=(x,y)=>x.i===0&&x.y>y.y+.1;for(let x of s)x.open=[0,1].map(y=>{if(x.link[y])return!1;let[_,I]=x.end[y],A=y?1:-1;return!p.some(P=>P.near(_,I,2.2,O=>O.part!==x.part&&Math.abs(O.y-x.y)<=1.2&&!S(O,x)&&O.end.some(B=>{let D=B[0]-_,$=B[1]-I,H=A*(D*x.ax+$*x.az);return H>.3&&H<2.05&&Math.abs(D*x.nx+$*x.nz)<.65})))});function w(x,y){let[_,I]=x.end[y],A=y?1:-1,P=1/0;for(let $ of p)$.near(_,I,2.6,H=>{if(H.part===x.part||Math.abs(H.y-x.y)>7||S(H,x))return!1;for(let q of H.end){let mt=q[0]-_,st=q[1]-I,z=A*(mt*x.ax+st*x.az);z>.2&&z<2.6&&Math.abs(mt*x.nx+st*x.nz)<.7&&z<P&&(P=z)}return!1});let O=P<2.6?Math.max(0,P/2+.12-.35):0;if(O<.05)return 0;let[B,D]=o(x,y?x.hi+O/2:x.lo-O/2);return l(B,D,x.yaw,O/2,.3,x.y-.35,x.y-.01)?0:O}let b=[],M=(x,y,_,I,A,P,O)=>{let B=.375+A,D=(.375-A)/2;b.push({x:y+x.nx*D,y:P-O.h/2,z:_+x.nz*D,yaw:x.yaw,w:I,h:O.h,d:B,grounded:O.grounded})};for(let x of s){let y=x.part.rows,_=y[x.i-1],I=y[x.i+1];x.lo=x.t0-.35,x.hi=x.t1+.35;let A=I?x.v-I.v:0,P=A>.575+.375-.03&&A<=1.35?A-.375+.03:.575;if(_&&_.v-x.v<1.35)for(let[H,q,mt]of[[0,x.t0,_.t0],[1,x.t1,_.t1]]){let st=H?mt-q:q-mt;if(st<.3||st>4)continue;let z=(q+mt)/2+(H?.4:-.4),[L,ut]=o(x,z);l(L,ut,x.yaw,Math.max(.05,st/2-.1),.4,x.y-.5,x.y-.01)||l(L,ut,x.yaw,st/2,.25,x.y-.01,x.y+.05)||(H?x.hi=mt+.35:x.lo=mt-.35)}x.link[0]||(x.lo-=w(x,0)),x.link[1]||(x.hi+=w(x,1));let O=x.hi-x.lo,[B,D]=o(x,(x.lo+x.hi)/2),$=f(B,D,x.yaw,O/2,.45,x.y,I?I.y-x.y:0,d(x));x.grounded=$.grounded,x.bottom=x.y-$.h,M(x,B,D,O,P,x.y,$)}for(let x of m){if(x.dist<.72){x.grounded=x.a.grounded&&x.b.grounded,x.bottom=Math.max(x.a.bottom,x.b.bottom);continue}let y=.575;x.next&&(y=Math.max(y,Math.min(9,-((x.next.x-x.x)*x.nx+(x.next.z-x.z)*x.nz)-.375+.06)));let _=x.dist-.2,I=(.375-y)/2,A=(.375+y)/2;for(;_>.3&&l(x.x+x.nx*I,x.z+x.nz*I,x.yaw,_/2,A-.2,x.y-.35,x.y-.01);)_-=.2;if(_<=.3)continue;let P=x.a.grounded&&x.b.grounded,O=f(x.x,x.z,x.yaw,_/2,.45,x.y,x.next?x.next.y-x.y:0,d(x.a),P);P||(O.h=Math.min(O.h,Math.max(.35,x.y-Math.max(x.a.bottom,x.b.bottom)))),x.grounded=O.grounded,x.bottom=x.y-O.h,M(x,x.x,x.z,_,y,x.y-.004,O)}return{rows:s,parts:n,links:m,treads:b,at:o,rowOf:new Map(s.map(x=>[`${x.part.key}|${x.row}`,x]))}}function bg(i){let t=new Map,e=[];for(let n of i){if(n.kind==="floor")continue;let s=`${Mg(n)}|${n.row}`,r=t.get(s);r?r.push(n):t.set(s,[n])}for(let n of t.values()){let s=n[0].yaw,r=Math.cos(s),o=-Math.sin(s),a=1/0,l=-1/0,c=0,u=0;for(let p of n){let v=p.x*r+p.z*o;a=Math.min(a,v),l=Math.max(l,v),c+=p.x,u+=p.z}let h=c/n.length,d=u/n.length,f=(a+l)/2-(h*r+d*o);e.push({x:h+r*f-Math.sin(s)*.1,y:n[0].y-2.2/2,z:d+o*f-Math.cos(s)*.1,yaw:s,w:l-a+.7,h:2.2,d:.95})}return e}var Bo=[0,23.5],ph=4,Nd=()=>{};function MS(i){let t=i.pts,e=t.length,n=i.step,s=[];for(let r=0;r<e;r++){let o=t[Math.max(0,r-1)],a=t[Math.min(e-1,r+1)],l=a[0]-o[0],c=a[1]-o[1],u=Math.hypot(l,c)||1;l/=u,c/=u;let h=-c,d=l;h*(Bo[0]-t[r][0])+d*(Bo[1]-t[r][1])<0&&(h=-h,d=-d),s.push([h,d])}return{len:i.len,pose(r,o){let a=Math.max(0,Math.min(i.len,r)),l=Math.min(e-1.000001,a/n),c=Math.floor(l),u=l-c,h=t[c],d=t[Math.min(e-1,c+1)],f=s[c],p=s[Math.min(e-1,c+1)],v=f[0]+(p[0]-f[0])*u,m=f[1]+(p[1]-f[1])*u,g=Math.hypot(v,m)||1;return v/=g,m/=g,{x:h[0]+(d[0]-h[0])*u+v*o,z:h[1]+(d[1]-h[1])*u+m*o,nx:v,nz:m,yaw:Math.atan2(v,m)}}}}var mh=[4.89,4.89,6.62,10.29,13.45,16.55,19.62,22.09,23.96,26.15,27.17,28.21,30.1,30.58,31.83,32.7,32.55,32.55,32.55,32.64,32.45,32.35,32.35,32.33,32.4,32.3,32.34,32.38,32.41,32.45,32.45,32.52,32.58,31.9,31.32,30.8,30.41,29.9,29.1,29.4,29.45,29.4,29.22,30.05,30.47,30.88,31.39,32.04,32.57,32.46,32.45,32.44,32.39,32.33,32.28,32.3,32.38,32.38,32.35,32.35,32.42,32.48,32.55,32.55,32.55,32.68,31.72,30.53,29.99,28.07,27.12,26.03,23.8,22,19.38,16.33,13.23,10.03,6.33,4.88];function zo(i){let t=Math.max(0,Math.min(mh.length-1.0001,i/4)),e=Math.floor(t),n=t-e;return mh[e]+(mh[e+1]-mh[e])*n}var bS=[[5.3,3.34],[6.46,3.34],[9,5.78],[12.46,8.83],[18.5,10.12],[25.5,11.44],[32.5,12.15]],SS=[[287.22,12.15],[294.5,11.39],[301,10.12],[307.24,8.83],[310.5,5.96],[313.24,3.34],[314.4,3.34]];function Sg(i,t){if(t<=i[0][0])return i[0][1];for(let e=0;e<i.length-1;e++){let[n,s]=i[e],[r,o]=i[e+1];if(t<=r)return s+(t-n)/(r-n)*(o-s)}return i[i.length-1][1]}function wS(i){return i<32.5?Sg(bS,i):i>287.22?Sg(SS,i):12.05}var TS=[[76.17,90.5,6],[90.5,104.4,10],[104.4,116.7,13],[116.7,129.4,15],[129.4,141.8,17],[141.8,178.1,18],[178.1,190.4,17],[190.4,203.1,15],[203.1,215.4,13],[215.4,229.3,10],[229.3,243.78,6]];function AS(i){let t=6;for(let[e,n,s]of TS)if(i>=e&&i<=n){t=s;break}return-27.26+(18-t)*.87-.65}function ES(i){let t=Math.min(i-4.35,230.84-i);return t<12.8?5.8-t/12.8*3.8:t<22?2-(t-12.8)/9.2*2.2:-.25}function CS(i){let t=Math.min(i-37.95,197.57-i);return t<8.2?-8.2-t/8.2*4.6:-12.85}var wg=[24.62,28.51,31.61,33.88,37,42.78,45.32,47.84,53.84,56.34,62.03,65.48,67.92,70.87,75.22,77.37,242.29,244.42,248.83,251.78,254.21,257.59,263.35,265.86,271.84,274.4,276.94,282.68,285.85,288.11,291.93],RS=[53.35,60.45,67.55,74.65,81.75,88.85,95.95,103.05,110.15,117.25,124.35,131.45,138.55,145.65,152.75,159.85,166.95,174.05,181.15],PS=[53.6,61,68.1,75.7,82.2,89.4,96.6,103.4,110.7,117.2,123.7,131,138.1,145.4,152.4,159.4,165.9,173.3,180.9];function IS(i){let t={};for(let[z,L]of Object.entries(i.frames||{}))t[z]=MS(L);if(!t.IN2||!t.IN||!t.OUT||!t.OUTB||!t.C201||!t.C225)return null;let e=new on;e.rotation.order="YXZ";let n=(z,L,ut,gt,nt,Q,tt,At,ot=0)=>{e.position.set(L,ut,gt),e.rotation.set(ot,nt,0),e.scale.set(Q,tt,At),e.updateMatrix(),z.push(e.matrix.clone())},s=[],r=[],o=[],a=[],l=[],c=[],u=[],h=[],d=[],f=[],p=[],v=[],m=[],g=[],S=[],w=(z,L,ut,gt,nt)=>{let Q=new Zt(nt),tt=m.length/3;for(let At of[z,L,ut,gt])m.push(At[0],At[1],At[2]),g.push(Q.r,Q.g,Q.b);S.push(tt,tt+1,tt+2,tt,tt+2,tt+3)};function b({frame:z,u0:L,u1:ut,vFrontFn:gt,vBackFn:nt,yOfV:Q,ground:tt,soffitThick:At=.85,rearTopY:ot,step:Gt=2,topCol:re="#5a5e66",wallCol:Vt="#4a4e57",fasciaCol:Ut="#7d828c"}){let oe=Math.max(2,Math.ceil((ut-L)/Gt)),Lt=[];for(let te=0;te<=oe;te++){let Yt=L+(ut-L)*te/oe,me=gt(Yt),Qt=nt(Yt);if(me<=Qt+.3){Lt.push(null);continue}let Kt=z.pose(Yt,me),le=z.pose(Yt,Qt),ae=Q(me)-.16,K=Q(Qt)-.16,be=tt?0:ae-At,xe=tt?0:K-At;Lt.push({u:Yt,vf:me,vb:Qt,pf:Kt,pb:le,yf:ae,yb:K,yfBot:be,ybBot:xe,ft:[Kt.x,ae,Kt.z],fb:[Kt.x,be,Kt.z],bt:[le.x,K,le.z],bb:[le.x,xe,le.z],rt:[le.x,Math.max(K+1.2,ot||K+2.4),le.z]})}for(let te=0;te<Lt.length-1;te++){let Yt=Lt[te],me=Lt[te+1];!Yt||!me||(w(Yt.ft,me.ft,me.bt,Yt.bt,re),tt||w(Yt.bb,me.bb,me.fb,Yt.fb,"#4e535d"),w(Yt.fb,me.fb,me.ft,Yt.ft,tt?Vt:Ut),w(me.bb,Yt.bb,Yt.rt,me.rt,Vt),Math.abs(me.vb-Yt.vb)>.6&&w(Yt.bb,me.bb,me.rt,Yt.rt,Vt))}let Wt=Lt.find(Boolean),qt=Lt.slice().reverse().find(Boolean);Wt&&(w(Wt.fb,Wt.ft,Wt.bt,Wt.bb,Vt),w(Wt.bb,Wt.bt,Wt.rt,[Wt.pb.x,Wt.ybBot,Wt.pb.z],Vt)),qt&&w(qt.bt,qt.ft,qt.fb,qt.bb,Vt)}function M({frame:z,u0:L,u1:ut,vFrontFn:gt,yOfV:nt,ledgeH:Q=.62,topH:tt=1.14,bars:At=4,step:ot=2.6,withLedge:Gt=!0,wallDown:re=!1}){let Vt=Math.max(1,Math.ceil((ut-L)/ot)),Ut=0;for(let oe=0;oe<Vt;oe++){let Lt=L+(ut-L)*oe/Vt,Wt=L+(ut-L)*(oe+1)/Vt,qt=gt(Lt),te=gt(Wt),Yt=z.pose(Lt,qt),me=z.pose(Wt,te),Qt=nt(qt),Kt=nt(te),le=me.x-Yt.x,ae=me.z-Yt.z,K=Kt-Qt,be=Math.hypot(le,ae);if(be<.05)continue;let xe=(Yt.x+me.x)/2,pe=(Yt.z+me.z)/2,Dt=(Qt+Kt)/2,wt=-ae/be,Nt=le/be;wt*Yt.nx+Nt*Yt.nz<0&&(wt=-wt,Nt=-Nt);let Jt=Math.atan2(wt,Nt),F=be+.06,T=Math.hypot(be,K)+.05;if(Gt)if(re){let V=Dt+Q;n(a,xe,V/2,pe,Jt,F,V,.28),n(o,xe,Dt+Q+.04,pe,Jt,F,.08,.32)}else n(r,xe,Dt+Q/2-.06,pe,Jt,F,Q+.12,.22),n(o,xe,Dt+Q+.03,pe,Jt,F,.06,.25);if(At>0){let V=Q+.11;for(let ct=0;ct<At;ct++){let ht=Dt+V+ct*(tt-V)/Math.max(1,At-1),Et=ct===At-1?.032:.016;n(u,xe,ht,pe,Jt,T,Et,Et)}}else tt>Q+.05&&n(u,xe,Dt+tt,pe,Jt,T,.034,.034);if(Ut+=be,oe===0||oe===Vt-1||Ut>=1.8){Ut=0;let V=Math.max(.14,tt-Q+.04);n(h,Yt.x,Qt+Q+V/2-.02,Yt.z,Jt,.038,V,.038)}}}let x=(z,L,ut,gt,nt,Q,tt,At,ot=4.5)=>{let Gt=Math.max(1,Math.ceil(Math.abs(gt-ut)/ot));for(let re=0;re<Gt;re++){let Vt=ut+(gt-ut)*re/Gt,Ut=ut+(gt-ut)*(re+1)/Gt,oe=L.pose(Vt,nt),Lt=L.pose(Ut,nt),Wt=L.pose((Vt+Ut)/2,nt),qt=Math.hypot(Lt.x-oe.x,Lt.z-oe.z)+.08;n(z,Wt.x,Q,Wt.z,Wt.yaw,qt,tt,At)}},y=z=>.12+(Math.max(1,Math.min(38,38-(z-.35)/.855))-1)/37*(6.53-.12),_=z=>z>=79.8&&z<=128||z>=190.9&&z<=239.9?27.6:z>=128&&z<=140.6||z>=178.8&&z<=190.9?16.5:z>140.6&&z<178.8?28.4:zo(z);b({frame:t.IN2,u0:6.26,u1:79.8,vFrontFn:zo,vBackFn:()=>-.35,yOfV:y,ground:!0,rearTopY:10.65,step:2}),b({frame:t.IN2,u0:79.8,u1:128,vFrontFn:()=>27.6,vBackFn:()=>-.35,yOfV:y,ground:!0,rearTopY:10.65,step:2.5}),b({frame:t.IN2,u0:128,u1:140.6,vFrontFn:()=>16.5,vBackFn:()=>-.35,yOfV:y,ground:!0,rearTopY:10.65,step:2}),b({frame:t.IN2,u0:140.6,u1:178.8,vFrontFn:()=>28.4,vBackFn:()=>-.35,yOfV:y,ground:!0,rearTopY:10.65,step:2}),b({frame:t.IN2,u0:178.8,u1:190.9,vFrontFn:()=>16.5,vBackFn:()=>-.35,yOfV:y,ground:!0,rearTopY:10.65,step:2}),b({frame:t.IN2,u0:190.9,u1:239.9,vFrontFn:()=>27.6,vBackFn:()=>-.35,yOfV:y,ground:!0,rearTopY:10.65,step:2.5}),b({frame:t.IN2,u0:239.9,u1:313.44,vFrontFn:zo,vBackFn:()=>-.35,yOfV:y,ground:!0,rearTopY:10.65,step:2});let I=z=>{let L=[[0,1.3],[4.37,1.42],[11.06,1.59],[22.09,2.39],[29.7,2.91],[55.13,6.55]];if(z<=0)return L[0][1];for(let ut=0;ut<L.length-1;ut++)if(z<=L[ut+1][0])return L[ut][1]+(z-L[ut][0])/(L[ut+1][0]-L[ut][0])*(L[ut+1][1]-L[ut][1]);return L[L.length-1][1]};for(let z of[1,-1]){let L=[[z*38,29.09],[z*54.91,4.67],[z*72.9,-13.3]],ut=[0,29.7033,55.1308];for(let gt=0;gt<2;gt++){let nt=L[gt],Q=L[gt+1],tt=ut[gt],At=ut[gt+1],ot=10;for(let Gt=0;Gt<ot;Gt++){let re=Gt/ot,Vt=(Gt+1)/ot,Ut=(re+Vt)/2,oe=nt[0]+(Q[0]-nt[0])*re,Lt=nt[1]+(Q[1]-nt[1])*re,Wt=nt[0]+(Q[0]-nt[0])*Vt,qt=nt[1]+(Q[1]-nt[1])*Vt,te=tt+(At-tt)*Ut,Yt=I(te),me=Wt-oe,Qt=qt-Lt,Kt=Math.hypot(me,Qt)+.06,le=-Qt/Kt,ae=me/Kt;le*(Bo[0]-(oe+Wt)/2)+ae*(Bo[1]-(Lt+qt)/2)<0&&(le=-le,ae=-ae);let K=Math.atan2(le,ae),be=(oe+Wt)/2,xe=(Lt+qt)/2;n(a,be,Yt/2,xe,K,Kt,Yt,.34),n(o,be,Yt+.04,xe,K,Kt,.08,.38),te>=20&&(n(u,be,Yt+.24,xe,K,Kt,.045,.045),Gt%2===0&&n(h,oe,Yt+.14,Lt,K,.036,.22,.036))}}}M({frame:t.IN2,u0:62.1,u1:79.8,vFrontFn:zo,yOfV:y,ledgeH:.9,topH:1.08,bars:0,wallDown:!0}),M({frame:t.IN2,u0:79.8,u1:128,vFrontFn:()=>27.6,yOfV:y,ledgeH:.85,topH:1.05,bars:0,wallDown:!0}),M({frame:t.IN2,u0:128,u1:140.6,vFrontFn:()=>16.5,yOfV:y,ledgeH:.9,topH:1.12,bars:0,wallDown:!0}),M({frame:t.IN2,u0:140.6,u1:178.8,vFrontFn:()=>28.4,yOfV:y,ledgeH:.9,topH:1.08,bars:0,wallDown:!0}),M({frame:t.IN2,u0:178.8,u1:190.9,vFrontFn:()=>16.5,yOfV:y,ledgeH:.9,topH:1.12,bars:0,wallDown:!0}),M({frame:t.IN2,u0:190.9,u1:239.9,vFrontFn:()=>27.6,yOfV:y,ledgeH:.85,topH:1.05,bars:0,wallDown:!0}),M({frame:t.IN2,u0:239.9,u1:257.5,vFrontFn:zo,yOfV:y,ledgeH:.9,topH:1.08,bars:0,wallDown:!0});let A=z=>11.32+(Math.max(1,Math.min(19,19-(z- -4.005)/.845))-1)/18*(18.35-11.32),P=z=>wS(z)+.3;b({frame:t.IN2,u0:5.31,u1:314.39,vFrontFn:P,vBackFn:()=>-4.65,yOfV:A,ground:!1,soffitThick:.88,rearTopY:20.6,step:2.2}),M({frame:t.IN2,u0:5.31,u1:314.39,vFrontFn:P,yOfV:A,ledgeH:.56,topH:1.08,bars:4,step:2.8});let O=z=>15.62+(Math.max(12,Math.min(15,15-z/.845))-12)/3*(16.79-15.62);b({frame:t.C201,u0:.8,u1:8.9,vFrontFn:()=>3.35,vBackFn:()=>-.55,yOfV:O,ground:!1,soffitThick:.85,rearTopY:18.2,step:2}),M({frame:t.C201,u0:.8,u1:8.9,vFrontFn:()=>3.35,yOfV:O,ledgeH:.56,topH:1.08,bars:4,step:2}),b({frame:t.C225,u0:2.1,u1:10.2,vFrontFn:()=>3.35,vBackFn:()=>-.55,yOfV:O,ground:!1,soffitThick:.85,rearTopY:18.2,step:2}),M({frame:t.C225,u0:2.1,u1:10.2,vFrontFn:()=>3.35,yOfV:O,ledgeH:.56,topH:1.08,bars:4,step:2});let B=z=>20.64+(Math.max(1,Math.min(8,8-(z- -4.01)/.87))-1)/7*(24.14-20.64);for(let[z,L]of[[61.8,113.4],[206.1,257.6]])b({frame:t.IN,u0:z,u1:L,vFrontFn:()=>3.12,vBackFn:()=>-4.65,yOfV:B,ground:!1,soffitThick:.6,rearTopY:26.8,step:2.5}),M({frame:t.IN,u0:z,u1:L,vFrontFn:()=>3.12,yOfV:B,ledgeH:.56,topH:1.08,bars:4,step:2.8});let D=z=>26.84+(Math.max(1,Math.min(7,7-(z- -9.74)/.87))-1)/6*(30.32-26.84);b({frame:t.IN,u0:59.58,u1:259.93,vFrontFn:()=>-3.38,vBackFn:()=>-10.5,yOfV:D,ground:!1,soffitThick:.85,rearTopY:32.8,step:2.5}),M({frame:t.IN,u0:59.58,u1:259.93,vFrontFn:()=>-3.38,yOfV:D,ledgeH:.56,topH:1.08,bars:4,step:2.8});let $=z=>33.11+(Math.max(1,Math.min(18,18-(z- -27.26)/.87))-1)/17*(42.49-33.11);b({frame:t.IN,u0:76.17,u1:243.78,vFrontFn:()=>-11.2,vBackFn:AS,yOfV:$,ground:!1,soffitThick:.9,rearTopY:48,step:2.4}),M({frame:t.IN,u0:76.17,u1:243.78,vFrontFn:()=>-11.2,yOfV:$,ledgeH:.56,topH:1.08,bars:4,step:2.8});let H=z=>2.83+(Math.max(1,Math.min(14,14-(z-.26)/.87))-1)/13*(6.73-2.83);b({frame:t.OUTB,u0:4.35,u1:230.84,vFrontFn:()=>11.75,vBackFn:ES,yOfV:H,ground:!0,rearTopY:9.6,step:2.5}),M({frame:t.OUTB,u0:4.35,u1:230.84,vFrontFn:()=>11.75,yOfV:H,ledgeH:.9,topH:1.14,bars:0,step:3,wallDown:!0});let q=z=>9.5+(Math.max(1,Math.min(19,19-(z- -12.33)/.87))-1)/18*(18.77-9.5);b({frame:t.OUT,u0:37.95,u1:197.57,vFrontFn:()=>4.05,vBackFn:CS,yOfV:q,ground:!1,soffitThick:.85,rearTopY:24.1,step:2.5}),M({frame:t.OUT,u0:37.95,u1:197.57,vFrontFn:()=>4.05,yOfV:q,ledgeH:.5,topH:1.2,bars:4,step:3});let mt=[4.09,5.36,8.42,11.48,14.54,17.6,20.63];for(let z of[1,-1]){let L=z*72.39,ut=-19.12;n(s,L,10.325,ut,0,.32,20.65,.32);let gt=z>0?Math.PI*.25:-Math.PI*.25,nt=L-z*.28,Q=ut-.28,tt=L-z*.54,At=ut-.54;n(s,tt,12.36,At,gt,.06,16.54,.06);for(let ot of mt)n(s,nt,ot,Q,gt,.72,.08,.06);n(d,nt,12.36,Q,gt,.68,16.4,.02)}let st=null;for(let z=0;z<wg.length;z++){let L=wg[z],ut=zo(L)+.12,gt=t.IN2.pose(L,ut);if(n(l,gt.x,3.02,gt.z,gt.yaw,.075,5.15,.075),z%2===0&&n(l,gt.x+gt.nx*.2,5.15,gt.z+gt.nz*.2,gt.yaw,.22,.58,.2),st&&Math.abs(L-st.u)<12){let nt=(gt.x+st.x)/2,Q=(gt.z+st.z)/2,tt=Math.hypot(gt.x-st.x,gt.z-st.z),At=Math.atan2(gt.nx+st.nx,gt.nz+st.nz);n(l,nt,5.58,Q,At,tt,.03,.03),n(v,nt,3.25,Q,At,tt,4.6,.02)}st={u:L,x:gt.x,z:gt.z,nx:gt.nx,nz:gt.nz}}for(let[z,L]of[[79.8,128],[190.9,239.9]])x(a,t.IN2,z,L,32,.78,1.56,.34,4),x(o,t.IN2,z,L,32,1.58,.08,.38,4),x(l,t.IN2,z,L,29.8,.32,.64,4.2,5);for(let z of[128.05,140.55,178.85,190.85])for(let ut=0;ut<6;ut++){let gt=ut/6,nt=(ut+1)/6,Q=32.2-(gt+nt)/2*15.6,tt=1.48+(gt+nt)/2*2.15,At=t.IN2.pose(z,Q);n(a,At.x,tt/2,At.z,At.yaw,.3,tt,15.6/6+.08)}x(a,t.IN2,14,306,6.2,10.6,.28,12,5.5);for(let z=16;z<=304;z+=3.6){let L=t.IN2.pose(z,6.4);n(a,L.x,10.22,L.z,L.yaw,.46,.48,10.8)}for(let z=22;z<=298;z+=9.5){let L=t.IN2.pose(z,11.2);n(l,L.x,9.92,L.z,L.yaw,.5,.45,.95)}x(r,t.IN,113.4,206.1,-6.8,21.82,.34,7.1,5),x(r,t.IN,113.4,206.1,-6.8,26.42,.38,7.1,5),x(r,t.IN,113.4,206.1,-3.28,22.34,.68,.22,4.5),x(o,t.IN,113.4,206.1,-3.28,22.72,.08,.26,4.5),x(u,t.IN,113.4,206.1,-3.28,22.98,.05,.05,4.5),x(d,t.IN,113.4,206.1,-7.25,24.15,4.1,.08,4.5),x(l,t.IN,113.4,206.1,-10.3,24.15,4.3,.32,5.5),x(f,t.IN,115,204.5,-5.8,26.18,.12,.38,5);for(let z=0;z<=18;z++){let L=113.4+92.69999999999999*z/18,ut=t.IN.pose(L,-7.25);n(r,ut.x,24.15,ut.z,ut.yaw,.26,4.25,.42);let gt=t.IN.pose(L,-3.28);n(h,gt.x,22.84,gt.z,gt.yaw,.04,.28,.04)}x(r,t.OUT,22,212.5,-12.6,24.12,.72,9.6,6),x(l,t.OUT,38,197.5,-17.4,25.3,12.2,.45,7),x(d,t.OUT,38,197.5,-10,25.8,2.55,.08,6),x(r,t.OUT,37,191,-8.2,29.35,4.25,.65,6),x(o,t.OUT,37,191,-7.85,31.42,.24,.78,6);for(let z of RS){let L=t.OUT.pose(z,-15);n(r,L.x,21.75,L.z,L.yaw,.54,5.2,.54);let ut=t.OUT.pose(z,-12);n(f,ut.x,21.35,ut.z,ut.yaw,1.4,.14,.28)}for(let z of PS){let L=t.OUT.pose(z,-9.4);n(r,L.x,25.85,L.z,L.yaw,.42,2.85,.95)}for(let z of[1,-1]){let L=z*(50.2*Math.PI/180),ut=104.5,gt=Bo[0]+Math.sin(L)*ut,nt=Bo[1]-Math.cos(L)*ut,Q=Math.atan2(-Math.sin(L),Math.cos(L));n(r,gt,18.6,nt,Q,19.5,17.5,2.2),n(o,gt-Math.sin(L)*1.18,18.35,nt+Math.cos(L)*1.18,Q,20,.48,.55),n(o,gt-Math.sin(L)*1.18,23.85,nt+Math.cos(L)*1.18,Q,20,.48,.55),n(l,gt,31.1,nt,Q,14.2,7.5,1.4);for(let tt of[-1,1]){let At=Math.cos(L)*(tt*8.4),ot=Math.sin(L)*(tt*8.4);n(r,gt+At,31.1,nt+ot,Q,2.8,7.5,2.2)}}return n(l,-71.39,20.1,-46.25,Math.atan2(.917,.4),5.9,19.3,4.5),x(p,t.IN2,32.3,287,12.46,11.25,.96,.14,5),x(p,t.IN,62,110,3.22,20.68,.88,.14,5),x(p,t.IN,209.5,257.5,3.22,20.68,.88,.14,5),x(p,t.IN,116.3,203.4,-3.12,22.34,.58,.12,5),x(c,t.OUTB,6,230,12.15,1.61,3.22,.36,5),x(s,t.OUTB,6,230,12.15,3.31,.18,.4,5),x(l,t.OUTB,103,133,.1,8.9,4.4,.42,6),{bowl:{pos:m,col:g,idx:S},yellow:s,concrete:r,ledge:o,soffit:a,darkMetal:l,greenPad:c,rails:u,posts:h,glass:d,warmGlow:f,ribbon:p,netMesh:v}}function Tg(i,t,e,n){let s=0;for(let l=0;l<e.length;l++)s+=e[l][1].length;if(!s)return null;let r=new Qe(i,t,s),o=new Zt,a=0;for(let l=0;l<e.length;l++){o.set(e[l][0]);let c=e[l][1];for(let u=0;u<c.length;u++)r.setMatrixAt(a,c[u]),r.setColorAt(a,o),a++}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.raycast=Nd,r.frustumCulled=!1,n!=null&&r.layers.set(n),r}function xl(i,t,e,n){if(!e.length)return null;let s=new Qe(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=Nd,s.frustumCulled=!1,n!=null&&s.layers.set(n),s}function Ag({scene:i,venue:t}){let e=IS(t);if(!e)return null;let n=new gn;n.setAttribute("position",new ke(e.bowl.pos,3)),n.setAttribute("color",new ke(e.bowl.col,3)),n.setIndex(e.bowl.idx),n.computeVertexNormals();let s=new se(n,Fr(new Me({vertexColors:!0,roughness:.88,metalness:.02,envMapIntensity:.78,side:qe}),{strength:.08}));s.raycast=Nd,s.frustumCulled=!1,i.add(s);let r=new Re(1,1,1),o=new Re(1,1,1),a=o.attributes.position,l=new Float32Array(a.count*3);for(let h=0;h<a.count;h++){let d=a.getY(h)>0?1.1:.5;l[h*3]=l[h*3+1]=l[h*3+2]=d}o.setAttribute("color",new Wn(l,3));let c=Fr(new Me({vertexColors:!0,roughness:.84,metalness:.04,envMapIntensity:.82}),{strength:.12}),u=[Tg(o,c,[["#d4cec0",e.concrete],["#ebe7de",e.ledge],["#6d7178",e.soffit],["#32363e",e.darkMetal],["#24362b",e.greenPad]]),Tg(o,c,[["#a8adb8",e.rails],["#7e8490",e.posts]],ph),xl(r,new Cn({color:"#f2c21a",emissive:"#523e04",emissiveIntensity:.28}),e.yellow),xl(r,new Ce({color:"#5e1c26"}),e.ribbon),xl(r,new Ce({color:"#ffe3b8",transparent:!0,opacity:.65}),e.warmGlow,ph),xl(r,new Me({color:"#1c2a3d",roughness:.14,metalness:.18,transparent:!0,opacity:.54,depthWrite:!1,side:qe,envMapIntensity:1.1}),e.glass,ph),xl(r,new Ce({color:"#14181e",transparent:!0,opacity:.08,depthWrite:!1,side:qe}),e.netMesh,ph)];for(let h of u)h&&i.add(h);return[s,...u]}var ko=4,LS=()=>{},gh=[0,53.5],Fd=100,yl=122,Ud=Math.SQRT1_2;function DS(){let i=Fd*Ud,t=(i*i+i*i-yl*yl)/(2*(i-yl)),e=yl-t,n=gh[1]-(yl-e),s=[-i,gh[1]-i],r=[i,gh[1]-i],o=Math.atan2(s[1]-n,s[0]),a=Math.atan2(r[1]-n,r[0]);return{r:e,cx:0,cz:n,lf:s,rf:r,aL:o,aR:a}}var _l=new on;function pi(i,t,e,n,s,r,o,a,l=0){_l.position.set(t,e,n),_l.rotation.set(l,s,0,"YXZ"),_l.scale.set(r,o,a),_l.updateMatrix(),i.push(_l.matrix.clone())}function NS(i){let[t,e]=i.dir,n=[e,-t];return n[0]*i.c[0]+n[1]*i.c[1]>=0?n:[-e,t]}function Ml(i,t,e){let n=[];for(let s of i.blocks||[]){if(!s.id||!s.id.startsWith(t)||e&&!e(s))continue;let r=s.parts&&s.parts[0];if(!r||!r.bands||!r.bands.length)continue;let o=r.bands[0],[a,l]=NS(r),c=o.d0||0,u=r.c[0]+a*c,h=r.c[1]+l*c,[d,f]=r.slots,p=(f-d+1)*(r.pitch||.55),v=Math.atan2(-a,-l);n.push({id:s.id,x:u,y:o.y0,z:h,nx:a,nz:l,w:p,yaw:v})}return n}function FS(i){let t={greenPad:[],yellow:[],poleWing:[],backscreen:[],fascia:[],suiteFrame:[],suiteGlass:[],suiteGlow:[],concrete:[],netPosts:[]},e=DS(),n=e.r+.55,s=44,r=e.aL+.035,a=e.aR-.035-r,l=Math.abs(a)*n/s+.14;for(let v=0;v<s;v++){let m=r+(v+.5)/s*a,g=e.cx+n*Math.cos(m),S=e.cz+n*Math.sin(m),w=-Math.cos(m),b=-Math.sin(m),M=Math.atan2(w,b);Math.abs(g)<12.2&&S<-64?(pi(t.backscreen,g-w*.45,4.3,S-b*.45,M,l,8.6,.55),pi(t.yellow,g,3.92,S,M,l,.14,.14)):(pi(t.greenPad,g,1.92,S,M,l,3.84,.36),pi(t.yellow,g,3.9,S,M,l,.14,.14))}for(let v of[-1,1]){let m=v*Fd*Ud,g=gh[1]-Fd*Ud;pi(t.yellow,m,10,g,0,.34,20,.34);let S=v>0?Math.PI*.25:-Math.PI*.25;pi(t.poleWing,m-v*.42,12,g+.42,S,1.05,15.6,.06)}let c=Ml(i,"C",v=>v.id==="C48")[0],u=Ml(i,"C",v=>v.id==="C50")[0];if(c&&u){let m=Math.hypot(c.x,c.z-38)+.45,g=Math.atan2(c.z-38,c.x)+.045,S=Math.atan2(u.z-38,u.x)-.045,w=16,b=(S-g)/w,M=Math.abs(b)*m+.16;for(let x=0;x<w;x++){let y=g+(x+.5)*b,_=m*Math.cos(y),I=38+m*Math.sin(y),A=-Math.cos(y),P=-Math.sin(y),O=Math.atan2(A,P);if(pi(t.fascia,_,13.85,I,O,M,.9,.42),pi(t.suiteFrame,_,17.3,I,O,M,.34,.58),pi(t.suiteGlass,_-A*.18,15.72,I-P*.18,O,M-.14,2.82,.12),pi(t.suiteGlow,_-A*.55,16.55,I-P*.55,O,M*.72,.42,.1),x>0){let B=g+x*b,D=m*Math.cos(B),$=38+m*Math.sin(B);pi(t.suiteFrame,D-A*.14,15.72,$-P*.14,O,.22,3,.32)}}}let h=Ml(i,"C");for(let v of h)pi(t.fascia,v.x,v.y-.48,v.z,v.yaw,v.w+.35,.86,.36);let d=Ml(i,"D");for(let v of d)pi(t.fascia,v.x,v.y-.31,v.z,v.yaw,v.w+.4,.6,.38);let f=Ml(i,"A");for(let v of f){let m=Number(v.id.slice(1)),g=-v.nx,S=-v.nz;(m>=15&&m<=22||m>=28&&m<=35)&&pi(t.concrete,v.x+g*1.45,.52,v.z+S*1.45,v.yaw,v.w+.15,1.04,2.2),(m>=7&&m<=21&&m%2===1||m>=29&&m<=43&&m%2===1)&&pi(t.netPosts,v.x+g*.35,v.y+2.4,v.z+S*.35,v.yaw,.07,5.2,.07)}let p=i.shell&&i.shell.plan;if(p&&p.r){let v=p.center?p.center[0]:0,m=p.center?p.center[1]:8.5,g=p.r-1,S=24;for(let w=0;w<S;w++){let b=w/S*Math.PI*2,M=v+g*Math.cos(b),x=m+g*Math.sin(b),y=Math.atan2(-Math.cos(b),-Math.sin(b));pi(t.concrete,M,27.5,x,y,.95,22,.95)}}return t}function US(i,t,e,n){if(!e||!e.length)return null;let s=new Qe(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=LS,n!=null&&s.layers.set(n),s}function Eg({scene:i,venue:t}){let e=FS(t),n=new Re(1,1,1),s=[[n,new Me({color:"#173c2a",roughness:.78,metalness:.02,envMapIntensity:.6}),e.greenPad,null],[n,new Me({color:"#151923",roughness:.9,metalness:.04,envMapIntensity:.5}),e.backscreen,null],[n,new Ce({color:"#f6cf33"}),e.yellow,null],[n,new Ce({color:"#f6cf33",transparent:!0,opacity:.34,side:qe,depthWrite:!1}),e.poleWing,ko],[n,new Me({color:"#8c93a0",roughness:.84,metalness:.04,envMapIntensity:.8}),e.fascia,null],[n,new Me({color:"#3b414d",roughness:.48,metalness:.48,envMapIntensity:.85}),e.suiteFrame,ko],[n,new Me({color:"#7aa4cc",roughness:.12,metalness:.15,transparent:!0,opacity:.28,depthWrite:!1,envMapIntensity:1.1}),e.suiteGlass,ko],[n,new Ce({color:"#f6cf94",transparent:!0,opacity:.42}),e.suiteGlow,ko],[n,new Me({color:"#525864",roughness:.86,metalness:.02,envMapIntensity:.8}),e.concrete,ko],[n,new Me({color:"#222730",roughness:.46,metalness:.55,envMapIntensity:.85}),e.netPosts,ko]];for(let[r,o,a,l]of s){let c=US(r,o,a,l);c&&i.add(c)}return e}var Ho=4,OS=()=>{},cr=Math.PI/180,Od=77.3,vh=43.75,bl=new on;function xi(i,t,e,n,s,r,o,a,l=0){bl.position.set(t,e,n),bl.rotation.set(l,s,0,"YXZ"),bl.scale.set(r,o,a),bl.updateMatrix(),i.push(bl.matrix.clone())}function zS(){let t=-2*vh,e=vh*vh-Od*Od,n=(-t+Math.sqrt(t*t-8*e))/4,s=vh-n,r=Math.atan2(n,-s)/cr;return{x:n,z:s,degFromCF:r}}function BS(i){let t={bluePad:[],yellow:[],poleWing:[],backscreen:[],fascia:[],suiteFrame:[],suiteGlass:[],suiteGlow:[],concrete:[],netPosts:[]},e=zS(),n=Od-.15,s=48,r=e.degFromCF-2.2,a=r*2*cr*n/s+.14;for(let y=0;y<s;y++){let _=-r+(y+.5)/s*(r*2),I=_*cr,A=n*Math.sin(I),P=-n*Math.cos(I),O=-Math.sin(I),B=Math.cos(I),D=Math.atan2(O,B);Math.abs(_)<9.5?(xi(t.backscreen,A-O*.25,3.3,P-B*.25,D,a,6.6,.45),xi(t.yellow,A,4.02,P,D,a,.15,.15)):(xi(t.bluePad,A,1.98,P,D,a,3.96,.36),xi(t.yellow,A,4.03,P,D,a,.15,.15))}for(let y of[-1,1]){let _=y*e.x,I=e.z;xi(t.yellow,_,10,I,0,.34,20,.34);let A=y>0?Math.PI*.25:-Math.PI*.25;xi(t.poleWing,_-y*.42,12,I+.42,A,1.05,15.6,.06)}let l=i.shell&&i.shell.plan,c=l&&l.center?l.center[0]:0,u=l&&l.center?l.center[1]:-1,h=94.1,d=[{yBase:24.45,h:2.35},{yBase:27.05,h:2.35},{yBase:29.65,h:2.15}],f=44,v=224/f,m=v*cr*h+.12;for(let y=0;y<f;y++){let _=-112+(y+.5)*v,I=Math.abs(_);if(I<6.8||Math.abs(I-62)<8.5)continue;let A=_*cr,P=c+h*Math.sin(A),O=u+h*Math.cos(A),B=-Math.sin(A),D=-Math.cos(A),$=Math.atan2(B,D);for(let H of d)xi(t.fascia,P,H.yBase,O,$,m,.34,.52),xi(t.suiteGlass,P-B*.16,H.yBase+H.h*.52,O-D*.16,$,m-.14,H.h-.38,.1),xi(t.suiteGlow,P-B*.48,H.yBase+H.h*.74,O-D*.48,$,m*.68,.28,.08),xi(t.suiteFrame,P+Math.cos(A)*(m*.48)-B*.1,H.yBase+H.h*.52,O-Math.sin(A)*(m*.48)-D*.1,$,.18,H.h,.26);xi(t.suiteFrame,P,31.88,O,$,m,.26,.55)}let g=64,S=Math.PI*2*77.7/g+.12;for(let y=0;y<g;y++){let _=(y+.5)/g*Math.PI*2,I=77.7*Math.sin(_),A=-77.7*Math.cos(_),P=Math.atan2(-Math.sin(_),Math.cos(_));xi(t.fascia,I,14.12,A,P,S,.72,.36)}let w=36,b=72.5*cr,M=287.5*cr,x=(M-b)*63.85/w+.12;for(let y=0;y<w;y++){let _=b+(y+.5)/w*(M-b),I=63.85*Math.sin(_),A=-63.85*Math.cos(_),P=Math.atan2(-Math.sin(_),Math.cos(_));xi(t.fascia,I,3.12,A,P,x,.52,.34)}for(let[y,_]of[[84,162],[198,276]])for(let I=y;I<=_;I+=13){let A=I*cr,P=51.4*Math.sin(A),O=-51.4*Math.cos(A);xi(t.netPosts,P,2.75,O,0,.07,5.5,.07)}if(l&&l.r){let y=l.r-.9,_=24;for(let I=0;I<_;I++){let A=I/_*Math.PI*2,P=c+y*Math.cos(A),O=u+y*Math.sin(A),B=Math.atan2(-Math.cos(A),-Math.sin(A));xi(t.concrete,P,20.5,O,B,.9,23,.9)}}return t}function kS(i,t,e,n){if(!e||!e.length)return null;let s=new Qe(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=OS,n!=null&&s.layers.set(n),s}function Cg({scene:i,venue:t}){let e=BS(t),n=new Re(1,1,1),s=[[n,new Me({color:"#193668",roughness:.78,metalness:.02,envMapIntensity:.6}),e.bluePad,null],[n,new Me({color:"#141924",roughness:.9,metalness:.04,envMapIntensity:.5}),e.backscreen,null],[n,new Ce({color:"#f6cf33"}),e.yellow,null],[n,new Ce({color:"#f6cf33",transparent:!0,opacity:.34,side:qe,depthWrite:!1}),e.poleWing,Ho],[n,new Me({color:"#8e95a3",roughness:.84,metalness:.04,envMapIntensity:.8}),e.fascia,null],[n,new Me({color:"#3d4350",roughness:.48,metalness:.48,envMapIntensity:.85}),e.suiteFrame,Ho],[n,new Me({color:"#7aa8d6",roughness:.12,metalness:.15,transparent:!0,opacity:.28,depthWrite:!1,envMapIntensity:1.1}),e.suiteGlass,Ho],[n,new Ce({color:"#f7d49c",transparent:!0,opacity:.44}),e.suiteGlow,Ho],[n,new Me({color:"#525866",roughness:.86,metalness:.02,envMapIntensity:.8}),e.concrete,Ho],[n,new Me({color:"#222730",roughness:.46,metalness:.55,envMapIntensity:.85}),e.netPosts,Ho]];for(let[r,o,a,l]of s){let c=kS(r,o,a,l);c&&i.add(c)}return e}var xh=4,HS=()=>{},GS=new X(0,1,0),Sl=new on;function gs(i,t,e,n,s,r,o,a,l=0){Sl.position.set(t,e,n),Sl.rotation.set(l,s,0,"YXZ"),Sl.scale.set(r,o,a),Sl.updateMatrix(),i.push(Sl.matrix.clone())}var zd=new X,Bd=new X,yh=new X,Rg=new X,Pg=new An,Ig=new X;function kd(i,t,e,n,s,r,o,a,l){zd.set(t,e,n),Bd.set(s,r,o),yh.subVectors(Bd,zd);let c=yh.length();c<1e-4||(yh.divideScalar(c),Rg.addVectors(zd,Bd).multiplyScalar(.5),Pg.setFromUnitVectors(GS,yh),Ig.set(a,c,l),i.push(new De().compose(Rg,Pg,Ig)))}function VS(i){let[t,e]=i.dir,n=[e,-t];return n[0]*i.c[0]+n[1]*i.c[1]>=0?n:[-e,t]}function WS(i){let t={vCols:[],clerestory:[],bandY:[],bandO:[],bandL:[],blackDrape:[],rigDark:[],rigGlow:[]},e=i.shell&&i.shell.plan,n=e&&e.r?e.r-1.4:64.6,s=24,r=Math.PI*2*n/s+.18;for(let f=0;f<s;f++){let p=f/s*Math.PI*2,v=Math.PI/s*.82,m=n*Math.cos(p),g=n*Math.sin(p),S=p-v,w=p+v;kd(t.vCols,m,11.2,g,n*Math.cos(S),21.6,n*Math.sin(S),.72,.85),kd(t.vCols,m,11.2,g,n*Math.cos(w),21.6,n*Math.sin(w),.72,.85),gs(t.vCols,m,5.6,g,Math.atan2(-Math.cos(p),-Math.sin(p)),1.05,11.2,.95);let b=(f+.5)/s*Math.PI*2,M=(n+.2)*Math.cos(b),x=(n+.2)*Math.sin(b),y=Math.atan2(-Math.cos(b),-Math.sin(b));gs(t.vCols,M,21.65,x,y,r,1.05,1.15);let _=(n+.7)*Math.cos(b),I=(n+.7)*Math.sin(b);gs(t.clerestory,_,19.95,I,y,r-.2,2.15,.14)}for(let f of i.blocks||[]){let p=f.parts&&f.parts[0];if(!p||!p.bands||!p.bands.length)continue;let v=p.bands[0],[m,g]=VS(p),S=v.d0||0,w=p.c[0]+m*S,b=p.c[1]+g*S,[M,x]=p.slots,y=(x-M+1)*(p.pitch||.52)+.25,_=Math.atan2(-m,-g),I=f.id.startsWith("Y")?t.bandY:f.id.startsWith("O")?t.bandO:t.bandL,A=v.y0-.28;gs(I,w-m*.22,A,b-g*.22,_,y,.26,.18)}let o=7,a=52,l=a/o;for(let f=0;f<o;f++){let p=-a/2+(f+.5)*l,v=f%2===0?0:.18;gs(t.blackDrape,p,9.75,-38.8+v,0,l+.08,19.5,.22)}let c=26.8,u=8.6,h=8,d=2*u*Math.tan(Math.PI/h)+.25;for(let f=0;f<h;f++){let p=(f+.5)/h*Math.PI*2,v=u*Math.cos(p),m=2+u*Math.sin(p),g=Math.atan2(-Math.cos(p),-Math.sin(p));gs(t.rigDark,v,c,m,g,d,.55,.55),gs(t.rigDark,v*.94,c-1.25,2+(m-2)*.94,g,1.45,1.35,.95,.22),gs(t.rigGlow,v,c-.32,m,g,.42,.08,.22);let S=f/h*Math.PI*2,w=u*Math.cos(S),b=2+u*Math.sin(S);kd(t.rigDark,w,c+.25,b,w,31.4,b,.06,.06)}return gs(t.rigDark,0,c,2,0,u*1.95,.38,.38),gs(t.rigDark,0,c,2,Math.PI/2,u*1.95,.38,.38),t}function XS(i,t,e,n){if(!e||!e.length)return null;let s=new Qe(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=HS,n!=null&&s.layers.set(n),s}function Lg({scene:i,venue:t}){let e=WS(t),n=new Re(1,1,1),s=[[n,new Cn({color:"#787f8c"}),e.vCols,xh],[n,new Ce({color:"#7fa7cc",transparent:!0,opacity:.22,depthWrite:!1}),e.clerestory,xh],[n,new Cn({color:"#c9a227"}),e.bandY,null],[n,new Cn({color:"#c86a2b"}),e.bandO,null],[n,new Cn({color:"#2f5f9e"}),e.bandL,null],[n,new Cn({color:"#101319"}),e.blackDrape,null],[n,new Cn({color:"#1f242e"}),e.rigDark,xh],[n,new Ce({color:"#d8e6f8",transparent:!0,opacity:.55}),e.rigGlow,xh]];for(let[r,o,a,l]of s){let c=XS(r,o,a,l);c&&i.add(c)}return e}var Ur=4,YS=()=>{},ur=84.39/2,wl=new on;function yi(i,t,e,n,s,r,o,a,l=0){wl.position.set(t,e,n),wl.rotation.set(l,s,0,"YXZ"),wl.scale.set(r,o,a),wl.updateMatrix(),i.push(wl.matrix.clone())}function Hd(i,t,e){let n=[];for(let s=0;s<t;s++){let r=-ur+(s+.5)/t*(2*ur);n.push({x:-i,z:r,nx:1,nz:0,len:2*ur/t,straight:"E"})}for(let s=0;s<e;s++){let r=Math.PI-(s+.5)/e*Math.PI;n.push({x:i*Math.cos(r),z:ur+i*Math.sin(r),nx:-Math.cos(r),nz:-Math.sin(r),len:Math.PI*i/e,straight:null})}for(let s=0;s<t;s++){let r=ur-(s+.5)/t*(2*ur);n.push({x:i,z:r,nx:-1,nz:0,len:2*ur/t,straight:"W"})}for(let s=0;s<e;s++){let r=-((s+.5)/e)*Math.PI;n.push({x:i*Math.cos(r),z:-ur+i*Math.sin(r),nx:-Math.cos(r),nz:-Math.sin(r),len:Math.PI*i/e,straight:null})}return n}function qS(i){let t={boardFrame:[],boardFace:[],lightHousing:[],lightGlow:[],vipFrame:[],vipGlass:[],vipGlow:[],fascia:[],ribbon:[]};for(let l of[-1,1]){let c=l*139.2,u=l>0?Math.PI:0,h=22.53,d=8.96,f=29.6+d/2;yi(t.boardFrame,0,f,c,u,h+1.2,d+1.2,.9),yi(t.boardFace,0,f,c-l*.48,u,h,d,.12);for(let p of[-8.2,8.2])yi(t.boardFrame,p,28,c+l*.35,u,.9,3.6,.9),yi(t.boardFrame,p,40.3,c+l*.35,u,.65,3.4,.65)}let e=Hd(70.5,12,16);for(let l of e){let c=Math.atan2(l.nx,l.nz);yi(t.lightHousing,l.x,41.45,l.z,c,Math.min(4.6,l.len*.68),.55,.85,.42),yi(t.lightGlow,l.x+l.nx*.38,41.22,l.z+l.nz*.38,c,Math.min(4.2,l.len*.62),.28,.14,.42)}let n=16,s=76,r=s/n;for(let l=0;l<n;l++){let c=-s/2+(l+.5)*r,u=-Math.PI/2;yi(t.vipGlass,80.6,10.25,c,u,r-.12,2.35,.12),yi(t.vipFrame,80.5,9,c,u,r+.08,.24,.45),yi(t.vipFrame,80.5,11.52,c,u,r+.08,.26,.45),yi(t.vipFrame,80.45,10.25,-s/2+l*r,u,.18,2.6,.32),yi(t.vipGlow,81.05,10.95,c,u,r*.72,.28,.08),yi(t.vipFrame,79.1,11.74,c,u,r+.1,.18,2.4)}let o=Hd(69.1,14,18);for(let l of o){let c=Math.atan2(l.nx,l.nz);yi(t.fascia,l.x,11.68,l.z,c,l.len+.16,.76,.38),l.straight&&yi(t.ribbon,l.x+l.nx*.22,11.72,l.z+l.nz*.22,c,l.len+.1,.42,.08)}let a=Hd(51.6,12,16);for(let l of a){let c=Math.atan2(l.nx,l.nz);yi(t.fascia,l.x,.54,l.z,c,l.len+.14,1.08,.32)}return t}function KS(i,t,e,n){if(!e||!e.length)return null;let s=new Qe(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=YS,n!=null&&s.layers.set(n),s}function Dg({scene:i,venue:t}){let e=qS(t),n=new Re(1,1,1),s=[[n,new Cn({color:"#202530"}),e.boardFrame,Ur],[n,new Ce({color:"#1c3352"}),e.boardFace,Ur],[n,new Cn({color:"#242933"}),e.lightHousing,Ur],[n,new Ce({color:"#e8f3ff",transparent:!0,opacity:.85}),e.lightGlow,Ur],[n,new Cn({color:"#434956"}),e.vipFrame,Ur],[n,new Ce({color:"#7aa6d4",transparent:!0,opacity:.25,depthWrite:!1}),e.vipGlass,Ur],[n,new Ce({color:"#f6d49b",transparent:!0,opacity:.42}),e.vipGlow,Ur],[n,new Cn({color:"#8a919e"}),e.fascia,null],[n,new Ce({color:"#1c4a8a"}),e.ribbon,null]];for(let[r,o,a,l]of s){let c=KS(r,o,a,l);c&&i.add(c)}return e}var Fn=4,ZS=()=>{},Tl=new on;function Ae(i,t,e,n,s,r,o,a,l=0){Tl.position.set(t,e,n),Tl.rotation.set(l,s,0,"YXZ"),Tl.scale.set(r,o,a),Tl.updateMatrix(),i.push(Tl.matrix.clone())}function Gd(i,t,e,n){if(!e||!e.length)return null;let s=new Qe(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=ZS,n!=null&&s.layers.set(n),s}function $S(){let i={bezel:[],catwalk:[],ribbon:[],cedar:[],concrete:[],cornerWall:[],upperWall:[],vipFrame:[],vipGlass:[],vipGlow:[],lightGlow:[]},t=(r,o)=>23+98e-5*(r*r+o*o),e=Math.SQRT1_2;for(let r of[-1,1]){let o=r>0?-Math.PI/2:Math.PI/2;Ae(i.bezel,r*27.38,5.05,0,o,69.6,.56,.16),Ae(i.ribbon,r*27.28,5.05,0,o,69.2,.34,.06),Ae(i.bezel,r*41.28,14.96,0,o,76.6,.56,.16),Ae(i.ribbon,r*41.18,14.96,0,o,76.2,.34,.06),r>0&&(Ae(i.bezel,0,10.58,38.38,Math.PI,61,.56,.16),Ae(i.ribbon,0,10.58,38.28,Math.PI,60.6,.34,.06));let a=10,l=58,c=l/a;for(let u=0;u<a;u++){let h=-l/2+(u+.5)*c;Ae(i.vipGlass,r*40.95,13.65,h,o,c-.14,1.85,.1),Ae(i.vipFrame,r*40.85,12.68,h,o,c+.06,.2,.38),Ae(i.vipFrame,r*40.85,14.62,h,o,c+.06,.2,.38),Ae(i.vipFrame,r*40.82,13.65,-l/2+u*c,o,.16,2,.28),Ae(i.vipGlow,r*41.35,14.15,h,o,c*.68,.24,.08)}}for(let r of[-1,1])for(let o of[-1,1]){let a=Math.atan2(-r,-o),l=r*e,c=o*e,u=r*o<0,h=r*25.3,d=o*36.5;Ae(i.concrete,h+l*.4,5.2,d+c*.4,a,7.6,.72,1.4),Ae(i.cornerWall,h+l*1.4,2.45,d+c*1.4,a,7.4,4.9,1.2),Ae(i.bezel,h-l*.32,5.05,d-c*.32,a,7.4,.54,.14),Ae(i.ribbon,h-l*.39,5.05,d-c*.39,a,7.1,.32,.06),Ae(i.vipGlass,h-l*.2,6.02,d-c*.2,a,7.3,.96,.08),Ae(i.vipFrame,h-l*.2,6.52,d-c*.2,a,7.4,.08,.12),Ae(i.cornerWall,r*35,5.25,o*40.5,a,11.5,10.5,2.2);let f=r*37.9,p=o*42.6;if(Ae(i.concrete,f+l*2,15.18,p+c*2,a,12.6,.64,4.4),Ae(i.bezel,f-l*.3,14.96,p-c*.3,a,12.6,.56,.16),Ae(i.ribbon,f-l*.38,14.96,p-c*.38,a,12.2,.34,.06),Ae(i.vipGlass,f-l*.16,15.96,p-c*.16,a,12.4,.94,.08),Ae(i.vipFrame,f-l*.16,16.45,p-c*.16,a,12.5,.08,.12),Ae(i.cornerWall,f+l*3.8,12.75,p+c*3.8,a,11.4,4.5,1.4),u){let v=r*40.2,m=o*50;Ae(i.concrete,v+l*2.8,19.15,m+c*2.8,a,10.6,7.6,5.6),Ae(i.vipFrame,v-l*.08,19.8,m-c*.08,a,10.8,.28,.34),Ae(i.vipFrame,v-l*.08,22.85,m-c*.08,a,10.8,.34,.38),Ae(i.vipGlass,v-l*.06,21.15,m-c*.06,a,7.6,1.45,.12),Ae(i.vipFrame,v-l*.12,20.38,m-c*.12,a,7.8,.16,.22),Ae(i.vipFrame,v-l*.12,21.92,m-c*.12,a,7.8,.16,.22),Ae(i.vipGlow,v+l*.35,21.45,m+c*.35,a,6,.24,.08);let g=r*46.8,S=o*41.8;Ae(i.concrete,g+l*1.4,17.65,S+c*1.4,a,5.2,4.5,3.2)}else{let v=r*40.4,m=o*45.8;Ae(i.concrete,v+l*1.2,17.15,m+c*1.2,a,16,3.5,2.8),Ae(i.concrete,r*38.4,19.2,o*58.6,0,2.2,7.6,3.4)}}let n=21.8,s=1.3;for(let r of[-1,1]){let o=r>0?-Math.PI/2:Math.PI/2,a=r>0?Math.PI:0;for(let l=-42.2;l<=42.2;l+=s){let c=t(r*55.6,l)+.45;Ae(i.cedar,r*55.55,(n+c)/2,l,o,.26,c-n,.24)}Ae(i.upperWall,r*56.05,24.5,0,o,85.4,10.5,.55),Ae(i.upperWall,r*55.45,n-.16,0,o,85.6,.42,.38);for(let l=-37.2;l<=37.2;l+=s){let c=t(l,r*60.6)+.45;Ae(i.cedar,l,(n+c)/2,r*60.55,a,.26,c-n,.24)}Ae(i.upperWall,0,24.5,r*61.05,a,75.4,10.5,.55),Ae(i.upperWall,0,n-.16,r*60.45,a,75.6,.42,.38)}for(let r of[-1,1])for(let o of[-1,1]){let a=Math.atan2(-r,-o),l=r*e,c=o*e,u=r*46.6,h=o*51.6;Ae(i.upperWall,u+l*.55,22.8,h+c*.55,a,26.2,16.5,.65),Ae(i.upperWall,u-l*.12,n-.16,h-c*.12,a,26,.42,.38);let f=Math.floor(25.4/s);for(let p=0;p<=f;p++){let v=p/f,m=r*(55.6-18*v),g=o*(42.6+18*v),S=t(m,g)+.45;Ae(i.cedar,m,(n+S)/2,g,a,.26,S-n,.24)}}for(let r of[-15,15]){Ae(i.catwalk,r,22.95,2,0,1,.34,62);for(let o=-26;o<=30;o+=8)Ae(i.catwalk,r,22.6,o,0,1.35,.24,.72),Ae(i.lightGlow,r,22.45,o,0,1.1,.1,.46)}for(let r of[-22,26])Ae(i.catwalk,0,23,r,0,31,.32,.85);return i}function Ng({scene:i,ceilingGroup:t=null}){let e=$S(),n=new Re(1,1,1),s=t||i,r=Fr(new Me({color:"#5c6472",roughness:.84,metalness:.04,envMapIntensity:.8}),{scale:.34,seamY:2.4,strength:.13}),o=[[i,n,new Me({color:"#181b22",roughness:.46,metalness:.55,envMapIntensity:.85}),e.bezel,Fn],[s,n,new Me({color:"#181b22",roughness:.46,metalness:.55,envMapIntensity:.85}),e.catwalk,Fn],[i,n,new Ce({color:"#2563a8"}),e.ribbon,null],[s,n,new Me({color:"#846243",roughness:.76,metalness:0,envMapIntensity:.72}),e.cedar,Fn],[i,n,r,e.concrete,Fn],[i,n,new Me({color:"#242830",roughness:.9,metalness:.04,envMapIntensity:.58}),e.cornerWall,Fn],[s,n,new Me({color:"#242830",roughness:.9,metalness:.04,envMapIntensity:.58}),e.upperWall,Fn],[i,n,new Me({color:"#3b414e",roughness:.48,metalness:.48,envMapIntensity:.85}),e.vipFrame,Fn],[i,n,new Me({color:"#7aa6d4",roughness:.12,metalness:.15,transparent:!0,opacity:.28,depthWrite:!1,envMapIntensity:1.1}),e.vipGlass,Fn],[i,n,new Ce({color:"#f6d49b",transparent:!0,opacity:.42}),e.vipGlow,Fn],[s,n,new Ce({color:"#eef6ff",transparent:!0,opacity:.82}),e.lightGlow,Fn]];for(let[a,l,c,u,h]of o){let d=Gd(l,c,u,h);d&&a.add(d)}return e}function JS(){let i={catwalk:[],lightGlow:[],concrete:[],boardFrame:[],boardFace:[],vipGlass:[],vipGlow:[]},t=[{r:7.2,y:25.35,n:16,w:.45,h:.35,glow:!0,glowOp:"oculus"},{r:18.5,y:23.65,n:24,w:.85,h:.42,glow:!0,glowOp:"lamp"},{r:33.5,y:21.35,n:32,w:.85,h:.42,glow:!0,glowOp:"lamp"}];for(let n of t){let s=Math.PI*2*n.r/n.n+.12;for(let r=0;r<n.n;r++){let o=(r+.5)/n.n*Math.PI*2,a=n.r*Math.cos(o),l=n.r*Math.sin(o),c=Math.atan2(-Math.cos(o),-Math.sin(o));Ae(i.catwalk,a,n.y,l,c,s,n.h,n.w),(n.glowOp==="oculus"||r%2===0)&&Ae(i.lightGlow,a,n.y-n.h*.62,l,c,s*.68,.12,.36)}}let e=24;for(let n=0;n<e;n++){let s=n/e*Math.PI*2,r=52.1*Math.cos(s),o=52.1*Math.sin(s),a=Math.atan2(-Math.cos(s),-Math.sin(s));Ae(i.concrete,r,13.5,o,a,.85,11.4,.95)}for(let n of[-1,1]){let s=n>0?Math.PI:0;Ae(i.boardFrame,0,14.5,n*50.4,s,12.8,4.4,.65),Ae(i.boardFace,0,14.5,n*50.04,s,12,3.8,.1)}for(let n of[-14.5,-10,10,14.5])Ae(i.vipGlass,n,10.2,50.3,Math.PI,4.1,2,.1),Ae(i.boardFrame,n,9.15,50.25,Math.PI,4.4,.22,.36),Ae(i.boardFrame,n,11.25,50.25,Math.PI,4.4,.22,.36),Ae(i.vipGlow,n,10.65,50.7,Math.PI,3,.24,.08);return i}function Fg({scene:i,ceilingGroup:t=null}){let e=JS(),n=new Re(1,1,1),s=t||i,r=[[s,n,new Me({color:"#2b303a",roughness:.44,metalness:.58,envMapIntensity:.88}),e.catwalk,Fn],[s,n,new Ce({color:"#e6f2ff",transparent:!0,opacity:.78}),e.lightGlow,Fn],[i,n,new Me({color:"#6a717e",roughness:.86,metalness:.02,envMapIntensity:.8}),e.concrete,Fn],[i,n,new Me({color:"#232833",roughness:.46,metalness:.52,envMapIntensity:.85}),e.boardFrame,Fn],[i,n,new Ce({color:"#1c3352"}),e.boardFace,Fn],[i,n,new Me({color:"#7aa6d4",roughness:.12,metalness:.15,transparent:!0,opacity:.28,depthWrite:!1,envMapIntensity:1.1}),e.vipGlass,Fn],[i,n,new Ce({color:"#f6d49b",transparent:!0,opacity:.42}),e.vipGlow,Fn]];for(let[o,a,l,c,u]of r){let h=Gd(a,l,c,u);h&&o.add(h)}return e}function jS(){let i={steel:[],lightGlow:[],cedar:[],doorDark:[],doorGlow:[],blackDrape:[]};for(let r of[-36,-18,0,18,36])Ae(i.lightGlow,r,19.82,34,0,.36,.12,130);for(let r of[-1,1])for(let o=-87.5;o<=87.5;o+=17.5)Ae(i.steel,r*47.58,10,o,0,.48,20,1.05);for(let r of[-35,0,35])Ae(i.steel,0,13.02,r,0,95.4,.42,.55);let t=[-55,-17,18,55,92];for(let r of t){let o=-Math.PI/2;Ae(i.doorDark,47.62,1.35,r,o,5.2,2.7,.24),Ae(i.cedar,47.42,3.05,r,o,6.4,.72,.36),Ae(i.cedar,47.42,1.35,r-2.9,o,.56,2.7,.36),Ae(i.cedar,47.42,1.35,r+2.9,o,.56,2.7,.36),Ae(i.doorGlow,47.38,2.76,r,o,4.6,.12,.12)}let e=9,n=92,s=n/e;for(let r=0;r<e;r++){let o=-n/2+(r+.5)*s;Ae(i.blackDrape,o,6.5,-31.5+(r%2===0?0:.18),0,s+.08,13,.22)}return i}function Ug({scene:i,ceilingGroup:t=null}){let e=jS(),n=new Re(1,1,1),s=t||i,r=[[i,n,new Me({color:"#3a404c",roughness:.44,metalness:.62,envMapIntensity:.88}),e.steel,Fn],[s,n,new Ce({color:"#ebf4ff",transparent:!0,opacity:.72}),e.lightGlow,Fn],[i,n,new Me({color:"#9c744c",roughness:.76,metalness:0,envMapIntensity:.7}),e.cedar,Fn],[i,n,new Ce({color:"#0b0d12"}),e.doorDark,Fn],[i,n,new Ce({color:"#f6d79c",transparent:!0,opacity:.65}),e.doorGlow,Fn],[i,n,new Me({color:"#11141b",roughness:.94,metalness:0,envMapIntensity:.4}),e.blackDrape,null]];for(let[o,a,l,c,u]of r){let h=Gd(a,l,c,u);h&&o.add(h)}return e}var Og=()=>{};function Al(i,t,e,n=0){if(!e.length)return null;let s=new Qe(i,t,e.length);s.raycast=Og;for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.layers.set(n),s}function Vd(i,t,e,n=0){let s=e.reduce((l,[,c])=>l+c.length,0);if(!s)return null;let r=new Qe(i,t,s);r.raycast=Og;let o=new Zt,a=0;for(let[l,c]of e){o.set(l);for(let u of c)r.setMatrixAt(a,u),r.setColorAt(a++,o)}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.layers.set(n),r}function QS(i){let t=i.floor||{w:54,d:76,chamfer:0};if(t.shape&&t.shape.length>=3)return t.shape;let e=t.w/2,n=t.d/2,s=t.chamfer||0;return s>.1?[[-e+s,-n],[e-s,-n],[e,-n+s],[e,n-s],[e-s,n],[-e+s,n],[-e,n-s],[-e,-n+s]]:[[-e,-n],[e,-n],[e,n],[-e,n]]}var tw=[1.15,1.55],ls=1440;function ew({venue:i,prod:t,seats:e,zStage:n}){if(!t||!n)return(v,m,g,S,w,b)=>b;let s=t.venues&&t.venues[i.id]||{},r=new Set(s.behind||[]),o=[],a=t.cage;a&&o.push([a.at[0],a.at[1]+1.5,n(a.at[2])]);let l=(Array.isArray(t.screens)?t.screens:[]).find(v=>v.feed==="penlight"),c=l?(s.screens&&s.screens[l.id]||{}).at||l.at:[0,10,1];o.push([c[0],c[1],n(c[2])]);let u=r.size?e.filter(v=>!r.has(v.block)):e,h=u.length,d=Math.PI*2,f=v=>Math.min(ls-1,Math.floor((v+Math.PI)/d*ls)),p=o.map(([v,m,g])=>{let S=new Uint16Array(h),w=new Uint32Array(ls+1);for(let A=0;A<h;A++)w[(S[A]=f(Math.atan2(u[A].x-v,u[A].z-g)))+1]++;for(let A=0;A<ls;A++)w[A+1]+=w[A];let b=w.slice(),M=new Float32Array(h),x=new Float32Array(h),y=new Float32Array(h),_=new Float32Array(ls),I=new Float32Array(ls);_.fill(1/0),I.fill(-1/0);for(let A=0;A<h;A++){let P=S[A],O=b[P]++,B=u[A];M[O]=B.x,x[O]=B.y,y[O]=B.z,B.y<_[P]&&(_[P]=B.y),B.y>I[P]&&(I[P]=B.y)}return{x:v,y:m,z:g,start:w,xs:M,ys:x,zs:y,binMinY:_,binMaxY:I}});return(v,m,g,S,w,b,M,x=1.2)=>{let y=Math.cos(g),_=-Math.sin(g),I=Math.sin(g),A=Math.cos(g),P=M-x,O=S+.02,B=w+.02,D=b;for(let $=0;$<p.length;$++){let H=p[$],q=H.x,mt=H.y,st=H.z,z=(q-v)*y+(st-m)*_,L=(q-v)*I+(st-m)*A,ut=Math.atan2(v-q,m-st),gt=0,nt=0;for(let oe=-1;oe<=1;oe+=2)for(let Lt=-1;Lt<=1;Lt+=2){let Wt=oe*O,qt=Lt*B,te=Math.atan2(v+y*Wt+I*qt-q,m+_*Wt+A*qt-st)-ut;te>Math.PI?te-=d:te<-Math.PI&&(te+=d),te<gt&&(gt=te),te>nt&&(nt=te)}let Q=Math.floor((ut+gt+Math.PI)/d*ls),tt=Math.floor((ut+nt+Math.PI)/d*ls),{start:At,xs:ot,ys:Gt,zs:re,binMinY:Vt,binMaxY:Ut}=H;for(let oe=Q;oe<=tt;oe++){let Lt=(oe%ls+ls)%ls,Wt=At[Lt],qt=At[Lt+1];if(Wt!==qt&&!(mt>M&&Vt[Lt]+1.15>M)&&!(mt<D&&Ut[Lt]+1.55<D))for(let te=Wt;te<qt;te++){let Yt=Gt[te];if(mt>M&&Yt+1.15>M||mt<D&&Yt+1.55<D)continue;let me=(ot[te]-v)*y+(re[te]-m)*_-z,Qt=(ot[te]-v)*I+(re[te]-m)*A-L,Kt=0,le=1;if(Math.abs(me)>1e-9){let ae=(-O-z)/me,K=(O-z)/me;ae<K?(ae>Kt&&(Kt=ae),K<le&&(le=K)):(K>Kt&&(Kt=K),ae<le&&(le=ae))}else if(Math.abs(z)>O)continue;if(!(Kt>le)){if(Math.abs(Qt)>1e-9){let ae=(-B-L)/Qt,K=(B-L)/Qt;ae<K?(ae>Kt&&(Kt=ae),K<le&&(le=K)):(K>Kt&&(Kt=K),ae<le&&(le=ae))}else if(Math.abs(L)>B)continue;if(!(Kt>le))for(let ae=0;ae<2;ae++){let K=Yt+tw[ae]-mt,be=mt+K*Kt,xe=mt+K*le,pe=be<xe?be:xe,Dt=be>xe?be:xe;if(!(pe>M||Dt<D)&&(D+=(Math.floor((Dt-D)*2)+1)*.5,D>P))return null}}}}}return D}}function nw({venue:i,prod:t,seats:e,zStage:n,big:s,bowl:r=null}){let a=(C,U)=>C*65536+U,l=new Map,c=new Map,u=0,h=1/0,d=1/0,f=-1/0,p=!1,v=new Set,m=new Set;for(let C=0;C<e.length;C++){let U=e[C],j=a(Math.floor(U.x/2),Math.floor(U.z/2)),J=l.get(j);if(J?(J.list.push(U),U.y<J.minY&&(J.minY=U.y),U.y>J.maxY&&(J.maxY=U.y)):(J={list:[U],minY:U.y,maxY:U.y},l.set(j,J)),U.kind==="floor"){p=!0,U.z<d&&(d=U.z),U.z>f&&(f=U.z),v.add(Math.round(U.x*10)/10),m.add(Math.round(U.z*10)/10);continue}U.y>u&&(u=U.y),U.y<h&&(h=U.y);let N=c.get(U.block);N||(N=new Map,c.set(U.block,N));let ft=Math.round(U.yaw*100),at=N.get(ft);at||(at=new Map,N.set(ft,at));let vt=at.get(U.row);if(!vt){let Rt=U.yaw,Z=Math.cos(Rt),dt=-Math.sin(Rt);vt={rowNum:U.row,y:U.y,yaw:Rt,ax:Z,az:dt,nx:Math.sin(Rt),nz:Math.cos(Rt),ts:[],sx:0,sz:0,n:0},at.set(U.row,vt)}let Ct=U.x*vt.ax+U.z*vt.az;vt.ts.push(Ct),vt.sx+=U.x,vt.sz+=U.z,vt.n++}function g(C,U,j,J,N,ft,at){let vt=Math.cos(j),Ct=-Math.sin(j),Rt=Math.sin(j),Z=Math.cos(j),dt=J+.23,rt=N+.22,G=Math.abs(vt)*dt+Math.abs(Rt)*rt+.05,it=Math.abs(Ct)*dt+Math.abs(Z)*rt+.05,_t=Math.floor((C-G)/2),Ft=Math.floor((C+G)/2),Y=Math.floor((U-it)/2),ee=Math.floor((U+it)/2);for(let Ht=_t;Ht<=Ft;Ht++)for(let $t=Y;$t<=ee;$t++){let kt=l.get(a(Ht,$t));if(!kt||kt.maxY+2.1<=ft||kt.minY>=at)continue;let Xt=kt.list;for(let ne=0;ne<Xt.length;ne++){let he=Xt[ne];if(he.y+2.1<=ft||he.y>=at)continue;let de=he.x-C,fe=he.z-U,jt=de*vt+fe*Ct,We=de*Rt+fe*Z;if(Math.abs(jt)<dt&&Math.abs(We)<rt)return!1}}return!0}let S=ew({venue:i,prod:t,seats:e,zStage:n});function w(C){let U=C.px+C.ax*(C.t1-C.mid+.23),j=C.pz+C.az*(C.t1-C.mid+.23),J=U+C.ax*.6,N=j+C.az*.6,ft=Math.floor((J-1.6)/2),at=Math.floor((J+1.6)/2),vt=Math.floor((N-1.6)/2),Ct=Math.floor((N+1.6)/2),Rt=.85;for(let Z=ft;Z<=at;Z++)for(let dt=vt;dt<=Ct;dt++){let rt=l.get(a(Z,dt));if(!rt||rt.maxY<C.y-.8||rt.minY>C.y+.8)continue;let G=rt.list;for(let it=0;it<G.length;it++){let _t=G[it];if(Math.abs(_t.y-C.y)>.8)continue;let Ft=_t.x-U,Y=_t.z-j,ee=Ft*C.ax+Y*C.az,Ht=Ft*C.nx+Y*C.nz;if(ee>.05&&Math.abs(Ht)<.65){let $t=ee-.23;$t<Rt&&(Rt=$t)}}}return{eX:U,eZ:j,gap:Math.max(0,Rt)}}let b=[];for(let C of c.values())for(let U of C.values()){let j=[];for(let J of U.values()){J.ts.sort((Z,dt)=>Z-dt);let N=J.ts[0],ft=J.ts[J.ts.length-1],at=J.sx/J.n,vt=J.sz/J.n,Ct=at*J.ax+vt*J.az,Rt=(N+ft)/2;j.push({rowNum:J.rowNum,y:J.y,yaw:J.yaw,ax:J.ax,az:J.az,nx:J.nx,nz:J.nz,ts:J.ts,t0:N,t1:ft,tc:Ct,mid:Rt,width:ft-N,px:at+J.ax*(Rt-Ct),pz:vt+J.az*(Rt-Ct)})}if(j.sort((J,N)=>J.y-N.y),j.length){let J=1/0,N=-1/0;for(let ft of j)ft.t0<J&&(J=ft.t0),ft.t1>N&&(N=ft.t1);b.push({rows:j,partT0:J,partT1:N,partMid:(J+N)/2,partW:N-J})}}let M=(C,U,j,J,N,ft,at,vt,Ct=0)=>{let Rt=Math.cos(N),Z=Math.sin(N),dt=new De;if(Ct===0)dt.set(Rt*ft,0,Z*vt,U,0,at,0,j,-Z*ft,0,Rt*vt,J,0,0,0,1);else{let rt=Math.cos(Ct),G=Math.sin(Ct);dt.set(Rt*ft,Z*G*at,Z*rt*vt,U,0,rt*at,-G*vt,j,-Z*ft,Rt*G*at,Rt*rt*vt,J,0,0,0,1)}C.push(dt)},x=[],y=[],_=[],I=[],A=[],P=[],O=[],B=[],D=[],$=[],H=[],q=[],mt=[],st=[],z=[],L=[],ut=[],gt=[],nt=[],Q=[],tt=[],At=[],ot=[],Gt=[],re=[],Vt=i.shell||{walls:{x:57,z:62},roof:{y0:25,k:0}},Ut=Vt.roof||{y0:25,k:0},oe=(C,U)=>Oo(i,C,U),Lt=!!Ut.open,Wt=Ut.y0?Ut.y0-3:u+14,qt=Math.min(Wt,u+13),te=u<8?0:u*.65,Yt=0,me=Vt.canopy||{depth:28,outerY:qt,innerY:qt},Qt=2.2,Kt=C=>{let U=C.rows[C.rows.length-1];return!b.some(j=>{let J=j.rows[j.rows.length-1];if(J.y<=U.y||J.nx*U.nx+J.nz*U.nz<.9)return!1;let N=J.px-U.px,ft=J.pz-U.pz,at=-(N*U.nx+ft*U.nz),vt=Math.abs(N*U.ax+ft*U.az);return at>1&&at<40&&vt<C.partW/2})},le=[],ae=i.railStyle==="bars4",K=i.id==="taipei-dome"&&!!i.frames;!K&&!r&&(r=dh(e));function be(C,U,j,J,N,ft,at){if(ae){if(at>=8){if(ft<.4||!g(C,U,j,ft/2-.02,.12,at,at+.72))return;M(y,C,at+.085,U,j,ft,.17,.2);for(let Z=0;Z<4;Z++){let dt=at+.25+Z*.44/3;M(I,C,dt,U,j,ft,Z===3?.048:.026,Z===3?.048:.026)}let Rt=Math.max(2,Math.round(ft/1.8)+1);for(let Z=0;Z<Rt;Z++){let dt=-ft/2+.08+(ft-.16)*Z/Math.max(1,Rt-1);M(A,C+J*dt,at+.43,U+N*dt,j,.04,.54,.04)}return}if(ft<.4||!g(C,U,j,ft/2-.02,.12,at,at+.65))return;M(x,C,at+.225,U,j,ft,.45,.24),M(I,C,at+.58,U,j,ft,.045,.045);let Ct=Math.max(2,Math.round(ft/2.2)+1);for(let Rt=0;Rt<Ct;Rt++){let Z=-ft/2+.08+(ft-.16)*Rt/Math.max(1,Ct-1);M(A,C+J*Z,at+.515,U+N*Z,j,.036,.14,.036)}return}if(ft<.4||!g(C,U,j,ft/2-.02,.12,at,at+.55))return;M(_,C,at+.23,U,j,ft,.46,.03),M(I,C,at+.47,U,j,ft,.05,.05);let vt=Math.max(2,Math.round(ft/2.2)+1);for(let Ct=0;Ct<vt;Ct++){let Rt=-ft/2+.08+(ft-.16)*Ct/Math.max(1,vt-1);M(A,C+J*Rt,at+.235,U+N*Rt,j,.045,.47,.045)}}function xe(C,U,j,J,N,ft,at,vt=!0){return K?N<.34||!g(C,j,J.yaw,N/2,.44,U-ft-.1,U+.35)?!1:(M(H,C+J.nx*.2,U-ft*.55,j+J.nz*.2,J.yaw,N,.22,.44),M(H,C-J.nx*.2,U-ft*.12,j-J.nz*.2,J.yaw,N,.22,.44),at&&(M(q,C+J.nx*.41,U-ft*.44,j+J.nz*.41,J.yaw,N-.06,.03,.04),M(q,C+J.nx*.01,U-ft*.01,j+J.nz*.01,J.yaw,N-.06,.03,.04)),!0):N<.34||!g(C,j,J.yaw,N/2,.38,U-ft-.1,U+.35)?!1:(vt&&(vt=g(C+J.nx*.55,j+J.nz*.55,J.yaw,N/2,.18,U-ft-.1,U)),M(H,C,U-.045,j,J.yaw,N,.12,.77),vt&&M(H,C+J.nx*.55,U-ft*.75-.03,j+J.nz*.55,J.yaw,N,ft*.5+.06,.36),at&&(M(q,C+J.nx*.37,U+.005,j+J.nz*.37,J.yaw,N-.06,.03,.04),vt&&M(q,C+J.nx*.72,U-ft*.5-.01,j+J.nz*.72,J.yaw,N-.06,.03,.04)),!0)}let pe=(C,U,j)=>({x:C.px+C.ax*(j-C.mid),z:C.pz+C.az*(j-C.mid)}),Dt=(C,U,j,J,N,ft)=>{let at=[0];for(let vt=.5;vt<=ft-1.2;vt+=.5)at.push(vt);for(let vt of at)if(g(C,U,j,J,N,vt+.08,ft))return vt;return null},wt=i.floor||{w:54,d:76},Nt=!K&&!Lt&&h>=5&&h<=7?wt.w/2+wt.d/2-(wt.chamfer||0):null,Jt=[];for(let C=0;C<=4;C++)for(let U=0;U<=4;U++)Jt.push([C*.25,U*.25]);Jt.sort((C,U)=>C[0]+C[1]-U[0]-U[1]||Math.max(...C)-Math.max(...U));function F(C,U,j,J,N){for(let[ft,at]of Jt){let vt=J-ft-at;if(vt<.4)continue;let Ct=(ft-at)/2,Rt=U+C.ax*Ct,Z=j+C.az*Ct;if(N(Rt,Z,vt))return{x:Rt,z:Z,w:vt}}return null}function T(C,U,j,J,N,ft,at=0,vt=0,Ct=0){let Z=F(C,U,j,J,(ee,Ht,$t)=>g(ee+C.nx*.5,Ht+C.nz*.5,C.yaw,$t/2-.02,.14,N-.2,N+1));if(!Z)return null;let{x:dt,z:rt,w:G}=Z,it=dt+C.nx*.5,_t=rt+C.nz*.5,Ft=G/2,Y=null;if(N<=6.5&&g(it,_t,C.yaw,Ft-.02,.2,.2,N-.1))M(x,it,(N+.44)/2,_t,C.yaw,G,N+.44,.28),g(it,_t,C.yaw,Ft-.02,.18,N+.1,N+.55)&&M(y,it,N+.29,_t,C.yaw,G,.32,.34);else{let ee=it-C.nx*1.25,Ht=_t-C.nz*1.25,$t=(Xt,ne)=>g(it,_t,C.yaw,Ft-.02,.14,ne,N+1)&&g(ee,Ht,C.yaw,Ft-.02,1.35,ne,N+.45)?Xt:0,kt=N>6.5&&$t(2.2,N-1.75)||N>4&&$t(1.5,N-1.05)||.65;if(M(y,it,N+.45-kt/2,_t,C.yaw,G,kt,.24),N>=4&&vt!==null&&Ct!==null){let Xt=ft?.26:.14,ne=dt+C.nx*Xt,he=rt+C.nz*Xt,de=N-.35;Y=Dt(ne,he,C.yaw,Ft-.05+at,.24,de),Y!==null&&(Y=Math.max(Y,vt,Ct)),Y!==null&&(Y=S(ne,he,C.yaw,Ft,.22,Y,de)),Y!==null&&de-Y>=1.2?M(P,ne,Y+(de-Y)/2,he,C.yaw,G,de-Y,.44):Y=null}}return be(it,_t,C.yaw,C.ax,C.az,G,N+.45),le.push({x:it,z:_t,nx:C.nx,nz:C.nz,hw:Ft}),Y}function V(C,U,j,J,N,ft,at,vt){for(let Ct=ft;Ct-N>=.2;Ct-=Math.max(.3,(ft-N)*.25)){let Rt=(N+Ct)/2,Z=(Ct-N)/2,dt=at-vt,rt=F(C,U-C.nx*Rt,j-C.nz*Rt,J,(G,it,_t)=>g(G,it,C.yaw,_t/2-.06,Math.max(.05,Z-.12),dt+.05,at+.25));if(rt)return S(rt.x,rt.z,C.yaw,rt.w/2,Z,dt,at,0)!==dt?!1:(M(D,rt.x,at-vt/2,rt.z,C.yaw,rt.w,vt,Z*2),!0)}return!1}function ct(C,U,j,J,N){let ft=1/0,at=0,vt=9,Ct=J/2,Rt=vt/2,Z=U-C.nx*Rt,dt=j-C.nz*Rt,rt=Math.abs(C.ax)*Ct+Math.abs(C.nx)*Rt+.05,G=Math.abs(C.az)*Ct+Math.abs(C.nz)*Rt+.05,it=N-.6,_t=N+7;for(let Ft=Math.floor((Z-rt)/2);Ft<=Math.floor((Z+rt)/2);Ft++)for(let Y=Math.floor((dt-G)/2);Y<=Math.floor((dt+G)/2);Y++){let ee=l.get(a(Ft,Y));if(!ee||ee.maxY<it||ee.minY>_t)continue;let Ht=ee.list;for(let $t=0;$t<Ht.length;$t++){let kt=Ht[$t];if(kt.y<it||kt.y>_t)continue;let Xt=kt.x-U,ne=kt.z-j,he=-(Xt*C.nx+ne*C.nz);he>.7&&he<ft&&Math.abs(Xt*C.ax+ne*C.az)<Ct&&(ft=he,at=kt.y)}}return ft<vt?{g:ft,y:at}:null}function ht(C,U,j,J,N,ft=0){let at=Math.max(0,N+1.4-(Lt?4.5:6)),vt=.8,Ct=ct(C,U,j,J,N),Rt=Ct&&Ct.y>N-.1?Math.max(N+.15,Ct.y+.44):1/0,Z=(rt,G,it)=>{for(let _t of[1.4,.9,.45,.15]){let Ft=Math.min(N+_t,Rt),Y=at;for(;Y<Ft-.6&&!(g(rt,G,C.yaw,it/2-.04,.25,Y+.08,Ft+.2)&&(!ft||g(rt,G,C.yaw,it/2+ft,.25,Y+.08,N-1)));)Y+=.5;if(!(Y>=Ft-.6)&&(Y=S(rt,G,C.yaw,it/2,.23,Y,Ft,.6),Y!==null))return M($,rt,(Ft+Y)/2,G,C.yaw,it,Ft-Y,.46),!0}return!1},dt=!!F(C,U-C.nx*vt,j-C.nz*vt,J,Z);return Ct?Ct.g>1.1&&V(C,U,j,J,.55,Ct.g-.38,N+.05,.8):N<u-1&&!V(C,U,j,J,.55,3.3,N+.05,N+.05)&&V(C,U,j,J,.55,3.3,N+.05,.8),dt}let Et=(C,U,j,J)=>{let N=Math.max(1,Math.round((j-U)/7.5)),ft=(j-U)/N;for(let at=0;at<N;at++){let[vt,Ct]=r.at(C,U+(at+.5)*ft);J(vt,Ct,ft,at,N)}return N},Ot=(C,U)=>C.open[U],xt=(C,U)=>U>0&&Math.abs((C[U].px-C[U-1].px)*C[U].nx+(C[U].pz-C[U-1].pz)*C[U].nz)<=1.35;function St(C){let U=C[0],j=C[C.length-1],J=G=>C[G-1].v-C[G].v,N=(G,it)=>it?G.hi-.35:G.lo+.35,ft=(G,it,_t)=>_t?G-it:it-G,at=[U.t0,U.t1],vt=[0,0];for(let G of[0,1]){let it=!1;for(let _t=1;_t<=Math.min(3,C.length-1);_t++){it=it||J(_t)>1.35;let Ft=G?C[_t].t1:C[_t].t0;if(!it||U.link[G]||ft(Ft,at[G],G)<2.5)continue;let Y=Math.min(Ft,at[G]),ee=Math.max(Ft,at[G]),Ht=U.v-C[_t].v,$t=!0;Et(U,Y,ee,(kt,Xt,ne)=>{let he=Ht/2-.1;$t=$t&&g(kt-U.nx*he,Xt-U.nz*he,U.yaw,ne/2-.3,Ht/2-.3,U.y-1.5,U.y+.4)}),$t&&(Et(U,Y,ee,(kt,Xt,ne)=>V(U,kt,Xt,ne+.04,-.4,Ht-.35,U.y+.01,U.grounded?U.y:1.6)),at[G]=Ft,vt[G]=_t);break}}if(Nt)for(let G of[0,1]){let it=G?U.t1:U.t0,_t=G?-.25:.25,Ft=Xt=>{let[ne,he]=r.at(U,Xt,.5);return Math.abs(ne)+Math.abs(he)>Nt+.1};if(vt[G]){for(;ft(at[G],it,G)>.3&&Ft(at[G]-_t);)at[G]+=_t;continue}let Y=it;for(;Math.abs(Y-it)<1.6&&!Ft(Y);)Y-=_t;if(Y===it||!Ft(Y))continue;let ee=Math.min(Y,it)+(G?.44:-.21),Ht=Math.max(Y,it)+(G?.21:-.44),[$t,kt]=r.at(U,(ee+Ht)/2);Ht-ee>.3&&V(U,$t,kt,Ht-ee,-.4,3,U.y-.02,.8),at[G]=Y}let Ct=at[0]-.21,Rt=at[1]+.21,Z=[],dt=Et(U,Ct,Rt,(G,it,_t)=>Z.push(T(U,G,it,_t,U.y,U.grounded))),rt=Z.filter(G=>G!==null);U.part.wallBot=U.y<4||!rt.length?null:Math.max(...rt);for(let G=0;G<=dt;G++){if(G===dt&&U.link[1]&&U.link[1].dist<4)continue;let it=[Z[G-1],Z[G]].filter($t=>$t!=null);if(!it.length)continue;let _t=Math.max(...it),[Ft,Y]=r.at(U,Ct+(Rt-Ct)*G/dt,U.grounded?.32:.22),ee=U.y-.35,Ht=S(Ft,Y,U.yaw,.26,.25,_t,ee);Ht!==null&&Ht<=_t+.05&&ee-Ht>=1.2&&g(Ft,Y,U.yaw,.28,.28,Ht+.08,ee)&&M(O,Ft,Ht+(ee-Ht)/2,Y,U.yaw,.52,ee-Ht,.5)}for(let G=1;G<C.length;G++){let it=C[G],_t=C[G-1],Ft=J(G);if(Ft>1.35){let Y=Math.min(_t.lo,it.lo),ee=Math.max(_t.hi,it.hi);Et(_t,Y,ee,(Ht,$t,kt)=>V(_t,Ht,$t,kt+.04,.5,Ft-.33,_t.y+.01,_t.grounded?_t.y:1.6)),Et(it,it.t0-.21,it.t1+.21,(Ht,$t,kt)=>{let Xt=F(it,Ht,$t,kt,(fe,jt,We)=>g(fe+it.nx*.5,jt+it.nz*.5,it.yaw,We/2-.04,.14,it.y-.65,it.y+.95));if(!Xt)return;let ne=Xt.x+it.nx*.5,he=Xt.z+it.nz*.5,de=Math.min(it.y-.36,_t.y);M(y,ne,(it.y+.46+de)/2,he,it.yaw,Xt.w,it.y+.46-de,.22),be(ne,he,it.yaw,it.ax,it.az,Xt.w,it.y+.45)})}for(let Y of[0,1]){let ee=Y?it.t1:it.t0,Ht=N(_t,Y),$t=ft(ee,Ht,Y),kt=Y?1:-1;if($t<=.35||_t.link[Y]||Ft>1.35)continue;if($t<=1.3&&Ot(it,Y)&&Ot(_t,Y)){let[de,fe]=r.at(_t,Ht+kt*.42,.42),[jt,We]=r.at(it,ee+kt*.42,.42),sn=Math.hypot(jt-de,We-fe),yn=kt*(fe-We)/sn,qn=kt*(jt-de)/sn,kn=Math.atan2(yn,qn),R=(de+jt)/2,lt=(fe+We)/2,Pt=it.y+.45,Mt=Dt(R,lt,kn,sn/2-.1,.1,Pt),bt=Mt===null?it.y-.65:Math.max(Mt,_t.bottom);if(g(R,lt,kn,sn/2-.12,.08,bt+.08,Pt+.5)){M(x,R,(Pt+bt)/2,lt,kn,sn+.12,Pt-bt,.2),be(R,lt,kn,Math.cos(kn),-Math.sin(kn),sn,Pt);let[ce,_e]=[R-yn*.28,lt-qn*.28],ue=Math.max(.4,_t.y-bt);g(ce,_e,kn,sn/2-.25,.05,_t.y-ue,_t.y)&&M(D,ce,_t.y-.01-ue/2,_e,kn,sn,ue,.44)}continue}let Xt=Y?Ht+.21:ee-.21,ne=Y?ee+.21:Ht-.21;if(ne-Xt<.4)continue;Et(it,Xt,ne,(de,fe,jt)=>T(it,de,fe,jt,it.y,it.grounded));let he=G-1;for(;he>=0&&ft(ee,N(C[he],Y),Y)>.6;)he--;if(!(he<0&&!vt[Y])&&he>=0){let de=C[he],fe=de.v-it.v;fe>1.35&&Et(de,Xt,ne,(jt,We,sn)=>V(de,jt,We,sn,.5,fe-.33,de.y+.01,de.grounded?de.y:1.6))}}}for(let G of[0,1]){let it=G?1:-1,_t=null;for(let Ft=0;Ft<C.length;Ft++){let Y=C[Ft];if(!Ot(Y,G)){_t=null;continue}let ee=Ft+1<C.length&&J(Ft+1)<=1.35?Math.max(.48,J(Ft+1)-.42):.56,Ht=G?Y.hi+.09:Y.lo-.09,$t=(.46-ee)/2,kt=(.46+ee)/2,[Xt,ne]=r.at(Y,Ht,$t),he=Dt(Xt,ne,Y.yaw,.17,kt-.02,Y.y+.2),de=Y.i===0&&Y.part.wallBot!==null?Math.min(Y.bottom,Y.part.wallBot):Y.bottom,fe=he===null?Y.y-1:Math.max(he,de),jt=yn=>S(Xt,ne,Y.yaw,.17,kt,fe,Y.y+yn,0)===fe,We=jt(.25)?.25:jt(.01)?.01:-9,sn=Y.y+We-fe;if(sn<.3||!g(Xt,ne,Y.yaw,.17,kt-.02,fe+.08,Y.y+.45)){_t=null;continue}if(M(B,Xt,fe+sn/2,ne,Y.yaw,.34,sn,kt*2),_t&&Math.abs(_t.t-Ht)<.3&&_t.i===Ft-1&&J(Ft)<=1.35){let yn=J(Ft),qn=Y.y-_t.r.y,[kn,R]=r.at(Y,Ht,yn/2);if(g(kn,R,Y.yaw,.03,yn/2,Y.y-qn+.7,Y.y+.95)&&(M(I,kn,Y.y-qn/2+.88,R,Y.yaw,.045,.045,Math.hypot(yn,qn)+.05,Math.atan2(qn,yn)),Ft%2===0)){let[lt,Pt]=r.at(Y,Ht);M(A,lt,Y.y+.56,Pt,Y.yaw,.04,.64,.04)}}_t={t:Ht,i:Ft,r:Y}}for(let Ft=1;Ft<C.length;Ft++){let Y=C[Ft-1];if(ft(N(Y,G),N(C[Ft],G),G)<2||Y.link[G])continue;let Ht=N(Y,G),$t=N(C[Ft],G);Et(Y,Math.min(Ht,$t)+(G?.4:-.35),Math.max(Ht,$t)+(G?.35:-.4),(kt,Xt,ne)=>ht(Y,kt,Xt,ne,Y.y))}}Et(j,j.lo-.15,j.hi+.15,(G,it,_t)=>ht(j,G,it,_t,j.y))}for(let C=0;C<b.length;C++){let U=b[C],{rows:j,partT0:J,partT1:N,partMid:ft,partW:at}=U,vt=j[0],Ct=j[j.length-1],Rt=at+.42,Z=K?null:r.parts[C].rows;if(!K)r.parts[C].inside||St(Z);else for(let G=0;G<j.length-1;G++){let it=j[G],_t=j[G+1],Ft=-((_t.px-it.px)*it.nx+(_t.pz-it.pz)*it.nz);if(Ft<=1.35)continue;let Y=pe(it,ft,ft),ee=pe(_t,ft,ft),Ht=Ft-.65;if(Ht>.3){let Xt=Math.max(1,Math.round((at+.6)/7.5)),ne=(at+.6)/Xt,he=(Y.x+ee.x)/2,de=(Y.z+ee.z)/2;for(let fe=0;fe<Xt;fe++){let jt=-(at+.6)/2+(fe+.5)*ne,We=he+it.ax*jt,sn=de+it.az*jt;if(g(We,sn,it.yaw,ne/2-.04,Ht/2,it.y-1.55,it.y+.3)&&M(D,We,it.y+.02-.8,sn,it.yaw,ne,1.6,Ht),G<=2){let yn=-((it.px-vt.px)*it.nx+(it.pz-vt.pz)*it.nz)+.8;if(yn>.7){let qn=pe(vt,ft,vt.t0-.21+(fe+.5)*ne),kn=qn.x-vt.nx*(yn/2-.35),R=qn.z-vt.nz*(yn/2-.35);g(kn,R,vt.yaw,ne/2-.08,yn/2,vt.y-1.55,vt.y+.4)&&M(D,kn,vt.y+.02-.8,R,vt.yaw,ne,1.6,yn)}}}}let $t=Math.max(1,Math.round((_t.width+.42)/7.5)),kt=(_t.width+.42)/$t;for(let Xt=0;Xt<$t;Xt++){let ne=-(_t.width+.42)/2+(Xt+.5)*kt,he=_t.px+_t.ax*ne+_t.nx*.5,de=_t.pz+_t.az*ne+_t.nz*.5;g(he,de,_t.yaw,kt/2-.04,.14,_t.y-.65,_t.y+.5)&&M(y,he,_t.y+.05,de,_t.yaw,kt,.82,.22),be(he,de,_t.yaw,_t.ax,_t.az,kt,_t.y+.45)}}let dt=[],rt=[];for(let G=0;G<j.length;G++){let it=j[G],_t=G>0?Math.max(.28,Math.min(.65,it.y-j[G-1].y)):.42,Ft=[];for(let kt=0;kt<it.ts.length-1;kt++){let Xt=it.ts[kt+1]-it.ts[kt],ne=(it.ts[kt]+it.ts[kt+1])/2;if(Xt>1.15&&Xt<3.2){let he=Math.min(.88,Xt-.54),de=it.px+it.ax*(ne-it.mid),fe=it.pz+it.az*(ne-it.mid);xe(de,it.y,fe,it,he,_t,G%2===0,xt(j,G))}else Xt>=2.4&&Xt<=12&&Ft.push({ri:G,tMid:ne,gap:Xt,y:it.y,r:it})}for(let kt of Ft){let Xt=null;for(let ne of rt)if(Math.abs(kt.tMid-ne.tMid)<1.2&&Math.abs(kt.gap-ne.gap)<1.8){Xt=ne;break}if(Xt)Xt.rows.push(kt),Xt.tMid=(Xt.tMid*(Xt.rows.length-1)+kt.tMid)/Xt.rows.length;else{let ne={tMid:kt.tMid,gap:kt.gap,rows:[kt]};dt.push(ne),Ft._groups=Ft._groups||[]}kt._group=Xt||dt[dt.length-1]}rt=Ft.map(kt=>kt._group);let{eX:Y,eZ:ee,gap:Ht}=w(it),$t=!K&&Ot(Z[G],1)?0:Math.min(.76,Ht-.08);if($t>=.34){let kt=Y+it.ax*(Ht/2),Xt=ee+it.az*(Ht/2),ne=xt(j,G)&&(K||!Z[G].link[1]||!!Z[G].link[1].prev);if(xe(kt,it.y,Xt,it,$t,_t,G%2===0,ne)&&ae&&it.y>=26&&$t>=.5&&(G%2===0&&g(kt,Xt,it.yaw,.05,.05,it.y,it.y+.92)&&M(A,kt,it.y+.45,Xt,it.yaw,.036,.9,.036),G>0)){let de=j[G-1],fe=Math.max(.7,Math.hypot((it.px-de.px)*it.nx+(it.pz-de.pz)*it.nz,.01)),jt=Math.hypot(fe,_t),We=Math.atan2(_t,fe),sn=kt+it.nx*(fe/2),yn=Xt+it.nz*(fe/2);g(sn,yn,it.yaw,.05,fe/2-.05,it.y-_t+.78,it.y+.95)&&M(I,sn,it.y-_t/2+.88,yn,it.yaw,.042,.042,jt+.06,We)}}}for(let G of dt){if(G.rows.length<2)continue;let it=G.rows[0],_t=G.rows[G.rows.length-1],Ft=it.r,Y=_t.r,ee=Ft.px+Ft.ax*(G.tMid-Ft.mid),Ht=Ft.pz+Ft.az*(G.tMid-Ft.mid),$t=Y.px+Y.ax*(G.tMid-Y.mid),kt=Y.pz+Y.az*(G.tMid-Y.mid);if(G.gap<=5.8){let Xt=Math.min(G.gap-.85,2.8);if(Xt>=1.2){let ne=$t-Y.nx*.25,he=kt-Y.nz*.25;g(ne,he,Y.yaw,Xt/2+.25,.7,Y.y-.1,Y.y+2.5)&&(M(mt,ne,Y.y+1,he,Y.yaw,Xt,2,1),M(y,ne,Y.y+2.15,he,Y.yaw,Xt+.5,.28,1.15),M(z,ne+Y.nx*.62,Y.y+2.15,he+Y.nz*.62,Y.yaw,.52,.15,.06));for(let de of[-1,1])for(let fe of G.rows){let jt=fe.r.px+fe.r.ax*(G.tMid+de*(Xt/2+.15)-fe.r.mid),We=fe.r.pz+fe.r.az*(G.tMid+de*(Xt/2+.15)-fe.r.mid);g(jt,We,fe.r.yaw,.08,.42,fe.y,fe.y+.95)&&M(A,jt,fe.y+.42,We,fe.r.yaw,.04,.84,.04)}}}else{let Xt=Math.min(G.gap-1,8.2),ne=(ee+$t)/2,he=(Ht+kt)/2,de=Math.max(1.8,Math.hypot($t-ee,kt-Ht)+.5),fe=Math.max(2.2,Y.y-Ft.y+2);for(;Xt>=3&&S(ne,he,Y.yaw,Xt/2+.15,de/2+.125,Ft.y,Ft.y+fe+.28)!==Ft.y;)Xt-=.5;Xt>=3&&g(ne,he,Y.yaw,Xt/2,de/2,Ft.y-.1,Ft.y+fe+.4)&&(M(P,ne,Ft.y+fe/2,he,Y.yaw,Xt,fe,de),M(y,ne,Ft.y+fe+.14,he,Y.yaw,Xt+.3,.28,de+.25),M(Gt,ne+Y.nx*(de/2+.02),Ft.y+fe*.58,he+Y.nz*(de/2+.02),Y.yaw,Xt*.72,.22,.05))}}if(vt.y>5&&vt.width>9){let G=Ct.px-Ct.nx*1.35,it=Ct.pz-Ct.nz*1.35;g(G,it,Ct.yaw,1.5,.75,Ct.y-.2,Ct.y+2.6)&&(M(mt,G,Ct.y+1.05,it,Ct.yaw,2.4,2.1,1.1),M(st,G,Ct.y+2.22,it,Ct.yaw,2.9,.32,1.3),M(z,Ct.px-Ct.nx*.66,Ct.y+2.22,Ct.pz-Ct.nz*.66,Ct.yaw,.52,.14,.06))}if(Lt&&Ct.y>=te&&Kt(U)){let G=pe(Ct,ft,ft),[it,_t]=Vt.plan&&Vt.plan.center||[0,0],Ft=me.openDeg||0,Y=Math.abs(Math.atan2(G.x-it,-(G.z-_t)))*180/Math.PI;if(Ft>0&&Y<Ft)continue;let{depth:ee,outerY:Ht,innerY:$t}=me,kt=Math.atan2(Ht-$t,ee),Xt=Math.hypot(ee,Ht-$t),ne=(Ht+$t)/2,he=ee/2-Qt,de=ee-Qt;if(Rt>15||Yt%2===0){let jt=Ct.px-Ct.nx*Qt,We=Ct.pz-Ct.nz*Qt;g(jt,We,Ct.yaw,.7,.8,0,Ht)&&(M(L,jt,Ht/2,We,Ct.yaw,1.15,Ht,1.35),M(ut,Ct.px+Ct.nx*he,ne+.35,Ct.pz+Ct.nz*he,Ct.yaw,.55,.75,Xt,kt))}let fe=Rt+2.6;M(gt,G.x+Ct.nx*he,ne,G.z+Ct.nz*he,Ct.yaw,fe,1,Xt,kt),M(nt,G.x+Ct.nx*de,$t-.35,G.z+Ct.nz*de,Ct.yaw,fe,.9,.45),Yt++}}let zt=C=>C.i>0?0:C.part.wallBot;if(!K)for(let C of r.links)C.dist<.76||(C.prev||T(C,C.x,C.z,C.dist-.36,C.y,C.grounded,1.5,zt(C.a),zt(C.b)),C.next||ht(C,C.x,C.z,C.dist-.5,C.y,1.5));if(!Lt&&isFinite(h)&&h>=3&&h<=7){let C=QS(i),U=t&&t.stage,j=U&&n?n(U.setback)-.6:1e9,J=U&&n?n(U.setback+U.d)+.6:-1e9,N=U?U.w/2+.6:0,ft=(at,vt,Ct,Rt)=>{for(let Z=0;Z<le.length;Z++){let dt=le[Z];if(dt.nx*Ct+dt.nz*Rt<.7)continue;let rt=at-dt.x,G=vt-dt.z,it=Math.abs(rt*dt.nx+G*dt.nz),_t=Math.abs(rt*-dt.nz+G*dt.nx);if(it<1.25&&_t<dt.hw+.3)return!0}return!1};for(let at=0;at<C.length;at++){let vt=C[at],Ct=C[(at+1)%C.length],Rt=Ct[0]-vt[0],Z=Ct[1]-vt[1],dt=Math.hypot(Rt,Z);if(dt<.5)continue;let rt=Rt/dt,it=-(Z/dt),_t=rt,Ft=(vt[0]+Ct[0])/2,Y=(vt[1]+Ct[1])/2;it*-Ft+_t*-Y<0&&(it=-it,_t=-_t);let ee=Math.atan2(it,_t),Ht=Math.max(1,Math.round(dt/5)),$t=dt/Ht;for(let kt=0;kt<Ht;kt++){let Xt=(kt+.5)/Ht,ne=vt[0]+Rt*Xt-it*.32,he=vt[1]+Z*Xt-_t*.32;if(Math.abs(ne)<N&&he>j&&he<J||ft(ne,he,it,_t)||!g(ne,he,ee,$t/2-.04,.24,.1,h+1))continue;let de=h+.44;if(M(x,ne,de/2,he,ee,$t+.25,de,.28),M(y,ne,h+.29,he,ee,$t+.25,.32,.34),be(ne,he,ee,Math.cos(ee),-Math.sin(ee),$t+.2,h+.45),Math.abs(it)>.3&&Math.abs(_t)>.3){let jt=ne-it*1.4,We=he-_t*1.4;g(jt,We,ee,$t/2,1.1,h-.6,h+.4)&&M(D,jt,h-.35,We,ee,$t+1.2,.8,2.4)}}}}if(Nt){let C=wt,U=Vt.walls,j=3,J=C.chamfer||0,N=Math.floor((U.x-C.w/2+J)/j),ft=Math.floor((U.z-C.d/2+J)/j),at=h-.02;for(let vt of[-1,1])for(let Ct of[-1,1])for(let Rt=0;Rt<N;Rt++)for(let Z=0;Z<ft;Z++){let dt=U.x-(Rt+.5)*j,rt=U.z-(Z+.5)*j;dt-j/2+rt-j/2<Nt+.6||g(vt*dt,Ct*rt,0,j/2-.02,j/2-.02,at-.7,at+.2)&&M(D,vt*dt,at-.4,Ct*rt,0,j,.8,j)}}let W=!1;if(s>1.2&&u>12&&p){let C=[...v].sort((rt,G)=>rt-G),U=[...m].sort((rt,G)=>rt-G),j=[],J=[];for(let rt=1;rt<C.length;rt++)C[rt]-C[rt-1]>=1.4&&j.push((C[rt]+C[rt-1])/2);for(let rt=1;rt<U.length;rt++)U[rt]-U[rt-1]>=2.2&&J.push((U[rt]+U[rt-1])/2);let N=(rt,G)=>rt.length?rt.reduce((it,_t)=>Math.abs(it-G)<Math.abs(_t-G)?it:_t):G,ft=(i.floor&&i.floor.d||160)/2,at=N(j,-20),vt=N(j,20),Ct=N(J,d+(f-d)*.48),Rt=Math.min(f+3,ft-3.5),Z=[[at,Ct],[vt,Ct],[at,Rt],[vt,Rt]];for(let[rt,G]of Z)if(g(rt,G,0,.55,.55,-.5,5)){for(let it of[-.36,.36])for(let _t of[-.36,.36])M(Q,rt+it,7.25,G+_t,0,.12,14.5,.12);for(let it of[4.5,9,13.8])M(Q,rt,it,G,0,.92,.11,.92);for(let it=0;it<6;it++)M(tt,rt,11.2+it*.46,G+.46,0,1,.38,.62,.18+it*.03);M(At,rt,14.75,G,0,.18,.18,.18)}let dt=n&&t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh;if(!dt||!dt.low){let rt=dt?dt.at[0]:0,G=dt?n(dt.at[1]):Math.min(f+4.5,ft-3.5),it=dt?dt.w-.6:9,_t=dt?dt.d-.4:5,Ft=dt&&dt.h||3;g(rt,G,0,it/2+.2,_t/2+.2,-.5,Ft+1)&&(W=!!dt,M(ot,rt,Ft/2,G,0,it,Ft,_t),M(ot,rt,Ft+.15,G,0,it+.6,.24,_t+.4),M(Gt,rt,Math.min(1.35,Ft*.55),G-(dt?_t/2-.1:1.6),0,Math.min(5.5,it*.72),.18,.35))}}let Tt=t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh;if(Tt&&n&&!W){let[C,U]=[Tt.at[0],n(Tt.at[1])],j=Math.min(Tt.w,8.8),J=Math.min(Tt.d,4.4);if(g(C,U,0,j/2,J/2,-.5,1.4)){M(ot,C,.08,U,0,j,.16,J),M(ot,C,.56,U-J/2+.45,0,j*.86,.8,.7);for(let N of[-1,1])M(ot,C+N*j*.36,.7,U+J/2-.35,0,j*.2,1.08,.55);for(let N of[-.28,0,.28])M(ot,C+N*j,1.12,U-J/2+.4,0,.72,.34,.05),M(Gt,C+N*j,1.12,U-J/2+.44,0,.62,.26,.03)}}if(t&&t.stage&&!(t.stage.hang&&t.stage.hang.length)&&n){let C=t.stage,U=Array.isArray(t.screens)?t.screens:[],j=16;for(let Z of U)Math.abs(Z.at[0])-Z.w/2<C.w/2+2&&(j=Math.max(j,Z.at[1]+Z.h/2+1));Lt||(j=Math.min(j,oe(0,n(C.setback+C.d))-2.2));let J=n(C.setback+3),N=n(C.setback+C.d-1.5),ft=(J+N)/2,at=Math.max(2,Math.abs(N-J));M(re,0,j+.3,N,0,C.w+2,.45,.45);for(let Z of[-1,1]){let dt=Z*(C.w*.38);if(M(re,dt,j+.3,ft,0,.42,.42,at),!Lt){let rt=Math.max(.5,oe(dt,N)-(j+.5));M(re,dt,j+.5+rt/2,N,0,.09,rt,.09)}}let vt=Math.min(C.w*.44,(i.floor&&i.floor.w||54)*.36),Ct=N-.3,Rt=Math.min(j-.5,14.5*Math.max(1,s*.85));for(let Z of[-1,1]){let dt=Z*vt;if(!g(dt,Ct,0,.85,.85,Rt-5.2,Rt+1))continue;M(re,dt,Rt,Ct,0,1.35,.22,.95);let rt=Math.max(.3,j-Rt);M(re,dt,Rt+rt/2,Ct,0,.1,rt,.1);for(let G=0;G<8;G++)M(tt,dt,Rt-.45-G*.42,Ct+Math.pow(G,1.4)*.03,0,1.25,.34,.72,.08+G*.055)}}return{parapets:x,fascia:y,glassPanels:_,rails:I,posts:A,underWalls:P,pilasters:O,sideCaps:B,concourses:D,rearWalls:$,stairs:H,strips:q,vomTunnels:mt,vomHeaders:st,vomSigns:z,cols:L,trusses:ut,canopies:gt,canopyLips:nt,darkMetal:Q,spkBoxes:tt,beacons:At,fohParts:ot,fohGlow:Gt,stageRig:re}}var _h=4;function zg({scene:i,venue:t,prod:e,seats:n,zStage:s,big:r,ceilingGroup:o=null,bowl:a=null}){let l=nw({venue:t,prod:e,seats:n,zStage:s,big:r,bowl:a}),c=new Re(1,1,1),u=new Be(1,1,2,2);u.rotateX(Math.PI/2);{let M=u.attributes.position,x=new Float32Array(M.count*3);for(let y=0;y<M.count;y++){let _=M.getZ(y)+.5,I=Math.abs(M.getX(y))>.25?.9:1,A=(.68+.42*_)*I;x[y*3]=x[y*3+1]=x[y*3+2]=A}u.setAttribute("color",new Wn(x,3))}let h=new Re(1,1,1),d=h.attributes.position,f=new Float32Array(d.count*3);for(let M=0;M<d.count;M++){let x=d.getY(M)>0?1.12:.42;f[M*3]=f[M*3+1]=f[M*3+2]=x}h.setAttribute("color",new Wn(f,3));let p=Fr(new Me({vertexColors:!0,roughness:.86,metalness:.02,envMapIntensity:.82})),v=[Vd(h,p,[["#585d68",l.parapets],["#8c9099",l.fascia],["#2c303a",l.underWalls],["#707580",l.pilasters],["#4a4f5a",l.sideCaps],["#545964",l.concourses],["#42464f",l.rearWalls],["#606570",l.vomHeaders],["#4c515c",l.cols],["#282c34",l.darkMetal],["#181b22",l.spkBoxes],["#242832",l.fohParts],["#565c68",l.stageRig]]),Vd(h,p,[["#7c818c",l.stairs],["#a8adb8",l.rails],["#7e8490",l.posts]],_h),Vd(c,new Ce({}),[["#0b0d12",l.vomTunnels],["#ef4444",l.beacons]]),Al(c,new Me({color:"#cfe0f2",roughness:.14,metalness:.12,transparent:!0,opacity:.22,depthWrite:!1}),l.glassPanels,_h),Al(c,new Ce({color:"#38bdf8",transparent:!0,opacity:.72}),l.fohGlow)];for(let M of v)M&&i.add(M);let m=new Ce({color:"#247a58",toneMapped:!1}),g=Al(c,m,l.vomSigns);g&&i.add(g);let S=new Ce({color:"#c8b078",transparent:!0,opacity:.25,toneMapped:!1}),w=Al(c,S,l.strips,_h);w&&i.add(w),o||(o=new en,i.add(o));let b=[[c,new Me({color:"#5a606c",roughness:.42,metalness:.65,envMapIntensity:.9}),l.trusses],[u,new Me({color:"#505766",vertexColors:!0,roughness:.68,metalness:.14,envMapIntensity:.8,side:$n}),l.canopies],[c,new Me({color:"#3a3f4a",roughness:.46,metalness:.55,envMapIntensity:.85}),l.canopyLips]];for(let[M,x,y]of b){let _=Al(M,x,y,_h);_&&o.add(_)}return t.id==="taipei-dome"&&t.frames?Ag({scene:i,venue:t}):t.id==="tokyo-dome"?Eg({scene:i,venue:t}):t.id==="kyocera-dome-osaka"?Cg({scene:i,venue:t}):t.id==="ntsu-arena"?Lg({scene:i,venue:t}):t.id==="nissan-stadium"?Dg({scene:i,venue:t}):t.id==="ariake-arena"?Ng({scene:i,ceilingGroup:o}):t.id==="asue-arena-osaka"?Fg({scene:i,ceilingGroup:o}):t.id==="port-messe-nagoya"&&Ug({scene:i,ceilingGroup:o}),{ceilingGroup:o,stripsMat:w?S:null,exitMat:g?m:null}}var Wd=1024,Xd=1024,iw={half:84.39/2,r:36.5,lane:1.22},sw={"nissan-stadium":{lanes:9,pitch:[72,107],track:"#613b37",line:"#8c7673",outer:"#39443f",turf:["#27382a","#314633"]},"kaohsiung-national-stadium":{lanes:8,track:"#43566c",line:"#7b8b9d",outer:"#593d38",turf:["#2a3a25","#35482d"]}},rw={lanes:8,track:"#3d434e",line:"#525a68",outer:"#393e48",turf:["#25332a","#2f4035"]},ow={"tokyo-dome":53.5,"taipei-dome":53.5,"kyocera-dome-osaka":43.75},aw={"tokyo-dome":{turf:"#2a4434",warn:"#4c362d"},"taipei-dome":{turf:"#384327",warn:"#623f31"},"kyocera-dome-osaka":{turf:"#313f29",warn:"#5b322b"}},El=27.43,Bs=1.4;function kg({venue:i,seats:t,prod:e,zStage:n}){let s=i.floor,r=s.w/2,o=s.d/2,a=s.chamfer||0,l=s.shape||[[-r+a,-o],[r-a,-o],[r,-o+a],[r,o-a],[r-a,o],[-r+a,o],[-r,o-a],[-r,-o+a]],c=new bo;l.forEach(([M,x],y)=>y?c.lineTo(M,-x):c.moveTo(M,-x));let u=new Va(c),h=u.attributes.position,d=u.attributes.uv,f=-r,p=r,v=-o,m=o;for(let M=0;M<h.count;M++)f=Math.min(f,h.getX(M)),p=Math.max(p,h.getX(M)),v=Math.min(v,h.getY(M)),m=Math.max(m,h.getY(M));for(let M=0;M<h.count;M++)d.setXY(M,(h.getX(M)-f)/(p-f),(h.getY(M)-v)/(m-v));let{map:g,roughnessMap:S}=lw({venue:i,seats:t,prod:e,zStage:n,poly:l,x0:f,x1:p,y0:v,y1:m}),w=new Me({color:"#c4c8d0",map:g,roughnessMap:S,roughness:1,metalness:.04,envMapIntensity:.85}),b=new se(u,w);return b.rotation.x=-Math.PI/2,b.raycast=()=>{},{mesh:b}}function lw({venue:i,seats:t,prod:e,zStage:n,poly:s,x0:r,x1:o,y0:a,y1:l}){let c=document.createElement("canvas");c.width=Wd,c.height=Xd;let u=c.getContext("2d"),h=Wd/(o-r),d=Xd/(l-a),f=Q=>(Q-r)*h,p=Q=>(Q+l)*d,v=-a,m=(Q,tt,At,ot,Gt)=>{u.fillStyle=Q,u.fillRect(f(tt),p(At),(ot-tt)*h,(Gt-At)*d)},g=(Q,tt,At,ot,Gt)=>{let re=Math.max(1,Math.round(Gt*h));u.fillStyle=Q,u.fillRect(Math.round(f(tt)-re/2),p(At),re,(ot-At)*d)},S=(Q,tt,At,ot,Gt)=>{let re=Math.max(1,Math.round(Gt*d));u.fillStyle=Q,u.fillRect(f(At),Math.round(p(tt)-re/2),(ot-At)*h,re)},w=Q=>{u.save(),u.setTransform(h,0,0,d,f(0),p(0)),Q(),u.restore()},b=(Q,tt)=>w(()=>{u.beginPath(),s.forEach(([At,ot],Gt)=>Gt?u.lineTo(At,ot):u.moveTo(At,ot)),u.closePath(),u.lineJoin="round",u.strokeStyle=Q,u.lineWidth=tt*2,u.stroke()}),M={g:u,x0:r,x1:o,zMin:-l,zMax:v,rect:m,vLine:g,hLine:S,inMetres:w,strokePoly:b},x=i.floor.d/2,y=e&&e.stage,_=y&&n?n(y.setback+y.d):-x,I=y?y.w:24,A=(t||[]).filter(Q=>Q.kind==="floor"),P=null;if(A.length){P={x0:1/0,x1:-1/0,z0:1/0,z1:-1/0};for(let Q of A)P.x0=Math.min(P.x0,Q.x),P.x1=Math.max(P.x1,Q.x),P.z0=Math.min(P.z0,Q.z),P.z1=Math.max(P.z1,Q.z)}let O=cw(i);if(O==="hall"?fw(M):(O==="track"?dw(M,{...rw,...sw[i.id]}):mw(M,ow[i.id]??x*.78,aw[i.id]),P&&Hg(M,"#3e414a",P.x0-Bs,_,P.x1+Bs,Math.min(v,P.z1+Bs),!0)),hw(u),uw(M,{stage:y,zStage:n,zFront:_,stW:I,box:P,zMax:v,toCX:f,toCY:p}),P){let Q=Math.max(_+1.2,P.z0-.5);m("#262932",-I/2,_,I/2,Q),S("#5a606e",Q,-I/2,I/2,.12),S("rgba(4,6,12,0.34)",Q+.14,-I/2,I/2,.22);let{x:tt,w:At}=Bg(A),ot=_+1,Gt=Math.min(v,P.z1+3);m("rgba(4,6,12,0.26)",tt-At/2-.14,ot,tt+At/2+.14,Gt),m("#282b33",tt-At/2,ot,tt+At/2,Gt);for(let re of[-1,1])g("#6e6a56",tt+re*(At/2-.06),ot,Gt,.1)}let B=new xn(c);B.colorSpace=rn,B.anisotropy=4;let D=512,$=512,H=document.createElement("canvas");H.width=D,H.height=$;let q=H.getContext("2d"),mt=D/(o-r),st=$/(l-a),z=Q=>(Q-r)*mt,L=Q=>(Q+l)*st,ut=(Q,tt,At,ot,Gt)=>{let re=Math.round(Q*255);q.fillStyle=`rgb(${re},${re},${re})`,q.fillRect(z(tt),L(At),(ot-tt)*mt,(Gt-At)*st)},gt=(Q,tt,At,ot,Gt,re,Vt)=>{let oe=Math.ceil((At-Q)/2),Lt=Math.ceil((ot-tt)/2);ut(Gt+re*.5,Q,tt,At,ot);for(let qt=0;qt<oe;qt++)for(let te=0;te<Lt;te++){let Yt=Gt+Mh(qt+11,te+17)*re;ut(Yt,Q+qt*2,tt+te*2,Math.min(At,Q+(qt+1)*2),Math.min(ot,tt+(te+1)*2))}let Wt=Math.round(Vt*255);q.fillStyle=`rgb(${Wt},${Wt},${Wt})`;for(let qt=1;qt<oe;qt++)q.fillRect(Math.round(z(Q+qt*2)),L(tt),1,(ot-tt)*st);for(let qt=1;qt<Lt;qt++)q.fillRect(z(Q),Math.round(L(tt+qt*2)),(At-Q)*mt,1)};if(O==="hall"?gt(r,-l,o,v,.7,.14,.88):(ut(O==="track"?.82:.94,r,-l,o,v),P&&gt(P.x0-Bs,_,P.x1+Bs,Math.min(v,P.z1+Bs),.74,.12,.9)),P){let Q=Math.max(_+1.2,P.z0-.5);ut(.72,-I/2,_,I/2,Q);let{x:tt,w:At}=Bg(A),ot=_+1,Gt=Math.min(v,P.z1+3);ut(.76,tt-At/2,ot,tt+At/2,Gt)}let nt=new xn(H);return nt.anisotropy=4,{map:B,roughnessMap:nt}}function cw(i){let{plan:t,kind:e}=i.shell;return t?.shape==="track"?"track":i.id.includes("dome")||e==="dome"&&i.floor.w>110?"baseball":"hall"}function Bg(i){let t=[...new Set(i.map(n=>n.x))].sort((n,s)=>n-s),e=null;for(let n=1;n<t.length;n++){let s=t[n]-t[n-1],r=(t[n]+t[n-1])/2;s>.9&&(!e||Math.abs(r)<Math.abs(e.x)-.01)&&(e={x:r,w:Math.min(.9,s-.5)})}return e||{x:0,w:.9}}function Mh(i,t){let e=Math.sin(i*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)}function uw({g:i,strokePoly:t},{stage:e,zStage:n,zFront:s,stW:r,box:o,zMax:a,toCX:l,toCY:c}){if(t("rgba(4,6,12,0.16)",4.6),t("rgba(4,6,12,0.34)",1.9),o){let u=l(o.x0-Bs),h=l(o.x1+Bs),d=c(s),f=c(Math.min(a,o.z1+Bs));i.save(),i.strokeStyle="rgba(4,6,12,0.28)",i.lineWidth=Math.max(2,(h-u)*.008),i.strokeRect(u,d,h-u,f-d),i.restore()}if(e&&n){let u=n(e.setback),h=l(-r/2),d=l(r/2),f=c(u),p=c(s),v=Math.max(6,c(s+3.4)-p),m=Math.max(5,l(r/2+2.8)-d);i.save();let g=i.createLinearGradient(0,p,0,p+v);g.addColorStop(0,"rgba(4,6,12,0.46)"),g.addColorStop(.45,"rgba(4,6,12,0.18)"),g.addColorStop(1,"rgba(4,6,12,0)"),i.fillStyle=g,i.fillRect(h-m*.4,p,d-h+m*.8,v);let S=i.createLinearGradient(h,0,h-m,0);S.addColorStop(0,"rgba(4,6,12,0.42)"),S.addColorStop(1,"rgba(4,6,12,0)"),i.fillStyle=S,i.fillRect(h-m,f,m,p-f+v*.35);let w=i.createLinearGradient(d,0,d+m,0);w.addColorStop(0,"rgba(4,6,12,0.42)"),w.addColorStop(1,"rgba(4,6,12,0)"),i.fillStyle=w,i.fillRect(d,f,m,p-f+v*.35),i.fillStyle="rgba(4,6,12,0.52)",i.fillRect(h,f,d-h,p-f),i.restore()}}function hw(i){for(let t=0;t<9e3;t++)i.fillStyle=t%2?"rgba(255,255,255,.022)":"rgba(0,0,0,.06)",i.fillRect(Math.floor(Mh(t,1)*Wd),Math.floor(Mh(t,2)*Xd),1+(t%3===0),1)}function Hg({rect:i,vLine:t,hLine:e},n,s,r,o,a,l){let u="rgba(12,14,20,.34)",h="rgba(12,14,20,.55)";i(n,s,r,o,a);let d=Math.ceil((o-s)/2),f=Math.ceil((a-r)/2);for(let p=0;p<d;p++)for(let v=0;v<f;v++){let m=Mh(p+1,v+1)-.5,g=s+p*2,S=r+v*2;i(m>0?`rgba(255,255,255,${(m*.07).toFixed(3)})`:`rgba(0,0,0,${(-m*.2).toFixed(3)})`,g,S,Math.min(o,g+2),Math.min(a,S+2))}for(let p=1;p<d;p++)t(p%4?u:h,s+p*2,r,a,.05);for(let p=1;p<f;p++)e(p%4?u:h,r+p*2,s,o,.05);if(l){for(let p of[s,o])t("#2c2f37",p,r,a,.3);e("#2c2f37",a,s,o,.3)}}function fw(i){Hg(i,"#484b54",i.x0,i.zMin,i.x1,i.zMax,!1),i.strokePoly("#2e3139",.85),i.strokePoly("#42454e",.65)}function dw({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:o},{lanes:a,pitch:l,track:c,line:u,outer:h,turf:d}){let{half:f,r:p,lane:v}=iw,m=g=>{i.beginPath(),i.moveTo(-g,-f),i.arc(0,-f,g,Math.PI,Math.PI*2),i.lineTo(g,f),i.arc(0,f,g,0,Math.PI),i.closePath()};r(h,t,n,e,s),o(()=>{m(p+a*v),i.fillStyle=c,i.fill(),i.strokeStyle=u,i.lineWidth=.14;for(let w=0;w<=a;w++)m(p+w*v),i.stroke();m(p-.3),i.clip();let g=26,S=(f+p)*2/g;for(let w=0;w<g;w++)i.fillStyle=d[w%2?0:1],i.fillRect(-p,-f-p+w*S,p*2,S+.1);l&&(i.beginPath(),i.rect(-p,-f-p,p*2,(f+p)*2),pw(i,-l[0]/2,-l[1]/2,l[0],l[1],4),i.globalAlpha=.45,i.fillStyle="#2a392f",i.fill("evenodd"))})}function pw(i,t,e,n,s,r){i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function mw({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:o,strokePoly:a},l,{turf:c="#293832",warn:u="#3c3834"}={}){r(c,t,n,e,s);let h=6;for(let d=n,f=0;d<s;d+=h,f++)f%2&&r("rgba(0,0,0,.13)",t,d,e,Math.min(s,d+h));o(()=>{let d=Math.SQRT1_2;i.lineJoin="round",i.strokeStyle="rgba(195,205,215,0.10)",i.lineWidth=.3,i.beginPath(),i.moveTo(0,l),i.lineTo(El*d,l-El*d),i.lineTo(0,l-El*d*2),i.lineTo(-El*d,l-El*d),i.closePath(),i.stroke(),i.strokeStyle="rgba(195,205,215,0.22)",i.lineWidth=.22,i.beginPath(),i.moveTo(-130*d,l-130*d),i.lineTo(0,l),i.lineTo(130*d,l-130*d),i.stroke()}),a("#322f2c",4.7),a(u,4.5)}var Yd=192,Go=72,gw=.69,Vg=6.5,Gg="system-ui, -apple-system, sans-serif";function vw(i){let e=new Map,n=(s,r)=>s*65536+r;for(let s of i){let r=n(Math.floor(s.x/2),Math.floor(s.z/2)),o=e.get(r);o?o.push(s):e.set(r,[s])}return function(r,o,a,l,c,u,h){let d=Math.cos(a),f=Math.sin(a),p=Math.hypot(l,c)+.35;for(let v=Math.floor((r-p)/2);v<=Math.floor((r+p)/2);v++)for(let m=Math.floor((o-p)/2);m<=Math.floor((o+p)/2);m++)for(let g of e.get(n(v,m))||[]){if(g.y+2.1<=u||g.y>=h)continue;let S=g.x-r,w=g.z-o;if(Math.abs(S*d-w*f)<l+.23&&Math.abs(S*f+w*d)<c+.22)return!1}return!0}}function xw(i){let t=new Map;for(let e of i){if(e.kind==="floor")continue;let n=`${e.block}|${e.yaw.toFixed(2)}`,s=t.get(n);s||(s={n:0,t0:1/0,t1:-1/0,rows:new Map},t.set(n,s));let r=s.rows.get(e.row);if(!r){let a=Math.sin(e.yaw),l=Math.cos(e.yaw);r={block:e.block,level:e.level,y:e.y,yaw:e.yaw,ax:l,az:-a,nx:a,nz:l,t0:1/0,t1:-1/0,sx:0,sz:0,n:0},s.rows.set(e.row,r)}let o=e.x*r.ax+e.z*r.az;r.t0=Math.min(r.t0,o),r.t1=Math.max(r.t1,o),r.sx+=e.x,r.sz+=e.z,r.n++,s.n++}return[...t.values()].map(({n:e,rows:n})=>{let s=[...n.values()].sort((a,l)=>a.y-l.y),r=1/0,o=-1/0;for(let a of s){r=Math.min(r,a.t0),o=Math.max(o,a.t1),a.width=a.t1-a.t0,a.mid=(a.t0+a.t1)/2;let l=a.sx/a.n,c=a.sz/a.n,u=a.mid-(l*a.ax+c*a.az);a.px=l+a.ax*u,a.pz=c+a.az*u}return{n:e,t0:r,t1:o,r0:s[0],rb:s[s.length-1]}})}function yw({r0:i,t0:t,t1:e},n,s){let r=e-t+.42,o=Math.max(1,Math.round(r/7.5)),a=r/o;for(let l=0;l<o;l++){let c=t-.21+(l+.5)*a-i.mid;if(Math.abs(c)>=(a+n)/2)continue;let u=i.px+i.ax*c+i.nx*.5,h=i.pz+i.az*c+i.nz*.5,d=a/2-.02;if(!(i.y<=Vg&&s(u,h,i.yaw,d,.2,.2,i.y-.1))&&!s(u,h,i.yaw,d,.14,i.y-.2,i.y+1))return!1}return!0}function _w({seats:i,behind:t,big:e,openRoof:n}){let s=xw(i),r=vw(i),o=Math.sqrt(e),a=new Map;for(let l of s){let{n:c,r0:u}=l,{block:h,y:d,yaw:f,width:p}=u;if(t.has(h)||c<4||!(p>=2.2)||!(d>=.45))continue;let v=`${h}|${u.level}`,m=a.get(v);if(m&&m.width>=p)continue;let g=d<=Vg,S=d+(g?.29:.12),w=Math.min(Math.max(1.15,p*.16),2.2*o),b=Math.min(g?.3:.62,.44*o);if(!yw(l,w,r))continue;let M=gw;for(let{rb:_,t0:I,t1:A}of s){let P=_.nx*u.nx+_.nz*u.nz;if(P<.96)continue;let O=(I+A)/2-_.mid,B=_.px+_.ax*O-_.nx*.675-u.px,D=_.pz+_.az*O-_.nz*.675-u.pz,$=(B*_.nx+D*_.nz)/P+Math.sqrt(Math.max(0,1-P*P))/P*w/2;if($+.02<=M||$>1.2||Math.abs(B*_.ax+D*_.az)>(A-I+1.02+w)/2)continue;let H=_.y+1.4,q=n?Math.min(4.5,_.y+1.2):Math.min(6,_.y+2.4);if(H<=S-b/2||H-q>=S+b/2)continue;let mt=A-I+1.02,st=Math.max(1,Math.round(mt/7.5)),z=mt/st;for(let L=0;L<st;L++){let ut=(L+.5)*z-mt/2;if(Math.abs(ut+B*_.ax+D*_.az)>=(z+w)/2)continue;let gt=u.px+B+_.ax*ut-_.nx*.175,nt=u.pz+D+_.az*ut-_.nz*.175;if(r(gt,nt,_.yaw,z/2-.04,.25,H-q,H+.2)){M=$+.02;break}}}let x=u.px+u.nx*M,y=u.pz+u.nz*M;r(x,y,f,w/2,.02,S-b/2,S+b/2)&&a.set(v,{block:h,yaw:f,width:p,x,y:S,z:y,w,h:b})}return[...a.values()]}function Mw(i,t,e,n){let s=document.createElement("canvas");s.width=e*Yd,s.height=n*Go;let r=s.getContext("2d");r.textAlign="center",r.textBaseline="middle",i.forEach(({block:a,w:l,h:c},u)=>{let h=Go*l/c;r.setTransform(Yd/h,0,0,1,u%e*Yd,Math.floor(u/e)*Go),r.fillStyle="#171b24",r.fillRect(0,0,h,Go),r.fillStyle="rgba(220,232,248,0.16)",r.fillRect(4,4,h-8,4),r.strokeStyle="#626c7e",r.lineWidth=3,r.strokeRect(2.5,2.5,h-5,Go-5);let d=String(t&&t[a]||a),f=h-24,p=46;r.font=`700 ${p}px ${Gg}`;let v=r.measureText(d).width;v>f&&(p=Math.floor(p*f/v),r.font=`700 ${p}px ${Gg}`),r.fillStyle="#eef2f8",r.fillText(d,h/2,Go/2+3)});let o=new xn(s);return o.colorSpace=rn,o.anisotropy=4,o}function Wg({scene:i,venue:t,seats:e,behind:n=new Set,big:s=1,U:r}){let o=_w({seats:e,behind:n,big:s,openRoof:!!(t.shell&&t.shell.roof&&t.shell.roof.open)}),a=o.length;if(!a)return{mesh:null};let l=Math.ceil(Math.sqrt(a)),c=Math.ceil(a/l),u=new Float32Array(a*3),h=new Float32Array(a),d=new Float32Array(a*2),f=new Float32Array(a*2);o.forEach((S,w)=>{u.set([S.x,S.y,S.z],w*3),h[w]=S.yaw,d.set([S.w,S.h],w*2),f.set([w%l,Math.floor(w/l)],w*2)});let p=new Be(1,1),v=new Zi;v.index=p.index,v.setAttribute("position",p.getAttribute("position")),v.setAttribute("uv",p.getAttribute("uv")),v.setAttribute("aPos",new nn(u,3)),v.setAttribute("aYaw",new nn(h,1)),v.setAttribute("aSize",new nn(d,2)),v.setAttribute("aCell",new nn(f,2)),v.instanceCount=a;let m=new Le({uniforms:{uMap:{value:Mw(o,t.names,l,c)},uGrid:{value:[l,c]},uHouse:r.uHouse},side:$n,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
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
      }`}),g=new se(v,m);return g.layers.set(4),g.raycast=()=>{},g.frustumCulled=!1,i.add(g),{mesh:g}}var qd=()=>{},Yg=4,Vo=.25,bw=new X(0,1,0),Sw=new X(0,0,1);function qg({scene:i,venue:t,roofY:e=(a,l)=>Oo(t,a,l),big:n=1,mobile:s=!1,ceilingGroup:r,wallPanelTexture:o}){let a=t.shell||{},l=a.roof||{};if(l.open)return i.add(ww(n,s)),{lightsMat:null};let c=a.walls.x,u=a.walls.z,h=a.plan||{shape:"rect"},d=a.structure||{type:"none"},f=a.finish||{},p={wx:c,wz:u,roof:l,plan:h,struct:d,finish:f,big:n,center:h.center||[0,0],profile:l.profile||(l.k?"paraboloid":"flat"),depth:d.depth||2.4,yAt:e},v=Tw(p,o());v.raycast=qd,i.add(v);let m=[],g=[];d.type==="trusses"?(p.profile==="flat"?Dw:Lw)(p,m,g):d.type==="trigrid"?Nw(p,m,g):d.type==="crossed"?Fw(p,m,g):d.type==="rings"?zw(p,m,g):(Wo(p,g,12,h.r*.35),Wo(p,g,18,h.r*.68));let S=g.length?new Ce({color:"#fff4e0",transparent:!0,opacity:.92}):null,w=[Ew(p),Xg(Iw(),new Me({color:d.color||"#626873",roughness:.44,metalness:.62,envMapIntensity:.9}),m),Xg(new ln(.5,.5,1,12),S,g)];for(let b of w)b&&(b.raycast=qd,b.layers.set(Yg),r.add(b));return{lightsMat:S}}function ww(i,t){let e=[],n=210*i;for(let o=0;o<(t?180:320);o++){let a=Math.sin(o*12.9898)*43758.5453,l=Math.sin(o*78.233)*43758.5453,c=(a-Math.floor(a))*Math.PI*2,u=.14+(l-Math.floor(l))*.42;e.push(Math.cos(c)*Math.cos(u)*n,Math.sin(u)*n+20,Math.sin(c)*Math.cos(u)*n)}let s=new gn;s.setAttribute("position",new ke(e,3));let r=new Er(s,new _o({color:"#cfdcf5",size:1.4*i,transparent:!0,opacity:.55,fog:!1}));return r.raycast=qd,r.layers.set(Yg),r}function Tw({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:[o,a],profile:l,depth:c,yAt:u},h){let d=e.shape==="circle",f=e.r,p;d?p=Math.max(u(o,a),u(o+f,a),u(o,a+f))+1.5:(p=Math.max(u(i,t),u(0,0),u(i,0),u(0,t))+1.2,n.side==="above"&&(n.depth||l==="flat")&&(p=Math.max(p,r.y0+c+1.2))),h.repeat.set(d?Math.max(12,Math.round(2*Math.PI*f/14)):Math.max(6,Math.round(i/6)),Math.max(3,Math.round(p/8)));let v=new se(d?new ln(f,f,p,64,1,!0):new Re(i*2,p,t*2),new Me({color:d&&s.wall==="concrete"?"#56585e":"#4a4c52",map:h,roughness:.9,metalness:.05,side:Xn}));return v.position.set(d?o:0,p/2-.05,d?a:0),v}var Aw={concrete:"#7a7e86",steel:"#454a54",membrane:"#d3dae4","super-ring":"#666b72",lattice:"#2b2e34"};function Ew({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:o,profile:a,depth:l,yAt:c}){if(a==="cap"){let v=Aw[s.roof]||"#646874",m=n.type==="rings",g=s.roof==="membrane",S=new Me({color:v,vertexColors:!0,roughness:g?.64:s.roof==="steel"||s.roof==="lattice"?.62:.84,metalness:s.roof==="steel"||s.roof==="lattice"?.25:.02,envMapIntensity:.78,side:m?qe:$n}),w=Cw(o,e.r+.5,c,m?(b,M,x)=>Ow({plan:e,center:o,yAt:c},b,M,x):null);if(g){let{pitch:b,offset:M}=Kg(e,n),x=w.attributes.position,y=[];for(let _=0;_<x.count;_++){let I=x.getX(_)-o[0],A=x.getZ(_)-o[1];y.push((I+A)*Math.SQRT1_2/b-M,(A-I)*Math.SQRT1_2/b-M)}w.setAttribute("uv",new ke(y,2)),S.map=Rw()}return new se(w,S)}let u=a==="flat",h=u?2:28,d=new Be(i*2,t*2,h,h);if(d.rotateX(Math.PI/2),u){let v=new se(d,new Me({color:"#42464e",roughness:.86,metalness:.08,envMapIntensity:.75,side:$n}));return v.position.y=r.y0+(n.side==="above"?l:0)+.15,v}let f=d.attributes.position;for(let v=0;v<f.count;v++)f.setY(v,c(f.getX(v),f.getZ(v))+Vo);if(d.computeVertexNormals(),s.roof!=="timber-louver")return new se(d,new Me({color:"#42464e",roughness:.84,metalness:.08,envMapIntensity:.75,side:$n}));let p=Pw();return p.repeat.set(Math.max(4,Math.round(i/14)),Math.max(4,Math.round(t/10))),new se(d,new Me({color:"#c4b4a0",map:p,roughness:.76,metalness:0,envMapIntensity:.72,side:$n}))}function Cw([i,t],e,n,s){let a=[],l=[],c=[],u=(f,p,v)=>{a.push(f,n(f,p)+Vo,p);let m=1.05-.33*(v/10);l.push(m,m,m)};u(i,t,0);for(let f=1;f<=10;f++)for(let p=0;p<48;p++){let v=p/48*Math.PI*2,m=e*f/10;u(i+Math.cos(v)*m,t+Math.sin(v)*m,f)}let h=(f,p)=>f?1+(f-1)*48+p%48:0;for(let f=0;f<10;f++)for(let p=0;p<48;p++){let v=h(f,p),m=h(f+1,p),g=h(f+1,p+1),S=h(f,p+1);c.push(v,m,g),f&&c.push(v,g,S)}s&&s(a,l,c);let d=new gn;return d.setAttribute("position",new ke(a,3)),d.setAttribute("color",new ke(l,3)),d.setIndex(c),d.computeVertexNormals(),d}function Rw(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createImageData(128,128);for(let r=0;r<128;r++)for(let o=0;o<128;o++){let a=Math.min(o,127-o)/64,l=Math.min(r,127-r)/(128/2),c=1-.17*Math.pow(1-a,4)-.17*Math.pow(1-l,4),u=Math.abs(o-128/2)<1||Math.abs(r-128/2)<1?.95:1,h=Math.round(255*c*u),d=(r*128+o)*4;n.data[d]=h,n.data[d+1]=h,n.data[d+2]=Math.round(h*.985),n.data[d+3]=255}e.putImageData(n,0,0);let s=new xn(t);return s.wrapS=s.wrapT=Xi,s.colorSpace=rn,s.anisotropy=4,s}function Pw(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#2d2722",t.fillRect(0,0,256,256);let e=[140,114,88],n=[164,136,106];for(let r=0;r<32;r++){let o=Math.sin((r+1)*12.9898)*43758.5453,a=o-Math.floor(o);t.fillStyle=`rgb(${e.map((l,c)=>Math.round(l+(n[c]-l)*a)).join(",")})`,t.fillRect(0,r*8+1,256,6)}t.fillStyle="#1e2026",t.globalAlpha=.5;for(let r of[0,126,254])t.fillRect(r,0,r===126?4:2,256);t.globalAlpha=1;let s=new xn(i);return s.wrapS=s.wrapT=Xi,s.colorSpace=rn,s.anisotropy=4,s}function Iw(){let i=new Re(1,1,1);return i.setIndex(Array.from(i.index.array).slice(0,24)),i.clearGroups(),i}function Xg(i,t,e){if(!e.length)return null;let n=new Qe(i,t,e.length);return e.forEach((s,r)=>n.setMatrixAt(r,s)),n}function Ai(i,t,e,n,s){let r=new X(...t),o=new X(...e),a=o.clone().sub(r),l=a.length();l<1e-4||(a.divideScalar(l),a.z<0&&a.negate(),i.push(new De().compose(r.add(o).multiplyScalar(.5),new An().setFromUnitVectors(Sw,a),new X(n,s,l))))}function Kd(i,t,e,n,s,r){let a=new X((t(e-.5,n)-t(e+.5,n))/1,1,(t(e,n-.5)-t(e,n+.5))/1).normalize();i.push(new De().compose(new X(e,t(e,n)+s,n),new An().setFromUnitVectors(bw,a),new X(r,.08,r)))}function Wo({center:[i,t],yAt:e,big:n},s,r,o){for(let a=0;a<r;a++){let l=(a+.5)/r*Math.PI*2;Kd(s,e,i+Math.cos(l)*o,t+Math.sin(l)*o,-.15,.9*n)}}function Lw({wx:i,wz:t,struct:e,big:n,yAt:s},r,o){let a=e.count||22,l=8,c=i-.6;for(let u=0;u<a;u++){let h=-t+3+(t*2-6)*u/(a-1),d=(f,p)=>{let v=-c+c*2*f/l;return[v,s(v,h)+p,h]};for(let f=0;f<=l&&(Ai(r,d(f,-.25),d(f,.9),.2,.2),f!==l);f++)Ai(r,d(f,-.25),d(f+1,-.25),.34,.16),Ai(r,d(f,.9),d(f+1,.9),.3,.16);if(u%3===1)for(let f=-2;f<=2;f++)Kd(o,s,f/2*i*.74,h,-.32,.9*n)}}function Dw({wx:i,wz:t,roof:e,struct:n,depth:s,big:r,yAt:o},a,l){let c=n.count||16,u=8,h=i-.5,d=.24,f=e.y0+d/2,p=e.y0+s;for(let v=0;v<c;v++){let m=-t+6+(t*2-12)*v/(c-1),g=(S,w)=>[-h+h*2*S/u,w,m];for(let S=0;S<=u&&(Ai(a,g(S,f),g(S,p),.14,.14),S!==u);S++){Ai(a,g(S,f),g(S+1,f),d,d),Ai(a,g(S,p),g(S+1,p),d,d);let w=S%2===0;Ai(a,g(S,w?f:p),g(S+1,w?p:f),.16,.16)}if(v%2===0)for(let S=0;S<6;S++)Kd(l,o,i*(-.85+.34*S),m,-.04,1.1*r)}}function Nw({plan:i,struct:t,center:[e,n],yAt:s,big:r},o,a){let l=t.rings||5,c=t.segments||24,u=i.r-.4,h=.2,d=(f,p)=>{let v=p/c*Math.PI*2,m=u*f/l,g=e+Math.cos(v)*m,S=n+Math.sin(v)*m;return[g,s(g,S)-.35,S]};for(let f=1;f<=l;f++)for(let p=0;p<c;p++){if(Ai(o,d(f,p),d(f,p+1),h,h),Ai(o,d(f-1,p),d(f,p),h,h),f===1)continue;let v=(f+p)%2;Ai(o,d(f-1,p+v),d(f,p+1-v),h*.8,h*.8)}Wo({center:[e,n],yAt:s,big:r},a,8,u*1.5/l),Wo({center:[e,n],yAt:s,big:r},a,24,u*(l-1.5)/l)}function Kg(i,t){let e=Math.round(t.count/2),n=i.r*2/(e+1);return{n:e,pitch:n,offset:(e-1)/2%1}}function Fw({plan:i,struct:t,center:[e,n],yAt:s,big:r},o,a){let{n:l,pitch:c}=Kg(i,t),u=i.r-.4,h=t.thick,d=Math.SQRT1_2;for(let f=0;f<l;f++){let p=(f-(l-1)/2)*c,v=Math.sqrt(u*u-p*p),m=[-v];for(let g=0;g<l;g++){let S=(g-(l-1)/2)*c;Math.abs(S)<v-.5&&m.push(S)}m.push(v);for(let g of[1,-1]){let S=w=>{let b=e+(g>0?p-w:w-p)*d,M=n+(p+w)*d;return[b,s(b,M)+Vo-h/2,M]};for(let w=1;w<m.length;w++)Ai(o,S(m[w-1]),S(m[w]),h,h)}}Wo({center:[e,n],yAt:(f,p)=>s(f,p)-h,big:r},a,36,i.r*.94)}var Uw=[[.24,.3],[.3,.36],[.405,.465],[.465,.525],[.565,.63],[.63,.695]],Zg=.21,Cl=48;function Ow({plan:i,center:[t,e],yAt:n},s,r,o){let a=d=>n(t+d,e),l=(d,f,p,v,m,g)=>{let S=s.length/3;for(let w=0;w<Cl;w++){let b=w/Cl*Math.PI*2,M=Math.cos(b),x=Math.sin(b);s.push(t+M*d,f,e+x*d,t+M*p,v,e+x*p),r.push(m,m,m,g,g,g)}for(let w=0;w<Cl;w++){let b=S+w*2,M=b+1,x=(w+1)%Cl,y=S+x*2,_=y+1;o.push(b,M,_,b,_,y)}};for(let[d,f]of Uw){let p=d*i.r,v=f*i.r,m=a(v)-.45,g=m+(a(p)-a(v))*.45;l(p,g,v,m,2.9*.82,2.9),l(p,a(p)+Vo,p,g,2.9*.3,2.9*.55),l(v,m,v,a(v)+Vo,2.9*.6,2.9*.35)}let u=Zg*i.r,h=a(u)-.45;l(.02,h+1.1,u*.5,h+.8,2.9*.75,2.9*.85),l(u*.5,h+.8,u,h,2.9*.85,2.9),l(u,h,u,a(u)+Vo,2.9*.6,2.9*.35)}function zw({plan:i,center:[t,e],yAt:n,big:s},r,o){let a=Cl,l=(u,h,d)=>{let f=h/a*Math.PI*2,p=t+Math.cos(f)*u*i.r,v=e+Math.sin(f)*u*i.r;return[p,n(p,v)+d,v]};for(let[u,h]of[[Zg,.24],[.36,.405],[.525,.565]])for(let d=0;d<a;d++)Ai(r,l(d%2?u:h,d,-.3),l(d%2?h:u,d+1,-.3),.22,.22);let c=[.7,.845,.99];for(let u=1;u<c.length;u++)for(let h=0;h<a;h++){let d=(u+h)%2;Ai(r,l(c[u],h,-.45),l(c[u],h+1,-.45),.4,.4),Ai(r,l(c[u-1],h+d,-.45),l(c[u],h+1-d,-.45),.36,.36)}Wo({center:[t,e],yAt:(u,h)=>n(u,h)-.6,big:s},o,36,i.r*.712)}var $g=.45,Bw=.3,kw=6,Hw=new Zt("#15171c"),Gw=new Zt("#101824"),Vw=new Zt("#263850");function Ww(i){let t=i.shell||{},e=t.plan&&t.plan.center||[0,0],n=[];for(let s of t.boards||[]){let[r,o]=s.c||e;for(let a of s.mirror?[1,-1]:[1]){let l=s.curve?Math.max(1,Math.round(s.w/kw)):1,c=s.w/s.r;for(let u=0;u<l;u++){let h=a*(s.a*Math.PI/180)+(s.curve?((u+.5)/l-.5)*c:0),d=l>1?2*s.r*Math.tan(c/l/2):s.w;n.push({id:s.id,w:d,h:s.h,pad:s.pad??Bw,single:l===1,yaw:h+Math.PI,x:r+Math.sin(h)*s.r,y:s.y0+s.h/2,z:o+Math.cos(h)*s.r})}}}return n}function Xw(i){return new De().compose(new X(i.x,i.y,i.z),new An().setFromEuler(new Yi(0,i.yaw,0)),new X(i.w+(i.single?i.pad*2:0),i.h+i.pad*2,$g))}function Jg({venue:i,ceilingGroup:t}){let e=Ww(i);if(!e.length)return{boardsMat:null};let n=[],s=[],r=[],o=(d,f,p)=>{d.applyMatrix4(f);let v=d.attributes.position,m=n.length/3;for(let g=0;g<v.count;g++){let S=p(v.getY(g));n.push(v.getX(g),v.getY(g),v.getZ(g)),s.push(S.r,S.g,S.b)}for(let g of d.index.array)r.push(m+g)},a=new X,l=new Zt;for(let d of e){o(new Re(1,1,1),Xw(d),()=>Hw),a.set(Math.sin(d.yaw),0,Math.cos(d.yaw)).multiplyScalar($g/2+.03);let f=new De().makeRotationY(d.yaw).setPosition(d.x+a.x,d.y,d.z+a.z);o(new Be(d.w,d.h),f,p=>l.lerpColors(Gw,Vw,(p-d.y)/d.h+.5))}let c=new gn;c.setAttribute("position",new ke(n,3)),c.setAttribute("color",new ke(s,3)),c.setIndex(r);let u=new Ce({vertexColors:!0}),h=new se(c,u);return h.raycast=()=>{},h.layers.set(4),t.add(h),{boardsMat:u}}function Yw(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t^=t>>>15,t=Math.imul(t,2246822519),t^=t>>>13,(t>>>0)/4294967296}function jg(i,t){let e=i.seatColors;if(!e||!e.rules||!e.rules.length)return null;let[n,s]=i.shell.plan&&i.shell.plan.center||[0,0],r=new Map,o=new Map;for(let a of t){if(a.kind==="floor")continue;let l=r.get(a.block);l?(l[0]+=a.x,l[1]+=a.z,l[2]++):r.set(a.block,[a.x,a.z,1])}for(let[a,[l,c,u]]of r){let h=Math.abs(Math.atan2(l/u-n,c/u-s))*180/Math.PI;o.set(a,e.rules.find(d=>(!d.prefix||a.startsWith(d.prefix))&&(!d.a||h>=d.a[0]&&h<=d.a[1])))}return a=>{if(a.kind==="floor")return null;let l=o.get(a.block);if(!l)return null;if(l.colors.length===1)return l.colors[0];let[c,u]=l.patch||[1,1];return l.colors[Math.floor(Yw(`${a.block}|${Math.floor(a.row/c)}|${Math.floor(a.num/u)}`)*l.colors.length)]}}var ev=1.51;function Rl(i,t=18,e=!0,n=!1){let s=[],r=[],o=i.length;for(let c=0;c<o;c++){let[u,h,d,f=0,p=0,v=0]=i[c];for(let m=0;m<=t;m++){let g=m/t*Math.PI*2,S=v?1+v*Math.sin(g*5+.6):1;s.push(f+Math.cos(g)*h*S,u,p+Math.sin(g)*d*S)}}let a=t+1;for(let c=0;c<o-1;c++)for(let u=0;u<t;u++){let h=c*a+u,d=h+1,f=h+a,p=f+1;r.push(h,f,d,d,f,p)}if(e){let c=i[o-1],u=s.length/3;s.push(c[3]||0,c[0],c[4]||0);let h=(o-1)*a;for(let d=0;d<t;d++)r.push(u,h+d+1,h+d)}if(n){let c=i[0],u=s.length/3;s.push(c[3]||0,c[0],c[4]||0);for(let h=0;h<t;h++)r.push(u,h,h+1)}let l=new gn;return l.setAttribute("position",new ke(s,3)),l.setIndex(r),l.computeVertexNormals(),l}function qw(i,t){return new Le({uniforms:{...i,uRimCol:t,uRimStr:{value:.42}},vertexShader:`
      varying vec3 vN;
      varying vec3 vV;
      varying float vLocalY;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        vLocalY = position.y;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform vec3 uRimCol;
      uniform float uRimStr, uHit, uRaise, uFireK, uHouse, uWarmHeat, uBlackout, uHdr;
      varying vec3 vN;
      varying vec3 vV;
      varying float vLocalY;
      void main() {
        float ndv = clamp(abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0);
        float inv = 1.0 - ndv;
        // 5 \u6B21\u65B9\u7D14\u4E58\u6CD5\u6975\u7D30\u8F2A\u5ED3\u908A\u7DE3\u5149\uFF1A\u672C\u9AD4\u7DAD\u6301 Bad Apple!! \u822C\u7D14\u9ED1\u526A\u5F71\uFF0C\u4E0D\u66B4\u9732\u96F6\u4EF6\u63A5\u7E2B
        float inv2 = inv * inv;
        float rim = inv2 * inv2 * inv;
        float topBias = 0.38 + 0.62 * smoothstep(-0.35, 0.85, vLocalY);
        float houseK = mix(1.0, 0.22, uHouse);
        float blk = 1.0 - uBlackout * 0.82;
        float energy = (0.52 + uHit * 0.44 + uRaise * 0.26 + uFireK * 0.55) * houseK * blk;
        vec3 baseCol = mix(vec3(0.004, 0.006, 0.012), vec3(0.016, 0.020, 0.032), uHouse);
        vec3 rimCol = mix(uRimCol, vec3(1.0, 0.76, 0.42), uWarmHeat * 0.35);
        rimCol = mix(rimCol, vec3(1.0, 0.52, 0.2), uFireK * 0.55);
        float hdrBoost = mix(1.0, 1.25, uHdr);
        vec3 col = baseCol + rimCol * rim * topBias * uRimStr * energy * hdrBoost;
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`})}function Qg(i,t){let e=new en,n=new se(Rl([[.075,.068,.074,0,.008,.03],[.18,.056,.062,0,.004,.02],[.34,.052,.058,0,0],[.52,.064,.068,0,0],[.64,.074,.078,0,0]],14,!1,!0),i);e.add(n);let s=new se(new ln(.038,.044,.09,12),i);s.position.set(0,.085,.005),e.add(s);let r=new se(new Re(.076,.048,.145),i);r.position.set(0,.036,.055),r.rotation.x=.12,e.add(r);let o=new se(new Ui(.038,10,8),i);o.scale.set(1,.62,1.35),o.position.set(0,.024,.118),e.add(o);let a=new se(new Re(.056,.052,.048),i);a.position.set(0,.026,-.026),e.add(a);let l=new se(new Re(.078,.022,.115),i);return l.position.set(0,.011,.068),e.add(l),e.rotation.y=t*.16,e}function tv(i,t=!1){let e=new en,n=new se(new Ui(.056,12,10),i);n.scale.set(1,1.05,.96),e.add(n);let s=new se(Rl([[-.27,.042,.044],[-.14,.049,.05],[-.02,.055,.055],[.015,.046,.046]],12,!0,!0),i);e.add(s);let r=new en;r.position.set(0,-.265,0),e.add(r);let o=new se(new Ui(.042,10,8),i);r.add(o);let a=new se(Rl([[-.235,.044,.044],[-.18,.036,.038],[-.06,.04,.041],[.01,.039,.04]],12,!0,!0),i);r.add(a);let l=new en;l.position.set(0,-.25,.01),r.add(l);let c=new se(new Ui(.031,10,8),i);if(c.scale.set(.75,1.35,.62),c.position.set(0,-.028,0),l.add(c),t){let u=new en;u.position.set(0,-.02,.01),u.rotation.set(-.72,0,-.45);let h=new se(new ln(.013,.011,.165,10),i);h.position.y=-.015;let d=new se(new Ui(.027,12,10),i);d.position.y=-.112,u.add(h,d),l.add(u)}else for(let u=-1;u<=1;u++){let h=new se(new ln(.006,.008,.065,6),i);h.position.set(u*.014,-.072,u===0?.006:0),h.rotation.z=u*.16,l.add(h)}return{shoulder:e,elbow:r,hand:l}}function nv({U:i,rimColU:t,reduce:e=!1}){let n=qw(i,t),s=new en,r=new en;s.add(r);let o=Qg(n,-1);o.position.set(-.095,0,.04);let a=Qg(n,1);a.position.set(.105,0,-.035),r.add(o,a);let l=new en;l.position.set(0,.92,0),r.add(l);let c=new se(Rl([[-.48,.255,.155,0,-.012,.045],[-.3,.215,.135,0,-.008,.03],[-.12,.172,.112,0,-.004,.015],[.06,.128,.092,0,0,0],[.22,.148,.102,0,.005,0],[.37,.186,.092,0,0,0],[.405,.145,.075,0,0,0],[.43,.068,.062,0,0,0]],22,!0,!1),n);l.add(c);let u=new en;u.position.set(0,.41,.005),l.add(u);let h=new se(new ln(.043,.05,.11,12),n);h.position.set(0,.045,0),u.add(h);let d=new se(new Ui(.098,20,16),n);d.scale.set(.92,1.08,1.02),d.position.set(0,.182,.002),u.add(d);let f=new se(new Ui(.064,14,10),n);f.scale.set(.84,1.04,.96),f.position.set(0,.116,.022),u.add(f);let p=new en;p.position.set(0,.19,-.015),u.add(p);let v=new se(Rl([[-.41,.132,.036,0,-.068,.06],[-.26,.12,.048,0,-.052,.04],[-.12,.106,.066,0,-.028,.02],[-.02,.092,.086,0,-.004,0],[.055,.07,.076,0,.006,0],[.09,.025,.03,0,.01,0]],20,!0,!1),n);p.add(v);let m=tv(n,!1);m.shoulder.position.set(-.166,.348,0),l.add(m.shoulder);let g=tv(n,!0);g.shoulder.position.set(.166,.348,0),l.add(g.shoulder);let S=.25,w=0;function b(M,x,y){let _=y&&!e,I=_&&x&&x.hit||0,A=_&&x&&x.raise||0,P=_&&x&&x.jump||0,O=_&&x&&x.swing||0,B=_&&x&&x.cue||"",D=!!(_&&x&&x.playing&&B!=="listen"),$=_&&x&&x.playing&&(A>.62||x.climax||B==="sing"||B==="call"||B==="jump")?1:0,H=_?Math.min(1,.25+A*.45+I*.35+(x&&x.climax?.3:0)):.12;S+=(H-S)*.08,w+=($-w)*.06;let q=_?Math.sin(O*Math.PI*.5)*(.045+A*.04):0,mt=_?Math.max(0,I*.026+P*Math.abs(Math.sin(O*Math.PI))*.14):0;r.position.set(q,mt,0),r.rotation.y=_?Math.sin(M*.45)*.16-.12:-.14,l.rotation.x=_?.04+S*.07+I*.03:.03,l.rotation.z=_?Math.sin(O*Math.PI*.5)*.045:0,u.rotation.x=_?-.05-w*.12+I*.06:-.03,u.rotation.y=_?Math.sin(M*.72)*.12:.08,p.rotation.x=_?.06+S*.12+I*.07:.04,p.rotation.z=_?-Math.sin(O*Math.PI*.5)*(.06+S*.07):0;let st=y?D?1:.9:.94;g.shoulder.rotation.set(-1.08*st-I*.04,-.12,.32+(1-st)*.06),g.elbow.rotation.set(-2.08*st-I*.04,0,-.42*st);let z=w,L=_?Math.sin(O*Math.PI*.5+.8)*.1:0;m.shoulder.rotation.set(-.08*(1-z)+(-.55+L)*z,0,-.42*(1-z)+(-2.12-I*.12)*z),m.elbow.rotation.set(-.32*(1-z)+-.18*z,0,.86*(1-z)+-.12*z)}return b(0,null,!1),{group:s,material:n,update:b,reset(){b(0,null,!1)}}}var Kw={"1F":"#59647d","2F":"#3f5f9e","3F":"#4b4f93","4F":"#5a4a8c","5F":"#4b4f93","6F":"#7a5288",BAL:"#7a5288",B1:"#59647d",L2:"#3f5f9e",L3:"#7a5288",L4:"#4b4f93",L5:"#5a4a8c"},iv=new Zt("#f59e0b"),hr=60,bh=28,Zw=new X(46,52,78),$w=new X(0,4,-6),Sh=()=>{},Pl=new on;function Yn(i,t,e,n=1,s=1,r=1,o=0,a=0){return Pl.position.set(i,t,e),Pl.rotation.set(a,o,0),Pl.scale.set(n,s,r),Pl.updateMatrix(),Pl.matrix.clone()}function fr(i,t,e,n){if(!n.length)return;let s=new Qe(t,e,n.length);n.forEach((r,o)=>s.setMatrixAt(o,r)),s.raycast=Sh,i.add(s)}function J5(i,{venue:t,prod:e,seats:n,targets:s,heights:r,screens:o,area:a,screenText:l=null,reduce:c=!1,mobile:u=!1,arrive:h=!0,canvas:d=null,context:f=null,initialSeat:p=null,initialEye:v=1.55,initialStand:m=!0,initialCompare:g=null,onPick:S,onZoom:w,onContextLost:b=null,onContextRestored:M=null}={}){let x=e.venues&&e.venues[t.id]||{},y=new Set(x.behind||[]),_=a?a.z0:-t.floor.d/2,I=_>-t.floor.d/2+.5,A=E=>_+E,P=((e.venues||{})[t.id]||{}).partition,O=P!=null?A(P):null,B=a?a.z1:t.floor.d/2,D=B-_,$=O!=null||I,H=Math.max(1,t.shell.walls.x/57),q=!$||H>1,mt=q?Zw.clone().multiplyScalar(H>1?H*1.1:1):new X(t.shell.walls.x*.9,D*.42,B-D*.05),st=q?$w.clone().multiplyScalar(H):new X(0,0,_+D*.45),z=o||e.screens||[],L=(E,k=0)=>new X(E[0],E[1]+k,A(E[2])),ut={antialias:!u,alpha:!0,powerPreference:"high-performance"};d&&f&&(ut.canvas=d,ut.context=f);let gt=new nh(ut);gt.debug.checkShaderErrors=/[?&]debug(3d)?(=|&|$)/.test(location.search);let nt=Math.min(devicePixelRatio||1,u?1.5:2),Q=nt;gt.setPixelRatio(Q),gt.outputColorSpace=rn,gt.toneMapping=Qa,gt.toneMappingExposure=1.04,gt.domElement.setAttribute("aria-hidden","true"),gt.domElement.tabIndex=-1,i.prepend(gt.domElement);let tt=new Is,At=tg(gt,{open:!!t.shell.roof.open}),ot="house";At.house&&(tt.environment=At.house,tt.environmentIntensity=.44);let Gt=t.shell.roof.open?"#090f1d":"#15161a",re=.0019/H,Vt=.0042/H;tt.background=new Zt(Gt),tt.fog=new Aa(Gt,re);let Ut=new Zn(50,1,p?.2:1.5,500*H);Ut.position.copy(mt),Ut.lookAt(st);let oe=new Xa("#fff3e2","#a89f92",1.25);tt.add(oe);let Lt=new Ao("#fff6ea",1.5);Lt.position.set(-30,60,40),tt.add(Lt);let Wt=new Ao("#7cc8ff",1.2);Wt.position.set(0,20,-40),tt.add(Wt);let qt=t.floor,{mesh:te}=kg({venue:t,seats:n,prod:e,zStage:A});tt.add(te);let Yt=t.shell.plan||{},[me,Qt]=Yt.center||[0,0],Kt=Math.max(t.shell.walls.x,(Yt.r||0)+Math.abs(me))+4,le=Math.max(t.shell.walls.z,(Yt.r||0)+Math.abs(Qt))+4,ae=new se(new Be(Kt*2,le*2),new Cn({color:t.id==="taipei-dome"?"#1a1c22":"#34373e"}));ae.rotation.x=-Math.PI/2,ae.position.y=-.02,tt.add(ae);let K=t.shell.walls.x,be=t.shell.walls.z,xe=t.shell.roof,pe=(E,k)=>Oo(t,E,k),Dt=new en;tt.add(Dt);let wt=qg({scene:tt,venue:t,roofY:pe,big:H,mobile:u,ceilingGroup:Dt,wallPanelTexture:a3}),{boardsMat:Nt}=Jg({venue:t,ceilingGroup:Dt});{let E=new Cn({color:"#121829"}),k=new Cn({color:"#1a2238",transparent:!0,opacity:.45,depthWrite:!1}),pt=t.shell.dropWalls;if(pt)for(let et of pt.z){if(O!=null&&et>=O-.5||I&&et<=_+.5)continue;let yt=pe(0,et),It=new se(new Re(K*2,yt-pt.y,.4),k);It.position.set(0,(yt+pt.y)/2,et),tt.add(It)}if(I){let et=xe.open||!!qt.shape,yt=et?Math.min(e.stage.header?e.stage.header.y:28,pe(0,_)):pe(0,_),It=new se(new Be(et?Math.min(K*2,e.stage.w):K*2,yt),new Cn({color:"#05070c"}));It.position.set(0,yt/2,_),tt.add(It)}if(O!=null){let et=pe(0,O),yt=new se(new Be(K*2,et),E);yt.rotation.y=Math.PI,yt.position.set(0,et/2,O),tt.add(yt)}}let Jt=new on,F=t.id==="taipei-dome"&&t.frames?null:dh(n);{let E=F?F.treads:bg(n),k=new Re(1,1,1);{let et=k.attributes.position,yt=new Float32Array(et.count*3);for(let It=0;It<et.count;It++){let Bt=et.getY(It)>0?et.getZ(It)>0?1.15:.6:.25;yt[It*3]=yt[It*3+1]=yt[It*3+2]=Bt}k.setAttribute("color",new ke(yt,3))}let pt=new Qe(k,new Me({color:"#6b6e76",vertexColors:!0,roughness:.88,metalness:0,envMapIntensity:.75}),E.length);E.forEach((et,yt)=>{Jt.position.set(et.x,et.y,et.z),Jt.rotation.set(0,et.yaw,0),Jt.scale.set(et.w,et.h,et.d),Jt.updateMatrix(),pt.setMatrixAt(yt,Jt.matrix)}),tt.add(pt)}let{stripsMat:T,exitMat:V}=zg({scene:tt,venue:t,prod:e,seats:n,zStage:A,big:H,ceilingGroup:Dt,bowl:F}),ct=i3(),ht=u?new Cn({color:"#ffffff",vertexColors:!0}):new Me({color:"#ffffff",vertexColors:!0,roughness:.54,metalness:.02,envMapIntensity:.85}),Et=[],Ot=new Array(n.length),xt=new Array(n.length),St=new Map,zt=xt,W="level",Tt=jg(t,n),C=null;{let E=new Map,k=(et,yt)=>{let It=et+(yt?"|b":""),Bt=E.get(It);return Bt||(Bt=new Zt(Kw[et]||"#556"),yt&&Bt.multiplyScalar(.45),E.set(It,Bt)),Bt},pt=Array.from({length:9},()=>[]);for(let et=0;et<n.length;et++){let yt=n[et];pt[yt.kind==="floor"?0:1+(Math.floor((Math.atan2(yt.x,yt.z)+Math.PI)/(Math.PI*2)*8)&7)].push(et)}for(let et of pt){let yt=et.length;if(!yt)continue;let It=new Qe(ct,ht,yt),Bt=It.instanceMatrix.array,we=new Uint32Array(yt);for(let Pe=0;Pe<yt;Pe++){let He=et[Pe],Ue=n[He],Ie=Pe*16,an=Math.cos(Ue.yaw),Ge=Math.sin(Ue.yaw);Bt[Ie]=an,Bt[Ie+1]=0,Bt[Ie+2]=-Ge,Bt[Ie+3]=0,Bt[Ie+4]=0,Bt[Ie+5]=1,Bt[Ie+6]=0,Bt[Ie+7]=0,Bt[Ie+8]=Ge,Bt[Ie+9]=0,Bt[Ie+10]=an,Bt[Ie+11]=0,Bt[Ie+12]=Ue.x,Bt[Ie+13]=Ue.y,Bt[Ie+14]=Ue.z,Bt[Ie+15]=1;let Je=k(Ue.kind==="floor"?"1F":Ue.level,y.has(Ue.block));It.setColorAt(Pe,Je),we[Pe]=He,Ot[He]={mesh:It,localIdx:Pe},St.set(Ue,He),xt[He]=Je}It.instanceMatrix.needsUpdate=!0,It.instanceColor&&(It.instanceColor.needsUpdate=!0),It.computeBoundingBox(),It.computeBoundingSphere(),It.frustumCulled=!0,It.layers.set(4),It.userData.globalIndices=we,tt.add(It),Et.push(It)}}let U=new en;U.visible=!1,tt.add(U);let j=!1;function J(){if(j)return;j=!0;let E=new Map;for(let k=0;k<n.length;k++){let pt=n[k],et=E.get(pt.block);et||(et={n:0,x:0,y:0,z:0,floor:pt.kind==="floor"},E.set(pt.block,et)),et.n++,et.x+=pt.x,pt.y>et.y&&(et.y=pt.y),et.z+=pt.z}E.size&&U.add(Jw(E,t.names))}let N=e.stage,ft=new en;tt.add(ft);let{map:at,roughnessMap:vt,bumpMap:Ct}=o3(),Rt=Math.max(4,Math.round(N.w/4)),Z=Math.max(2,Math.round(N.d/4));for(let E of[at,vt,Ct])E.repeat.set(Rt,Z);let dt=new Me({color:"#1a2030",map:at,roughnessMap:vt,bumpMap:Ct,bumpScale:.015,roughness:1,metalness:.62,envMapIntensity:1.15}),rt=new se(new Re(N.w,N.h,N.d),dt);rt.position.set(0,N.h/2,A(N.setback+N.d/2)),ft.add(rt);let G=qm(),it={uVidCol:{value:new Zt("#02b4f5")},uVidMix:{value:0},uVidLuma:{value:.6}},_t=new Le({uniforms:{...G,...it},...Ti,vertexShader:"varying vec2 vUv; varying vec3 vW; void main() { vUv = uv; vec4 wp = modelMatrix * vec4(position, 1.0); vW = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }",fragmentShader:`
      varying vec2 vUv; varying vec3 vW;
      uniform vec3 uStageCol, uC2, uVidCol; uniform float uTime, uHit, uRaise, uFireK, uWarmHeat, uStrobeK, uHouse, uBlackout, uHdr, uVidMix, uVidLuma;
      void main() {
        float x = (vUv.x - 0.5) * 2.0, z = vUv.y;
        // \u7269\u7406 Schlick \u83F2\u6D85\u723E\u63A0\u5C04\uFF1A\u4F4E\u89D2\u5EA6\uFF08\u5730\u677F\uFF0F\u4E0B\u5C64\u770B\u53F0\uFF09\u821E\u53F0\u5012\u5F71\u66F4\u5F37\u70C8\uFF0C\u9AD8\u8655\u4FEF\u770B\u81EA\u7136\u6536\u6582
        float ndv = clamp(abs(normalize(cameraPosition - vW).y), 0.0, 1.0);
        float fresnel = 0.28 + 0.72 * pow(max(1.0 - ndv, 1e-4), 2.5);
        // \u77E9\u5F62\u4E3B\u87A2\u5E55\u9762\u5149\u6E90\uFF08RectArea\uFF09\u5728\u6FD5\u9ED1\u5730\u677F\u4E0A\u62C9\u51FA\u7684\u5BEC\u5E73\u93E1\u9762\u53CD\u5C04\u5E36\uFF08\u9760\u5F8C\u7DE3\u6700\u4EAE\u3001\u5F80\u524D\u5E73\u6ED1\u8870\u6E1B\uFF09
        float screenRect = (1.0 - smoothstep(0.28, 0.54, abs(x))) * smoothstep(0.0, 0.14, z) * pow(max(1e-4, 1.0 - z), 1.15);
        // \u4E2D\u592E\u7C60\u5B50\u8207\u4E3B\u87A2\u5E55\u7684\u62C9\u9577\u6838\u5FC3\u5012\u5F71\uFF0B\u5169\u5074\u526F\u87A2\u5E55\u5149\u5E36\uFF0B\u7D30\u5FAE\u821E\u53F0\u63A5\u7E2B\u7D0B\u7406
        float center = exp(-x * x * 5.2) * smoothstep(0.0, 0.15, z) * (1.0 - smoothstep(0.55, 1.0, z));
        float wx2 = (abs(x) - 0.64) * 3.4;
        float wings = (exp(-wx2 * wx2) * 0.55) * smoothstep(0.05, 0.25, z) * (1.0 - smoothstep(0.65, 1.0, z));
        float micro = 0.84 + 0.16 * sin(vUv.x * 160.0) * sin(vUv.y * 55.0 + uTime * 0.2);
        vec3 screenCol = mix(uStageCol * 1.18, uVidCol * 1.25, uVidMix * 0.65);
        vec3 col = mix(screenCol, uC2, wings * 0.42);
        col = mix(col, vec3(1.0, 0.72, 0.34), uWarmHeat * 0.55);
        col = mix(col, vec3(1.0, 0.48, 0.16), uFireK * 0.78);
        col = mix(col, vec3(1.15, 1.18, 1.25), uStrobeK * 0.45);
        float screenPow = mix(0.42, 0.22 + uVidLuma * 0.85, uVidMix);
        float a = (screenRect * screenPow + center * 0.46 + wings * 0.32) * micro * fresnel * (0.42 + uHit * 0.26 + uRaise * 0.20 + uWarmHeat * 0.30 + uFireK * 0.48 + uStrobeK * 0.38) * (1.0 - uHouse) * (1.0 - uBlackout * 0.92);
        float gain = mix(min(0.65, a), min(1.38, a * 1.18), uHdr);
        gl_FragColor = vec4(col * gain, min(1.0, gain));
        #include <colorspace_fragment>
      }`}),Ft=new se(new Be(N.w*.98,N.d*.96),_t);Ft.rotation.x=-Math.PI/2,Ft.position.set(0,N.h+.016,A(N.setback+N.d/2)),Ft.raycast=Sh,ft.add(Ft);let Y=new Be(1,1),ee={value:new Zt("#5fd4ff")};function Ht(E,k=1,pt=.65){let et=new Le({uniforms:{...G,uMap:{value:E},uRimCol:ee,uOp:{value:k},uRim:{value:pt},uStep:{value:[1/(E.image?E.image.width:160),1/(E.image?E.image.height:180)]}},transparent:!0,depthWrite:!1,side:qe,vertexShader:`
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
        }`}),yt=new se(Y,et);return yt.raycast=Sh,yt.frustumCulled=!1,yt}let $t={guitar:null,bass:null,list:[]};{let{map:E,bumpMap:k,roughnessMap:pt}=l3(),et=new Me({color:"#161b26",map:E,bumpMap:k,bumpScale:.012,roughnessMap:pt,roughness:1,metalness:.42,envMapIntensity:.95}),yt=new Re(.95,.36,.55),It=A(N.setback+N.d-.7),Bt=N.w>45?8:6,we=[];for(let an=0;an<Bt;an++)we.push(Yn(((an+.5)/Bt-.5)*(N.w*.72),N.h+.18,It,1,1,1,0,.28));fr(ft,yt,et,we);let Pe=e.cage&&e.cage.baseH?e.cage:null,He=A(N.setback+Math.min(N.d-2,Pe?Pe.at[2]-N.setback+Pe.d/2+1.4:N.riser?(N.riser.z||0)+N.riser.d+2.2:N.d*.55)),Ue=Pe?Math.max(Pe.w*.76,8.6):Math.min(N.w*.36,14),Ie=[["guitar",-Ue],["drums",-Ue*.34],["bass",Ue*.34],["keys",Ue]];for(let[an,Ge]of Ie){let Je=Ht(c3(an),.94,.62);Je.scale.set(an==="drums"?2.4:an==="keys"?1.85:1.55,1.92,1),Je.position.set(Ge,N.h+.96,He),ft.add(Je);let Sn={role:an,mesh:Je,x:Ge,z:He,baseRim:.62};$t.list.push(Sn),(an==="guitar"||an==="bass")&&($t[an]=Sn)}}let kt=Wg({scene:tt,venue:t,seats:n,behind:y,big:H,U:G});G.uFog.value=.011,G.uCen.value=[0,7],G.uReduce.value=c?1:0;let Xt=eg(G);Xt.uniforms.uBarHalfW.value=N.w*.5;let ne=new se(new Re(N.w,.14,.06),Xt);ne.position.set(0,N.h-.08,A(N.setback+N.d)+.03),ft.add(ne);let he={front:A(N.setback+N.d),top:N.h,truss:16,back:B,width:t.floor.w,cage:L(e.cage.at),drum:!!(e.cage.shape==="round"&&e.cage.baseH)},de=lg({renderer:gt,scene:tt,U:G,reduce:c,mobile:u,seats:n,stage:he}),fe=N.riser;if(fe){let E=N.setback+(fe.z||0),k=new se(new Re(fe.w,fe.h,fe.d),dt);k.position.set(0,N.h+fe.h/2,A(E+fe.d/2)),ft.add(k);let pt=new se(new Be(fe.w,fe.h));de.add(pt,"riser",{w:fe.w,h:fe.h,x:0,y:N.h+fe.h/2}),pt.position.set(0,N.h+fe.h/2,A(E+fe.d)+.03),ft.add(pt);for(let et of fe.boxes||[]){let yt=E+(et.z==null?(fe.d-et.d)/2:et.z)+et.d/2,It=N.h+fe.h,Bt=new se(new Re(et.w,et.h,et.d),dt);Bt.position.set(et.x,It+et.h/2,A(yt)),ft.add(Bt);let we=new se(new Be(et.w,et.h));de.add(we,"box",{w:et.w,h:et.h,x:et.x,y:It+et.h/2}),we.position.set(et.x,It+et.h/2,A(yt+et.d/2)+.03),ft.add(we)}}for(let[E,k,pt,et]of N.hang||[]){let yt=new se(new Re(pt,et,1.2),new Cn({color:"#07090f"}));yt.position.set(E,k+et/2,A(N.setback+1)),ft.add(yt)}let jt=e.cage,We=L(jt.at),sn=new en;sn.position.copy(We),ft.add(sn);let yn=new Me({color:"#4a5366",metalness:.78,roughness:.28,emissive:"#101c32",emissiveIntensity:.24}),qn=new To("#5fd4ff",48,95*H,2);qn.position.set(We.x,We.y+3.2,We.z+5),tt.add(qn);let kn=Math.min(34,Math.max(18,D*.42)),R={uVidCol:{value:new Zt("#02b4f5")},uVidMix:{value:0},uVidLuma:{value:.6}},lt=new Le({uniforms:{...G,...R},transparent:!0,depthWrite:!1,blending:Rn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      varying vec2 vUv;
      uniform vec3 uC1, uC2, uVidCol; uniform float uHit, uRaise, uFireK, uHouse, uVidMix, uVidLuma;
      void main() {
        vec2 p = vec2((vUv.x - 0.5) * 2.0, vUv.y);
        float glow = exp(-p.x * p.x * 2.2) * pow(max(1e-4, 1.0 - p.y), 1.85) * smoothstep(0.0, 0.08, p.y);
        vec3 baseCol = mix(uC1, uC2, smoothstep(0.15, 0.85, vUv.x));
        vec3 col = mix(baseCol, uVidCol, uVidMix * 0.85);
        col = mix(col, vec3(1.0, 0.44, 0.12), uFireK * 0.72);
        float lumaMul = mix(1.0, 0.45 + uVidLuma * 0.95, uVidMix);
        float k = mix((0.28 + uHit * 0.24 + uRaise * 0.18 + uFireK * 0.42) * lumaMul, 0.08, uHouse);
        gl_FragColor = vec4(col, glow * k);
      }`}),Pt=new se(new Be(N.w*1.45,kn),lt);Pt.rotation.x=-Math.PI/2,Pt.position.set(0,.025,A(N.setback+N.d)+kn/2-1),tt.add(Pt);{let E=2*(jt.w+jt.d),k=jt.bars,pt=new ln(jt.bar,jt.bar,jt.h,6),et=[];if(jt.shape==="round")for(let yt=0;yt<k;yt++){let It=yt/k*Math.PI*2;et.push(Yn(Math.cos(It)*jt.w/2,jt.h/2,Math.sin(It)*jt.d/2))}else for(let yt=0;yt<k;yt++){let It=yt/k*E,Bt,we;It<jt.w?(Bt=-jt.w/2+It,we=-jt.d/2):(It-=jt.w)<jt.d?(Bt=jt.w/2,we=-jt.d/2+It):(It-=jt.d)<jt.w?(Bt=jt.w/2-It,we=jt.d/2):(It-=jt.w,Bt=-jt.w/2,we=jt.d/2-It),et.push(Yn(Bt,jt.h/2,we))}if(fr(sn,pt,yn,et),jt.shape==="round"){if(jt.baseH){let Bt=new Le({uniforms:{...G},side:qe,vertexShader:"varying vec2 vUv; varying vec3 vN; void main() { vUv = uv; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
            }`}),we=new se(new ln(jt.w/2,jt.w/2,jt.baseH,48,1,!0),Bt);we.position.y=-jt.baseH/2,sn.add(we);let Pe=new se(new ln(jt.w/2,jt.w/2,.08,48),dt);Pe.position.y=-.04,sn.add(Pe)}if(jt.ledMesh){let Bt=new Le({uniforms:{...G},transparent:!0,depthWrite:!1,side:qe,vertexShader:"varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`
            varying vec2 vUv; varying vec3 vN; varying vec3 vV;
            uniform vec3 uC1, uC2; uniform float uTime, uHit, uRaise, uFireK, uHouse;
            void main() {
              float gx = smoothstep(0.76, 0.96, abs(cos(vUv.x * 3.14159 * 72.0)));
              float gy = smoothstep(0.78, 0.96, abs(cos(vUv.y * 3.14159 * 28.0)));
              float grid = max(gx, gy);
              float rim = pow(max(1e-4, 1.0 - abs(dot(normalize(vN), normalize(vV)))), 1.35);
              float topGlow = smoothstep(0.18, 0.88, vUv.y);
              vec3 showCol = mix(uC1, uC2, smoothstep(0.15, 0.85, vUv.y) + 0.15 * sin(vUv.x * 6.283 + uTime * 0.7));
              showCol = mix(showCol, vec3(1.0, 0.45, 0.18), uFireK * 0.65);
              vec3 col = mix(showCol * 0.85, vec3(0.95, 0.97, 1.0), topGlow * 0.35 * (0.4 + uHit * 0.6));
              col = mix(col, vec3(0.22, 0.26, 0.35), uHouse * 0.82);
              // \u4E2D\u592E\u4E0B\u6BB5\uFF08Ado \u7AD9\u7ACB\u8655\uFF09\u964D\u4F4E\u906E\u7F69\u4E0D\u900F\u660E\u5EA6\uFF0C\u78BA\u4FDD\u526A\u5F71\u6E05\u6670\u92B3\u5229\uFF1B\u4E0A\u6BB5\u8207\u5169\u5074\u8F2A\u5ED3\u8F03\u4EAE
              float centerClear = mix(0.24, 1.0, smoothstep(0.05, 0.42, vUv.y));
              float alpha = (grid * 0.38 + rim * 0.34 + topGlow * 0.16) * centerClear * mix(0.92 + uHit * 0.18 + uRaise * 0.12, 0.32, uHouse);
              gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.72));
            }`}),we=new se(new ln(jt.w/2-.03,jt.w/2-.03,jt.h,48,1,!0),Bt);we.position.y=jt.h/2,we.renderOrder=2,sn.add(we)}let yt=Math.max(2,Math.round(jt.h/2.2)+1),It=jt.ledMesh?Array.from({length:yt},(Bt,we)=>we===0?.04:we===yt-1?jt.h:we/(yt-1)*jt.h):[.04,jt.h];for(let Bt of It){let we=new se(new ln(jt.w/2,jt.w/2,Bt===jt.h||Bt<.1?.12:.04,40,1,!0),yn);we.position.y=Bt,sn.add(we)}}else{let yt=[];for(let It of[.04,jt.h])for(let[Bt,we,Pe,He]of[[jt.w,.08,0,-jt.d/2],[jt.w,.08,0,jt.d/2],[.08,jt.d,-jt.w/2,0],[.08,jt.d,jt.w/2,0]])yt.push(Yn(Pe,It,He,Bt,.08,we));fr(sn,new Re(1,1,1),yn,yt)}if(jt.roof==="flat"){let yt=new se(jt.shape==="round"?new ln(jt.w/2,jt.w/2,.04,32).toNonIndexed():new Be(jt.w,jt.d),new Ce({color:"#101522",transparent:!0,opacity:.6,side:qe}));jt.shape!=="round"&&(yt.rotation.x=-Math.PI/2),yt.position.y=jt.h,sn.add(yt)}var Mt=n3(),bt=e3(),ce=new Ki(new Ni({map:Mt,color:"#5fd4ff",transparent:!0,opacity:.55,blending:Rn,depthWrite:!1,toneMapped:!1}));ce.scale.set(2.3,2.5,1),ce.position.set(0,.95,-.18),sn.add(ce);var _e=nv({U:G,rimColU:ee,reduce:c}),ue=_e.group;ue.position.set(0,0,0),sn.add(ue);var ge=new Le({uniforms:{...G,uCol:{value:new Zt("#7cc8ff")},uI:{value:.22}},...Ti,vertexShader:`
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
        ${hl}
        void main() {
          vec3 V = normalize(vV);
          float c = dot(normalize(vAxis), V), ndv = max(dot(normalize(vN), V), 1e-4);
          float profile = pow(ndv, 1.5) * 0.6 + pow(ndv, 4.4) * 0.9;
          float fall = (1.0 - smoothstep(0.74, 1.0, vT)) * smoothstep(0.0, 0.06, vT) / (1.0 + vT * vT * 2.2);
          float a = uI * 1.35 * profile * fall * hazePhase(c) * axialFade(c);
          float gain = mix(min(0.8, a), min(1.85, a * 1.15), uHdr);
          gl_FragColor = vec4(beamColor(uCol, ndv, uHdr) * gain, min(1.0, gain));
          #include <colorspace_fragment>
        }`}),Ee=new se(new Da(jt.w*.75,12,24,1,!0),ge);Ee.position.set(0,6,0),sn.add(Ee)}let ve=null,Xe=[],Se=s3(),Ze=new Zt("#1d222c"),Pn=new Zt("#8892a6"),vn=new Zt("#6e788e"),fn=new Rr({matcap:Se,color:Ze}),Un=new Rr({matcap:Se,color:Pn}),Te=new Ce({color:"#28324a"}),ni=Mt,je=[],mi=[],Kn=[];for(let E of z){let k=L(E.at),pt=(E.yaw||0)*Math.PI/180,et=Math.sin(pt),yt=Math.cos(pt);if(je.push(Yn(k.x-et*.24,k.y,k.z-yt*.24,E.w+.28,E.h+.28,.36,pt)),E.w>=4.5){let Ue=Math.min(9,Math.max(2,Math.round(E.w/2.6)));for(let Ie=0;Ie<Ue;Ie++){let an=((Ie+.5)/Ue-.5)*(E.w*.92),Ge=k.x+yt*an-et*.48,Je=k.z-et*an-yt*.48;je.push(Yn(Ge,k.y,Je,.14,E.h+.16,.24,pt))}for(let Ie of[-E.h*.32,E.h*.32])je.push(Yn(k.x-et*.52,k.y+Ie,k.z-yt*.52,E.w*.96,.16,.18,pt))}for(let Ue of[-1,1])for(let Ie of[-1,1]){let an=k.x+yt*(Ue*(E.w/2+.12))-et*.18,Ge=k.z-et*(Ue*(E.w/2+.12))-yt*.18;mi.push(Yn(an,k.y+Ie*(E.h/2+.12),Ge,.28,.28,.44,pt))}let It=E.feed==="penlight",Bt=It?Qw(G,jw(E.w/E.h,l),E.w/E.h,c):void 0,we=new se(new Be(E.w,E.h),Bt);It||de.add(we,E.role||(E.feed==="cam"?"side":E.w/E.h<.3?"strip":"wall"),{w:E.w,h:E.h,x:k.x,y:k.y}),we.position.copy(k),we.rotation.y=pt,tt.add(we),It&&!ve&&(ve={sc:E,mesh:we,pos:k,art:we.material});let Pe=k.y+E.h/2+.34;mi.push(Yn(k.x-et*.22,Pe,k.z-yt*.22,E.w+.48,.24,.46,pt)),mi.push(Yn(k.x-et*.22,Pe+.24,k.z-yt*.22,E.w+.32,.14,.34,pt));let He=Math.max(.55,E.w*.34);for(let Ue of[-1,1]){let Ie=k.x+yt*(Ue*He)-et*.24,an=k.z-et*(Ue*He)-yt*.24;if(xe.open){let Ge=k.y+E.h/2;if(Ge>.4){let Je=k.x+yt*(Ue*He)-et*.58,Sn=k.z-et*(Ue*He)-yt*.58;mi.push(Yn(Je,Ge/2,Sn,.38,Ge,.38,pt))}}else{je.push(Yn(Ie,Pe+.54,an,.46,.52,.42,pt));let Je=pe(Ie,an)-(Pe+.78);Je>.4&&Kn.push(Yn(Ie,Pe+.78+Je/2,an,1,Je,1))}}if(E.w>=3&&E.h>=2.5){let Ue=new Ce({map:ni,color:"#3898e8",transparent:!0,opacity:.06,blending:Rn,depthWrite:!1,side:qe,toneMapped:!1}),Ie=new se(new Be(E.w*1.48,E.h*1.42),Ue);Ie.position.set(k.x-et*.52,k.y,k.z-yt*.52),Ie.rotation.y=pt,Ie.layers.set(2),tt.add(Ie),Xe.push({mat:Ue,isMain:E.feed==="penlight"})}}fr(tt,new Re(1,1,1),fn,je);let dr=(E,k,pt,et,yt)=>n.some(It=>It.kind!=="floor"&&It.y<yt&&It.x>E-.4&&It.x<k+.4&&It.z>pt-.4&&It.z<et+.4),_n=A(N.setback+N.d),vs=[2.5,5.5,8.5],Ye=_n-1.2,On=[-1,1].map(E=>{let k=E*(N.w/2+1.2);return dr(k-.5,k+.5,Ye-.5,Ye+.5,N.h+10)?E*(N.w/2-.8):k});for(let E of On){let k=Math.abs(E)>N.w/2?0:N.h,pt=N.h+9.1;for(let et of[-.28,.28])mi.push(Yn(E,(k+pt)/2,Ye+et,.07,pt-k,.07));for(let et=k+.6;et<pt;et+=1.1)mi.push(Yn(E,et,Ye,.05,.05,.56))}fr(tt,new Re(1,1,1),Un,mi),fr(tt,new ln(.04,.04,1,5),Te,Kn);let Hn=new en;Hn.visible=!1,tt.add(Hn);let Mn=N.w+4,zn=r3(Mn),Ei=new Rr({matcap:Se,color:vn,alphaMap:zn,alphaTest:.45,side:qe}),Mi=Math.max(16,...z.filter(E=>Math.abs(E.at[0])-E.w/2<N.w/2+2).map(E=>E.at[1]+E.h/2+1));he.truss=Mi;let Zd=new se(new Re(Mn,.65,.65),Ei);Zd.position.set(0,Mi+.3,A(N.setback+3)),ft.add(Zd);let $d=new se(new Re(Mn,.52,.52),Ei);$d.position.set(0,Mi+.35,_n-.3),ft.add($d);let pr=N.w>=50?5:3,Jd=Mi+.45,jd=_n+2.2,Xo=Math.min(8.5,N.w*.16),wh=[],Yo=[],Qd=[];for(let E=0;E<pr;E++){let k=pr>1?E/(pr-1)*2-1:0,pt=k*(N.w*.38),et=Math.min(xe.open?Jd+1.2:pe(pt,jd)-1.2,Jd+Math.abs(k)*.35),yt=jd+(1-Math.abs(k))*1.1,It=-k*.22;wh.push({x:pt,y:et,z:yt,yaw:It,w:Xo}),Yo.push(Yn(pt,et+.24,yt,Xo,.34,.42,It));let Bt=new se(new Re(Xo*.94,.1,.06),Xt);if(Bt.position.set(pt,et+.04,yt+.22),Bt.rotation.y=It,Bt.raycast=Sh,ft.add(Bt),xe.open){let we=Math.max(1.2,yt-(_n-.3));Yo.push(Yn(pt,et+.35,(yt+_n-.3)/2,.22,.24,we))}else for(let we of[-1,1]){let Pe=pt+Math.cos(It)*we*(Xo*.36),He=yt-Math.sin(It)*we*(Xo*.36),Ue=pe(Pe,He)-(et+.4);Ue>.5&&Qd.push(Yn(Pe,et+.4+Ue/2,He,1,Ue,1))}}if(xe.open){let E=Mi+.35;for(let k of[-1,1])Yo.push(Yn(k*(N.w/2+.4),E/2,_n-.3,.38,E,.38)),Yo.push(Yn(k*(N.w/2+.4),Mi+.35,(A(N.setback+3)+_n-.3)/2,.32,.34,Math.abs(_n-.3-A(N.setback+3))))}if(fr(ft,new Re(1,1,1),Un,Yo),fr(ft,new ln(.035,.035,1,5),Te,Qd),N.header){let E=A(N.setback+(N.header.z||1.8)),k=N.header.y||Mi-.2,pt=new se(new Re(N.header.w,.36,.42),Un);pt.position.set(0,k+.22,E),ft.add(pt);let et=new se(new Re(N.header.w,.16,.08),Xt);et.position.set(0,k,E+.24),ft.add(et)}let rv=u?10:14,Th=new se(new Be(1,1),ng(G,rv,[N.w-2,N.h*.8]));Th.scale.set(N.w-2,N.h*.8,1),Th.position.set(0,N.h/2,_n+.04),Hn.add(Th);let Il=ve?ve.sc.w:20,Ah=ve?ve.pos.y+ve.sc.h/2:12.6,ov=ve?ve.pos.z:A(1);ve&&(G.uCen.value=[ve.pos.x,ve.pos.y]);let av=[[2,1.5,0],[2.8,4,.6],[1.4,.6,.3]];for(let E of N.panels===!1?[]:[-1,1]){let k=Il/2+.8;for(let[pt,et,yt]of av){let It=E*(k+pt/2),Bt=ov-.4-yt;if(dr(It-pt/2,It+pt/2,Bt-.2,Bt+.2,Ah+et))break;let we=xe.open?Ah+et:Math.min(Ah+et,pe(It,Bt)-1),Pe=new se(new Be(1,1));de.add(Pe,"panel",{w:pt,h:we-N.h,x:It,y:(N.h+we)/2,group:"panels"}),Pe.scale.set(pt,we-N.h,1),Pe.position.set(It,(N.h+we)/2,Bt),Hn.add(Pe),k+=pt+.4}}de.finalize();let qo=new To("#5fd4ff",0,160*H,2);qo.position.set(0,Math.min(20,Mi+2),_n+Math.min(18,D*.2)),tt.add(qo);let lv=[[-(N.w/2-1.5),1],[N.w/2-1.5,1],[-(N.w/2-6),1],[N.w/2-6,1],[-(Il/2+1),0],[Il/2+1,0]],Eh=cg(G,lv.map(([E,k])=>({x:E,y:N.h+(!k&&fe&&Math.abs(E)<fe.w/2+.5?fe.h:0),z:k?_n-1:A(N.setback+1),sx:k?2.2:1.8,sy:k?10:8})));Eh.visible=!1,Hn.add(Eh);let Ch=u?pr*2:pr*3,ks=dg(Hn,G,u?{truss:8,pod:Ch,mh:8,up:8,back:6,boom:4,follow:2}:{truss:14,pod:Ch,mh:14,up:14,back:10,boom:6,follow:2},{scale:1.65,tier:u?1:2,reduce:c}),cv=jt.at[2]-jt.d/2,uv=Math.min(1/0,...(fe&&fe.boxes||[]).map(E=>Math.abs(E.x)-E.w/2-.2)),hv=A(Math.min(N.setback+1.2,cv-.35)),h3=Math.min(jt.w/2+2.2,uv,fe?fe.w/2-.4:1/0),Rh=[];if(fe){let E=N.setback+(fe.z||0);Rh.push({x0:-fe.w/2,x1:fe.w/2,z0:A(E),z1:A(E+fe.d),y:N.h+fe.h})}Rh.push({x0:-N.w/2,x1:N.w/2,z0:A(N.setback),z1:_n,y:N.h});let fv=new X(We.x,We.y+jt.h+1.2,We.z),Ll=Math.max(1,Math.round(Ch/pr));ks.beams.forEach(E=>{let{kind:k,i:pt,n:et}=E.userData,yt=(pt-(et-1)/2)/Math.max(1,(et-1)/2);if(k==="truss")E.position.set(yt*(N.w/2),Mi,_n-.3);else if(k==="pod"){let It=Math.min(pr-1,Math.floor(pt/Ll)),Bt=Ll>1?pt%Ll/(Ll-1)*2-1:0,we=wh[It];E.position.set(we.x+Math.cos(we.yaw)*Bt*(we.w*.38),we.y,we.z-Math.sin(we.yaw)*Bt*(we.w*.38))}else if(k==="mh")E.position.set(yt*(N.w/2-1.4),N.h+.14,_n+.08);else if(k==="up")E.position.set(yt*(N.w/2-.8),.16,_n+.55);else if(k==="back"){let It=Math.max(1,et/2),Bt=pt>=It,we=It>1?pt%It/(It-1):.5,Pe=Math.min(N.w*.42,Math.max(Il*.46,jt.w*.7)),He=N.w/2-.6,Ue=(Bt?1:-1)*(Pe+we*Math.max(1.5,He-Pe));E.position.set(Ue,.16,_n+.95)}else if(k==="boom")E.position.set(On[pt%2],N.h+vs[Math.floor(pt/2)],Ye);else{let It=Math.min(B-6,be-4),Bt=(pt?1:-1)*Math.min(30,K-8);E.position.set(Bt,Math.min(20,pe(Bt,It)-2),It)}}),ks.placeLenses();let tp=Yt.shape==="circle"&&Yt.r?{x:K,z:be,r:Yt.r-2,cx:me,cz:Qt}:{x:K,z:be},Hs=mg({scene:tt,stage:ft,U:G,st:N,mainScreen:ve,cagePos:We,front:_n,trussY:Mi,zBack:B,venue:t,seats:n,fxCfg:x.fx,roofY:xe.open?null:pe,roofBounds:tp,mobile:u,reduce:c,silhouetteTex:bt,glowTex:Mt}),Bi=vg({scene:tt,camera:Ut,U:G,st:N,front:_n,trussY:Mi,zBack:B,venue:t,towers:[...On.flatMap(E=>[4,7].map(k=>[E,N.h+k,Ye+.3])),...wh.map(E=>[E.x,E.y-.05,E.z+.25])],backHaze:{x:We.x,y:We.y,z:hv+.12,w:Math.max(7,jt.w*1.45),h:Math.max(5.5,jt.h*1.15)},mobile:u,reduce:c,glowTex:Mt}),ji=jm(gt,{mobile:u}),Dl=[1,.85,.7],Or=u?1:0,zr=Dl[Or],ii=sv.default.createLighting({reduce:c}),dv=new Zt("#ffb45e"),mr=new Zt,pv=Math.min(N.w*.3,jt.w/2+7),mv=A(N.setback+Math.min(N.d-2,jt.at[2]-N.setback+jt.d/2+1.4)),Nl=-99,Br=99,Ph=0,cn=1,ep=1,gi=!1,Ih=null,Lh=-1,Dh=u?1:2,xs=0,Ln=Dh,ys=null,Ko=!1;function np(E){let k=Km(G,E&&E.length?E:["#02b4f5","#f8fafc"]);Xt.uniforms.uMono.value=new Set(k.map(pt=>pt.toLowerCase())).size<2?1:0,ks.setColors(k)}np(["#02b4f5","#f8fafc"]);function gv(E){let k=c?0:E*2,pt=k-Math.floor(k);return{t:E,swing:k,amp:.42,hit:c?0:Math.exp(-pt*3.2),raise:.35,colIdx:Math.floor(k/2),bright:1,clap:0,clapPulse:0,jump:0}}let vv=new Zt("#fff3e2"),xv=new Zt("#7f93d8"),yv=new Zt("#a89f92"),_v=new Zt("#1d202b"),Mv=new Zt(xe.open?"#090f1d":"#15161a"),bv=new Zt("#020308"),Sv=new Zt("#c8b078"),wv=new Zt("#f5c86b"),Tv=new Zt("#247a58"),Av=new Zt("#34e09e"),Ev=new Zt("#ff6b2b"),ip=new Zt("#101c32"),bi=new Zt,sp=new Zt,Cv=new Zt,$e={active:!1,c1:new Zt("#02b4f5"),c2:new Zt("#5fd4ff"),hex1:null,hex2:null,luma:.6,vivid:!1},Fl={},Ul={};function Rv(E,k,pt){if(!E){$e.active=!1,$e.vivid=!1,$e.hex1=$e.hex2=null,R.uVidMix.value=0,it.uVidMix.value=0;return}$e.active=!0,$e.c1.setRGB(E[0],E[1],E[2]),k?$e.c2.setRGB(k[0],k[1],k[2]):$e.c2.copy($e.c1),$e.luma=En.clamp(pt??.6,0,1),$e.c1.getHSL(Fl),$e.c2.getHSL(Ul);let et=Ul.l>Fl.l?$e.c2:$e.c1,yt=Ul.l>Fl.l?Ul:Fl;$e.vivid=yt.s>.52&&yt.l>.24&&$e.luma>.24,$e.hex1="#"+et.getHexString(),$e.hex2="#"+(et===$e.c2?$e.c1:$e.c2).getHexString(),R.uVidCol.value.copy(et),R.uVidMix.value=1,R.uVidLuma.value=$e.luma,it.uVidCol.value.copy(et),it.uVidMix.value=1,it.uVidLuma.value=$e.luma}function Pv(E,k){if(cn+=(ep-cn)*Math.min(1,k*(c?60:2.5)),At.house&&At.show){let Oe=cn<.5;Oe!==(ot==="show")&&(ot=Oe?"show":"house",tt.environment=Oe?At.show:At.house);let wn=Math.min(1,Math.abs(cn-.5)*4),Nn=Oe?.48+(ys?(ys.hit||0)*.14:0):.44;tt.environmentIntensity=Nn*(.18+.82*wn)}oe.intensity=.16+1.48*cn,oe.color.copy(xv).lerp(vv,cn),oe.groundColor.copy(_v).lerp(yv,cn),wt&&wt.lightsMat&&(wt.lightsMat.opacity=.05+.87*cn),Nt&&Nt.color.setScalar(.1+.9*cn),T&&(T.color.copy(wv).lerp(Sv,cn),T.opacity=.72-.47*cn),V&&V.color.copy(Av).lerp(Tv,cn),G.uHouse.value=cn,Lt.intensity=1.5*cn,tt.background.copy(bv).lerp(Mv,cn),tt.fog.color.copy(tt.background),tt.fog.density=re+(Vt-re)*(1-cn);let pt=.32+.68*cn;if(fn.color.copy(Ze).multiplyScalar(pt),Un.color.copy(Pn).multiplyScalar(pt),Ei.color.copy(vn).multiplyScalar(pt),ve){let Oe=Lh<0?1:Math.min(1,(E-Lh)/900),wn=gi&&!c&&Oe<1?Oe<.35?Math.floor(Oe*26)%2?.85:.12:.35+.65*(Oe-.35)/.65:.22+.78*(1-cn),Nn=gi&&Oe>=1?Math.max(wn,1-cn*.78):wn;ve.art.uniforms&&ve.art.uniforms.uLvl?ve.art.uniforms.uLvl.value=Nn:ve.art.color&&ve.art.color.setScalar(Nn),de.setLevel(Nn)}if(_s>=0&&zh(k),Ol.visible=!(Dn==="over"&&W!=="level"&&!gi),Hn.visible=jo.visible=gi||cn<.98,!Hn.visible){Wt.color.set("#7cc8ff"),Wt.intensity=.45,qn.color.set("#5fd4ff"),qn.intensity=44,qo.intensity=0,ee.value.set("#5fd4ff"),yn.emissive.copy(ip),yn.emissiveIntensity=.24,ge.uniforms.uCol.value.set("#7cc8ff"),ge.uniforms.uI.value=.22,ce.material.color.set("#5fd4ff"),ce.material.opacity=.45,ce.position.set(0,.95,-.18),_e.reset();let Oe=.055*(.4+.6*de.level());for(let Nn of Xe)Nn.mat.color.set("#3898e8"),Nn.mat.opacity=Oe;Hs.update(k,gi,null,cn);let wn=Q*(ji.supported&&Ln>0&&1-cn>=.04?zr:1);Bi.update(k,!1,null,{house:cn,mode:Dn,cmp:bn,pr:wn}),ys=null,xs=0,ii.reset(),G.uWarmHeat.value=0,G.uStrobeK.value=0,G.uBlackout.value=0,G.uHdr.value=0,Ko&&Dn==="seat"&&pn&&!Gn&&!ci&&(Ko=!1,Ys()),Dn!=="ado"&&(ue.visible=!0,ce.visible=!0),de.update(E,k,null,!1);return}let et=E/1e3,yt=Ih&&Ih(et)||gv(et);ys=yt,Zm(G,yt),de.update(E,k,yt,gi),yt.fire?(Nl=yt.t,Br=.02,xs=Math.max(xs,.95)):Nl>yt.t+.5?(Nl=-99,Br=99):Br<3&&(Br+=k),xs=Math.max(0,xs-k*1.9),Ph=yt.t,Eh.visible=ug(G,Br);let It=$e.active?{active:!0,c1:$e.hex1,c2:$e.hex2,luma:$e.luma,vivid:$e.vivid}:null,Bt=ii.step(yt,de.currentSeg(),G.uFireK.value,k,It);Hs.update(k,gi,yt,cn,Bt.laserGain,Bt);let we=Q*(ji.supported&&Ln>0&&1-cn>=.04?zr:1);Bi.update(k,gi,yt,{house:cn,mode:Dn,cmp:bn,pr:we,light:Bt}),Xt.uniforms.uBarMode.value=Bt.barMode||0,Xt.uniforms.uBarAccent.value.set(Bt.c2||"#eef6ff");for(let Oe of $t.list){let wn=Bt.solo<0&&Oe.role==="guitar"||Bt.solo>0&&Oe.role==="bass";Oe.mesh.material.uniforms.uRim.value=wn?1.45:Oe.baseRim}if(Dn!=="ado"){let Oe=!Hs.isRoam();ue.visible=Oe,ce.visible=Oe}let Pe=G.uFireK.value,He=yt.hit||0,Ue=yt.raise||0,Ie=$e.active?.8+Math.min(.38,$e.luma*.68):1;bi.copy(G.uC1.value),Bt.c1?(sp.set(Bt.c1),bi.copy(sp),$e.active&&bi.lerp($e.c2,.2)):$e.active&&bi.lerp($e.c2,.45),bi.lerp(Ev,Pe*.78),ee.value.copy(bi);let an=1-cn,Ge=Bt.blackout?.12:.42+Bt.energy,Je=Bt.blinderThermal;G.uStageCol.value.copy(bi),G.uWarmHeat.value=Je,G.uBeamSweep.value=Bt.sweep,G.uStrobeK.value=Bt.strobe,G.uBlackout.value=Bt.blackout,mr.copy(bi).lerp(dv,Math.min(.82,Je*1.15)),tt.fog.color.lerp(mr,an*Math.min(.14,.09*Ge+Pe*.08+Je*.05)),tt.fog.density=re+(Vt*(.9+.25*Ge+Pe*.32)-re)*an,oe.groundColor.lerp(mr,an*(.24+He*.14+Pe*.32)*Math.min(1,Ge)),oe.color.lerp(mr,an*(.16+He*.1+Pe*.22+Je*.2)*Math.min(1.2,Ge)),oe.intensity+=an*((He*.08+Ue*.05+Pe*.14)*Ie*Ge+Je*.12),Wt.color.copy(bi),Wt.intensity=(.95+He*.95+Ue*.55+Pe*1.4)*Ie*Ge,qn.color.copy(bi),qn.intensity=(56+He*56+Ue*32+Pe*88)*Ie*Ge,qo.color.copy(mr),qo.intensity=an*((38+He*42+Ue*24+Pe*78)*Ie*Ge+Je*110+Bt.strobe*46),yn.emissive.copy(ip).lerp(bi,.55+He*.35+Pe*.4),yn.emissiveIntensity=(.42+He*.45+Ue*.22+Pe*.75)*Ie*Ge,Bt.c2||Bt.c1?ge.uniforms.uCol.value.copy(Cv.set(Bt.c2||Bt.c1)):ge.uniforms.uCol.value.copy($e.active?$e.c2:bi),ge.uniforms.uI.value=Bt.cageCone*(.85+He*.35+Pe*.4)*Ie,ce.material.color.copy(bi),ce.material.opacity=(.12+Bt.back*.62+He*.2+Pe*.3)*Math.min(1.25,Ie)*(Bt.blackout?.2:1);let Sn=de.level();for(let Oe of Xe)Oe.mat.color.copy(Oe.isMain&&$e.active?$e.c1:bi),Oe.mat.opacity=((Oe.isMain?.24:.28)*Sn+He*.14+Ue*.07+Pe*.12)*Ie;if(_e.update(et,yt,gi),!c){let Oe=Math.sin(yt.swing*Math.PI*.5)*(.045+Ue*.04),wn=He*.026+(yt.jump||0)*Math.abs(Math.sin(yt.swing*Math.PI))*.14;ce.position.set(Oe,.95+wn,-.18)}ks.update(yt,{light:Bt,dt:k,floorY:0,decks:Rh,apex:fv,roofY:xe.open?null:pe,roofBounds:tp,follow:(Oe,wn,Nn)=>Bt.solo<0&&$t.guitar?Nn.set($t.guitar.x+Math.sin(wn.t*.4+Oe.userData.ph)*.5,N.h+1,$t.guitar.z):Bt.solo>0&&$t.bass?Nn.set($t.bass.x+Math.sin(wn.t*.4+Oe.userData.ph)*.5,N.h+1,$t.bass.z):Nn.set((Oe.userData.i?1:-1)*pv+Math.sin(wn.t*.21+Oe.userData.ph)*1.2,N.h+.9,mv+Math.sin(wn.t*.17+Oe.userData.ph)*.6)})}let Nh=1280,Zo=new Ce({color:0,transparent:!1,opacity:0,blending:Ns,fog:!1}),$o="art",li=null,Gs=null,Fh=0,Vs=null,rp=new De,op=new De,ap=new De,Iv=new De,lp=new X;function Lv(){li||(li=document.createElement("div"),li.className="venue-css3d",li.setAttribute("aria-hidden","true"),Object.assign(li.style,{position:"absolute",inset:"0",pointerEvents:"none",overflow:"hidden"}),i.insertBefore(li,gt.domElement))}function Dv(E,k={}){if(!ve)return;let{sc:pt,mesh:et}=ve;if(Gs&&(Gs.remove(),Gs=null),$o=E,E==="video"&&k.el){Lv();let yt=k.el;Fh=Math.round(Nh*pt.h/pt.w),Object.assign(yt.style,{position:"absolute",left:"0",top:"0",width:Nh+"px",height:Fh+"px",background:"#000",transformOrigin:"0 0",visibility:"hidden"}),li.appendChild(yt),Gs=yt,et.material=Zo,li.hidden=!1}else li&&(li.hidden=!0),E==="lyrics"?(Vs||(Vs=t3(pt.w/pt.h)),Vs.draw(k),et.material=Vs.material):et.material=ve.art}function Nv(){let{sc:E,mesh:k}=ve,pt=i.clientWidth,et=i.clientHeight;k.updateMatrixWorld(),Ut.updateMatrixWorld(),lp.setFromMatrixPosition(Ut.matrixWorld).applyMatrix4(Iv.copy(k.matrixWorld).invert());let yt=lp.z>.05;if(k.material=yt?Zo:ve.art,!yt||!pt||!et){Gs.style.visibility="hidden";return}rp.set(E.w/Nh,0,0,-E.w/2,0,-E.h/Fh,0,E.h/2,0,0,1,0,0,0,0,1),ap.set(pt/2,0,0,pt/2,0,-et/2,0,et/2,0,0,1,0,0,0,0,1),op.multiplyMatrices(Ut.projectionMatrix,Ut.matrixWorldInverse).multiply(k.matrixWorld).multiply(rp).premultiply(ap);let It=op.elements;It[2]=0,It[6]=0,It[10]=1,It[14]=0,Gs.style.transform="matrix3d("+It.map(Bt=>+Bt.toPrecision(9)).join(",")+")",Gs.style.visibility="visible"}function Fv(E){$o==="lyrics"&&Vs&&Vs.draw(E)}let Qi=[];for(let E=0;E<n.length;E++)y.has(n[E].block)||Qi.push(E);let Uh=u?6e3:3e4,cp=u?14:22,up=cp*cp,Uv=u?16:36,Jo=Math.min(Uh,Qi.length),ts=Dd({aBase:3,aSeed:4,aMeta:2},Jo),kr=Dd({aSeed:4},Jo);kr.setAttribute("aBase",ts.attributes.aBase),kr.setAttribute("aMeta",ts.attributes.aMeta);let Ol=new se(ts,yg(G,{billboard:!0,base:[.03,.035,.05],lit:[.2,.22,.3]})),jo=new se(kr,_g(G,{billboard:!0,near:[.45,.95]}));Ol.frustumCulled=jo.frustumCulled=!1,Ol.renderOrder=-1,jo.renderOrder=2,jo.visible=!1,tt.add(Ol,jo);let Hr=E=>{let k=Math.imul(E^2654435769,2246822507);return k^=k>>>13,k=Math.imul(k,3266489909),k^=k>>>16,(k>>>0)/4294967296};Qi.sort((E,k)=>Hr(E*7+5)-Hr(k*7+5));let Oh=0,_s=-1,hp=!1,Qo=null,Ov=7e3;function zh(E=0){let k=Oh;if(_s>=0&&!c&&!gi){_s+=Math.max(0,E)*1e3;let pt=Math.min(1,_s/Ov);k=Math.round(Oh*(1-Math.pow(1-pt,2))),pt>=1&&(_s=-1)}else _s=-1;ts.instanceCount=kr.instanceCount=k}function zv(E,k){let pt=G.uSkipA.value,et=G.uSkipB.value;E?(pt[0]=E.x,pt[1]=E.y,pt[2]=E.z):pt[0]=pt[1]=pt[2]=1e9,k?(et[0]=k.x,et[1]=k.y,et[2]=k.z):et[0]=et[1]=et[2]=1e9}function zl(E,k){zv(E,k);let pt=Qi.length>Uh;if(hp){if(!E&&!Qo)return;if(E&&Qo){let Ge=E.x-Qo[0],Je=E.z-Qo[1];if(Ge*Ge+Je*Je<Uv)return}}hp=!0,Qo=E?[E.x,E.z]:null;let et=ts.attributes.aBase.array,yt=ts.attributes.aSeed.array,It=ts.attributes.aMeta.array,Bt=kr.attributes.aSeed.array,Pe=Math.max(.05,(Uh-(u?600:2800))/Math.max(1,Qi.length)),He=E?E.x:0,Ue=E?E.z:0,Ie=0,an=(Ge,Je)=>{let Sn=r?r[Ge]:1.65,Oe=Sn/1.65,wn=Hr(Ge*3+1),Nn=Hr(Ge*3+2),qs=Je.row+Je.num,sa=Ie*2,Zh=Ie*3,Ks=Ie*4;et[Zh]=Je.x,et[Zh+1]=Je.y,et[Zh+2]=Je.z,It[sa]=Je.yaw,It[sa+1]=Sn,yt[Ks]=wn,yt[Ks+1]=qs,yt[Ks+2]=Nn,yt[Ks+3]=Oe,Bt[Ks]=wn,Bt[Ks+1]=qs,Bt[Ks+2]=Nn,Bt[Ks+3]=.7+Nn*.2,Ie++};if(E){let Ge=[];for(let Sn=0;Sn<Qi.length;Sn++){let Oe=Qi[Sn],wn=n[Oe],Nn=wn.x-He,qs=wn.z-Ue,sa=Nn*Nn+qs*qs;sa<up&&Ge.push([Oe,sa])}Ge.sort((Sn,Oe)=>Oe[1]-Sn[1]);let Je=Math.max(0,Jo-Ge.length);for(let Sn=0;Sn<Qi.length&&Ie<Je;Sn++){let Oe=Qi[Sn],wn=n[Oe],Nn=wn.x-He,qs=wn.z-Ue;Nn*Nn+qs*qs<up||pt&&Hr(Oe)>=Pe||an(Oe,wn)}for(let Sn=0;Sn<Ge.length&&Ie<Jo;Sn++){let Oe=Ge[Sn][0];an(Oe,n[Oe])}}else for(let Ge=0;Ge<Qi.length&&Ie<Jo;Ge++){let Je=Qi[Ge],Sn=n[Je];pt&&Hr(Je)>=Pe||an(Je,Sn)}Oh=Ie,zh(0),ts.attributes.aBase.needsUpdate=!0,ts.attributes.aSeed.needsUpdate=!0,ts.attributes.aMeta.needsUpdate=!0,kr.attributes.aSeed.needsUpdate=!0}h&&(_s=0);let Ci=new en,fp=new se(new ln(.25,.25,30,12,1,!0),new Ce({color:"#f59e0b",transparent:!0,opacity:.35,blending:Rn,depthWrite:!1,toneMapped:!1}));fp.position.y=15,Ci.add(fp);let dp=new se(new ln(.9,.9,.06,24),new Ce({color:"#f59e0b",toneMapped:!1}));dp.position.y=.05,Ci.add(dp),Ci.visible=!1,tt.add(Ci);let bn=null,cs=new Zn(50,1,.2,500*H),gr=Ci.clone(!0);gr.traverse(E=>{E.material&&(E.material=E.material.clone(),E.material.color.set("#5fd4ff"))}),gr.traverse(E=>E.layers.set(1)),Ut.layers.enable(1),Ut.layers.enable(2),cs.layers.enable(2),Ut.layers.enable(4),cs.layers.enable(4),tt.add(gr);let ta=()=>i.clientHeight>i.clientWidth*1.05,si=new oh(Ut,gt.domElement);si.target.copy(st),si.enableDamping=!0,si.dampingFactor=.08,si.minDistance=12,si.maxDistance=170*H,si.maxPolarAngle=Math.PI/2-.04,si.update();let Bh=performance.now()+1400,pp=0,dn=(E=800)=>{Bh=Math.max(Bh,performance.now()+E)};si.addEventListener("change",()=>dn(650));let Dn="over",pn=null,vr=-1,Gr=1.55,xr=0,Ws=0,Ri=hr,Bl=0,Gn=null,Ms=new X(...s.cage),kh=We.clone().add(new X(0,ev,0)),mp=80,Hh=()=>Dn==="ado"?kh.clone():new X(pn.x,pn.y+Gr,pn.z),Xs=()=>Dn==="seat"||Dn==="ado",yr=()=>Dn==="ado"?mp:hr,kl=()=>Xs()?+(yr()/Ri).toFixed(2):1,bs=null,Bv=()=>{let E=(bn&&!ta()?i.clientWidth/2:i.clientWidth)*bs.mm;return En.clamp(En.radToDeg(2*Math.atan(E/2/bs.dist)),3,yr())},Gh=()=>{bs&&(bs=null,Hl=null)},Hl=null;function ki(){bs&&Xs()&&(Ri=Bv());let E=Ut.aspect||1,k=Xs()?Ri:62;Ut.near=Dn==="over"?1.5:.2,Ut.fov=Math.min(80,En.radToDeg(2*Math.atan(Math.tan(En.degToRad(k)/2)/E))),Ut.updateProjectionMatrix();let pt=kl();w&&pt!==Hl&&(Hl=pt,w(pt,!!bs))}function kv(){return new X(Math.sin(xr)*Math.cos(Ws),Math.sin(Ws),Math.cos(xr)*Math.cos(Ws))}function Gl(E){let k=E.clone().sub(Ut.position);xr=Math.atan2(k.x,k.z),Ws=Math.atan2(k.y,Math.hypot(k.x,k.z))}let Hv=E=>Math.atan2(Math.sin(E),Math.cos(E));function Vl(){let E=Hv(xr-Bl),k=En.degToRad(150);xr=Bl+En.clamp(E,-k,k),Ws=En.clamp(Ws,-En.degToRad(60),En.degToRad(60))}function Ys(E=0,k=0,pt=0){let et=Hh();E&&(et.y+=E),Ut.position.copy(et);let yt=xr+k,It=Ws+pt;Ut.lookAt(et.x+Math.sin(yt)*Math.cos(It),et.y+Math.sin(It),et.z+Math.cos(yt)*Math.cos(It))}function Vh(E,k,pt){let et=Ut.position.clone(),yt=Ut.position.clone().add(Ut.getWorldDirection(new X).multiplyScalar(20));if(c){Ut.position.copy(E),Ut.lookAt(k),pt();return}let It=et.clone().lerp(E,.5),Bt=new X(It.x*.5,Math.max(et.y,E.y)+Math.min(30,et.distanceTo(E)*.35),It.z*.5);Gn={t0:performance.now(),dur:1200,fromPos:et,toPos:E,fromLook:yt,toLook:k,ctrl:Bt,done:pt}}function Gv(E){let k=Math.min(1,(E-Gn.t0)/Gn.dur),pt=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,et=Gn.fromPos.clone().lerp(Gn.ctrl,pt),yt=Gn.ctrl.clone().lerp(Gn.toPos,pt);if(Ut.position.copy(et.lerp(yt,pt)),Ut.lookAt(Gn.fromLook.clone().lerp(Gn.toLook,pt)),k>=1){let It=Gn.done;Gn=null,It()}}function Wl(E){ue.visible=E,ce.visible=E,Ee.visible=E}function Vv(E={}){ci=null,Dn="ado",ea(!1),si.enabled=!1,U.visible=!1,Dt&&(Dt.visible=!0),kt&&kt.mesh&&(kt.mesh.visible=!0),Ci.visible=!!pn,Wl(!1),Bl=0,Ri=mp;let k=pn?new X(pn.x,pn.y+1,pn.z):new X(0,6,B),pt=()=>{Ut.position.copy(kh),Gl(k),Vl(),Ys(),ki()};E.fly?Vh(kh,k,pt):pt()}let ci=null;function Wv(E,k,pt){let et=E.map(Bt=>new X(Bt.at[0],Bt.at[1]+k,Bt.at[2])),yt=[0];for(let Bt=1;Bt<et.length;Bt++)yt.push(yt[Bt-1]+et[Bt].distanceTo(et[Bt-1]));let It=yt[yt.length-1];Dn="walk",ea(!1),Gn=null,si.enabled=!1,U.visible=!1,Dt&&(Dt.visible=!0),kt&&kt.mesh&&(kt.mesh.visible=!0),Ci.visible=!0,Wl(!0),Ri=hr,ki(),ci={P:et,cum:yt,L:It,t0:performance.now(),speed:Math.max(3,It/14),done:pt,look:null},vp(ci.t0)}function gp(E){let{P:k,cum:pt}=ci,et=1;for(;et<k.length-1&&pt[et]<E;)et++;let yt=pt[et]>pt[et-1]?(E-pt[et-1])/(pt[et]-pt[et-1]):1;return k[et-1].clone().lerp(k[et],En.clamp(yt,0,1))}function vp(E){let k=ci,pt;if(c){let we=Math.min(k.P.length-1,Math.floor((E-k.t0)/1200));pt=k.cum[we]}else pt=Math.min(k.L,(E-k.t0)/1e3*k.speed);let et=gp(pt),yt=gp(Math.min(k.L,pt+5)).setY(et.y),It=En.clamp(1-(k.L-pt)/6,0,1),Bt=yt.distanceTo(et)<.3?Ms.clone():yt.lerp(Ms,It*It);k.look=k.look?k.look.lerp(Bt,c?1:.12):Bt,Ut.position.copy(et),Ut.lookAt(k.look),pt>=k.L&&(!c||E-k.t0>=1200*k.P.length)&&xp()}function xp(){let E=ci&&ci.done;ci=null,Xl({fly:!1}),E&&E()}function Xl(E={}){ci=null,Wl(!0),Dn="seat",ea(!1),si.enabled=!1,U.visible=!1,Dt&&(Dt.visible=!0),kt&&kt.mesh&&(kt.mesh.visible=!0),Ci.visible=!1,Bl=pn.yaw;let k=Hh(),pt=()=>{Ut.position.copy(k),Gl(Ms),Vl(),Ys(),ki()};Ri=hr,E.fly?Vh(k,Ms,pt):pt()}function Xv(E={}){ci=null,Wl(!0),Dn="over",ea(!0),J(),U.visible=!0,Dt&&(Dt.visible=!1),kt&&kt.mesh&&(kt.mesh.visible=!1),Ci.visible=!!pn,ki();let k=mt.clone(),pt=st.clone();if(pn){let yt=new X(pn.x,pn.y,pn.z),It=new X(pn.x-Ms.x,0,pn.z-Ms.z).normalize();k=yt.clone().add(It.multiplyScalar(22)).add(new X(0,24,0)),pt=yt.clone().lerp(Ms,.45)}let et=()=>{Ut.position.copy(k),si.target.copy(pt),si.enabled=!0,si.update()};E.fly?(si.enabled=!1,Vh(k,pt,et)):et()}let yp=new Zt("#ffffff");function _p(E){if(vr>=0&&Ot[vr]){let k=Ot[vr];k.mesh.setColorAt(k.localIdx,zt[vr]||xt[vr]),k.mesh.instanceColor.needsUpdate=!0}if(vr=E,E>=0&&Ot[E]){let k=Ot[E];k.mesh.setColorAt(k.localIdx,W==="level"?iv:yp),k.mesh.instanceColor.needsUpdate=!0}}function ea(E){W==="level"&&Mp(E||!Tt?xt:C=C||Yv())}function Yv(){let E=new Map;return n.map((k,pt)=>{let et=Tt(k);if(!et)return xt[pt];let yt=y.has(k.block),It=yt?et+"|b":et;return E.has(It)||E.set(It,new Zt(et).multiplyScalar(yt?.45:1)),E.get(It)})}function Mp(E){if(E!==zt){zt=E;for(let k=0;k<n.length;k++){let{mesh:pt,localIdx:et}=Ot[k];pt.setColorAt(et,k===vr?W==="level"?iv:yp:E[k])}for(let k of Et)k.instanceColor.needsUpdate=!0}}function qv(E,k){W=k?E||"custom":"level",k?Mp(k.map((pt,et)=>pt?new Zt(pt):xt[et])):ea(Dn==="over")}let Si=gt.domElement,Hi=new Map,es=null,Yl=0,bp=hr,na=!1;Si.addEventListener("pointerdown",E=>{if(dn(1e3),ci){xp();return}if(Hi.set(E.pointerId,{x:E.clientX,y:E.clientY}),Hi.size===1&&!na)es={x:E.clientX,y:E.clientY,t:performance.now(),moved:!1};else if(Hi.size>=2){na=!0,es&&(es.moved=!0);let[k,pt]=[...Hi.values()];Yl=Math.hypot(k.x-pt.x,k.y-pt.y),bp=Ri}Xs()&&Si.setPointerCapture(E.pointerId)}),Si.addEventListener("pointermove",E=>{let k=Hi.get(E.pointerId);if(!k)return;dn(800);let pt=E.clientX-k.x,et=E.clientY-k.y;if(k.x=E.clientX,k.y=E.clientY,es&&Math.hypot(E.clientX-es.x,E.clientY-es.y)>6&&(es.moved=!0),!Xs()||Gn)return;if(Hi.size===2){na=!0;let[It,Bt]=[...Hi.values()],we=Math.hypot(It.x-Bt.x,It.y-Bt.y);Yl>0&&we>0&&(Gh(),Ri=En.clamp(bp*Yl/we,bh,yr()),ki());return}let yt=En.degToRad(Ut.fov)/(bn&&ta()?Si.clientHeight/2:Si.clientHeight);xr+=pt*yt,Ws+=et*yt,Vl(),Ys()});let Sp=E=>{dn(700),Hi.delete(E.pointerId),Hi.size<2&&(Yl=0),!na&&Hi.size===0&&es&&!es.moved&&performance.now()-es.t<500&&E.type==="pointerup"&&Kv(E),Hi.size||(es=null,na=!1)};Si.addEventListener("pointerup",Sp),Si.addEventListener("pointercancel",Sp),Si.addEventListener("wheel",E=>{dn(800),Xs()&&(E.preventDefault(),Gh(),Ri=En.clamp(Ri*Math.exp(E.deltaY*.0015),bh,yr()),ki())},{passive:!1});let Wh=new Ka,wp=new ie;Wh.layers.enable(4);function Kv(E){let k=Si.getBoundingClientRect(),pt=(E.clientX-k.left)/k.width,et=(E.clientY-k.top)/k.height;if(bn)if(ta()){if(et>.5)return;et*=2}else{if(pt>.5)return;pt*=2}wp.set(pt*2-1,-et*2+1),Wh.setFromCamera(wp,Ut);let yt=Wh.intersectObjects(Et,!1)[0],It=yt&&yt.instanceId!=null?yt.object.userData.globalIndices[yt.instanceId]:-1;It>=0&&S&&S(n[It])}function Zv(){let E=i.clientWidth,k=i.clientHeight;return ta()?{a:[0,k/2,E,k/2],b:[0,0,E,k/2]}:{a:[0,0,E/2,k],b:[E/2,0,E/2,k]}}function $v(){let{a:E,b:k}=Zv();gt.setScissorTest(!0),Ut.aspect=E[2]/E[3],ki(),gt.setViewport(...E),gt.setScissor(...E),gt.render(tt,Ut),cs.aspect=k[2]/k[3],cs.fov=Math.min(80,En.radToDeg(2*Math.atan(Math.tan(En.degToRad(hr)/2)/cs.aspect))),cs.updateProjectionMatrix(),gt.setViewport(...k),gt.setScissor(...k),gt.render(tt,cs),gt.setScissorTest(!1),gt.setViewport(0,0,i.clientWidth,i.clientHeight)}function ql(){bn&&(cs.position.set(bn.seat.x,bn.seat.y+Gr,bn.seat.z),cs.lookAt(Ms))}function _r(){dn(600);let E=i.clientWidth,k=i.clientHeight;!E||!k||(gt.setSize(E,k,!1),ji.resize(Math.round(E*Q),Math.round(k*Q)),Ut.aspect=E/k,ki())}let Tp=new ResizeObserver(_r);Tp.observe(i),_r();let Ap=new X(0,N.h+4.5,A(N.setback+N.d*.45)),Ep=new X,Cp=new X,Xh=new X,Yh=new ie(.5,.5);function Rp(E,k){Ep.copy(Ap).sub(E.position).normalize(),E.getWorldDirection(Cp);let pt=Cp.dot(Ep);if(pt<=.05||ii.state.blackout)return{stageUv:Yh,stageFacing:0,hazeCol:mr,hazeAmt:0};Xh.copy(Ap).project(E),Yh.set(Xh.x*.5+.5,Xh.y*.5+.5);let et=En.smoothstep(pt,.05,.72),yt=Math.min(.85,(.42+ii.state.energy*.28+ii.state.blinderThermal*.22+G.uFireK.value*.28)*k);return{stageUv:Yh,stageFacing:et,hazeCol:mr,hazeAmt:yt}}let qh=!1,Vr=!1,Wr=!1,Kl=!0,Gi=0,Zl=0,$l=0,Jl=0,jl=90,ia=performance.now(),Pp=new IntersectionObserver(E=>{Kl=E[0].isIntersecting,Kl&&!Gi&&Xr()});Pp.observe(i);function Xr(){if(Gi=0,!qh||Vr||Wr||!Kl||document.hidden)return;let E=performance.now(),k=!gi&&cn>.995&&!Gn&&!ci&&_s<0&&!Hi.size&&E>Bh;if(k&&E-pp<90){Gi=requestAnimationFrame(Xr);return}let pt=E-ia;if(ia=E,pp=E,Pv(E,Math.min(.1,Math.max(0,pt)/1e3)),Gn)Gv(E);else if(ci)vp(E);else if(Dn==="over")si.update();else if(Dn==="seat"&&pn&&gi&&!c&&ys){let et=E/1e3,yt=ys.hit||0,It=ys.raise||0,Bt=Bi.getCamOffset(),we=Math.sin(et*1.15)*.0022+Math.sin(et*2.7)*9e-4,Pe=Math.sin(et*1.75)*.014+yt*.012+(ys.jump||0)*Math.abs(Math.sin(ys.swing*Math.PI))*.045+Bt.dy,He=xs>.01?xs*xs:0,Ue=we+(He?Math.sin(et*48)*.009*He:0)+Bt.dYaw,Ie=Math.cos(et*.92)*.0016+yt*.0018*(.5+It*.5)+(He?Math.cos(et*54)*.008*He:0)+Bt.dPitch;Ys(Pe,Ue,Ie),Ko=!0}else Ko&&Dn==="seat"&&pn&&!Gn&&!ci&&(Ko=!1,Ys());if(Ci.visible){let et=Bi.cheerEnergy(),yt=1+et*.45;Ci.scale.set(yt,1+et*.25,yt)}if(G.uHdr.value=0,de.render(Ut,i.clientHeight*Q,Math.min(100,Math.max(0,pt)),E),bn){let et=$o==="video"&&ve;et&&(ve.mesh.material=ve.art),li&&(li.style.visibility="hidden"),G.uHdr.value=0,$v(),et&&(ve.mesh.material=Zo)}else{li&&(li.style.visibility=""),Gs&&Nv();let et=1-cn,yt=ji.supported&&Ln>0&&et>=.04;G.uHdr.value=yt?1:0,yt?ji.render(tt,Ut,{tier:Ln,showK:et,energy:ii.state.energy,thermal:ii.state.blinderThermal,strobe:ii.state.strobe,time:E/1e3,reduce:c,renderScale:zr,...Rp(Ut,et)}):gt.render(tt,Ut)}if(k)Zl=0,$l=0;else if(jl>0)jl--;else if(pt>0&&pt<=250&&($l+=Math.min(100,pt),++Zl===60)){let et=$l/Zl,yt=ji.supported&&Ln>0&&1-cn>=.04;et>28?(Jl=0,yt&&Or<Dl.length-1?zr=Dl[++Or]:Q>1.25?(Q=Math.max(1,Q-.25),gt.setPixelRatio(Q),_r()):et>34&&Ln>1?(Ln=1,Bi.setTier(Ln),ks.setTier(Ln)):et>48&&Ln>0&&(Ln=0,Bi.setTier(Ln),ks.setTier(Ln))):et<24&&(Ln<Dh||Q<nt||Or>(u?1:0))?++Jl>=2&&(Jl=0,Ln<Dh?(Ln++,Bi.setTier(Ln),ks.setTier(Ln)):Q<nt?(Q=Math.min(nt,Q+.25),gt.setPixelRatio(Q),_r()):Or>(u?1:0)&&(zr=Dl[--Or])):Jl=0,Zl=0,$l=0}Gi=requestAnimationFrame(Xr)}let Ip=()=>{!document.hidden&&!Wr&&!Gi&&(ia=performance.now(),Xr())};document.addEventListener("visibilitychange",Ip);let Lp=E=>{E.preventDefault(),Wr=!0,Gi&&(cancelAnimationFrame(Gi),Gi=0),b&&b(E)},Dp=E=>{Wr=!1,ia=performance.now(),_r(),M&&M(E),qh&&!Vr&&Kl&&!document.hidden&&!Gi&&Xr()};if(Si.addEventListener("webglcontextlost",Lp,!1),Si.addEventListener("webglcontextrestored",Dp,!1),g&&(bn={seat:g},gr.visible=!0,gr.position.set(g.x,g.y,g.z)),p){pn=p,Gr=v,G.uStand.value=m?1:0;let E=St.has(p)?St.get(p):n.indexOf(p);_p(E),zl(p,bn&&bn.seat),de.setSeat(p),Ci.position.set(p.x,p.y,p.z),bn&&ql(),Xl({fly:!1})}else Gr=v,G.uStand.value=m?1:0,zl(null,bn&&bn.seat),bn&&ql(),J(),U.visible=!0,Dt&&(Dt.visible=!1),kt&&kt.mesh&&(kt.mesh.visible=!1);function Jv(){return gt.getContext().isContextLost()||gt.info.programs.every(E=>E.isReady())}gt.compile(tt,Ut);let jv=performance.now(),Mr=0,Kh=!1;function Qv(){if(Vr||Wr||c||!ji.supported||!Hs.prewarm)return;let E=()=>{if(Mr=0,!(Vr||Wr)){Hs.prewarm();try{gt.compile(tt,Ut)}catch{}}};typeof requestIdleCallback=="function"?(Kh=!0,Mr=requestIdleCallback(E,{timeout:2500})):(Kh=!1,Mr=setTimeout(E,450))}return{ready:new Promise((E,k)=>{(function pt(){if(Vr){E(!1);return}if(!Jv()&&performance.now()-jv<15e3){setTimeout(pt,10);return}try{qh=!0,ia=performance.now(),dn(1200),Gi||Xr(),Qv(),E(!0)}catch(et){k(et)}})()}),setSeat(E,k,pt={}){dn(1400),pn=E,Gr=k,G.uStand.value=pt.stand??k>1.3?1:0,_p(St.has(E)?St.get(E):n.indexOf(E)),zl(E,bn&&bn.seat),de.setSeat(E),Ci.position.set(E.x,E.y,E.z),Xl({fly:!!pt.fly})},setEye(E,k=E>1.3){if(dn(600),Gr=E,ql(),G.uStand.value=k?1:0,Dn==="seat"&&pn&&!Gn){let pt=kv();Ut.position.copy(Hh()),Gl(Ut.position.clone().add(pt)),Ys()}},setMode(E,k={}){dn(1400),E==="seat"&&pn?Xl(k):E==="over"?Xv(k):E==="ado"&&Vv(k)},getState(){return{mode:Dn,flying:!!Gn||!!ci,crowd:ts.instanceCount,compare:bn&&`${bn.seat.block}-${bn.seat.row}-${bn.seat.num}`,split:bn?ta()?"v":"h":null,cam2:bn?cs.position.toArray().map(E=>+E.toFixed(2)):null,seat:pn&&`${pn.block}-${pn.row}-${pn.num}`,camera:Ut.position.toArray().map(E=>+E.toFixed(2)),fov:+Ut.fov.toFixed(1),pixelRatio:Q,show:gi,house:+cn.toFixed(2),fire:G.uFireK.value>0,screen:$o,heat:W,venueFx:Hs.state(),immersion:Bi.state(),lighting:{cue:ii.state.cue,preset:ii.state.preset,thermal:+ii.state.blinderThermal.toFixed(2),laser:+ii.state.laserGain.toFixed(2),energy:+ii.state.energy.toFixed(2),blackout:ii.state.blackout,bloom:ji.supported&&Ln>0&&1-cn>=.04,...ks.state()},draw:gt.info.render.calls,perf:{tier:Ln,pixelRatio:Q,bloomScale:zr},videoColor:$e.active,led:de.state(),sides:de.state().side.map(()=>+de.level().toFixed(2)),dir:Ut.getWorldDirection(new X).toArray().map(E=>+E.toFixed(2))}},setShow(E,k){dn(1500),E&&!gi&&(Lh=performance.now(),_s=-1,zh(0),jl=Math.max(jl,45)),gi=!!E,ep=E?0:1,k!==void 0&&(Ih=k)},setCompare(E){dn(800),bn=E?{seat:E}:null,gr.visible=!!E,E&&(gr.position.set(E.x,E.y,E.z),ql()),zl(pn,E),E||_r()},snapshot(E=1200){let k=gt.domElement;if(!k.width||!k.height)return null;let pt=$o==="video"&&ve;pt&&(ve.mesh.material=ve.art);try{bn&&(Ut.aspect=i.clientWidth/i.clientHeight,ki());let et=1-cn;ji.supported&&Ln>0&&et>=.04?(G.uHdr.value=1,ji.render(tt,Ut,{tier:Ln,showK:et,energy:ii.state.energy,thermal:ii.state.blinderThermal,strobe:ii.state.strobe,reduce:c,...Rp(Ut,et)})):(G.uHdr.value=0,gt.render(tt,Ut));let yt=Math.min(1,E/k.width),It=document.createElement("canvas");It.width=Math.round(k.width*yt),It.height=Math.round(k.height*yt);let Bt=It.getContext("2d");return Bt.fillStyle="#020308",Bt.fillRect(0,0,It.width,It.height),Bt.drawImage(k,0,0,It.width,It.height),It}finally{pt&&(ve.mesh.material=Zo)}},zoom(E){return dn(600),Gh(),Xs()?(Ri=En.clamp(yr()/Math.max(1,E),bh,yr()),ki(),kl()):1},zoomMax:()=>+(hr/bh).toFixed(2),lifeSize(E){return dn(600),bs=E&&E.mm>0&&E.dist>0?{mm:E.mm,dist:E.dist}:null,!bs&&Xs()&&(Ri=yr()),Hl=null,ki(),kl()},isLife:()=>!!bs,getZoom:kl,walk(E,k,pt){dn(1200),pn&&E&&E.length>1&&Wv(E,k,pt)},look(E){dn(600),!(Dn!=="seat"||!pn||Gn)&&(Gl(E==="screen"&&s.screen?new X(...s.screen):Ms),Vl(),Ri=hr,Ys(),ki())},setPen:E=>(dn(600),np(E)),setVideoColor:(E,k,pt)=>(dn(600),Rv(E,k,pt)),setHeat:(E,k)=>(dn(600),qv(E,k)),setRoam:E=>(dn(800),Hs.setRoam(E)),setLedChart:E=>(dn(600),de.setChartMode(E)),setScreen:(E,k)=>(dn(600),Dv(E,k)),setScreenText:E=>(dn(600),Fv(E)),setSideText:E=>(dn(600),de.setLine(E)),setSideSong:E=>(dn(600),de.setSong(E)),setSideInfo:E=>(dn(600),de.setInfo(E)),fire(){dn(1200),Nl=Ph>0?Ph:performance.now()/1e3,Br=.02,xs=1,Hs.triggerWater(),Bi.launchConfetti()},cheer:(E,k)=>(dn(800),Bi.cheer(E,k)),pump:()=>(dn(800),Bi.pump()),confetti:()=>(dn(1200),Bi.launchConfetti()),resize:_r,dispose(){Vr=!0,cancelAnimationFrame(Gi),Gi=0,Mr&&(Kh&&typeof cancelIdleCallback=="function"?cancelIdleCallback(Mr):clearTimeout(Mr),Mr=0),document.removeEventListener("visibilitychange",Ip),Si.removeEventListener("webglcontextlost",Lp),Si.removeEventListener("webglcontextrestored",Dp),Tp.disconnect(),Pp.disconnect(),si.dispose(),de.dispose(),ji.dispose(),tt.environment=null,At.dispose();let E=new Set,k=new Set,pt=new Set,et=It=>{It&&It instanceof ri&&!pt.has(It)&&(pt.add(It),It.dispose())},yt=It=>{if(!(!It||k.has(It))){k.add(It);for(let Bt of["map","alphaMap","matcap","emissiveMap","normalMap","bumpMap","roughnessMap","metalnessMap","aoMap","envMap"])et(It[Bt]);if(It.uniforms)for(let Bt of Object.values(It.uniforms))Bt&&Bt.value&&et(Bt.value);It.dispose()}};tt.traverse(It=>{It.geometry&&!E.has(It.geometry)&&(E.add(It.geometry),It.geometry.dispose()),Array.isArray(It.material)?It.material.forEach(yt):yt(It.material)}),yt(Zo),ve&&yt(ve.art),Vs&&yt(Vs.material),et(Se),et(zn),et(at),et(vt),et(Ct),et(Mt),et(bt),gt.dispose(),Si.remove(),li&&li.remove()}}}function _i(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function Jw(i,t){let e=[...i.entries()],n=e.length,s=n>64?96:128,r=Math.ceil(Math.sqrt(n)),o=Math.ceil(n/r),[a,l]=_i(r*s,o*s),c=s/2,u=s*(56/128),h=s*(104/128),d=new Float32Array(n*3),f=new Float32Array(n*3);l.textAlign="center",l.textBaseline="middle";for(let w=0;w<n;w++){let[b,M]=e[w],x=w%r,y=Math.floor(w/r),_=x*s+c,I=y*s+c,A=t&&t[b]||b;l.fillStyle="rgba(5,7,13,.72)",l.beginPath(),l.arc(_,I,u,0,Math.PI*2),l.fill(),l.fillStyle="#f8fafc";let P=Math.round(s*(A.length>1?50:64)/128);l.font=`700 ${P}px system-ui, sans-serif`;let O=l.measureText(A).width;O>h&&(P=Math.floor(P*h/O),l.font=`700 ${P}px system-ui, sans-serif`),l.fillText(A,_,I+s*(4/128)),d[w*3]=M.x/M.n,d[w*3+1]=M.y+(M.floor?3:5),d[w*3+2]=M.z/M.n,f[w*3]=x,f[w*3+1]=y,f[w*3+2]=M.floor?2.6:4}let p=new xn(a),v=new Be(1,1),m=new Zi;m.index=v.index,m.setAttribute("position",v.getAttribute("position")),m.setAttribute("uv",v.getAttribute("uv")),m.setAttribute("aPos",new nn(d,3)),m.setAttribute("aCell",new nn(f,3)),m.instanceCount=n;let g=new Le({uniforms:{uMap:{value:p},uGrid:{value:[r,o]}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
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
      }`}),S=new se(m,g);return S.frustumCulled=!1,S.renderOrder=10,S}function jw(i,t=null){let n=Math.round(1024/i),[s,r]=_i(1024,n);r.clearRect(0,0,1024,n),r.textAlign="center",r.textBaseline="middle",r.shadowColor="rgba(2,180,245,0.65)",r.shadowBlur=Math.round(n*.045),r.fillStyle="#f8fafc",r.font=`900 ${Math.round(n*.165)}px system-ui, sans-serif`,r.fillText("Ado",1024/2,n*.36),r.shadowBlur=0;let o='"Hiragino Sans", "PingFang TC", "Noto Sans CJK TC", system-ui, sans-serif';if(t){r.font=`700 ${Math.round(n*.056)}px ${o}`,r.fillStyle="#fbcfe8",r.fillText(t.title,1024/2,n*.5),r.font=`500 ${Math.round(n*.034)}px ${o}`,r.fillStyle="rgba(248,250,252,.78)",r.fillText(t.sub,1024/2,n*.58),r.strokeStyle="rgba(251,207,232,.52)",r.lineWidth=Math.max(2,n*.005);let l=n*.06,c=n*.11;for(let[u,h,d,f]of[[l,l,1,1],[1024-l,l,-1,1],[l,n-l,1,-1],[1024-l,n-l,-1,-1]])r.beginPath(),r.moveTo(u,h+f*c),r.lineTo(u,h),r.lineTo(u+d*c,h),r.stroke()}else r.font=`700 ${Math.round(n*.044)}px system-ui, sans-serif`,r.fillStyle="rgba(224,242,254,.88)",r.fillText("UTATTEMITA TOUR 2027",1024/2,n*.49),r.strokeStyle="rgba(125,211,252,.45)",r.lineWidth=Math.max(2,n*.0035),r.beginPath(),r.moveTo(1024*.32,n*.55),r.lineTo(1024*.68,n*.55),r.stroke();let a=new xn(s);return a.colorSpace=rn,a.anisotropy=4,a}function Qw(i,t,e,n){return new Le({uniforms:{...i,uLabel:{value:t},uAsp:{value:e},uLvl:{value:.22},uReduce:{value:n?1:0}},vertexShader:`
      varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV; varying float vD;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vW = wp.xyz;
        vN = normalize(mat3(modelMatrix) * normal);
        vV = normalize(cameraPosition - wp.xyz);
        vec4 mv = viewMatrix * wp;
        vD = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV; varying float vD;
      uniform sampler2D uLabel;
      uniform vec3 uC1, uC2, uStageCol;
      uniform float uTime, uSwing, uHit, uRaise, uFireK, uWarmHeat, uStrobeK, uBlackout, uHouse, uHdr, uAsp, uLvl, uReduce;
      float sq(float x) { return x * x; }
      float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
      }
      void main() {
        float t = uReduce > 0.5 ? 0.0 : uTime;
        float sw = uReduce > 0.5 ? 0.0 : uSwing;
        float showK = 1.0 - uHouse;
        vec3 pri = dot(uStageCol, uStageCol) > 0.01 ? mix(uC1, uStageCol, 0.72) : uC1;
        vec3 acc = mix(uC2, vec3(0.92, 0.97, 1.0), 0.52);

        // 1. \u6DF1\u9ED1\u66DC\u77F3\u5E95\uFF0B\u6975\u7D30\u591A\u5C64\u6697\u58A8\u51B7\u7159\uFF08\u4F4E\u8ABF\u896F\u6258\u4E2D\u592E\u8755\u65E5\u8207\u6392\u7248\uFF0C\u4E0D\u6436\u6232\uFF09
        vec2 p = (vUv - vec2(0.5, 0.46)) * vec2(uAsp, 1.0);
        float r = length(p) + 1e-4, ang = atan(p.y, p.x + 1e-6);
        float n1 = noise(p * 2.4 + vec2(t * 0.11, -t * 0.08));
        float n2 = noise(p * 5.2 + vec2(n1 * 1.4 - t * 0.09, n1 * 1.1 + t * 0.07));
        float n3 = noise(p * 10.5 - vec2(t * 0.14, n2 * 0.8));
        float mist = smoothstep(0.30, 0.88, n1 * 0.48 + n2 * 0.36 + n3 * 0.16);
        float hair = smoothstep(0.60, 0.625, n2) * smoothstep(0.66, 0.63, n2) * smoothstep(0.22, 0.72, r);
        // \u5EFA\u7BC9\u611F\u7D30\u5FAE\u80CC\u666F\u5EA7\u6A19\u7DB2\u683C\uFF08\u6975\u4F4E\u8ABF\uFF0C\u589E\u52A0\u5DE8\u578B\u821E\u53F0\u5DE5\u7A0B\u8CEA\u611F\uFF09
        vec2 archG = abs(fract(p * 3.0) - 0.5);
        float gridLine = (1.0 - smoothstep(0.494, 0.482, max(archG.x, archG.y))) * smoothstep(0.18, 0.55, r);
        vec3 c = vec3(0.005, 0.009, 0.020) + pri * (mist * (0.13 + 0.15 * showK) + gridLine * 0.055 * showK);
        c += acc * hair * (0.08 + 0.18 * showK + uHit * 0.12);

        // 2. Ado \u7C60\u5F8C\u5DE8\u578B\u8755\u65E5\u5149\u74B0\uFF08Eclipse Corona\uFF09\uFF1A\u5916\u74B0\u92B3\u5229\u767C\u5149\u3001\u4E2D\u592E\u4FDD\u7559\u6DF1\u9083\u6697\u5FC3\u8B93 Ado \u6A19\u984C\u8207\u7C60\u5B50\u526A\u5F71\u6975\u81F4\u6E05\u6670
        float ringR = 0.285 + uHit * 0.012 + uRaise * 0.018;
        float corona = exp(-sq((r - ringR) * 18.0)) * (0.38 + 0.62 * showK);
        float outerHalo = exp(-sq((r - ringR) * 5.2)) * (0.16 + 0.22 * showK + uHit * 0.14);
        float innerMask = smoothstep(0.04, ringR * 0.92, r);
        float ticks = step(0.66, fract((ang / 6.283185 + t * 0.016) * 60.0)) * exp(-sq((r - (ringR + 0.048)) * 68.0));
        float shockPh = fract(sw * 0.25);
        float shock = exp(-sq((r - (ringR + shockPh * 0.72)) * 30.0)) * (1.0 - shockPh) * showK * (0.28 + uHit * 0.55);
        c *= 0.45 + 0.55 * innerMask;
        c += pri * (outerHalo * 0.92 + corona * 0.85) + acc * (corona * 0.58 + ticks * 0.48 * showK + shock * 0.58);

        // 3. \u5E95\u90E8\u5C0D\u7A31\u7ACB\u9AD4\u983B\u8B5C\u5730\u5E73\u7DDA\uFF08\u958B\u6F14\u6642\u96A8\u7BC0\u62CD\u8DF3\u52D5\uFF0C\u4E0D\u64CB\u4E2D\u592E\u6A19\u984C\uFF09
        if (showK > 0.02 && vUv.y < 0.30) {
          float bands = 42.0;
          float bi = floor(vUv.x * bands), bf = fract(vUv.x * bands);
          float bm = smoothstep(0.14, 0.28, bf) * smoothstep(0.86, 0.72, bf);
          float sym = abs((bi + 0.5) / bands - 0.5) * 2.0;
          float bs = 0.5 + 0.5 * sin(sym * 11.0 - sw * 1.4 - t * 2.0);
          float barH = (0.04 + 0.16 * bs * bs * (1.0 - sym * 0.35)) * (0.65 + uHit * 0.65 + uRaise * 0.25);
          float fill = step(vUv.y, barH) * smoothstep(0.12, 0.35, fract(vUv.y * 55.0));
          float cap = exp(-sq((vUv.y - (barH + 0.012)) * 110.0));
          c += (mix(pri, acc, vUv.y / 0.25) * fill * 0.62 + acc * cap * 0.95) * bm * showK;
        }

        // 4. \u7D71\u4E00\u5C07\u7A0B\u5E8F\u5316\u80CC\u666F\u8F49\u5165\u7DDA\u6027\u7A7A\u9593\uFF0C\u518D\u758A\u5408\u5DF2\u7531 WebGL \u89E3\u78BC\u70BA\u7DDA\u6027\u7684 uLabel\uFF08\u907F\u514D\u6587\u5B57\u4E8C\u6B21 gamma \u58D3\u6697\uFF09
        c = pow(max(c, vec3(1e-5)), vec3(2.15));
        vec4 lbl = texture2D(uLabel, vUv);
        float sheen = uReduce > 0.5 ? 0.0 : exp(-sq((vUv.x * 1.1 + vUv.y * 0.4 - fract(t * 0.16) * 2.4 + 0.4) * 14.0)) * 0.35;
        vec3 lblCol = lbl.rgb * (0.95 + sheen + uHit * 0.18);
        c = mix(c, lblCol, lbl.a * (0.72 + 0.28 * showK));

        // 5. \u540C\u6B65\u786C\u9ED1\u5834\u3001\u706B\u67F1\u8207\u51B7\u767D\u983B\u9583
        c = mix(c, vec3(1.0, 0.22, 0.03), uFireK * 0.55);
        c *= uLvl * uLvl;
        float border = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
        if (uBlackout > 0.5 && showK > 0.5) {
          c = c * 0.04 + pri * (1.0 - smoothstep(0.006, 0.02, border)) * 0.12;
        } else if (showK > 0.5) {
          c += vec3(0.95, 0.98, 1.05) * uStrobeK * 0.32 + vec3(1.0, 0.52, 0.12) * uWarmHeat * 0.06;
        }

        // 6. \u5BE6\u9AD4 ROE 1.0m\xD70.5m LED \u7BB1\u9AD4\u9ED1\u7E2B\uFF0B\u6BCF\u7BB1\u5FAE\u6821\u8272\u5DEE\uFF0B\u8DDD\u96E2\u81EA\u9069\u61C9\u6297\u53CD\u5149\u767E\u8449
        vec2 cabIdx = floor(vec2(vW.x, vW.y * 2.0));
        vec2 cabUV = abs(fract(vec2(vW.x, vW.y * 2.0)) - 0.5);
        float seam = smoothstep(0.496, 0.472, max(cabUV.x, cabUV.y));
        float binJ = 0.978 + 0.044 * h21(cabIdx + vec2(5.3, 9.1));
        c *= binJ * (0.72 + 0.28 * seam);
        float nearPx = smoothstep(54.0, 14.0, vD);
        if (nearPx > 0.02) {
          float louver = 0.84 + 0.16 * smoothstep(0.18, 0.52, fract(vW.y * 22.0));
          float pitch = 0.88 + 0.12 * smoothstep(0.46, 0.24, length(fract(vW.xy * 18.0) - 0.5));
          c *= mix(1.0, louver * pitch, nearPx * 0.72);
        }
        float ndv = clamp(abs(dot(normalize(vN), normalize(vV))), 1e-4, 0.9999);
        c *= 0.65 + 0.35 * pow(ndv, 0.65);
        if (uHouse > 0.01) {
          float carbonSpec = pow(1.0 - ndv, 2.2) * 0.65 + (0.35 + 0.65 * vUv.y) * 0.35;
          c += vec3(0.004, 0.006, 0.011) * uHouse * (0.55 + 0.45 * seam) * (0.45 + 0.75 * carbonSpec);
        }
        c *= smoothstep(0.0, 0.012, border);
        if (uHdr > 0.5) c *= 1.18 + uStrobeK * 0.32;
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`})}function t3(i){let e=Math.round(1024/i),[n,s]=_i(1024,e),r=new xn(n);r.colorSpace=rn,r.anisotropy=4;let o=new Ce({map:r,toneMapped:!1,fog:!1});function a({line:l="",cue:c="",pen:u=[]}={}){let h=u&&u.length?u:["#02b4f5","#f8fafc"];s.globalCompositeOperation="source-over",s.fillStyle="#04060c",s.fillRect(0,0,1024,e),h.slice(0,4).forEach((f,p,v)=>{let m=1024*(p+.5)/v.length,g=s.createRadialGradient(m,e*1.05,0,m,e*1.05,e*.9);g.addColorStop(0,f),g.addColorStop(1,"transparent"),s.globalAlpha=.55,s.fillStyle=g,s.fillRect(0,0,1024,e)}),s.globalAlpha=1,s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(248,250,252,.55)",s.font=`700 ${Math.round(e*.06)}px system-ui, sans-serif`,s.fillText("Ado",1024/2,e*.12),c&&(s.font=`800 ${Math.round(e*.08)}px system-ui, sans-serif`,s.fillStyle=h[0],s.fillText(c,1024/2,e*.32)),s.fillStyle="#f8fafc";let d=Math.round(e*.11);for(s.font=`700 ${d}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;d>24&&s.measureText(l).width>1024*.9;)d-=4,s.font=`700 ${d}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;s.fillText(l,1024/2,e*.55),r.needsUpdate=!0}return{material:o,draw:a}}function e3(){let[i,t]=_i(512,768);u3(t,256,36,704,"#020308");let e=new xn(i);return e.colorSpace=rn,e}function n3(){let[i,t]=_i(128,128),e=t.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new xn(i);return n.colorSpace=rn,n}function i3(){let i=[],t=[],e=(o,a,l,c,u,h)=>{i.push(...o,...a,...l,...o,...l,...c);for(let d of[u,u,h,u,h,h])t.push(d,d,d)};e([-.225,.43,.2],[.225,.43,.2],[.225,.4,-.14],[-.225,.4,-.14],1.1,.5),e([-.225,.33,.2],[.225,.33,.2],[.225,.43,.2],[-.225,.43,.2],.5,1),e([-.225,.42,-.12],[.225,.42,-.12],[.2,.84,-.2],[-.2,.84,-.2],.5,1.1),e([.225,.3,-.18],[-.225,.3,-.18],[-.2,.84,-.25],[.2,.84,-.25],.4,.9),e([-.2,.84,-.2],[.2,.84,-.2],[.2,.84,-.25],[-.2,.84,-.25],1.25,1.25);let r=new gn;return r.setAttribute("position",new ke(i,3)),r.setAttribute("color",new ke(t,3)),r.computeVertexNormals(),r}function s3(){let[t,e]=_i(128,128);e.fillStyle="#1e232c",e.fillRect(0,0,128,128);let n=e.createRadialGradient(48,42,0,48,42,92);n.addColorStop(0,"#e8ecf4"),n.addColorStop(.42,"#6a7382"),n.addColorStop(1,"#181d26"),e.fillStyle=n,e.fillRect(0,0,128,128);let s=e.createRadialGradient(98,102,0,98,102,40);s.addColorStop(0,"rgba(110,145,195,.25)"),s.addColorStop(1,"rgba(110,145,195,0)"),e.fillStyle=s,e.fillRect(0,0,128,128);for(let o=0;o<128;o+=2){let a=Math.sin(o*12.9898)*43758.5453;e.fillStyle=a-Math.floor(a)>.5?"rgba(255,255,255,.04)":"rgba(0,0,0,.04)",e.fillRect(0,o,128,1)}let r=new xn(t);return r.colorSpace=rn,r}function r3(i){let[t,e]=_i(256,128);e.fillStyle="#000000",e.fillRect(0,0,256,128),e.fillStyle="#ffffff",e.fillRect(0,0,256,16),e.fillRect(0,112,256,16),e.fillRect(0,0,12,128),e.fillRect(122,0,12,128),e.fillRect(244,0,12,128),e.strokeStyle="#ffffff",e.lineWidth=10,e.beginPath(),e.moveTo(6,12),e.lineTo(128,116),e.lineTo(250,12),e.moveTo(6,116),e.lineTo(128,12),e.lineTo(250,116),e.stroke();let n=new xn(t);return n.wrapS=Xi,n.wrapT=Xi,n.repeat.set(Math.max(8,Math.round(i/1.1)),1),n.anisotropy=4,n}function o3(){let[t,e]=_i(256,256),[n,s]=_i(256,256),[r,o]=_i(256,256);e.fillStyle="#b2bdd4",e.fillRect(0,0,256,256),s.fillStyle="rgb(52,52,52)",s.fillRect(0,0,256,256),o.fillStyle="rgb(148,148,148)",o.fillRect(0,0,256,256);let a=c=>{let u=Math.sin(c*12.9898+78.233)*43758.5453;return u-Math.floor(u)};for(let c=0;c<256;c+=32)e.fillStyle=c/32%2?"rgba(255,255,255,.04)":"rgba(0,0,0,.05)",e.fillRect(0,c,256,32);for(let c=0;c<4;c++)for(let u=0;u<4;u++){let h=Math.round((.17+a(c*7+u*13+3)*.1)*255);s.fillStyle=`rgb(${h},${h},${h})`,s.fillRect(c*64,u*64,64,64)}for(let c=0;c<240;c++){let u=a(c*3+1)*256,h=a(c*3+2)*256,d=6+a(c*3+3)*26,f=1+a(c*3+4)*4,p=Math.round((.24+a(c*3+5)*.18)*255);s.fillStyle=`rgba(${p},${p},${p},0.35)`,s.fillRect(u,h,d,f),o.fillStyle=c%2?"rgba(170,170,170,0.22)":"rgba(126,126,126,0.22)",o.fillRect(u,h,d,f)}e.strokeStyle="rgba(6,8,16,.45)",e.lineWidth=2,s.strokeStyle="rgb(146,146,146)",s.lineWidth=4,o.strokeStyle="rgb(72,72,72)",o.lineWidth=2;for(let c=0;c<256;c+=64)for(let u of[e,s,o])u.beginPath(),u.moveTo(c,0),u.lineTo(c,256),u.stroke(),u.beginPath(),u.moveTo(0,c),u.lineTo(256,c),u.stroke();let l=(c,u)=>{let h=new xn(c);return h.wrapS=h.wrapT=Xi,u&&(h.colorSpace=rn),h.anisotropy=4,h};return{map:l(t,!0),roughnessMap:l(n,!1),bumpMap:l(r,!1)}}function a3(){let[i,t]=_i(128,128);t.fillStyle="#b8c2d8",t.fillRect(0,0,128,128),t.fillStyle="rgba(0,0,0,.16)";for(let n=0;n<128;n+=16)t.fillRect(n,0,3,128);t.fillStyle="rgba(255,255,255,.05)",t.fillRect(0,62,128,3);let e=new xn(i);return e.wrapS=e.wrapT=Xi,e.colorSpace=rn,e}function l3(){let[t,e]=_i(128,128),[n,s]=_i(128,128),[r,o]=_i(128,128);e.fillStyle="#c8d0dc",e.fillRect(0,0,128,128),s.fillStyle="rgb(185,185,185)",s.fillRect(0,0,128,128),o.fillStyle="rgb(160,160,160)",o.fillRect(0,0,128,128),e.fillStyle="#7a8496",e.fillRect(10,12,108,104),s.fillStyle="rgb(112,112,112)",s.fillRect(10,12,108,104),o.fillStyle="rgb(128,128,128)",o.fillRect(10,12,108,104),e.fillStyle="rgba(0,0,0,0.42)",e.beginPath(),e.arc(46,64,24,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(88,64,15,0,Math.PI*2),e.fill(),e.fillStyle="rgba(0,0,0,0.48)",o.fillStyle="rgb(64,64,64)";for(let l=16;l<114;l+=6){let c=l/6%2*3;for(let u=14+c;u<114;u+=6)e.fillRect(u,l,3,3),o.fillRect(u,l,3,3)}let a=(l,c)=>{let u=new xn(l);return c&&(u.colorSpace=rn),u.anisotropy=4,u};return{map:a(t,!0),roughnessMap:a(n,!1),bumpMap:a(r,!1)}}function c3(i){let[n,s]=_i(256,288);if(s.clearRect(0,0,256,288),s.fillStyle="#05070e",s.strokeStyle="#05070e",s.lineJoin="round",s.lineCap="round",i==="drums"){s.lineWidth=3.2;for(let[a,l,c]of[[42,108,48],[68,86,72],[192,90,186],[218,114,210]])s.beginPath(),s.moveTo(a,274),s.lineTo(c,l),s.stroke(),s.beginPath(),s.moveTo(a-12,274),s.lineTo(a,248),s.lineTo(a+12,274),s.stroke();let o=(a,l,c,u,h)=>{s.save(),s.translate(a,l),s.rotate(h),s.beginPath(),s.ellipse(0,0,c,u,0,0,Math.PI*2),s.fill(),s.restore()};o(44,108,22,4.5,-.14),o(72,86,26,4.5,.22),o(186,90,27,4.5,-.2),o(212,116,23,4.5,.16),s.beginPath(),s.ellipse(128,104,14,17,.08,0,Math.PI*2),s.fill(),s.beginPath(),s.moveTo(108,128),s.quadraticCurveTo(128,118,148,128),s.lineTo(154,184),s.lineTo(102,184),s.closePath(),s.fill(),s.lineWidth=10,s.beginPath(),s.moveTo(108,134),s.lineTo(88,162),s.lineTo(104,174),s.stroke(),s.beginPath(),s.moveTo(148,134),s.lineTo(168,158),s.lineTo(154,172),s.stroke(),s.lineWidth=2.6,s.beginPath(),s.moveTo(104,174),s.lineTo(84,142),s.moveTo(154,172),s.lineTo(176,140),s.stroke(),s.beginPath(),s.roundRect(88,160,36,26,5),s.fill(),s.beginPath(),s.roundRect(132,160,36,26,5),s.fill(),s.beginPath(),s.roundRect(58,198,36,46,5),s.fill(),s.beginPath(),s.roundRect(162,194,42,54,5),s.fill(),s.beginPath(),s.arc(128,224,48,0,Math.PI*2),s.fill(),s.fillRect(78,264,100,12)}else if(i==="keys")s.beginPath(),s.ellipse(128,66,15,18,-.06,0,Math.PI*2),s.fill(),s.beginPath(),s.moveTo(100,96),s.quadraticCurveTo(128,86,156,96),s.lineTo(152,176),s.lineTo(104,176),s.closePath(),s.fill(),s.lineWidth=11,s.beginPath(),s.moveTo(102,104),s.lineTo(84,138),s.lineTo(104,150),s.stroke(),s.beginPath(),s.moveTo(154,104),s.lineTo(172,138),s.lineTo(152,150),s.stroke(),s.fillRect(106,176,18,98),s.fillRect(132,176,18,98),s.beginPath(),s.roundRect(46,146,164,16,4),s.fill(),s.beginPath(),s.roundRect(36,170,184,18,4),s.fill(),s.lineWidth=7.5,s.beginPath(),s.moveTo(64,188),s.lineTo(186,274),s.moveTo(192,188),s.lineTo(70,274),s.stroke(),s.lineWidth=5,s.beginPath(),s.moveTo(66,156),s.lineTo(72,172),s.moveTo(190,156),s.lineTo(184,172),s.stroke();else{let o=i==="guitar"?1:-1,a=i==="bass";s.beginPath(),s.ellipse(128-o*4,54,15,19,-o*.1,0,Math.PI*2),s.fill(),s.beginPath(),s.moveTo(128-o*18,48),s.quadraticCurveTo(128-o*26,68,128-o*16,86),s.lineTo(128+o*10,76),s.closePath(),s.fill(),s.beginPath(),s.moveTo(98,86),s.quadraticCurveTo(128,76,158,86),s.lineTo(152,168),s.lineTo(104,168),s.closePath(),s.fill(),s.beginPath(),s.moveTo(104,164),s.lineTo(126,164),s.lineTo(110,274),s.lineTo(86,274),s.closePath(),s.fill(),s.beginPath(),s.moveTo(130,164),s.lineTo(152,164),s.lineTo(170,274),s.lineTo(146,274),s.closePath(),s.fill(),s.save(),s.translate(128,144),s.rotate(o*(a?-.46:-.36)),s.beginPath(),s.ellipse(-o*22,6,30,21,0,0,Math.PI*2),s.ellipse(o*6,2,16,14,0,0,Math.PI*2),s.fill();let l=a?96:76;s.fillRect(o>0?12:-12-l,-4.5,l,9),s.beginPath(),s.ellipse(o*(16+l),-2,13,6.5,o*.12,0,Math.PI*2),s.fill(),s.restore(),s.lineWidth=11,s.beginPath(),s.moveTo(128+o*26,92),s.lineTo(128+o*48,118),s.lineTo(128+o*(a?62:52),a?104:112),s.stroke(),s.beginPath(),s.moveTo(128-o*26,92),s.lineTo(128-o*36,128),s.lineTo(128-o*10,148),s.stroke()}let r=new xn(n);return r.colorSpace=rn,r.anisotropy=4,r}function u3(i,t,e,n,s){let r=n/100,o=l=>t+l*r,a=l=>e+l*r;i.fillStyle=s,i.strokeStyle=s,i.lineJoin="round",i.lineCap="round",i.beginPath(),i.ellipse(o(1),a(6.8),5*r,6.4*r,.08,0,Math.PI*2),i.fill(),i.fillRect(o(-2.4),a(11.8),5*r,5.2*r),i.beginPath(),i.moveTo(o(-4.2),a(3.6)),i.bezierCurveTo(o(-8.8),a(8.5),o(-10.5),a(18.5),o(-11.8),a(24.5)),i.lineTo(o(-4.5),a(24.5)),i.lineTo(o(4.2),a(19.5)),i.bezierCurveTo(o(6.2),a(13),o(6.8),a(6.5),o(4.2),a(2.4)),i.bezierCurveTo(o(1.2),a(-.4),o(-2.2),a(.4),o(-4.2),a(3.6)),i.closePath(),i.fill(),i.beginPath(),i.moveTo(o(-9.8),a(17.4)),i.lineTo(o(-3.5),a(15.6)),i.lineTo(o(3.8),a(15.6)),i.lineTo(o(9.4),a(17.6)),i.lineTo(o(8.6),a(35)),i.quadraticCurveTo(o(12.2),a(53),o(15.4),a(72)),i.quadraticCurveTo(o(0),a(73.6),o(-15.6),a(72.2)),i.quadraticCurveTo(o(-11.8),a(53),o(-8.8),a(35)),i.closePath(),i.fill(),i.beginPath(),i.moveTo(o(-10.5),a(70.5)),i.lineTo(o(-2.4),a(70.5)),i.lineTo(o(-4),a(94)),i.lineTo(o(-12.6),a(94.2)),i.closePath(),i.fill(),i.beginPath(),i.moveTo(o(2.2),a(70.5)),i.lineTo(o(10),a(70.5)),i.lineTo(o(12.4),a(93.5)),i.lineTo(o(4.4),a(93.5)),i.closePath(),i.fill(),i.beginPath(),i.moveTo(o(-12.2),a(93.5)),i.lineTo(o(-4.6),a(93.5)),i.lineTo(o(-3.2),a(98.2)),i.lineTo(o(-5.4),a(99.6)),i.lineTo(o(-13.2),a(99.4)),i.lineTo(o(-13),a(97)),i.closePath(),i.fill(),i.beginPath(),i.moveTo(o(4.6),a(93)),i.lineTo(o(11.8),a(93)),i.lineTo(o(15.6),a(98)),i.lineTo(o(14.8),a(99.6)),i.lineTo(o(9.4),a(99.5)),i.lineTo(o(8.2),a(97.4)),i.lineTo(o(6.8),a(97.4)),i.lineTo(o(6.4),a(99.6)),i.lineTo(o(4.2),a(99.6)),i.closePath(),i.fill(),i.lineWidth=4.2*r,i.beginPath(),i.moveTo(o(-9.2),a(19)),i.lineTo(o(-13.8),a(33.5)),i.lineTo(o(-8.8),a(43.5)),i.stroke(),i.beginPath(),i.moveTo(o(8.8),a(19)),i.lineTo(o(14.2),a(30.5)),i.lineTo(o(17.8),a(17.8)),i.stroke(),i.lineWidth=1.9*r,i.beginPath(),i.moveTo(o(20.6),a(15)),i.lineTo(o(10.6),a(14.4)),i.stroke(),i.beginPath(),i.arc(o(9.8),a(14.3),1.9*r,0,Math.PI*2),i.fill()}export{J5 as createVenue3D};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
