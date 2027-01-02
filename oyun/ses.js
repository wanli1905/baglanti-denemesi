// Sesler kodla üretilir; dosya yok, lisans derdi yok.
let ac,ana,gur,acik=true;
function sesAc0(){if(ac){ac.resume();return}
 try{ac=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});ana=ac.createGain();ana.gain.value=acik?.7:0;ana.connect(ac.destination);
  const n=ac.sampleRate*2,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;gur=b;
  ruzgar(320,.05,.13);ruzgar(900,.022,.21)}catch{ac=null}}
export function sesKis(v){acik=v;if(ana)ana.gain.setTargetAtTime(v?.7:0,ac.currentTime,.05)}
let durdu=false;
export function sesDur(v){durdu=v;if(ac)v?ac.suspend():ac.resume()}
function gurultu(){const s=ac.createBufferSource();s.buffer=gur;s.loop=true;return s}
function ruzgar(f,g,h){const s=gurultu(),p=ac.createBiquadFilter(),k=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();p.type='bandpass';p.frequency.value=f;p.Q.value=.6;k.gain.value=g;l.frequency.value=h;lg.gain.value=g*.7;l.connect(lg).connect(k.gain);s.connect(p).connect(k).connect(ana);s.start();l.start()}
/* tipinin uğultusu: şiddet her karede verilir */
let YEL=null,yv=0;export function yel(v){if(!ac||ac.state!=='running')return;if(!YEL){if(v<.02)return;YEL=[[420,.34,.7],[1250,.13,1.4]].map(([f,g,q])=>{const s=gurultu(),p=ac.createBiquadFilter(),k=ac.createGain();p.type='bandpass';p.frequency.value=f;p.Q.value=q;k.gain.value=0;s.connect(p).connect(k).connect(ana);s.start();return{k,p,f,g}})}if(Math.abs(v-yv)<.02&&v>0)return;yv=v;for(const q of YEL){q.k.gain.setTargetAtTime(q.g*v,ac.currentTime,.18);q.p.frequency.setTargetAtTime(q.f*(.8+.55*v),ac.currentTime,.3)}}
function n(f0,f1,sure,g,Q=1,tip='bandpass',ge=0){const t=ac.currentTime+ge,s=gurultu(),p=ac.createBiquadFilter(),k=ac.createGain();p.type=tip;p.Q.value=Q;p.frequency.setValueAtTime(f0,t);p.frequency.exponentialRampToValueAtTime(f1,t+sure);k.gain.setValueAtTime(0,t);k.gain.linearRampToValueAtTime(g,t+.012);k.gain.exponentialRampToValueAtTime(.0008,t+sure);s.connect(p).connect(k).connect(ana);s.start(t,Math.random());s.stop(t+sure+.05)}
function o(f0,f1,sure,g,tip='sine',ge=0){const t=ac.currentTime+ge,s=ac.createOscillator(),k=ac.createGain();s.type=tip;s.frequency.setValueAtTime(f0,t);s.frequency.exponentialRampToValueAtTime(f1,t+sure);k.gain.setValueAtTime(0,t);k.gain.linearRampToValueAtTime(g,t+.008);k.gain.exponentialRampToValueAtTime(.0008,t+sure);s.connect(k).connect(ana);s.start(t);s.stop(t+sure+.05)}
const CAL={savur(){n(700,2600,.2,.22,1.4)},dsavur(){n(500,1700,.22,.2,1.4)},isabet(){n(300,120,.16,.5,.7,'lowpass');o(130,60,.14,.4)},oldu(){n(260,70,.5,.5,.7,'lowpass');o(110,38,.5,.45)},
 kalkan(){for(const f of[820,1310,2130])o(f,f*.97,.32,.09,'triangle');n(3000,1800,.08,.25)},yara(){o(170,80,.2,.45,'triangle');n(400,150,.18,.35,.7,'lowpass')},
 zipla(){n(350,700,.13,.1)},in(){n(200,90,.1,.25,.7,'lowpass')},adim(){n(240+Math.random()*90,110,.07,.12,.8,'lowpass')},suya(){n(900,250,.7,.45,.6);n(2500,700,.4,.15,.6)},
 toplan(){o(330,660,.25,.06)},isik(){for(const[f,g]of[[523,0],[784,.05],[1046,.1],[1568,.16]])o(f,f*1.002,.9,.07,'sine',g);n(3000,6500,.5,.05)},don(){n(5200,2400,.25,.12,3)},cozul(){n(1200,3000,.14,.1,2)},
 tasvur(){n(1700,400,.16,.35,1);o(190,90,.12,.3)},hazir(){o(210,240,.1,.05,'triangle')},dustu(){o(120,45,.7,.45)},kalk(){o(200,300,.3,.12,'triangle')},davul(){o(70,38,.6,.7);n(160,60,.3,.3,.7,'lowpass')},
 gumbur(){n(90,45,3.2,.8,.7,'lowpass');o(44,30,3,.45)},bogur(){for(const[f,d]of[[95,0],[71,.05],[142,.1]])o(f,f*.45,2.6,.22,'sawtooth',d);n(500,90,2.6,.6,.8,'lowpass')},gok(){n(1800,60,2.2,.6,.5,'lowpass')}};
export const cal=a=>{if(ac&&ac.state==='running'){if(a==='bgordu')temaGec('kavusma');try{if(!ornCal(a)&&CAL[a])CAL[a]()}catch{}}};
Object.assign(CAL,{kacin(){n(500,1500,.24,.2,1.1)},siyrildi(){n(1800,3600,.2,.12,2)},kalkanac(){n(700,300,.09,.2,1);o(240,180,.08,.12,'triangle')},karsila(){for(const f of[1046,1568,2093,3136])o(f,f*.995,.9,.07,'triangle');n(5000,2500,.1,.3)},
 cinla(){for(const f of[1190,1740,2650])o(f,f*.98,.4,.07,'triangle');n(3600,2200,.06,.25)},zirhac(){for(const[f,g]of[[392,0],[587,.06],[784,.12],[1174,.2]])o(f,f,1.1,.07,'sine',g);for(let i=0;i<7;i++)n(2600+i*300,900,.12,.16,3,'bandpass',.03+i*.07)},
 agirhazir(){o(82,96,.8,.28,'sawtooth');n(180,320,.7,.2,.8,'lowpass')},gordu(){o(98,92,.7,.3,'sawtooth')},tas(){n(220,90,.5,.4,.7,'lowpass');n(1400,700,.3,.08,2)},kapi(){n(80,42,5,.8,.7,'lowpass');o(48,40,5,.4)},kalkti(){o(200,330,.4,.12,'triangle')},uctu(){n(900,120,.8,.3,.7)},
 kalp(){o(58,40,.16,.5);o(52,36,.2,.4,'sine',.22)}});
Object.assign(CAL,{savurb(){n(420,3200,.3,.32,1.2);n(1800,500,.22,.12,2,'bandpass',.1)},asir(){n(300,1100,.36,.16,1);o(240,420,.2,.05,'triangle')},carp(){n(160,50,.6,.8,.7,'lowpass');o(90,34,.5,.6);n(1500,500,.25,.2,1)},
 agirisabet(){n(420,100,.24,.65,.7,'lowpass');o(140,45,.26,.55);n(4200,1500,.12,.18)},karsi(){for(const f of[784,1174,1568])o(f,f*1.01,.5,.05,'triangle');n(500,1800,.2,.2,1.2)}});
Object.assign(CAL,{tutun(){n(260,120,.09,.35,.8,'lowpass');n(1500,900,.06,.1,2)},tirman(){n(300,700,.4,.12,.9)},duvar(){n(500,1300,.5,.12,1);for(let i=0;i<5;i++)n(260,120,.06,.2,.8,'lowpass',i*.17)},duvarzip(){n(350,900,.18,.16)},
 kgordu(){for(const[f,g]of[[1,.10],[2,.035],[3,.014]]){o(290*f,470*f,.5,g,'triangle');o(470*f,455*f,.7,g,'triangle',.34);o(455*f,300*f,.6,g*.8,'triangle',.9)}},kgordu2(){o(92,70,.6,.2,'sawtooth')},khazir(){for(let i=0;i<7;i++)o(88+i%2*9,74,.1,.16,'sawtooth',i*.065);n(240,190,.5,.2,.9,'lowpass')},
 katil(){n(420,1500,.24,.2,1);o(150,95,.2,.2,'sawtooth')},kin(){n(210,95,.1,.25,.7,'lowpass')},kyara(){o(620,360,.16,.13,'triangle');o(930,560,.12,.05,'triangle')}});
Object.assign(CAL,{cek(){for(let i=0;i<8;i++)n(2400+Math.random()*900,1500,.05,.13,4,'bandpass',i*.15);n(120,70,1.2,.4,.7,'lowpass')},tasindi(){n(150,40,.7,.9,.7,'lowpass');o(72,30,.6,.6)},taskalkti(){n(180,90,.15,.35,.8,'lowpass');o(140,120,.12,.15,'triangle')},yoruldu(){o(160,90,.4,.2,'triangle')},
 dogru1(){o(392,392,.7,.09)},dogru2(){o(493.9,494,.7,.09)},dogru3(){o(587.3,587,.7,.09)},coz(){for(const[f,g]of[[392,0],[494,.08],[587,.16],[784,.26],[1174,.4]])o(f,f,1.4,.08,'sine',g);n(2600,6000,.7,.06,1,'bandpass',.2)},yanlis(){o(150,110,.35,.25,'sawtooth');n(300,120,.25,.3,.8,'lowpass')}});
Object.assign(CAL,{buyan(){n(70,40,2.8,.9,.7,'lowpass');o(42,30,2.6,.5);n(900,300,1.6,.18,1,'bandpass',.5);o(66,48,1.2,.35,'sawtooth',1.6)},bhazir(){n(130,240,.7,.45,.8,'lowpass');o(58,74,.7,.3,'sawtooth')},bvur(){n(140,38,.9,1.1,.7,'lowpass');o(64,26,.8,.8);n(1600,400,.35,.3,.8)},bdalga(){n(140,50,.6,.6,.7,'lowpass')},
 bsupur(){n(220,700,.5,.5,.8);n(90,60,.6,.5,.7,'lowpass')},btepin(){n(120,36,1.1,1,.7,'lowpass');o(56,26,.9,.7);n(700,200,1.2,.2,.8,'bandpass',.3)},kayadus(){n(210,60,.4,.7,.7,'lowpass');n(1300,500,.2,.2,1)},btas(){for(const f of[900,1420,2210])o(f,f*.97,.25,.06,'triangle');n(240,110,.14,.35,.8,'lowpass')},
 bisik(){for(const[f,g]of[[392,0],[587,.07],[880,.14]])o(f,f,1,.08,'sine',g);n(2600,900,.5,.14,3)},bkol(){n(330,90,.28,.7,.7,'lowpass');n(2400,900,.16,.2,1.5)},bdiz(){n(110,34,1.3,1,.7,'lowpass');o(70,28,1.1,.6);n(1500,400,.6,.25,1)},byara(){n(300,90,.2,.5,.7,'lowpass');for(const f of[660,990])o(f,f*.98,.35,.06,'triangle')},bkalk(){o(60,86,1,.45,'sawtooth');n(120,340,.9,.5,.8,'lowpass')},
 byikil(){n(90,30,4.5,1.1,.7,'lowpass');o(48,24,3.5,.7);for(let i=0;i<9;i++)n(260-i*12,60,.4,.55,.7,'lowpass',.5+i*.28)}});
/* müzik: duduk ezgisi, bağlama tınısı, dövüşte yavaşça giren davul */
const EZGI=[[0,2],[3,1],[5,1],[7,3],[5,1],[3,1],[2,1],[3,2],[0,3],[-2,1],[0,4],[7,2],[8,1],[7,1],[5,2],[3,2],[5,1],[3,1],[2,1],[0,5]];
let mz=null;
function muzikEski(){if(!ac||mz)return;const g=ac.createGain();g.gain.value=.34;g.connect(ana);const d=ac.createDelay(1);d.delayTime.value=.43;const df=ac.createGain();df.gain.value=.36;d.connect(df).connect(d);d.connect(g);mz={g,d,t:ac.currentTime+1,i:0,v:0,vt:ac.currentTime+.5,b:0,yak:0};
 for(const[f,k]of[[73.4,.10],[110,.055],[146.8,.03]]){const s=ac.createOscillator(),q=ac.createGain(),p=ac.createBiquadFilter();s.type='sawtooth';s.frequency.value=f;p.type='lowpass';p.frequency.value=260;q.gain.value=k;s.connect(p).connect(q).connect(g);s.start()}
 setInterval(()=>{if(!ac||ac.state!=='running')return;const T=ac.currentTime;while(mz.t<T+.3){const[no,s]=EZGI[mz.i++%EZGI.length];duduk(146.83*2**(no/12)*(mz.yuk?2:1),mz.t,s*.62);if(mz.yak>.3)tel(293.66*2**(no/12),mz.t+.31,.05*mz.yak);mz.t+=s*.62+(mz.i%EZGI.length?0:3)}
  while(mz.vt<T+.3){const v=mz.v;if(v>.03){const k=mz.b%8;if(k===0||k===3||k===6)vur(mz.vt,62,.5*v);if(k===2||k===5||k===7)vur(mz.vt,140,.16*v);if(k===4)vur(mz.vt,84,.32*v)}mz.b++;mz.vt+=.21}},90)}
function duduk(f,t,s){const a=ac.createOscillator(),b=ac.createOscillator(),k=ac.createGain(),p=ac.createBiquadFilter(),l=ac.createOscillator(),lg=ac.createGain();a.type='triangle';b.type='sawtooth';a.frequency.setValueAtTime(f*.97,t);a.frequency.linearRampToValueAtTime(f,t+.12);b.frequency.setValueAtTime(f*.97,t);b.frequency.linearRampToValueAtTime(f,t+.12);l.frequency.value=5.1;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.011,t+Math.min(.6,s));l.connect(lg);lg.connect(a.frequency);lg.connect(b.frequency);
 p.type='lowpass';p.frequency.value=f*3.2;p.Q.value=1.1;const bg=ac.createGain();bg.gain.value=.22;k.gain.setValueAtTime(0,t);k.gain.linearRampToValueAtTime(.20,t+.11);k.gain.setValueAtTime(.18,t+s*.75);k.gain.linearRampToValueAtTime(0,t+s+.14);a.connect(p);b.connect(bg).connect(p);p.connect(k);k.connect(mz.g);k.connect(mz.d);for(const q of[a,b,l]){q.start(t);q.stop(t+s+.2)}}
function tel(f,t,g){const s=ac.createOscillator(),k=ac.createGain();s.type='sawtooth';s.frequency.value=f;const p=ac.createBiquadFilter();p.type='lowpass';p.frequency.setValueAtTime(3200,t);p.frequency.exponentialRampToValueAtTime(500,t+.5);k.gain.setValueAtTime(g,t);k.gain.exponentialRampToValueAtTime(.0006,t+.8);s.connect(p).connect(k).connect(mz.g);s.start(t);s.stop(t+.85)}
function vur(t,f,g){const s=ac.createOscillator(),k=ac.createGain();s.frequency.setValueAtTime(f*1.6,t);s.frequency.exponentialRampToValueAtTime(f*.7,t+.18);k.gain.setValueAtTime(g*1.6,t);k.gain.exponentialRampToValueAtTime(.001,t+.3);s.connect(k).connect(mz.g);s.start(t);s.stop(t+.32)}

Object.assign(CAL,{yaykur(){o(196,220,.16,.05,'triangle');n(500,900,.18,.06,2)},ger(){o(180,320,.5,.045,'triangle');n(700,1500,.45,.05,3)},gerdi(){o(1568,1572,.5,.07);o(2093,2096,.4,.04,'sine',.05)},okat(){n(1400,4200,.12,.22,1.6);o(320,150,.10,.16,'triangle')},isikok(){n(900,5200,.26,.32,1.3);for(const f of[784,1174,1568])o(f,f*.98,.5,.06,'triangle');o(240,90,.16,.25,'triangle')},
 okdeg(){n(900,260,.09,.34,1);o(260,130,.08,.2)},oksek(){for(const f of[1480,2210])o(f,f*.97,.18,.05,'triangle');n(4200,2600,.05,.16)},okisabet(){n(900,260,.09,.26,1);o(240,120,.08,.16)},yagmur(){for(let i=0;i<16;i++)n(3800,900,.16,.13,2,'bandpass',.12+i*.13);for(const[f,g]of[[523,0],[784,.08],[1174,.16]])o(f,f,1.4,.05,'sine',g)},kubbe(){for(const[f,g]of[[262,0],[392,.05],[523,.1],[784,.16]])o(f,f*1.003,1.8,.07,'sine',g);n(400,2200,.7,.14,1)},kutsa(){for(const[f,g]of[[392,0],[587,.07],[784,.14],[1174,.22]])o(f,f,1.2,.06,'triangle',g);n(2600,6000,.6,.08)},gucdol(){for(const[f,g]of[[784,0],[988,.08],[1174,.16]])o(f,f,.6,.07,'sine',g)},myara(){o(320,190,.18,.22,'triangle');n(500,200,.15,.28,.7,'lowpass')},mdustu(){o(220,80,.6,.32);o(58,40,.2,.4,'sine',.3)}});
Object.assign(CAL,{ckukre(){for(const[f,g,q]of[[74,0,.30],[111,.04,.22],[52,.1,.30],[148,.02,.10]]){o(f,f*1.5,.5,q,'sawtooth',g);o(f*1.5,f*.55,2.0,q,'sawtooth',g+.42)}n(700,1500,.6,.35,.9);n(1400,180,2.0,.55,.8,'bandpass',.4);n(120,50,2.4,.7,.7,'lowpass')},cuyan(){n(70,140,1.6,.8,.7,'lowpass');n(500,1400,1.4,.35,.7,'bandpass',.5)},chazir(){o(64,92,.8,.26,'sawtooth');n(300,900,.8,.22,1.4)},
 cvur(){n(150,38,.8,1.1,.7,'lowpass');o(66,26,.7,.7);for(let i=0;i<5;i++)n(1900-i*240,500,.12,.3,2,'bandpass',i*.05)},ccek(){n(900,300,.3,.25,1.4)},cyat(){n(110,34,1.1,1,.7,'lowpass');o(70,30,.9,.6);n(1200,300,.5,.3,1)},ckor(){for(const[f,g]of[[587,0],[880,.06],[1174,.13]])o(f,f,.9,.08,'sine',g);o(210,70,.9,.3,'sawtooth',.08);n(1600,300,.8,.35,1)},ckalk(){cal('ckukre')},
 ctara(){n(240,900,.6,.5,.8);n(90,60,.6,.5,.7,'lowpass')},cdal(){n(140,50,.9,1,.7,'lowpass');n(1800,350,1.1,.5,.6)},ckabar(){n(120,320,.6,.6,.8,'lowpass');n(700,1800,.6,.2,.8)},cfirla(){n(130,40,1,1.1,.7,'lowpass');n(2600,400,1.2,.55,.6);for(let i=0;i<6;i++)n(2000-i*200,600,.12,.28,2,'bandpass',.02+i*.05)},cdalga(){n(180,420,1.1,.6,.7,'lowpass');n(900,1700,1.3,.35,.6)},
 cyara(){n(320,90,.22,.55,.7,'lowpass');o(130,62,.2,.35,'sawtooth')},cpul(){for(const f of[980,1540])o(f,f*.97,.2,.05,'triangle');n(280,120,.14,.35,.8,'lowpass')},ckir(){for(let i=0;i<9;i++)n(1700-i*120,420,.16,.36,1.8,'bandpass',i*.07);n(110,36,1.4,1.1,.7,'lowpass');n(1500,300,1.6,.4,.6,'bandpass',.3)},
 ckap(){o(70,120,.8,.3,'sawtooth');n(400,1500,.7,.35,1)},ctut(){n(300,70,.4,.8,.7,'lowpass');o(120,48,.5,.5)},csik(){o(170,80,.2,.4,'triangle');n(400,150,.2,.35,.7,'lowpass')},cbuz(){for(const[f,g]of[[1046,0],[1318,.05],[1568,.1],[2093,.16],[2637,.24]])o(f,f*1.003,1.5,.06,'sine',g);n(5200,1800,1.1,.22,3);for(let i=0;i<7;i++)n(3600+i*200,2400,.08,.16,5,'bandpass',.2+i*.09)},
 ctepe(){o(294,440,.6,.09,'triangle')},ckutlu(){CAL.kutsa()},csonvur(){n(400,3200,.5,.35,1.2);for(const f of[392,587,784])o(f,f*1.5,.6,.06,'triangle')},colu(){n(160,34,1.4,1.2,.7,'lowpass');o(80,24,1.4,.8);for(let i=0;i<10;i++)n(4200-i*260,1200,.12,.2,4,'bandpass',i*.05);setTimeout(()=>cal('ckukre'),350)},cbat(){n(120,34,2.4,1.1,.7,'lowpass');n(1600,240,2.6,.6,.6)},cdondu(){},
 gokgur(){n(900,50,2.6,.7,.5,'lowpass');n(80,36,3,.6,.7,'lowpass')},bgordu(){tel2(146.83*2);tel2(146.83*3,.35)},bsu(){n(60,120,3.6,.7,.7,'lowpass');n(500,1300,3.8,.35,.6,'bandpass',.3)},bbak(){for(const[f,g]of[[293.7,0],[440,.25],[587.3,.5],[880,.9]])o(f,f,2.6,.06,'sine',g)}});
function tel2(f,g=0){o(f,f*1.001,1.8,.07,'triangle',g)}
Object.assign(CAL,{parilti(){o(2637,2650,.16,.035,'sine')},isaret(){for(const[f,g]of[[1174,0],[1760,.06]])o(f,f,.5,.05,'triangle',g)},
 patlama(){n(300,5200,.10,.30,1.1);n(1800,160,.55,.42,.8,'bandpass',.05);o(110,42,.6,.45,'sine',.04);for(const[f,g]of[[784,.04],[1174,.08],[1568,.12],[2349,.16]])o(f,f*.995,.9,.055,'triangle',g)},
 buzkir(){for(const[f,g]of[[3100,0],[2500,.03],[3700,.05],[2900,.09]])o(f,f*.8,.22,.05,'triangle',g);n(5200,1800,.28,.34,1.4);o(150,50,.4,.36)},
 tamzaman(){for(const[f,g]of[[1568,0],[2349,.02],[3136,.05]])o(f,f,1.5,.06,'sine',g);o(196,98,.35,.30,'triangle');n(6200,2400,.14,.26)},azisik(){o(330,220,.18,.07,'triangle')}});

/* ---- kayıtlı sesler (seçimler 1.1.2027) ---- */
export function sesAc(){const ilk=!ac;sesAc0();if(ilk&&ac){ornYukle();kilit()}}
/* dövüş sesleri: harman takımı (çeliğin keskin ucu, yumuşağın dolgun gövdesi). Yüklenene dek kodla üretilen ses çalar */
const ORN={},HAM={},DV='dovus/',HR='harman/';
/* olay → kayıt. dovus: kullanıcının seçtikleri; harman: önceki takımdan kalanlar */
const YO='yol/',ESLE={filmgir:['film/gir'],filmcik:['film/cik'],ydiken:[YO+'diken'],ysu:[YO+'su'],ykapi:[YO+'kapi'],yrun:[YO+'run'],yblok:[YO+'blok'],devdog:[YO+'dev'],_tunel:[YO+'tunel'],_kiyi:[YO+'kiyi'],savur:[DV+'savur'],dsavur:[DV+'savur'],savurb:[DV+'savur'],ersavur:[DV+'savur'],isabet:[DV+'isabet'],agirisabet:[HR+'agir1',HR+'agir2'],oldu:[HR+'oldu'],kalkan:[DV+'kalkan'],tamzaman:[DV+'tam'],yara:[HR+'yara'],
 adim:[HR+'adim1',HR+'adim2',HR+'adim3',HR+'adim4'],okat:[HR+'ok'],okisabet:[HR+'okisabet'],okdeg:[HR+'okisabet'],isikok:[DV+'isikok'],isikisabet:[DV+'isikisabet'],badim:[DV+'badim'],bvur:[DV+'yumruk'],kgordu:[DV+'kurt'],katil:[DV+'kurt2'],ckukre:[DV+'canavar']};
/* düzey (kayıtlar aynı yüksekliğe getirildi; burada birbirine göre ayarlanır) ve perde */
const GUC={ydiken:.7,ysu:.8,ykapi:.9,yrun:.6,yblok:.5,devdog:.9,adim:.45,savur:.5,dsavur:.34,savurb:.66,ersavur:.26,isabet:.95,agirisabet:.9,oldu:.9,kalkan:.8,tamzaman:.95,yara:.8,okat:.7,okisabet:.8,okdeg:.8,isikok:.72,isikisabet:.85,badim:.55,bvur:1.15,kgordu:.55,katil:.5,ckukre:1.2};
const PER={dsavur:.84,savurb:.86,ersavur:1.16,katil:1.08};
const ADLAR=[...new Set(Object.values(ESLE).flat())];
/* sayfa açılır açılmaz indirilir; ses kilidi açılınca çözülür. Kaydın başındaki boşluk ölçülür, çalarken atlanır */
function ornIndir(){for(const ad of ADLAR)HAM[ad]=fetch('ses/'+ad+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).catch(()=>null)}
try{ornIndir()}catch{}
function ornYukle(){for(const ad of ADLAR)(HAM[ad]||Promise.resolve(null)).then(b=>b&&new Promise((ok,no)=>ac.decodeAudioData(b.slice(0),ok,no))).then(b=>{if(!b)return;const d=b.getChannelData(0);let t=0;for(let i=0;i<d.length;i+=16){const v=Math.abs(d[i]);if(v>t)t=v}let n=0;while(n<d.length&&Math.abs(d[n])<t*.03)n++;ORN[ad]={b,bas:Math.max(0,n/b.sampleRate-.003)}}).catch(()=>{})}
export const sesHazir=()=>ADLAR.filter(a=>ORN[a]).length/ADLAR.length;
function ornCal(a){const L=ESLE[a];if(!L)return false;const q=ORN[L[Math.random()*L.length|0]];if(!q)return false;const s=ac.createBufferSource(),k=ac.createGain();s.buffer=q.b;s.playbackRate.value=(PER[a]||1)*(.96+Math.random()*.08);k.gain.value=GUC[a]??1;s.connect(k).connect(ana);s.start(0,q.bas);return true}
Object.assign(CAL,{isikisabet(){CAL.isaret();n(2400,600,.3,.2,1.2)},badim(){n(150,48,.3,.6,.7,'lowpass');o(70,36,.25,.35)}});
/* ilk dokunuş sesi açar: oyunu öteki telefon başlatsa da, telefon sessizdeyken de (iPhone). Uygulamaya dönünce yeniden açılır */
function dokun(){if(!ac)sesAc();if(!ac)return;if(ac.state!=='running'&&!durdu){const q=ac.resume();if(q)q.catch(()=>{})}
 if(!dokun.oldu){try{const s=ac.createBufferSource();s.buffer=ac.createBuffer(1,1,22050);s.connect(ac.destination);s.start(0)}catch{}dokun.oldu=ac.state==='running'}}
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
for(const q of['touchend','pointerup','click','keydown'])addEventListener(q,dokun,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ac&&!durdu&&ac.state!=='running'){const q=ac.resume();if(q)q.catch(()=>{})}});
/* müzik: oyuncunun kendi ezgisi çalar, dövüşte savaş davulu yavaşça girer, adadaki buluşmada kavuşma ezgisi başlar */
const PR={};let tema='';
function parca(ad){if(PR[ad])return PR[ad];const a=new Audio('ses/'+ad+'.mp3');a.loop=ad!=='kavusma';a.preload='auto';const g=ac.createGain();g.gain.value=0;try{ac.createMediaElementSource(a).connect(g);g.connect(mbus())}catch{}return PR[ad]={a,g,h:0}}
export function parcaCal(ad,hedef,sure=1.5){if(!ac)return;const p=parca(ad);if(hedef>0&&p.a.paused){const q=p.a.play();if(q)q.catch(()=>{})}p.h=hedef;const t=ac.currentTime;p.g.gain.cancelScheduledValues(t);p.g.gain.setValueAtTime(p.g.gain.value,t);p.g.gain.linearRampToValueAtTime(hedef,t+sure);if(hedef<=0)setTimeout(()=>{if(p.h<=0)p.a.pause()},sure*1000+250)}
/* telefon, dokunuşla başlamamış sesi sonradan çalmaz: ilk dokunuşta bütün parçaların kilidi açılır */
function kilit(L=['aragon','meri','savas','kavusma']){for(const ad of L){const p=parca(ad),q=p.a.play();if(q)q.then(()=>{if(p.h<=0)p.a.pause()}).catch(()=>{})}}
function temaGec(ad){if(tema===ad)return;if(tema)parcaCal(tema,0,3);parcaCal('savas',0,2);tema=ad;const p=parca(ad);if(ad==='kavusma')try{p.a.currentTime=0}catch{}parcaCal(ad,ad==='kavusma'?.62:SH?0:.5,3);if(mz)mz.sv=0}
export function muzik(rol){if(!ac)return;if(!mz)mz={v:0,yak:0,sv:0};temaGec(rol==='meri'?'meri':'aragon')}
export const ruh=(savas,yakin,dt)=>{if(mz){if(SH&&!YOLP[SH]){mz.v=0;mz.yak=yakin;return}mz.v+=((savas?1:0)-mz.v)*Math.min(1,dt*(savas?.35:.8));mz.yak=yakin;if(tema&&tema!=='kavusma'){const h=mz.v>.04?Math.round(mz.v*10)/10:0;if(h!==mz.sv){mz.sv=h;parcaCal('savas',h*.7,.6);if(SH)donguCal(SH,DG[SH][1]*(1-.44*h),.6);else parcaCal(tema,.5-.22*h,.6)}}}};

Object.assign(CAL,{kalkanvur(){for(const f of[310,466,720])o(f,f*.95,.34,.13,'triangle');n(1500,500,.10,.34,1.2);o(110,60,.14,.3)},kalkandus(){for(const[f,g]of[[240,0],[360,.05],[190,.16],[280,.24]])o(f,f*.8,.3,.16,'triangle',g);for(let i=0;i<6;i++)n(1700-i*180,400,.12,.26,1.6,'bandpass',i*.06)},kaldon(){n(260,140,.22,.14,1.2)},
 boru(){n(300,900,.8,.12,1.4);o(92,98,.9,.05,'sawtooth')},borucal(){for(const[f,g,q,u]of[[147,0,.20,.55],[220,.02,.13,.5],[147,.5,.14,.14],[196,.62,.24,1.1],[294,.64,.13,1.05],[98,.6,.16,1.1]])o(f,f*1.012,u,q,'sawtooth',g);n(700,1000,1.5,.10,2.4)},
 yilandog(){n(90,50,.8,.5,.8,'lowpass')},yilanhazir(){n(120,300,.85,.55,.9,'lowpass');for(let i=0;i<7;i++)n(700+i*90,260,.08,.15,2,'bandpass',i*.11)},yilancik(){n(200,80,.5,.6,.8,'lowpass');n(3200,6200,.55,.24,1.2,'bandpass',.03);o(160,420,.2,.14,'sawtooth')},yilangom(){n(500,120,.5,.34,.9,'lowpass');n(4200,2000,.3,.10,1.4)},golge(){o(620,310,.5,.05,'sine');n(2400,900,.4,.10,1.6)},tane(){const f=[784,880,1046,1174,1318][Math.random()*5|0];o(f*2,f*2.01,.18,.018,'sine')},kukres(){for(const[f,g,q]of[[88,0,.26],[132,.03,.18],[61,.08,.24]]){o(f,f*1.4,.35,q,'sawtooth',g);o(f*1.4,f*.6,.9,q,'sawtooth',g+.3)}n(600,1300,.4,.3,.9);n(1200,200,1,.4,.8,'bandpass',.3)},
 erdog(){n(150,60,.7,.5,.7,'lowpass');for(let i=0;i<4;i++)n(900-i*130,300,.09,.16,2,'bandpass',i*.11)},erhazir(){n(300,520,.3,.10,1.5)},ersavur(){n(380,1100,.18,.16,1.2)},okcuger(){o(170,300,.7,.04,'triangle');n(600,1300,.7,.04,3)},eok(){n(1200,3600,.14,.2,1.6);o(280,130,.1,.14,'triangle')},basdog(){n(110,50,1,.8,.7,'lowpass');o(80,60,.8,.3,'sawtooth')},dagildi(){n(700,120,.5,.35,.8)}});

/* Karlı geçit ve taş boğa */
Object.assign(CAL,{gruzh(){n(260,700,1.3,.22,.9)},gkaya(){n(150,70,.8,.4,.7,'lowpass');for(let i=0;i<4;i++)n(300,120,.09,.22,.8,'lowpass',.1+i*.17)},gkayavur(){CAL.carp()},gates(){for(const[f,g]of[[392,0],[494,.12],[587,.24]])o(f,f,1.1,.06,'sine',g);n(700,1500,.8,.08,.8)},
 gcig(){n(60,150,5.5,1.1,.7,'lowpass');o(34,46,5,.5);n(400,900,4,.25,.6)},gyuttu(){n(500,90,1.1,.9,.6,'lowpass')},gcigson(){n(160,40,1.8,.8,.7,'lowpass')},ekaldir(){n(180,320,.6,.25,.8,'lowpass');o(90,120,.5,.14,'sawtooth')},ekaya(){n(190,70,.5,.6,.7,'lowpass');for(let i=0;i<5;i++)n(280,110,.08,.25,.8,'lowpass',.12+i*.13)},
 besin(){n(700,260,.28,.35,.8);n(130,60,.25,.5,.7,'lowpass')},bkos(){o(74,52,1.1,.4,'sawtooth');n(260,120,1,.5,.7,'lowpass')},bfren(){n(900,300,.6,.4,.7);n(140,60,.5,.5,.7,'lowpass')},bcarp(){CAL.carp()},gyol(){n(110,40,2,1,.7,'lowpass');n(900,260,1.6,.35,.7)}});
/* yeni yolların sesleri */
Object.assign(CAL,{ydikenh(){n(2600,1400,.16,.07,4);o(140,120,.2,.08,'triangle')},ydiken(){for(let i=0;i<5;i++)n(3200-i*300,1300,.07,.16,3,'bandpass',i*.018);n(260,110,.18,.4,.8,'lowpass')},
 ysuh(){n(140,320,1.3,.3,.7,'lowpass');n(700,1600,1.2,.1,.8)},ysu(){n(220,520,1.0,.6,.7,'lowpass');n(1100,2200,1.1,.3,.6);n(90,50,.8,.5,.7,'lowpass')},
 ykopru(){CAL.tas()},ykapi(){n(90,46,2.2,.8,.7,'lowpass');o(52,42,2,.4);for(let i=0;i<6;i++)n(300,120,.1,.25,.8,'lowpass',.2+i*.28)},
 yrun(){for(const f of[587,880])o(f,f*1.002,.8,.08,'sine');n(3000,1500,.1,.2,2)},yrunyok(){CAL.yanlis()},yruncoz(){CAL.coz()},
 yblok(){n(170,90,.3,.42,.8,'lowpass');n(900,500,.25,.06,2)},yblokdur(){n(140,44,.5,.9,.7,'lowpass');o(80,36,.4,.5)}});
/* ortam sesi: bölüme göre döngü (tunel, kiyi); kayıt daha çözülmediyse sonraki karede yeniden denenir */
let ort=null;export function ortam(ad){if(!ac||ac.state!=='running'||(ort?ort.ad:'')===(ad||''))return;if(ort){const{s,g}=ort;g.gain.setTargetAtTime(0,ac.currentTime,.4);setTimeout(()=>{try{s.stop()}catch{}},2200);ort=null}if(!ad)return;const q=ORN[YO+ad];if(!q)return;
 const s=ac.createBufferSource(),g=ac.createGain();s.buffer=q.b;s.loop=true;s.loopStart=q.bas+.03;s.loopEnd=q.b.duration-.06;g.gain.value=0;g.gain.setTargetAtTime(.55,ac.currentTime,.8);s.connect(g).connect(ana);s.start(0,q.bas+.03);ort={ad,s,g}}
/* ---- anlatım ve döngü müzikleri (1.1.2027) ---- */
/* bütün müzik tek düğümden geçer: anlatım sürerken üçte bire iner */
let MB=null,MK=null,mAcik=true;function mkap(){if(!MK){MK=ac.createGain();MK.gain.value=mAcik?1:0;MK.connect(ana)}return MK}function mbus(){if(!MB){MB=ac.createGain();MB.connect(mkap())}return MB}
export function muzikKis(v){mAcik=v;if(MK)MK.gain.setTargetAtTime(v?1:0,ac.currentTime,.08)}
const muzKis=v=>{if(ac)mbus().gain.setTargetAtTime(v?.33:1,ac.currentTime,v?.1:.28)};
export const sesDurdu=()=>durdu;
const coz=ad=>fetch('ses/'+ad+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>new Promise((ok,no)=>ac.decodeAudioData(b,ok,no)));
/* anlatım kayıtları: yalnız istenen satırlar bellekte tutulur */
const AN={};let an=null;
export function anlatiYukle(L){if(!ac)return;for(const k in AN)if(!L.includes(k))delete AN[k];for(const ad of L)if(!AN[ad]){const y=AN[ad]={};coz('anlati/'+ad).then(b=>{y.b=b}).catch(()=>{y.yok=1})}}
/* 1: başladı, 0: daha hazır değil, -1: yüklenemedi */
export function anlatiCal(ad,bitti){const y=AN[ad];if(!ac)return 0;if(!y||y.yok)return-1;if(!y.b||ac.state!=='running')return 0;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=y.b;g.gain.value=1.5;s.connect(g).connect(ana);const bu=an={s,g,ad};s.onended=()=>{if(an!==bu)return;an=null;muzKis(0);bitti&&bitti()};s.start();muzKis(1);return 1}
export function anlatiKis(sn=.15){if(!an)return;const{s,g}=an,t=ac.currentTime;an=null;g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+sn);try{s.stop(t+sn+.02)}catch{}muzKis(0)}
export const anlatiSuruyor=()=>!!an&&ac.state==='running';
/* menüdeki rivayetin müziği: parçalar aynı yükseklikte duyulsun diye her birinin düzeyi ayrı */
const RD={bekci:.89,canavar:.87,tunel:1.3},RM={rivayet:.85,aragon:.93,meri:.89,rivayet_nefes:.72,savas:.78,kavusma:1.2};let rm='';
export function rivMuzik(ad){if(!ac||ad===rm)return;if(!rm&&ad)kilit(['rivayet','rivayet_nefes']);if(rm)RD[rm]?donguCal(rm,0,2.2):parcaCal(rm,0,2.2);rm=ad;const k=PR.kavusma;if(k)k.a.loop=ad==='kavusma';if(RD[ad])donguCal(ad,RD[ad],1.8);else if(ad)parcaCal(ad,RM[ad]||.85,1.8)}
/* döngü: [gerçek uzunluk (44100 örnek), düzey, dosya sonundaki boşluk]. Tarayıcı MP3 başındaki boşluğu kırpmış da olabilir, kırpmamış da: çözülen uzunluktan anlaşılır */
const DG={canavar:[1588230,.75,425],bekci:[1881362,.75,1053],tunel:[1543222,.95,505],avlu:[1924218,.8,821],kiyi:[1512000,.85,623]},DN={};let SH='';
/* yol parçaları karakter ezgisinin yerini tutar, dövüşte kısılır ve davul katmanı üstlerine girer; ötekiler (avlu dövüşü, patronlar) tek başına çalar */
const YOLP={tunel:1,kiyi:1};
function donguAl(ad){if(!ac)return;const d=DN[ad]||(DN[ad]={h:0,yer:0});if(d.b||d.ist)return;d.ist=1;for(const k in DN)if(k!==ad&&DN[k].h<=0&&!DN[k].s)DN[k].b=null;
 coz(ad).then(b=>{const[n,,son]=DG[ad];d.b=b;d.n=n/44100;d.bas=Math.max(0,b.duration-d.n-son/44100);if(b.duration-d.n<.003)d.bas=0;dikis(b,d);d.ist=0;if(d.h>0)donguCal(ad,d.h,2)}).catch(()=>{d.ist=0;d.son=ac.currentTime})}
/* dikiş: parçanın son 15 ms'i başıyla karışır, döngü başın bu kısmını atlayarak döner. MP3 sıkıştırması uçlarda sıçrama bırakıyor, yoksa çıt duyulur */
const DK=.015;function dikis(b,d){const r=b.sampleRate,w=Math.round(DK*r),b0=Math.round(d.bas*r),s0=Math.min(b.length,Math.round((d.bas+d.n)*r))-w;for(let c=0;c<b.numberOfChannels;c++){const x=b.getChannelData(c);for(let i=0;i<w;i++){const u=(i+.5)/w*Math.PI/2;x[s0+i]=x[s0+i]*Math.cos(u)+x[b0+i]*Math.sin(u)}}d.b0=(b0+w)/r;d.b1=(s0+w)/r}
const donguYer=d=>{const y=d.yer+ac.currentTime-d.t0;return y<d.n?y:DK+(y-DK)%(d.n-DK)};
function donguCal(ad,h,sure){const d=DN[ad]||(DN[ad]={h:0,yer:0});d.h=h;if(!d.b){if(h>0)donguAl(ad);return}const t=ac.currentTime;if(h>0&&!d.s){const s=ac.createBufferSource(),g=ac.createGain();s.buffer=d.b;s.loop=true;s.loopStart=d.b0;s.loopEnd=d.b1;g.gain.value=0;s.connect(g).connect(mbus());s.start(0,d.bas+d.yer);Object.assign(d,{s,g,t0:t})}
 if(!d.s)return;const v=d.g.gain;v.cancelScheduledValues(t);v.setValueAtTime(v.value,t);v.linearRampToValueAtTime(Math.max(0,h),t+sure);if(h<=0)setTimeout(()=>{if(d.h>0||!d.s)return;d.yer=donguYer(d);try{d.s.stop()}catch{}d.s=null},sure*1000+250)}
/* sahnenin ana müziği: '' karakter teması, tunel, bekci, canavar. Patron çalarken tema ve savaş davulu susar. hazir: sırası yaklaşan parça */
export function sahneMuzik(ad,hazir){if(!ac||!mz)return;if(hazir&&!(DN[hazir]&&DN[hazir].son>ac.currentTime-5))donguAl(hazir);if(ad===SH)return;const e=SH;SH=ad;if(e)donguCal(e,0,YOLP[e]?1.5:3);
 if(ad){donguCal(ad,DG[ad][1],ad==='avlu'?1:2);if(tema)parcaCal(tema,0,ad==='avlu'?1.2:2);if(!YOLP[ad]){mz.v=0;parcaCal('savas',0,2)}}else if(tema&&tema!=='kavusma')parcaCal(tema,.5,3);mz.sv=mz.v>.04?-1:0}
/* iPhone arka plandan dönünce ilk istekte açmayabilir: biraz sonra bir kez daha */
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(()=>{if(ac&&!durdu&&!document.hidden&&ac.state!=='running'){const q=ac.resume();if(q)q.catch(()=>{})}},350)});
/* deneme: döngü noktasının iki yanından birer saniye */
export const donguDik=async ad=>{const d=DN[ad],r=d.b.sampleRate,O=new OfflineAudioContext(1,r*2,r),q=O.createBufferSource();q.buffer=d.b;q.loop=true;q.loopStart=d.b0;q.loopEnd=d.b1;q.connect(O.destination);q.start(0,d.b1-1);return(await O.startRendering()).getChannelData(0)};
export const sesDurum=()=>({hal:ac?ac.state:'',an:an?an.ad:'',anYuk:Object.keys(AN).filter(k=>AN[k].b),kis:MB?MB.gain.value:1,tema,sahne:SH,rm,sv:mz?mz.sv:0,parca:Object.fromEntries(Object.entries(PR).map(([k,p])=>[k,[+p.g.gain.value.toFixed(3),!p.a.paused]])),dongu:Object.fromEntries(Object.entries(DN).map(([k,d])=>[k,{v:d.s?+d.g.gain.value.toFixed(3):0,cal:!!d.s,yer:d.s?donguYer(d):d.yer,bas:d.bas,n:d.n}]))});
/* film geçişinin sesi: kayıt henüz çözülmediyse 0,6 sn'ye kadar beklenir, sonra vazgeçilir */
export function filmSes(a,k=12){if(!ac)return;if(ac.state==='running'&&ORN[ESLE[a][0]]){ornCal(a);return}if(k>0)setTimeout(()=>filmSes(a,k-1),50)}

/* gizli oda, ışık basamağı, tablet parçası */
Object.assign(CAL,{kkapi(){n(110,60,1.3,.7,.7,'lowpass');for(let i=0;i<7;i++)n(900-i*70,240,.09,.16,1.2,'bandpass',.1+i*.11);for(const[i,f]of[523,784,1046].entries())o(f,f*1.003,1.1,.06,'sine',.25+i*.12)},kbas(){CAL.tas()},
 kparca(){for(const[i,f]of[659,880,1175,1568].entries())o(f,f*1.002,1.2,.085,'sine',i*.09);n(3600,1800,.25,.12,2)}});
/* ---- film sesleri (2.1.2027): rivayet.js EFK ---- */
const FE={},FC=new Set();
export function filmEfekYukle(L){if(!ac)return;for(const ad of L)if(!CAL[ad]&&!FE[ad]){const y=FE[ad]={};coz('film/'+ad).then(b=>{y.b=b}).catch(()=>{delete FE[ad]})}}
export function filmEfek(ad,v=1){if(!ac||ac.state!=='running')return;filmEfekSon={ad,t:performance.now()};if(CAL[ad]){cal(ad);return}const y=FE[ad];if(!y||!y.b)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=y.b;g.gain.value=v;s.connect(g).connect(ana);const k={s,g};FC.add(k);s.onended=()=>FC.delete(k);s.start()}
export function filmEfekKis(sn=.4){if(!ac)return;const t=ac.currentTime;for(const{s,g}of FC){g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+sn);try{s.stop(t+sn+.02)}catch{}}FC.clear()}
/* deneme: son çalan film sesi ve çalmakta olanların sayısı */
let filmEfekSon=null;export const filmEfekDurum=()=>({son:filmEfekSon,cal:FC.size,var:Object.keys(FE).filter(k=>FE[k].b)});
