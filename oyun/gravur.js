// Gravür ışığı: her yüzey kendi biçimini izleyen mürekkep çizgileriyle boyanır.
import * as THREE from 'three';
export const U={uPx:{value:3},uIsik:{value:new THREE.Vector4(0,-99,0,0)},uLamba:{value:[0,1,2].map(()=>new THREE.Vector4(0,-99,0,0))},uSis:{value:new THREE.Vector4(11.5,26,0,1)},uZaman:{value:0},uKam:{value:new THREE.Vector3()},uKal:{value:1},
 /* boya: uRk 0 yalnız mürekkep, 1 elle boyanmış; güneş ve gölge rengi, uzaklığın alt/üst rengi, karanlığın rengi, ıslaklık bölüme göre değişir */
 uRk:{value:1},uGs:{value:new THREE.Vector3(1,1,1)},uGk:{value:new THREE.Vector3(1,1,1)},uUzA:{value:new THREE.Vector3(.80,.735,.62)},uUzU:{value:new THREE.Vector3(.93,.885,.79)},uKrn:{value:new THREE.Vector3(.115,.088,.07)},uIslak:{value:0},
 /* kar: 0 yok, 1 her taşın üstü karla örtülü (Karlı geçit). Yalnız bölüm taşlarında, kişilerde değil */
 uKarO:{value:0}};
/* dövüş efektleri gravür değildir: ışık, duman ve taş dokusu (resim/efekt.webp). Hücre h: (0,1) kılıç ışığı, (1,1) patlama, (0,0) duman, (1,0) taş.
   Renk önceden çarpılmış yazılır: saydamlık azsa ışık eklenir, çoksa üstünü örter. Hedefin saydamlığı düşer: efektin üstüne mürekkep çizgisi basılmaz */
export const EFD={value:null},EFG='uniform sampler2D ed;float dk(vec2 u,vec2 h){return texture2D(ed,(clamp(u,.012,.988)+h)*.5).x;}\n';
export const KAR={transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneMinusSrcAlphaFactor};
const BAS=`
#ifndef GRV
#define GRV
varying vec3 vBag;varying vec3 vDN;varying vec3 vDP;
uniform float uPx,uZaman;uniform vec4 uIsik;uniform vec4 uLamba[3];uniform vec4 uSis;uniform vec3 uKam;
uniform float uBordo,uParla,uKoyu,uKarakter,uSacT,uKal,uRk,uIslak,uMet,uKarO;uniform vec3 uGs,uGk,uUzA,uUzU,uKrn,uTon,uPr;
float cizgiler(float c,float w){           // ekranda sabit sıklıkta, yüzeye yapışık çizgi
 float fw=max(fwidth(c),1e-6)*uPx;float l=log2(fw);float f=fract(l);float s=exp2(floor(l)+1.);
 float u=c/s;float k=floor(u);float d=abs(fract(u)-.5)*2.;          // 1: çizgi ortası
 float tek=mod(k,2.);float ww=mix(w,w*(1.-f)*1.,tek);ww=mix(ww,ww*(1.+.55*f),1.-tek);
 float aa=clamp(2.2*fw/(uPx*s),.05,.9);
 return smoothstep(1.-ww-aa,1.-ww+aa*.35,d)*smoothstep(0.,.10,ww);
}
#endif
`;
export function gravur({renk=0xffffff,map=null,bordo=0,parla=0,koyu=1,karakter=false,iki=false,sac=0,ek='',ekU={},kumas=false,son='',ton=[1,1,1],met=0}={}){
 const m=new THREE.MeshLambertMaterial({color:renk,map,side:iki?THREE.DoubleSide:THREE.FrontSide});
 if(kumas)m.defines={KUMAS:1};
 const u=m.userData.u={uBordo:{value:bordo},uParla:{value:parla},uKoyu:{value:koyu},uKarakter:{value:karakter?1:0},uSacT:{value:sac},uTon:{value:new THREE.Vector3(...ton)},uMet:{value:met},uPr:{value:new THREE.Vector3(1,.955,.86)},...ekU};
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,u);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vBag;varying vec3 vDN;varying vec3 vDP;')
   .replace('#include <project_vertex>',`#include <project_vertex>
   vBag=position;
   #ifdef KUMAS
   vBag=vec3(uv.x*.7,uv.y*1.2,0.);
   #endif
   #ifdef USE_INSTANCING
   vDP=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
   #else
   vDP=(modelMatrix*vec4(transformed,1.)).xyz;
   #endif
   vDN=inverseTransformDirection(transformedNormal,viewMatrix);`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+BAS+(ekU?Object.keys(ekU).map(k=>`uniform ${ekU[k].value.isVector3?'vec3':ekU[k].value.isVector4?'vec4':'float'} ${k};`).join(''):''))
   .replace('#include <map_fragment>',`#include <map_fragment>
   #ifdef USE_MAP
   vec3 hamD=diffuseColor.rgb;diffuseColor.rgb=pow(diffuseColor.rgb,vec3(.62))*1.55;
   #endif
   `+ek)
   .replace('#include <opaque_fragment>',`
   vec3 N=normalize(vDN);if(!gl_FrontFacing)N=-N;vec3 B=normalize(uKam-vDP);
   float yak=length(uKam-vDP);
   vec3 ham=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse;
   float al=dot(diffuseColor.rgb,vec3(.3,.59,.11));
   float is=dot(ham,vec3(.3,.59,.11));
   // Meri'nin ışığı ve mangallar
   vec3 li=uIsik.xyz-vDP;float ld=length(li);float sicak=uIsik.w*(.35+.65*max(0.,dot(N,li/ld)))/(1.+ld*ld*.16)*smoothstep(11.,2.,ld);
   sicak*=mix(1.,.22,min(1.,uKarakter));
   float ates=0.;for(int i=0;i<3;i++){vec3 q=uLamba[i].xyz-vDP;float d=length(q);ates+=uLamba[i].w*(.25+.75*max(0.,dot(N,q/d)))/(1.+d*d*.35)*smoothstep(8.,1.,d);}
   is+=(sicak*1.5+ates)*al;
   float t=pow(clamp(is*uKoyu,0.,1.),.4545);t=clamp((t-.10)*1.16,0.,1.);
   // yılların izi: taşta iri lekeler ve duvardan süzülen akıntılar; aynı taşın tekrarını da kırar
   if(uKarakter<.5&&uKal>.5){float lk=sin(vDP.x*.83+1.7*sin(vDP.y*.9+vDP.z*.6))*sin(vDP.y*.71+vDP.x*.37+1.3*sin(vDP.z*.8))*.5+.5;
    float yt=vDP.x+vDP.z*.8;float ak=smoothstep(.62,.96,sin(yt*4.1+2.*sin(yt*1.7))*.5+.5)*(.55+.45*sin(vDP.y*.6+yt))*step(abs(N.y),.5);
    t*=1.-.17*smoothstep(.5,.92,lk)-.13*ak;}
   float ndv=max(0.,dot(N,B));
   // yüzeye göre çizgi yönü
   float c1,c2;
   if(uKarakter>.5){c1=vBag.y+.035*sin(vBag.x*9.)+.22*vBag.x;c2=(vBag.x+vBag.z)*.7-vBag.y*.6;t=mix(t*.5,t,smoothstep(.02,.36,ndv));}
   else{vec3 a=abs(N);float dl=.018*sin(vDP.x*2.3+vDP.y*3.1)+.012*sin(vDP.x*6.1-vDP.y*4.7+vDP.z*3.);
    if(a.y>.62){c1=vDP.z+.13*vDP.x+dl;c2=vDP.x*.8+vDP.z*.7;}
    else if(a.z>=a.x){c1=vDP.y*.93+vDP.x*.36+dl;c2=vDP.x*.86-vDP.y*.5+dl;}
    else{c1=vDP.y*.93+vDP.z*.36+dl;c2=vDP.z*.86-vDP.y*.5+dl;}}
   if(uSacT>0.)c1=vBag.x*1.+vBag.z*1.+.02*sin(vBag.y*30.);
   float sis=1.-exp(-max(0.,yak-uSis.x)/uSis.y);float ucr=smoothstep(-1.4,-6.5,vDP.y)*uSis.w*step(-13.,vDP.z);sis=max(sis,ucr*.95);
   float gu=1.-sis;
   float k=1.-t;
   float m=cizgiler(c1,clamp((k-.16)*1.05,0.,.78)*gu);
   m=max(m,cizgiler(c2,clamp((k-.52)*1.35,0.,.72)*gu)*.92);
   vec3 kagit=vec3(.945,.895,.79),mur=vec3(.085,.062,.05),orta=vec3(.40,.325,.25);
   vec3 yikama=mix(mix(mur*1.6,orta,smoothstep(0.,.42,t)),kagit,smoothstep(.28,.92,t));
   // suluboya: güneş gören yer sıcak, gölge soğuk; mürekkep çizgisi üstte kalır
   yikama*=mix(vec3(1.),uTon*mix(uGk,uGs,smoothstep(.10,.70,t)),uRk);
   if(uMet>0.&&uRk>.004){vec3 yv=reflect(-B,N);vec3 gk2=mix(vec3(.30,.20,.13),mix(uUzA,vec3(.86,.96,1.05),smoothstep(.0,.7,yv.y)),smoothstep(-.25,.25,yv.y));yikama=mix(yikama,yikama*.55+gk2*uTon*(.25+.55*t),uRk*uMet*(.35+.5*pow(1.-ndv,2.)));}
   vec3 son=mix(yikama,mur,m*(.80-.25*smoothstep(.0,.2,k*.2))*mix(1.,.86,uRk));
   float bo=uBordo;
   #ifdef USE_MAP
   bo=max(bo,smoothstep(.10,.2,hamD.r-max(hamD.g,hamD.b))*min(1.,uKarakter));
   #endif
   vec3 brd=mix(vec3(.13,.012,.03),vec3(.70,.105,.15),smoothstep(.08,.85,t));brd=mix(brd,vec3(.07,.01,.02),m*.72);
   son=mix(son,brd,bo);
   if(uSacT>0.){vec3 h=mix(vec3(.10,.045,.02),vec3(.60,.36,.20),smoothstep(.15,.95,t));son=mix(son,mix(h,h*.32,m),.8);}
   son+=mix(vec3(1.,.93,.78),vec3(1.,.80,.42),uRk)*(sicak*mix(.20,.27,uRk))*(1.-m*.7);
   son+=vec3(1.,.40,.08)*min(ates,1.1)*.30*uRk*(1.-m*.6);
   // ıslak taş: çukurlarda su birikir, ateşi ve göğü yansıtır
   if(uIslak>.01&&uKarakter<.5&&N.y>.75&&uRk>.004){float bi=sin(vDP.x*1.3+1.6*sin(vDP.z*1.1))*sin(vDP.z*1.9+1.2*sin(vDP.x*.7))*.5+.5+.10*sin(vDP.x*7.+vDP.z*9.);float sl=smoothstep(.60,.70,bi)*uIslak;
    vec3 yv=reflect(-B,normalize(N+vec3(.03*sin(vDP.x*17.+uZaman*1.3),0.,.03*sin(vDP.z*21.-uZaman))));vec3 su=mix(uUzA,uUzU,.5)*.34;
    for(int i=0;i<3;i++){vec3 q=uLamba[i].xyz-vDP;float d=length(q);su+=vec3(1.,.52,.16)*uLamba[i].w*pow(max(0.,dot(yv,q/d)),14.)*2.2/(1.+d*.18);}
    son=mix(son,su,uRk*sl*(.45+.45*pow(1.-ndv,2.)));}
   if(uKarO>.01&&uKarakter<.5){float kn=sin(vDP.x*1.9+1.5*sin(vDP.z*1.4+vDP.y))*.5+sin(vDP.x*4.7+vDP.z*3.3+1.1*sin(vDP.x*2.3))*.27+sin(vDP.z*7.1-vDP.x*3.1+vDP.y*5.)*.13;
    float ks=smoothstep(.34,.62,N.y+kn*.17)*uKarO;vec3 kr=mix(vec3(.47,.58,.76),vec3(1.,.99,.965),smoothstep(.14,.62,t));kr=mix(kr,kr*mix(uGk*1.18,uGs,smoothstep(.15,.55,t)),.45);
    son=mix(son,mix(kr,vec3(.24,.29,.42),m*.17)+vec3(1.,.74,.38)*(sicak*.22+min(ates,1.1)*.30)*(1.-m*.5),ks*.96);}
   son=mix(son,uPr,uParla);
   `+son+`
   vec3 uzak=mix(vec3(.80,.735,.62),vec3(.93,.885,.79),clamp(.5+vDP.y*.05,0.,1.));uzak=mix(uzak,mix(uUzA,uUzU,clamp(.42+vDP.y*.045,0.,1.)),uRk);
   uzak=mix(uzak,mix(vec3(.20,.16,.13),uKrn*1.6,uRk),ucr);uzak=mix(uzak,mix(vec3(.115,.088,.070),uKrn,uRk),uSis.z);
   son=mix(son,uzak,sis*.93);
   outgoingLight=son;
   #include <opaque_fragment>`)
   .replace('#include <colorspace_fragment>','');
 };
 m.customProgramCacheKey=()=>'grv'+ek+son+kumas+(map?1:0)+Object.keys(ekU).join();
 return m;
}
/* son geçiş: derinlikten kenar mürekkebi, kâğıt dokusu, köşe karartma */
export class Baski{
 constructor(R){this.R=R;this.h=new THREE.WebGLRenderTarget(2,2,{samples:4,depthBuffer:true});this.h.depthTexture=new THREE.DepthTexture(2,2,THREE.UnsignedIntType);
  this.m=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{s:{value:this.h.texture},d:{value:this.h.depthTexture},px:{value:new THREE.Vector2()},yf:{value:new THREE.Vector2(.5,120)},kal:{value:1},kan:{value:0},kar:{value:0},kay:{value:new THREE.Vector2()},parla:{value:0},hz:{value:0},to:{value:0},kl:{value:1},uzb:{value:.8},od:{value:9}},
  vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`precision highp float;precision highp sampler2D;varying vec2 v;uniform sampler2D s,d;uniform vec2 px,yf,kay;uniform float kal,kan,kar,parla,hz,to,kl,od;
  float z(vec2 p){float q=texture2D(d,p).x*2.-1.;return 2.*yf.x*yf.y/(yf.y+yf.x-q*(yf.y-yf.x));}
  uniform float uzb;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float g(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  void main(){vec4 c4=texture2D(s,v);vec3 c=c4.rgb;float gz=smoothstep(.25,.75,c4.a);/* saydamlığı 0 yazılan (gerçekçi) gövdeye mürekkep çizilmez */vec2 e=px*kal;float o=z(v);float bl=0.,ao=0.,kv=0.;
   if(kl>.5){
    // odak dışı: çok yakın ve çok uzak hafifçe yumuşar, göz oyun düzleminde kalır
    bl=max(smoothstep(od+24.,od+70.,o)*uzb,smoothstep(od-3.4,od-6.2,o));
    if(bl>.02){vec2 r2=e*2.7*bl;c=(c+texture2D(s,v+r2*vec2(1.,.2)).rgb+texture2D(s,v+r2*vec2(-.9,.45)).rgb+texture2D(s,v+r2*vec2(.3,-1.)).rgb+texture2D(s,v+r2*vec2(-.35,.95)).rgb+texture2D(s,v+r2*vec2(.75,.7)).rgb+texture2D(s,v+r2*vec2(-.7,-.7)).rgb+texture2D(s,v+r2*vec2(.05,-.45)).rgb)/8.;}
    // değen yerler koyulaşır, dışbükey kenarlar ışık yakalar
    vec2 en=vec2(px.x/px.y,1.)*1.87/o;float yk=1.-smoothstep(13.,36.,o);
    if(yk>.01){for(int i=0;i<4;i++){vec2 dr=i==0?vec2(1.,0.):i==1?vec2(0.,1.):i==2?vec2(.707,.707):vec2(.707,-.707);
      for(int j=0;j<2;j++){float rw=j==0?.16:.42;vec2 f=dr*en*rw;float za=z(v+f),zb=z(v-f);float lim=rw*2.6;if(abs(o-za)<lim&&abs(o-zb)<lim){float cc=(1./za+1./zb-2./o)*o*o/rw;ao+=clamp(cc*1.4-.12,0.,1.);}}}
     ao=min(1.,ao/5.)*yk;
     {float rp=2.*kal*px.y*o/1.87;vec2 f=e*2.;float lim=rp*4.;for(int i=0;i<2;i++){vec2 g2=i==0?vec2(f.x,0.):vec2(0.,f.y);float za=z(v+g2),zb=z(v-g2);if(abs(o-za)<lim&&abs(o-zb)<lim)kv=max(kv,-(1./za+1./zb-2./o)*o*o/rp);}kv=smoothstep(.30,.95,kv)*yk;}}
   }
   // hız: kenarlar göz bebeğinden dışarı akar, aralarından yumuşak ışık geçer
   float gm=0.;if(hz>.01){vec2 rr=v-.5;float ln=length(rr*vec2(1.,.9));gm=smoothstep(.24,.66,ln)*min(1.,hz);if(gm>.01){vec3 bz=c;for(int i=1;i<6;i++)bz+=texture2D(s,v-rr*float(i)*.022*gm).rgb;c=mix(c,bz/6.,min(1.,gm*2.));
     float an=atan(rr.y*px.x/px.y,rr.x)*13.,in2=1.-abs(fract(an)-.5)*2.,hh=h(vec2(floor(an),to));c+=vec3(1.,.90,.72)*in2*in2*smoothstep(.55,1.,hh)*gm*.16;}}
   float a=z(v+vec2(e.x,0.)),b=z(v-vec2(e.x,0.)),q=z(v+vec2(0.,e.y)),w=z(v-vec2(0.,e.y));
   float k=max(abs(a+b-2.*o),abs(q+w-2.*o))/o;float ic=max(max(a,b),max(q,w))-o;
   float ed=smoothstep(.012,.05,k)*step(-.0001,ic-.0)*(1.-smoothstep(13.,40.,o));
   ed*=(1.-bl*.8)*gz*(1.-gm*.75);kv*=gz;ao*=mix(.45,1.,gz);
   c=mix(c,c*vec3(.46,.40,.34),ao*.5);c=mix(c,vec3(1.,.965,.875),kv*.27*(1.-ed));
   c=mix(c,vec3(.085,.06,.048),ed*.88);
   vec2 p=gl_FragCoord.xy;float n=g(p*.55)*.5+g(p*.13+7.)*.3+g(p*.021)*.2;c*=.925+.125*n;
   vec2 r=v-.5;float vg=smoothstep(.30,.86,length(r*vec2(1.,1.08)));c=mix(c,c*vec3(.34,.28,.23),vg*.85);
   c=mix(c,vec3(.45,.03,.07)*(.4+c.r*.6),kan*smoothstep(.22,.75,length(r)));
   c=mix(c,vec3(1.,.96,.87),parla);c*=1.-kar;gl_FragColor=vec4(c,1.);}`});
  this.sc=new THREE.Scene();this.k=new THREE.OrthographicCamera(-1,1,1,-1,0,1);const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),this.m);q.frustumCulled=false;this.sc.add(q)}
 boyut(w,h,k){this.h.setSize(w,h);this.m.uniforms.px.value.set(1/w,1/h);this.m.uniforms.kal.value=k}
 ciz(sahne,kam){this.m.uniforms.yf.value.set(kam.near,kam.far);this.R.setRenderTarget(this.h);this.R.clear();this.R.render(sahne,kam);this.R.setRenderTarget(null);this.R.render(this.sc,this.k)}
}
