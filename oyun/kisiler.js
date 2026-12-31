// parça adına göre gravür malzemesi
import * as THREE from 'three';import {gravur} from './gravur.js';
const PUL=`{float a=atan(vBag.x,vBag.z-.03)*.17;float r=vBag.y/.030;float k=floor(r);vec2 f=vec2(fract(a/.030+.5*mod(k,2.))-.5,fract(r));float d=length(vec2(f.x*1.05,f.y-.62));float s=smoothstep(.50,.62,d)*step(f.y,.62)+smoothstep(.42,.5,abs(f.x))*step(.62,f.y);diffuseColor.rgb*=mix(1.12-.35*f.y,.22,clamp(s,0.,1.));}`;
const SERIT=(a,b)=>`{float y=(vBag.y-${a.toFixed(3)})/${(b-a).toFixed(3)};if(y>0.&&y<1.){float x=atan(vBag.x,vBag.z-.03)*5.;float m=smoothstep(.10,.03,min(y,1.-y));vec2 f=vec2(fract(x)-.5,(y-.5)*1.);float d=length(f);m=max(m,smoothstep(.06,.02,abs(d-.27)));m=max(m,step(d,.09));diffuseColor.rgb*=1.-.72*m;}}`;
const PILE=`{float a=atan(vBag.x,vBag.z-.03)*(vBag.y>1.03?13.:9.);float f=abs(fract(a+.12*sin(vBag.y*9.))-.5)*2.;diffuseColor.rgb*=1.-.42*smoothstep(.72,.98,f);}`;
const YUZM=`{vec3 p=vBag;float x=abs(p.x);float k=smoothstep(.0045,.0015,abs(p.y-(1.5985+.10*x-1.9*(x-.030)*(x-.030)*4.)))*step(.012,x)*step(x,.052)*step(.10,p.z);
 float l=smoothstep(1.,.6,length(vec2(p.x/.021,(p.y-1.5055)/.0075)))*step(.135,p.z);float g=smoothstep(.0038,.0012,abs(p.y-(1.5835-7.*(x-.031)*(x-.031))))*step(.017,x)*step(x,.048)*step(.10,p.z);
 diffuseColor.rgb*=1.-.75*k;diffuseColor.rgb*=1.-.45*l;diffuseColor.rgb*=1.-.8*g;}`;
const GOZ=`{float x=abs(vBag.x);diffuseColor.rgb*=1.;}`;
export function malzeme(ad,kim){
 const M={ten:{ton:kim==='meri'?[1.10,.95,.84]:[1.14,.92,.76],renk:kim==='meri'?0xf3e6d2:0xd6bfa2,ek:kim==='meri'?YUZM:''},elbise:{ton:[.40,.98,1.08],renk:0xc9b797,ek:PILE+SERIT(.10,.17)},kusak:{renk:0xd8c8ae,bordo:1,ek:SERIT(.988,1.072)},sal:{ton:[.52,.76,1.40],renk:0xb39d7d,ek:SERIT(1.30,1.34)},sac:{renk:0xb08a68,sac:1},metal:{ton:[1.28,.98,.42],met:.7,renk:0xf6ead0},bilezik:{ton:[1.28,.98,.42],met:.7,renk:0xf0e2c4},goz:{renk:kim==='meri'?0xb7a68c:0xcabba4,ek:GOZ},
  gomlek:{ton:[.92,.90,1.12],renk:0x9a876d},zirh:{ton:[.80,.95,1.16],met:.45,renk:0xd2c2a6,ek:PUL},tunik:{ton:[.64,.70,1.42],renk:0xc4b194},kemer:{ton:[1.24,.88,.56],renk:0x8a7660,ek:SERIT(1.03,1.125)},migfer:{ton:[.74,.80,.86],met:.6,renk:0xe6d7ba},sakal:{ton:[.92,.78,.68],renk:0x7a6552},bag:{ton:[1.24,.88,.56],renk:0x7d6a57}}[ad]||{renk:0xbba98c};
 return gravur({karakter:true,koyu:kim==='meri'?1.5:1.05,...M});}
