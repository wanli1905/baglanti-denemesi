/* Gravür film oynatıcısı: tek gravür + derinlik haritası. Kamera levhanın üstünde gezer, öndeki arkadan ayrılır,
   yeni levha sisin içinden açılır. Hikâye sunumu ve oyunun açılışı aynı dosyayı kullanır. */
const FS = `#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D R,D;uniform vec4 kam;uniform vec3 par;uniform vec2 odak,res;uniform float t,bel,siyah,flas,vin,sars,renk;uniform vec3 ton,golge,kagitR;uniform vec4 isik;uniform vec2 prt;uniform sampler2D V;uniform float vk;uniform vec4 su;uniform float alev;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float F(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
/* gravür ya da üstünde oynayan canlı sahne (V, vk: ne kadarı video) */
vec3 G(vec2 s,float l){if(vk<=0.)return textureLod(R,s,l).rgb;vec3 a=textureLod(V,s,max(0.,l-.36)).rgb;return vk>=1.?a:mix(textureLod(R,s,l).rgb,a,vk);}
void main(){
 vec2 q=v-.5;q+=sars*vec2(sin(t*31.)+sin(t*47.),sin(t*39.)+sin(t*23.))*vec2(.0016,.0028);
 vec2 u=vec2(kam.x+q.x*kam.z,kam.y-q.y*kam.w),s=u;float d=0.;
 vec2 ky=par.xy+(u-kam.xy)*par.z;for(int i=0;i<=24;i++){float l=1.-float(i)/24.;s=u-ky*(l-.35);d=texture(D,s).r;if(d>=l&&d-l<.075){s=u-ky*(d-.35);break;}}
 d=mix(texture(D,s).r,.62,vk*.9);
 /* su: çizgiler yatayda hafifçe oynar, ışık kırılır */
 float sm=0.;if(su.z>su.x){vec2 a=smoothstep(su.xy,su.xy+.10,s)*(1.-smoothstep(su.zw-.10,su.zw,s));sm=a.x*a.y;float y=s.y;s.x+=sm*.0019*(.4+y)*(sin(y*210.+t*2.1+5.*n(s*vec2(7.,20.)))+.7*sin(y*95.-t*1.35));s.y+=sm*.0011*sin(s.x*34.+y*60.+t*1.7);}
 float lz=log2(max(1.,float(textureSize(R,0).x)*kam.z/res.x));vec3 k;float bul=abs(d-odak.x)*odak.y;
 if(bul>.0009){float a0=h(gl_FragCoord.xy)*6.283;k=vec3(0.);float lb=max(0.,log2(max(1.,bul*float(textureSize(R,0).x)*.34)));
  for(int i=0;i<12;i++){float r=sqrt((float(i)+.5)/12.),a=a0+float(i)*2.39996;vec2 e=vec2(cos(a),sin(a))*r*bul;e.y*=kam.w/kam.z*res.x/res.y;k+=G(s+e,max(lz,lb));}k/=12.;}
 else k=G(s,lz>0.?lz+.45:0.);
 float dis=max(max(-s.x,s.x-1.),max(-s.y,s.y-1.));if(dis>0.){k=G(s,5.5)*.30*(1.-.55*exp(-dis*70.));d=.2;}
 float L=dot(k,vec3(.3,.59,.11));vec2 g=v-.5;
 vec2 iv=(v-isik.xy)*vec2(res.x/res.y,1.);float sp=isik.w>0.?exp(-dot(iv,iv)/(isik.z*isik.z)):0.;float fl=.86+.14*n(vec2(t*5.,3.))+.06*n(vec2(t*13.,8.));if(alev>0.)fl=.35+.55*n(vec2(t*3.1,3.))+.45*n(vec2(t*8.7,8.));
 float m=pow(clamp(L*1.06-.02,0.,1.),.86);vec3 c=mix(golge,mix(kagitR,ton,.55),m);
 float kr=clamp((k.r-k.b-.14)*5.,0.,1.)*mix(1.,1.-step(.001,renk),1.);c=mix(c,vec3(.52,.10,.15)*(.30+1.15*m),kr);c=mix(c,pow(k,vec3(.92))*1.10,renk);
 c=mix(c,c*vec3(1.30,1.04,.70)+vec3(.11,.05,.0)*m,sp*isik.w*fl);c*=.80+.32*smoothstep(.0,.75,d)+.10*F(s*5.+t*.03);if(sm>0.){float pr=n(vec2(s.x*95.+t*.5,s.y*210.-t*1.3))*n(vec2(s.x*33.-t*.4,s.y*90.+t*.7));c*=1.+sm*(.72*pr-.15);}
 float sis=F(vec2(v.x*2.2-t*.05,v.y*2.6+t*.02))*.62+(1.-d)*.38;
 float a=1.;if(bel<1.){a=smoothstep(sis-.02,sis+.30,bel*1.34);float ka=smoothstep(.0,.6,a)*(1.-a);c=mix(c,kagitR*.96,ka*.55);}
 if(prt.x>0.&&prt.x<1.5){for(int i=0;i<4;i++){float z=1.+float(i)*.9;vec2 e0=v*vec2(res.x/res.y,1.)*(5.2/z+1.)*1.7;e0.y+=t*(.55+.35/z);e0.x+=t*.42/z+sin(t*.6+float(i)*2.)*.12+float(i)*3.7;vec2 id=floor(e0),f=fract(e0)-.5;float r=h(id+float(i)*17.);vec2 e=f-(vec2(h(id+3.),h(id+9.))-.5)*.7;float b=.035+.05*r;c=mix(c,vec3(.96,.95,.93),smoothstep(b*2.1,b*.3,length(e))*step(1.-prt.y,r)*(.35+.6/z));}}
 if(prt.x>1.5&&prt.x<2.5){for(int i=0;i<3;i++){vec2 e0=v*vec2(res.x/res.y,1.)*vec2(22.+float(i)*13.,2.2+float(i)*.8);e0.x+=e0.y*.72;e0.y+=t*(7.+float(i)*2.);vec2 id=floor(e0);float r=h(id+float(i)*31.);vec2 f=fract(e0)-vec2(.5);c+=vec3(.55,.60,.68)*smoothstep(.12,.0,abs(f.x))*smoothstep(.5,.1,abs(f.y))*step(1.-prt.y,r)*.33;}}
 if(prt.x>2.5&&prt.x<3.5){for(int i=0;i<4;i++){vec2 e0=v*vec2(res.x/res.y,1.)*(3.+float(i)*2.);e0.y-=t*(.30+.2*float(i));e0.x+=sin(t*.8+e0.y*1.6+float(i))*.25+t*.1;vec2 id=floor(e0),f=fract(e0)-.5;float r=h(id+float(i)*11.);vec2 e=f-(vec2(h(id+5.),h(id+2.))-.5)*.7;c+=vec3(1.,.66,.26)*smoothstep(.055,.0,length(e))*step(1.-prt.y,r)*(.5+.5*sin(t*6.+r*40.))*1.1;}}
 /* 4: ışıkta süzülen toz ve kıvılcım, 5: suyun altında yükselen kabarcık */
 if(prt.x>3.5){float kb=step(4.5,prt.x);for(int i=0;i<4;i++){float z=2.2+float(i)*1.5;vec2 e0=v*vec2(res.x/res.y,1.)*z;e0.y-=t*mix(.05,.22,kb)*(1.+.3*float(i));e0.x+=sin(t*mix(.35,.9,kb)+e0.y*1.7+float(i)*2.)*.16+t*mix(.045,.0,kb)+float(i)*4.3;vec2 id=floor(e0),f=fract(e0)-.5;float r=h(id+float(i)*23.);vec2 e=f-(vec2(h(id+4.),h(id+8.))-.5)*.72;float b=mix(.010,.015,r)*(1.+.35*float(i)),l=length(e),p=mix(smoothstep(b*2.6,.0,l),smoothstep(b*.5,.0,abs(l-b))+.35*smoothstep(b,.0,length(e-b*.4)),kb);c+=mix(vec3(1.,.86,.58),vec3(.62,.80,.80),kb)*p*step(1.-prt.y,r)*(.45+.55*sin(t*mix(1.1,.6,kb)+r*40.))*.46;}}
 c*=1.-dot(g,g)*vin;c+=flas*vec3(.92,.94,1.)*(.55+.45*L);
 c+=(h(gl_FragCoord.xy*.71+floor(t*14.)*3.1)-.5)*.07;
 c*=1.-siyah;o=vec4(clamp(c,0.,1.),1.)*a;}`;
/* geçiş perdesi (sinemadaki duman maskesi): oyun görüntüsü kenardan içe yanarak filme açılır, çıkışta ortadan dışa oyuna açılır.
   kat 0 filmin saydamlığını keser, kat 1 kor ışığını ve önden giden dumanı basar. M: resim/gecis.webp, tonu eşit dağıtılmış duman */
const PS = `#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D M;uniform float p,yon,kat,t;uniform vec2 res;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){
 float A=res.x/res.y;vec2 q=(v-.5)*vec2(1.,1.7778/A)*.94+.5,c=(v-.5)*vec2(A,1.);q.y=1.-q.y+t*.018*yon;
 float m=texture(M,q).r,r=clamp(length(c)/length(vec2(A,1.)*.5),0.,1.),e=yon>0.?.56*m+.44*(1.-r):.52*m+.48*r,P=p*1.24-.12,d=P-e;
 float ac=smoothstep(.0,.085,d),a=yon>0.?ac:1.-ac;
 if(kat<.5){o=vec4(0.,0.,0.,a);return;}
 float uc=smoothstep(.0,.07,p)*smoothstep(1.,.90,p),kor=exp(-pow((d-.025)/.055,2.)),ince=exp(-pow((d-.012)/.016,2.)),is=yon>0.?1.-ac:ac,dum=smoothstep(-.30,-.01,d)*(1.-smoothstep(.0,.10,d))*.62;
 vec2 g=vec2(c.x,c.y-t*.20*(.6+.4*sin(c.x*9.)))*26.,i=floor(g),f=fract(g)-.5;float k=h(i),kiv=step(.90,k)*smoothstep(.16*fract(k*57.),.0,length(f-vec2(h(i+3.1),h(i+7.7))*.6+.3))*smoothstep(-.02,.05,d)*smoothstep(.30,.08,d);
 vec3 s=vec3(.85,.26,.05)*kor*.75+vec3(1.,.72,.34)*ince+vec3(1.,.66,.28)*kiv;float al=clamp(max(dum*(yon>0.?1.:.55),max(kor*.55,max(ince,kiv))),0.,1.);
 o=vec4(min(s+vec3(.05,.03,.02)*dum,vec3(al)),al)*uc;}`;
const KAGIT = [.925, .845, .665], KOYU = [.105, .062, .032];
const yu = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x) };
/* renk: 0 = eski sepya levha, 0..1 = gravürün kendi rengi ne kadar kalsın (yeni, hafif renkli gravürler için .8) */
/* canlı sahnenin dosyası; sahnesi gelmeden de istenebilir (acilis.js araHazir), ilk kullanan alıp götürür */
const ONDEN = {};
export const videoOnden = y => { if (!ONDEN[y]) { ONDEN[y] = fetch(y).then(c => c.ok ? c.blob() : Promise.reject()); ONDEN[y].catch(() => { delete ONDEN[y] }) } };
const videoAl = y => { videoOnden(y); const p = ONDEN[y]; delete ONDEN[y]; return p };
export function Film(tv, kok = 'img/', renk = 0, { perde: pdk = '', genis = false, canli = '' } = {}) {
  let gl = null; try { gl = tv.getContext('webgl2', { alpha: !!pdk, antialias: false, preserveDrawingBuffer: !!window._elle }) } catch (e) { }
  const RS = {}, DK = {}, al = y => RS[y] || (RS[y] = new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = kok + y }));
  let simdi = null, once = null, p, U = {}, x2 = null, pp, PU = {}, pd = null, per = null;   // per: süren geçiş {t0, bas, sure, yon}
  if (gl) {
    try {
      const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); return x }; p = gl.createProgram();
      gl.attachShader(p, sh(gl.VERTEX_SHADER, '#version 300 es\nout vec2 v;void main(){v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0,1);}')); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
      const nu = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < nu; i++) { const a = gl.getActiveUniform(p, i); U[a.name] = gl.getUniformLocation(p, a.name) }
    } catch (e) { console.warn('film', e); gl = null }
  }
  if (gl && pdk) try {
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); return x }; pp = gl.createProgram();
    gl.attachShader(pp, sh(gl.VERTEX_SHADER, '#version 300 es\nout vec2 v;void main(){v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0,1);}')); gl.attachShader(pp, sh(gl.FRAGMENT_SHADER, PS)); gl.linkProgram(pp); if (!gl.getProgramParameter(pp, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(pp));
    for (const n of ['M', 'p', 'yon', 'kat', 't', 'res']) PU[n] = gl.getUniformLocation(pp, n);
    al(pdk).then(g => { pd = doku(g, false) }).catch(() => {})
  } catch (e) { console.warn('perde', e); pp = null }
  if (!gl) x2 = tv.getContext('2d');
  const doku = (g, mip) => { const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, g); for (const w of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, w, gl.MIRRORED_REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); if (mip) gl.generateMipmap(gl.TEXTURE_2D); return x };
  /* bir levhayı (ve derinliğini) hazırla; aynı anda en çok 6 levha bellekte tutulur */
  const sira = [];
  async function hazirla(r) {
    if (DK[r]) return DK[r]; const [g, d] = await Promise.all([al(r + '.webp'), gl ? al(r + '-d.webp') : null]);
    if (DK[r]) return DK[r]; DK[r] = gl ? { x: doku(g, true), d: doku(d, false), o: g.naturalWidth / g.naturalHeight } : { g, o: g.naturalWidth / g.naturalHeight };
    sira.push(r); while (sira.length > 6) { const e = sira.find(a => a !== simdi?.q.r && a !== once?.q.r && a !== r); if (!e) break; sira.splice(sira.indexOf(e), 1); if (gl) { gl.deleteTexture(DK[e].x); gl.deleteTexture(DK[e].d) } delete DK[e] } return DK[r]
  }
  const onYukle = (r, v) => { al(r + '.webp').catch(() => { }); if (gl) al(r + '-d.webp').catch(() => { }); if (v) canliAl(r) };
  /* canlı sahneler: gravürün hareketli hâli (canli/<levha>.mp4, sessiz). Görüntü videodan dokuya kare kare aktarılır, yerini gravürden yavaşça alır.
     Yüklenmezse ya da telefon izin vermezse (iPhone'da az güç kipi) gravür olduğu gibi kalır. Bütün dosya baştan indirilir: iPhone parça parça isteyen sunucu arıyor. */
  const KV = {}, EL = canli ? [0, 1].map(() => { const v = document.createElement('video'); v.muted = v.defaultMuted = v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.preload = 'auto'; v.disableRemotePlayback = true; v.style.cssText = 'position:absolute;left:0;top:0;width:2px;height:2px;opacity:.01;pointer-events:none'; tv.parentNode && tv.parentNode.insertBefore(v, tv); return { v, bos: true } }) : [];
  const birak = r => { const k = KV[r]; if (!k) return; delete KV[r]; k.iptal = true; if (k.e) { k.e.v.pause(); k.e.v.removeAttribute('src'); k.e.v.load(); k.e.bos = true } if (k.url) URL.revokeObjectURL(k.url); if (k.x && gl) gl.deleteTexture(k.x) };
  function canliAl(r) {
    if (!canli || KV[r]) return KV[r]; const k = KV[r] = { r, e: null, url: '', x: null, son: -1, t1: 0, red: 0 };
    videoAl(kok + canli + r + '.mp4').then(b => { if (k.iptal) return; k.url = URL.createObjectURL(b.type ? b : new Blob([b], { type: 'video/mp4' })); tak(k) }).catch(() => { k.red = 1 }); return k
  }
  function tak(k) { if (k.e || !k.url || k.iptal) return; for (const r in KV) if (r !== k.r && KV[r].e && r !== simdi?.q.r && r !== once?.q.r && k.r === simdi?.q.r) birak(r); const e = EL.find(a => a.bos); if (!e) return; e.bos = false; k.e = e; e.v.src = k.url; e.v.load() }
  let goz = null; const kararti = v => { try { goz = goz || Object.assign(document.createElement('canvas'), { width: 8, height: 6 }).getContext('2d', { willReadFrequently: true }); goz.drawImage(v, 0, 0, 8, 6); const a = goz.getImageData(0, 0, 8, 6).data; let t = 0; for (let i = 0; i < a.length; i += 4) t += a[i] + a[i + 1] + a[i + 2]; return t < 300 } catch { return false } };
  /* videonun saati satırın saatine bağlıdır (q.an); 0,4 sn'den çok ayrılırsa oraya atlar. Dönüş: görüntünün ne kadarı video (0..1) */
  function canliKare(c, t) {
    const k = c.q.canli && KV[c.q.r]; if (!k || k.red > 3 && !k.t1) return 0; if (!k.e) { if (k.url) tak(k); return 0 } const v = k.e.v, y = c.q.an ? c.q.an() : (t - c.t0) / 1000;
    if (v.error) { k.red = 9; return 0 }
    if (c === simdi) { const bek = y <= 0 || c.q.bek && c.q.bek(), son = (v.duration || 99) - .15; if (bek) { if (!v.paused) v.pause() } else if (v.paused && !k.ist && y < son && v.readyState > 1) { k.ist = 1; const p = v.play(); if (p) p.then(() => { k.ist = 0 }, e => { k.ist = 0; if (e && e.name === 'NotAllowedError') k.red++ }) } const h = c.q.hiz ? c.q.hiz() : 1; if (Math.abs(v.playbackRate - h) > .01) v.playbackRate = h; if (!v.paused) k.oyn = 1; if (k.oyn && !v.seeking && v.readyState > 0 && Math.abs(v.currentTime - Math.max(0, Math.min(y, son))) > .4) v.currentTime = Math.max(0, Math.min(y, son)) }
    if (k.oyn && v.readyState >= 2 && !v.seeking && v.videoWidth && v.currentTime !== k.son && !(k.t1 === 0 && kararti(v))) {
      if (gl) { gl.activeTexture(gl.TEXTURE2); if (!k.x) { k.x = doku(v, true) } else { gl.bindTexture(gl.TEXTURE_2D, k.x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, v); gl.generateMipmap(gl.TEXTURE_2D) } gl.activeTexture(gl.TEXTURE0) }
      k.son = v.currentTime; if (!k.t1) k.t1 = t
    }
    return k.t1 ? Math.min(1, (t - k.t1) / 600 + .001) : 0
  }
  function boyut() { const k = Math.min(window.devicePixelRatio || 1, 2), w = Math.max(2, Math.round(Math.min(tv.clientWidth * k, 1680))), h = Math.max(2, Math.round(w * tv.clientHeight / Math.max(1, tv.clientWidth))); if (tv.width !== w || tv.height !== h) { tv.width = w; tv.height = h } }
  function pencere(q, y, R) { const A = tv.width / tv.height, T = Math.min(1.15, y / q.s), e = T < 1 ? T * T * (3 - 2 * T) * .45 + T * .55 : T, L = (a, b) => a + (b - a) * e; /* geniş ekranda (oyun) levha bütün enine yakın durur, baş kesilmesin diye dikey orta satırın gd değerinden gelir */ const gd = genis && q.gd || [q.a[1], q.b[1]], pay = genis ? .02 : 0, ga = genis && q.gx || [q.a[0], q.b[0]]; let en = L(q.a[2], q.b[2]); if (genis) en = Math.min(.95, .95 - (.95 - en) * .55); let by = en * R.o / A; if (by > .985) { en *= .985 / by; by = .985 } const kis = (c, g) => g >= 1 ? .5 : Math.min(1 - g / 2 - Math.min(pay, (1 - g) / 2), Math.max(g / 2 + Math.min(pay, (1 - g) / 2), c)); let dy = L(...gd); if (q.gz) { /* kameranın dikey yolu anlatımın anına bağlıysa: [[sn, orta], ...] */ const z = q.gz; let i = 0; while (i + 2 < z.length && y > z[i + 1][0]) i++; dy = z[i][1] + (z[i + 1][1] - z[i][1]) * yu(z[i][0], z[i + 1][0], y) } return [kis(L(...ga), en), kis(dy, by), en, by, e, T] }
  function plan(c, t, sisli) {
    const q = c.q, R = DK[q.r]; if (!R) return false; const y = (t - c.t0) / 1000, [kx, ky, en, by, e, T] = pencere(q, y, R);
    const vk = c.q.canli ? canliKare(c, t) : 0; if (!gl) { const g = vk ? KV[q.r].e.v : R.g, W = g.naturalWidth || g.videoWidth, H = g.naturalHeight || g.videoHeight; x2.globalAlpha = sisli ? yu(0, 1.4, y) : 1; x2.filter = renk ? 'none' : 'sepia(.55) contrast(1.05)'; x2.drawImage(g, (kx - en / 2) * W, (ky - by / 2) * H, en * W, by * H, 0, 0, tv.width, tv.height); x2.filter = 'none'; x2.globalAlpha = 1; return true }
    const u1 = (n, ...a) => U[n] && gl['uniform' + a.length + 'f'](U[n], ...a), pr = q.par || [.022, .012, .07], f = (e * 2 - 1) * (q.canli ? .4 : 1), od = q.od || [.55, .55, .004], al_ = q.alev, is = al_ ? [(al_[0] - kx) / en + .5, .5 + (ky - al_[1]) / by, al_[2] / en, al_[3]] : q.isik || [0, 0, 1, 0]; let si = 0; for (const a of q.sim || []) { const z = y - a; if (z > 0 && z < .55) si = Math.max(si, z < .07 ? .85 : z < .14 ? .1 : .6 * (1 - z / .55)) }
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, R.x); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, R.d); gl.uniform1i(U.R, 0); gl.uniform1i(U.D, 1); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, vk ? KV[q.r].x : R.x); gl.uniform1i(U.V, 2); gl.activeTexture(gl.TEXTURE0); u1('vk', vk); u1('su', ...(q.su || [0, 0, 0, 0])); u1('alev', al_ ? 1 : 0);
    u1('kam', kx, ky, en, by); u1('par', pr[0] * f, pr[1] * f, pr[2] * f); u1('odak', od[0] + (od[1] - od[0]) * yu(.15, .75, T), od[2]); u1('res', tv.width, tv.height); u1('t', y + 3 + (q.tk || 0)); u1('bel', sisli ? yu(0, 1, y / 2.1) * .999 + (y > 2.1 ? 1 : 0) : 1); u1('siyah', c.kara ? 1 - yu(.1, 1.2, y) : 0); u1('flas', si * .55); u1('vin', renk ? .75 : 1.15); u1('renk', renk); u1('sars', q.sars ? 1 : 0); u1('ton', ...(q.ton || KAGIT)); u1('golge', ...KOYU); u1('kagitR', ...KAGIT); u1('isik', is[0], is[1], is[2], is[3] * yu(.2, 2.2, y)); u1('prt', ...(q.prt || [0, 0])); gl.drawArrays(gl.TRIANGLES, 0, 3); return true
  }
  function perdeCiz(t) {
    if (!per || !per.bas || !pp || !pd) { if (per && per.bas && t - per.bas > per.sure && per.yon > 0) per = null; return }
    const u = Math.min(1, (t - per.bas) / per.sure); if (u >= 1 && per.yon > 0) { per = null; return }
    gl.useProgram(pp); gl.enable(gl.BLEND); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, pd); gl.uniform1i(PU.M, 0); gl.uniform1f(PU.p, per.yon > 0 ? u * u * (3 - 2 * u) * .5 + u * .5 : 1 - (1 - u) ** 1.7); gl.uniform1f(PU.yon, per.yon); gl.uniform1f(PU.t, (t - per.bas) / 1000); gl.uniform2f(PU.res, tv.width, tv.height);
    gl.uniform1f(PU.kat, 0); gl.blendFunc(gl.ZERO, gl.SRC_ALPHA); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.uniform1f(PU.kat, 1); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
  return {
    gl: !!gl, onYukle,
    /* yeni plan: aynı levha sürüyorsa kesintisiz devam eder, değilse sisin içinden açılır */
    async goster(q, ilk) { if (q.canli) canliAl(q.r); await hazirla(q.r); const t = performance.now(); if (simdi && simdi.q.r === q.r && !ilk) { simdi = { q, t0: t, sissiz: true }; return } once = ilk ? null : simdi; simdi = { q, t0: t, kara: !!ilk && !(per && per.yon > 0 && !per.bas) }; for (const r in KV) if (r !== q.r && r !== once?.q.r && KV[r].e) birak(r) },
    /* geçişler: ac = oyundan filme (ilk levha hazır olunca başlar, en çok 1,3 sn bekler), kapa = filmden oyuna */
    ac(ms, gec = 0) { per = { t0: performance.now() + gec, bas: 0, sure: ms, yon: 1 } }, kapa(ms) { const t = performance.now(); per = { t0: t, bas: t, sure: ms, yon: -1 } }, get gecis() { return per ? per.yon : 0 }, get acik() { return !!simdi },
    /* duraklama: kamera ve sis kaldığı yerden sürsün diye başlangıç anları ms kadar ileri alınır */
    /* telefon videoyu ancak dokunuşla başlatıyorsa izin burada alınır: dokunuş içinden çağrılır */
    izin() { for (const a of EL) if (a.bos) try { const p = a.v.play(); if (p) p.catch(() => {}) } catch { } for (const r in KV) if (KV[r].red && KV[r].red < 9) KV[r].red = 0 },
    get canli() { const k = simdi && KV[simdi.q.r]; return k ? { r: k.r, an: k.e ? +k.e.v.currentTime.toFixed(2) : -1, dur: k.e ? k.e.v.paused : true, var: !!k.t1, red: k.red, acik: EL.filter(a => !a.bos).length } : null },
    kay(ms) { for (const a of EL) if (!a.v.paused && !a.bos) a.v.pause(); for (const c of [simdi, once]) if (c) c.t0 += ms; if (per) { per.t0 += ms; if (per.bas) per.bas += ms } },
    sil() { simdi = once = per = null; for (const r in KV) birak(r) },
    kare(t = performance.now()) {
      boyut(); if (per && per.yon > 0 && !per.bas && t >= per.t0 && (simdi && (pd || !pp) || t > per.t0 + 1300)) per.bas = t;
      if (gl && per && per.yon > 0 && !per.bas) { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); return }
      if (!simdi) { if (gl && pp) { gl.viewport(0, 0, tv.width, tv.height); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); perdeCiz(t) } return } if (!gl) { if (once && t - simdi.t0 < 1400) plan(once, t, false); plan(simdi, t, !!once && !simdi.sissiz); return }
      gl.useProgram(p); gl.viewport(0, 0, tv.width, tv.height); gl.clearColor(...(simdi.kara ? [0, 0, 0] : KAGIT.map(a => a * .9)), 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      const gecis = once && !simdi.sissiz && t - simdi.t0 < 2100; if (gecis) plan(once, t, false); plan(simdi, t, !!once && !simdi.sissiz && !simdi.kara); perdeCiz(t)
    }
  }
}
