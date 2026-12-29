'use strict';
// Todos os shaders do jogo (WebGL2, sem biblioteca).
const SH = {};

// Altura do terreno: a mesma conta existe em JS (hgt, em render.js). Mude as duas juntas.
SH.common = `#version 300 es
precision highp float; precision highp int; precision highp sampler2DShadow; precision highp sampler3D;
uniform mat4 uVP, uSM; uniform vec3 uEye, uSun, uSunC, uAmb, uFog; uniform float uT, uFogD;
uniform sampler2DShadow uShadow;
float hgt(vec2 p){
  float r=length(p), k=smoothstep(80.,230.,r);
  float b=.35*sin(p.x*.045+.6)*cos(p.y*.052)+.15*sin(p.x*.11+p.y*.07);
  return b+k*(12.*(.5+.5*sin(p.x*.013+1.3)*cos(p.y*.017-.4))+7.*(.5+.5*sin(p.x*.031+p.y*.023)));
}
float cloudSh(vec2 p){
  p=p*.028-vec2(uT*.035,uT*.012);
  float n=sin(p.x*1.7+sin(p.y*1.3))*cos(p.y*1.9+sin(p.x*.8)*1.4)+.5*sin(p.x*3.1-p.y*2.3);
  return mix(.5,1.,smoothstep(-.75,.25,n));
}
#ifdef ULTRA
// Ultra: mapa de perto (com o trigo dentro) por cima do mapa do cenário, os dois com borda macia
uniform mat4 uSN; uniform sampler2DShadow uShN;
#ifdef CEL
float macia(sampler2DShadow t, vec3 s, float r){ r*=.7; return .25*(texture(t,vec3(s.xy+vec2(r,r),s.z))+texture(t,vec3(s.xy+vec2(-r,r),s.z))+texture(t,vec3(s.xy+vec2(r,-r),s.z))+texture(t,vec3(s.xy-vec2(r,r),s.z))); }
#else
float macia(sampler2DShadow t, vec3 s, float r){ float a=0.; for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++) a+=texture(t,vec3(s.xy+vec2(i,j)*r,s.z)); return a/9.; }
#endif
float sombra1(vec3 w){ // uma leitura só, para os raios de sol
  vec3 q=(uSN*vec4(w,1.)).xyz*.5+.5; if(max(abs(q.x-.5),abs(q.y-.5))<.47&&q.z>0.&&q.z<1.) return texture(uShN,vec3(q.xy,q.z-.0004));
  vec3 s=(uSM*vec4(w,1.)).xyz*.5+.5; return max(abs(s.x-.5),abs(s.y-.5))<.5?texture(uShadow,vec3(s.xy,s.z-.0012)):1.;
}
float shadowAt(vec3 w){
  vec3 s=(uSM*vec4(w,1.)).xyz*.5+.5, q=(uSN*vec4(w,1.)).xyz*.5+.5; float k=smoothstep(.5,.44,max(abs(q.x-.5),abs(q.y-.5)))*step(0.,q.z)*step(q.z,1.), a=1.;
  if(k<1.&&all(greaterThan(s,vec3(0.)))&&all(lessThan(s,vec3(1.)))) a=macia(uShadow,vec3(s.xy,s.z-.0012),.00030);
  return k>0.?mix(a,macia(uShN,vec3(q.xy,q.z-.0004),.00042),k):a;
}
#else
float shadowAt(vec3 w){
  vec3 s=(uSM*vec4(w,1.)).xyz*.5+.5;
  if(any(lessThan(s,vec3(0.)))||any(greaterThan(s,vec3(1.)))) return 1.;
  return texture(uShadow,vec3(s.xy,s.z-.0025));
}
#endif
vec3 fogged(vec3 c, vec3 w){
  vec3 v=w-uEye; float d=length(v); v/=d;
  float f=1.-exp(-pow(d*uFogD,1.35));
  float g=pow(max(dot(v,uSun),0.),6.);
  return mix(c, uFog+uSunC*g*.10, f);
}
`;

SH.wheatV = SH.common + `
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec2 aM;
layout(location=3) in vec4 iA; layout(location=4) in vec2 iS;
uniform vec4 uAim, uCanto; uniform float uGold, uGrow, uFar, uFlor, uRaj; uniform vec3 uW1,uW2,uW3,uStem,uGr,uSoil;
out vec3 vC; out vec3 vN; out vec3 vW; out vec3 vK;
#ifdef ULTRA
out vec3 vC0;
#endif
vec3 ilu(vec3 c0,float sh,float k,float ao,vec3 amb,float ny,float rot,float toco,float rs){ // cor final para uma quantidade de sol
  vec3 lit=uSunC*sh*k, c=c0*(lit+amb)*ao, ink=vec3(.030,.018,.030)*(1.+2.*max(ny,0.)), mid=uW1*vec3(.62,.22,.30)*(lit*.5+amb)*ao;
  c=mix(mix(c,mid,smoothstep(0.,.35,rot)),ink*(lit+amb)*1.6,smoothstep(.3,1.,rot));
  return mix(c,uSoil*rs*(uSunC*sh*.55+uAmb),toco*.92);
}
void main(){
  float rnd=iA.z, h=iA.w, dead=iS.y, age=dead>.5?max(0.,uT-iS.x):0.;
  bool grass=dead>2.5; if(grass){dead=0.;age=0.;} bool alive=dead<.5||age<=0.;
  bool flor=dead>.5&&age>4.&&fract(rnd*91.7)<uFlor; float fl=flor?smoothstep(4.,11.,age-fract(rnd*37.)*1.5)*smoothstep(0.,.03,uFlor-fract(rnd*91.7)):0.; if(flor){dead=0.;alive=true;}
  if(uFar>.5&&!alive&&age>1.3){gl_Position=vec4(2.,2.,2.,0.);return;}
  vec3 p=aP, n=aN; float part=aM.x; if(grass){ if(part<.5||part>1.5||uFar>.5){gl_Position=vec4(2.,2.,2.,0.);return;} p.xz*=1.35; p.y*=.85; }
  if(flor&&part>1.5){p.y=.74+(p.y-.74)*.28;p.xz*=1.9;}
  float toco=alive||flor?0.:smoothstep(.8,1.2,age)*smoothstep(7.,24.,distance(iA.xy,uEye.xz)); if(toco>0.){ p.xz*=1.+1.6*toco; p.y*=1.-.75*toco; } // de longe o toco engrossa, abaixa e some na terra, para não cintilar
  float yaw=rnd*233.; float c=cos(yaw), s=sin(yaw);
  p.xz=mat2(c,s,-s,c)*p.xz; n.xz=mat2(c,s,-s,c)*n.xz;
  float dR=distance(iA.xy,uEye.xz);
  float grow=smoothstep(0.,1.,(uT-uGrow)*.55-dR*.022); grow=mix(.02,1.,grow);
  float rot=0.;
  if(dead>1.5) rot=smoothstep(0.,1.5,age);
  if(part>1.5) p.xz*=1.-.62*rot;
  // curvatura do caule: caimento natural + vento + murchar
  float g1=sin(dot(iA.xy,vec2(.19,.11))-uT*1.25+sin(iA.y*.13)*1.5);
  float g2=sin(dot(iA.xy,vec2(.9,.55))-uT*2.6+rnd*3.);
  vec2 wd=normalize(vec2(.86,.5));
  float ra=rnd*611.; vec2 rd=vec2(cos(ra),sin(ra));
  vec2 bv=rd*(.16+.34*fract(rnd*57.))+wd*(.2+.24*g1+.07*g2)*(1.-rot);
  bv+=wd*uRaj*(.55+.35*g1)*(1.-rot);
  bv+=rd*rot*(2.0+1.3*fract(rnd*131.));
  vec2 away=iA.xy-uEye.xz; float ad=length(away);
  bv+=away/max(ad,.01)*smoothstep(1.15,.25,ad)*1.7*(1.-rot)*step(h,2.);
  float k=max(length(bv),.001); vec2 d=bv/k; vec2 q=vec2(-d.y,d.x);
  float a=k*p.y, ca=cos(a), sa=sin(a);
  float l=dot(p.xz,d), m=dot(p.xz,q);
  float along=(1.-ca)/k+l*ca, up=sa/k-l*sa;
  vec3 o=vec3(d.x*along+q.x*m, up, d.y*along+q.y*m);
  float nl=dot(n.xz,d), nm=dot(n.xz,q);
  n=vec3(d.x*(nl*ca+n.y*sa)+q.x*nm, n.y*ca-nl*sa, d.y*(nl*ca+n.y*sa)+q.y*nm);
  o*=h*(1.-.22*rot)*vec3(mix(.4,1.,grow),grow,mix(.4,1.,grow));
  if(h>2.) o.xz*=1.7;
  if(flor) o*=.55*fl;
  float glow=0.;
  if(dead>.5&&dead<1.5&&age>0.&&aP.y>.13){
    float fa=1.45*smoothstep(0.,.5,age), sh=1.-smoothstep(.42,.95,age);
    vec3 pv=vec3(0.,.13*h,0.); vec3 r=o-pv; float cf=cos(fa),sf=sin(fa);
    float al=dot(r.xz,rd), pe=dot(r.xz,vec2(-rd.y,rd.x));
    r=vec3(rd.x*(al*cf+r.y*sf)+-rd.y*pe, r.y*cf-al*sf, rd.y*(al*cf+r.y*sf)+rd.x*pe);
    o=pv+r*sh+vec3(rd.x,.55,rd.y)*sin(min(age*3.2,3.14))*.12*sh;
    glow=smoothstep(.25,.75,age)*(1.-smoothstep(.95,1.4,age)); // apaga junto com a espiga, senão a ponta do toco cintila
  }
  vec3 w=vec3(iA.x,hgt(iA.xy)-.02,iA.y)+o;
#ifdef DEPTH
  vC=vec3(0.); vN=n; vW=w; vK=vec3(0.); gl_Position=uVP*vec4(w,1.);
#else
  float v=aM.y, hy=clamp(o.y/max(h,.01),0.,1.1);
  vec3 col=part>1.5? mix(uW1,mix(uW2,uW3,v*v),smoothstep(0.,.75,v)) : mix(uStem*.55,uStem,v);
  if(part<.5) col=mix(col,uW2*.8,smoothstep(.45,1.,v));
  if(flor&&part>1.5){float q=fract(rnd*313.); col=(q<.42?vec3(.58,.34,.80):q<.78?vec3(.95,.89,.76):vec3(.86,.17,.11))*(.62+.38*v);}
  if(flor&&part<1.5) col=uGr*(.6+.7*v);
  if(grass) col=mix(uGr*.5,uGr*1.35,v);
  col*=.86+.28*fract(rnd*17.3);
  col=mix(col,col*vec3(1.08,.86,.72),fract(rnd*7.7)*.5);
#ifdef ULTRA
  float sh=cloudSh(iA.xy);
#else
  float sh=min(shadowAt(w+vec3(0.,.3,0.)),1.)*cloudSh(iA.xy);
#endif
  float ao=mix(.26,1.,smoothstep(.12,.85,hy));
  if(flor) ao=.9;
  vec3 V=normalize(w-uEye);
  float nl2=max(dot(n,uSun)*.62+.38,0.);
  float back=pow(max(dot(V,uSun),0.),4.);
  float wave=.9+.16*g1;
  float k0=(nl2*.72+back*(part>1.5?.62:.35))*wave;
  vec3 amb=uAmb*(.62+.38*n.y);
  vec3 em=vec3(0.);
  if(alive&&!flor&&part>1.5){
    float ins=smoothstep(uAim.z,uAim.z*.72,distance(iA.xy,uAim.xy))*uAim.w;
    em+=uW3*ins*(.16+.30*v);
    if(h>2.) em+=vec3(1.5,1.,.30)*(.42+.14*sin(uT*1.6))*(.3+v);
    if(distance(iA.xy,uCanto.xy)<uCanto.z){col*=vec3(1.,.62,.22);em+=vec3(.95,.46,.05)*(.42+.20*sin(uT*2.+rnd*900.))*(.4+v);}
    else if(rnd<uGold) em+=vec3(1.9,1.25,.35)*(.55+.35*sin(uT*2.4+rnd*9000.))*(.4+v);
  }
  if(!alive&&dead<1.5) em+=vec3(.20,.70,.60)*glow*.8*(.35+.65*v);
  if(rot>0.) em+=vec3(.20,.045,.16)*rot*(1.-rot)*1.3;
  float rs=.55+.35*fract(rnd*17.3); vC=ilu(col,sh,k0,ao,amb,n.y,rot,toco,rs)+em; vN=n; vW=w; vK=vec3(part,v,sh*(1.-rot)*(1.-toco));
#ifdef ULTRA
  vC0=ilu(col,0.,k0,ao,amb*1.12,n.y,rot,toco,rs)+em;
#endif
  gl_Position=uVP*vec4(w,1.);
#endif
}`;
SH.wheatF = SH.common + `
in vec3 vC; in vec3 vN; in vec3 vW; in vec3 vK; out vec4 o;

#ifdef ULTRA
in vec3 vC0;
void main(){ vec3 n=normalize(vN), V=normalize(uEye-vW); float sh=shadowAt(vW+n*.012), s=pow(max(dot(n,normalize(V+uSun)),0.),22.)*step(1.5,vK.x);
  o=vec4(max(fogged(mix(vC0,vC*1.10,mix(.16,1.,sh))+uSunC*s*.10*sh*vK.z,vW),0.),1.); }
#else
void main(){ o=vec4(max(fogged(vC,vW),0.),1.); }
#endif
`;

// grama em 3D (só no Ultra): uma grade de folhas que acompanha a câmera
SH.grassV = SH.common + `
layout(location=0) in vec2 aP; uniform sampler2D uField, uNoise; uniform vec3 uG1,uG2,uF; uniform float uHalf,uRaj; uniform vec2 uBase; out vec3 vA; out vec3 vW; out vec2 vK;
float h1(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
void main(){
  const int N=400; const float S=.115; vec2 c=uBase+vec2(gl_InstanceID%25,gl_InstanceID/25); vec2 m=mod(c,4096.); float a=h1(m), b=h1(m+17.3), e=h1(m+41.7);
  vec2 p=(c+vec2(a,b))*S, d=p-uEye.xz; float r=length(d); vec2 q=abs(p)-uHalf; bool dentro=max(q.x,q.y)<.25;
  float big=textureLod(uNoise,p*.021,0.).r, med=textureLod(uNoise,p*.13,0.).r, lim=float(N/2)*S;
  if(r>lim||(r>1.5&&dot(d/r,normalize(uF.xz+1e-4))<.1)||(dentro&&textureLod(uField,p/(uHalf*2.)+.5,0.).b<.62)){ gl_Position=vec4(2.,2.,2.,0.); return; }
  float h=(.10+.17*e+.20*smoothstep(.45,.8,med))*smoothstep(lim,lim*.55,r), v=aP.y, an=a*6.2832; vec2 s=vec2(cos(an),sin(an)), l=vec2(-s.y,s.x);
  float g=sin(dot(p,vec2(.19,.11))-uT*1.25+sin(p.y*.13)*1.5), k=v*v*h*(.35+.5*b); vec2 o=l*k+vec2(.86,.5)*v*v*h*(.22+.30*g+.8*uRaj);
  vec3 w=vec3(p.x+s.x*aP.x*(.006+.006*e+r*.0005)+o.x,hgt(p)-.01+v*h*(1.-.25*b),p.y+s.y*aP.x*(.006+.006*e+r*.0005)+o.y);
  vA=mix(uG1,uG2,smoothstep(.25,.75,big*.65+med*.35))*(.55+.75*v)*(.82+.4*e); vA=mix(vA,vA*vec3(1.45,1.12,.55),step(.86,b)*v); vW=w; vK=vec2(v,.35+.65*v); gl_Position=uVP*vec4(w,1.);
}`;
SH.grassF = SH.common + `
in vec3 vA; in vec3 vW; in vec2 vK; out vec4 o; uniform vec4 uAim;
void main(){ vec3 V=normalize(vW-uEye); float sh=shadowAt(vW)*cloudSh(vW.xz), b=pow(max(dot(V,uSun),0.),3.); vec3 c=vA*(uSunC*sh*(max(uSun.y,0.)*1.25+.12+b*.55*vK.x)+uAmb*.95)*vK.y; c+=vec3(.35,.95,.85)*uAim.w*.22*smoothstep(.09,.0,abs(distance(vW.xz,uAim.xy)-uAim.z)); o=vec4(fogged(c,vW),1.); }`;

// Ultra: oclusão ambiente (alfa) e raios de sol que atravessam a poeira (cor), em meia resolução
SH.auxF = SH.common + `
#ifdef CEL
const int NA=8, N=14;
#else
const int NA=14, N=28;
#endif
in vec2 vU; out vec4 o; uniform highp sampler2D uD; uniform vec3 uF,uR,uU; uniform vec2 uTan; uniform float uFeixe;
float zl(vec2 u){ float d=textureLod(uD,u,0.).r*2.-1.; return 2.*.06*900./(900.06-d*899.94); }
vec3 raio(vec2 u){ vec2 n=u*2.-1.; return uF+uR*n.x*uTan.x+uU*n.y*uTan.y; }
void main(){
  float z=zl(vU), j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); vec3 rd=raio(vU), p=rd*z; float ao=1.;
  if(z<70.){ vec2 e=1.5/vec2(textureSize(uD,0)); vec3 px=raio(vU+vec2(e.x,0.))*zl(vU+vec2(e.x,0.))-p, nx=p-raio(vU-vec2(e.x,0.))*zl(vU-vec2(e.x,0.)), py=raio(vU+vec2(0.,e.y))*zl(vU+vec2(0.,e.y))-p, ny=p-raio(vU-vec2(0.,e.y))*zl(vU-vec2(0.,e.y));
    vec3 n=normalize(cross(dot(px,px)<dot(nx,nx)?px:nx,dot(py,py)<dot(ny,ny)?py:ny)); float R=.75, a=0.; vec2 k=min(R/(z*uTan)*.5,vec2(.12));
    for(int i=0;i<NA;i++){ float f=(float(i)+.5+j*.5)/(float(NA)+.5), t=float(i)*2.39996+j*6.2832; vec2 u=vU+vec2(cos(t),sin(t))*k*f; vec3 v=raio(u)*zl(u)-p; float l=dot(v,v); a+=max(dot(v,n)-.03-z*.0015,0.)/(l+.03)*smoothstep(R*R*2.,R*R*.3,l); }
    ao=mix(clamp(1.-a*2.38/float(NA),.32,1.),1.,smoothstep(35.,70.,z)); }
  ao=mix(1.,ao,exp(-pow(z*length(rd)*uFogD,1.35)*1.5)); // a neblina cobre a oclusão junto com o objeto
  float L=length(rd), fim=min(z*L,75.); vec3 d=rd/L; float c=max(dot(d,uSun),0.), s=0.;
  for(int i=0;i<N;i++){ float t=(float(i)+j)/float(N); t*=t; vec3 w=uEye+d*fim*t; s+=sombra1(w)*cloudSh(w.xz-uSun.xz/max(uSun.y,.1)*w.y)*exp(-max(w.y-uEye.y,0.)*.05)*2.*(float(i)+j)/float(N); }
  s*=fim/float(N); o=vec4(uSunC*s*uFeixe*(.02+pow(c,5.)*.30+pow(c,28.)*.65),ao);
}`;
SH.blurF = `#version 300 es
precision highp float; in vec2 vU; out vec4 o; uniform sampler2D uS; uniform highp sampler2D uD; uniform vec2 uPx;
float zl(vec2 u){ float d=textureLod(uD,u,0.).r*2.-1.; return 2.*.06*900./(900.06-d*899.94); }
void main(){ float z=zl(vU), W=0.; vec4 a=vec4(0.); for(int i=-3;i<=3;i++){ vec2 u=vU+uPx*float(i); float g=exp(-float(i*i)*.12), k=g*exp(-abs(zl(u)-z)/(z*.04+.05)); vec4 t=textureLod(uS,u,0.); a+=vec4(t.rgb*max(k,g*.15),t.a*max(k,g*.02)); W+=max(k,g*.02); }
  float G=0.; for(int i=-3;i<=3;i++){ vec2 u=vU+uPx*float(i); float g=exp(-float(i*i)*.12); G+=max(g*exp(-abs(zl(u)-z)/(z*.04+.05)),g*.15); } o=vec4(a.rgb/G,a.a/W); }`;
SH.copyF = `#version 300 es
precision highp float; in vec2 vU; out vec4 o; uniform sampler2D uS; void main(){ o=texture(uS,vU); }`;

SH.groundV = SH.common + `
layout(location=0) in vec2 aP; out vec3 vW;
void main(){ vW=vec3(aP.x,hgt(aP),aP.y); gl_Position=uVP*vec4(vW,1.); }`;
SH.groundF = SH.common + `
in vec3 vW; out vec4 o;
uniform sampler2D uField, uNoise; uniform vec3 uSoil,uG1,uG2,uW2; uniform vec4 uAim; uniform float uHalf;
void main(){
  vec2 p=vW.xz; float e=.35;
  vec3 n=normalize(vec3(hgt(p-vec2(e,0.))-hgt(p+vec2(e,0.)),2.*e,hgt(p-vec2(0.,e))-hgt(p+vec2(0.,e))));
#ifdef ULTRA
  { float D=distance(p,uEye.xz), k=smoothstep(26.,4.,D); vec2 g=vec2(texture(uNoise,p*.71+vec2(.012,0.)).r-texture(uNoise,p*.71-vec2(.012,0.)).r,texture(uNoise,p*.71+vec2(0.,.012)).r-texture(uNoise,p*.71-vec2(0.,.012)).r)+.6*vec2(texture(uNoise,p*2.3+vec2(.012,0.)).r-texture(uNoise,p*2.3-vec2(.012,0.)).r,texture(uNoise,p*2.3+vec2(0.,.012)).r-texture(uNoise,p*2.3-vec2(0.,.012)).r); n=normalize(n-vec3(g.x,0.,g.y)*k*.75); }
#endif
  float n1=texture(uNoise,p*.021).r, n2=texture(uNoise,p*.13).r, n3=texture(uNoise,p*.71).r;
  float d=distance(p,uEye.xz);
  vec2 q=abs(p)-uHalf; float ed=max(q.x,q.y)+(n2-.5)*2.4;
  float fld=smoothstep(.8,-.6,ed);
  vec3 f=texture(uField,p/(uHalf*2.)+.5).rgb; fld*=1.-smoothstep(.35,.65,f.b+(n3-.5)*.5); f*=fld;
  // terra lavrada
  vec3 soil=uSoil*(.72+.55*n2)*(.84+.32*n3);
  float peb=smoothstep(.80,.86,texture(uNoise,p*.37+.3).r)*smoothstep(30.,8.,d); soil*=1.-.45*peb;
  soil=mix(soil,soil*vec3(.36,.27,.34),f.g*.85);
#ifdef ULTRA
  float occ=mix(1.,mix(.72,.34,smoothstep(12.,28.,d)),smoothstep(.05,.95,f.r)); // de perto a sombra é de verdade
#else
  float occ=mix(1.,.34,smoothstep(.05,.95,f.r));
#endif
  // capim
  vec3 gr=mix(uG1,uG2,smoothstep(.25,.75,n1*.65+n2*.35))*(.80+.4*mix(n3,.5,smoothstep(10.,70.,d)));
  float stripe=smoothstep(.45,.55,texture(uNoise,p*.0042+.37).r); gr=mix(gr,mix(gr,uW2*.62,.55),stripe*smoothstep(95.,130.,length(p)));
  vec3 alb=mix(gr,soil,fld);
  float sh=shadowAt(vW)*cloudSh(p);
  float nl=max(dot(n,uSun),0.)*1.15+.10;
  vec3 c=alb*(uSunC*nl*sh+uAmb*(.7+.3*n.y))*mix(1.,occ,fld);
  float ring=abs(distance(p,uAim.xy)-uAim.z);
  c+=vec3(.35,.95,.85)*uAim.w*.16*smoothstep(.07,.0,ring)*(1.-f.r*.5);
  o=vec4(fogged(c,vW),1.);
}`;

SH.meshV = SH.common + `
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec4 aC;
uniform mat4 uM; out vec3 vW,vN,vL,vLN; out vec4 vC;
void main(){ vec4 w=uM*vec4(aP,1.);
#ifdef ULTRA
  if(aC.a>2.5&&aC.a<3.5) w.xyz+=vec3(.86,.25,.5)*(sin(uT*1.3+w.x*.35+w.z*.2)*.045+sin(uT*3.1+dot(w.xyz,vec3(2.1,1.7,2.6)))*.016*step(3.1,aC.a));
#endif
  vW=w.xyz; vN=mat3(uM)*aN; vL=aP; vLN=aN; vC=aC; gl_Position=uVP*w; }`;
SH.meshF = SH.common + `
in vec3 vW,vN,vL,vLN; in vec4 vC; out vec4 o; uniform float uNoSh, uBri; uniform vec3 uTree, uLam, uCabo;
void main(){
  vec3 n=normalize(vN), a=vC.rgb; float m=vC.a;
  if(m>.5&&m<1.5){ // tábuas
    float u=(abs(vLN.x)>abs(vLN.z)?vL.z:vL.x)*2.6; float id=floor(u), f=fract(u);
    a*=.78+.36*fract(sin(id*41.7)*937.); a*=mix(.42,1.,smoothstep(0.,.07,f)*smoothstep(1.,.95,f));
    a*=.93+.10*sin(vL.y*19.+id*4.);
  } else if(m>1.5&&m<2.5){ // telhas
    float r=vL.y*2.6, id=floor(r); a*=.80+.26*fract(r); float u=fract((vL.z+vL.x)*1.6+id*.5); a*=mix(.72,1.,smoothstep(0.,.08,u));
  } else if(m>2.5&&m<3.5) { // copa: folhas em manchas e um mínimo de luz por baixo
    vec3 q=floor(vL*6.5+.9*sin(vL.zxy*3.1)); float fo=fract(sin(dot(q,vec3(12.9,78.2,37.7)))*43758.5);
    a*=uTree*(.80+.26*n.y)*(m>3.1?1.:.89+.22*fo); }
  float sh=uNoSh>.5?1.:shadowAt(vW+n*.12)*cloudSh(vW.xz);
  float nl=max(dot(n,uSun)*.85+.15,0.); vec3 V=normalize(uEye-vW);
  float rim=pow(1.-max(dot(n,V),0.),3.)*max(dot(-V,uSun),0.);
  vec3 c=a*(uSunC*nl*sh+uAmb*(.75+.25*n.y))+uSunC*rim*.18*sh*a; if(uNoSh>.5&&m>3.5) c=mix(c,vec3(dot(c,vec3(.33))),.55)*(.55+.45*smoothstep(-1.1,0.,vL.x));
  if(m>2.5&&m<3.5) c+=a*(uSunC*pow(max(dot(-V,uSun),0.),2.)*.30+uAmb*.45); // luz atravessando as folhas
  if(m>3.5&&m<4.5){ vec3 hv=normalize(V+uSun); c+=uSunC*pow(max(dot(n,hv),0.),28.)*.7; }
  if(uNoSh>.5) c=m>3.5?c*uLam+uLam*uBri:c*uCabo;
  if(m>4.5) c=a;
  o=vec4(uNoSh>.5?c:fogged(c,vW),1.);
}`;
SH.depthV = `#version 300 es
precision highp float; layout(location=0) in vec3 aP; uniform mat4 uSM,uM; void main(){ gl_Position=uSM*uM*vec4(aP,1.); }`;
SH.depthF = `#version 300 es
precision mediump float; void main(){}`;

SH.birdV = SH.common + `
layout(location=0) in vec3 aP; layout(location=1) in float aW; layout(location=3) in vec4 iA; layout(location=4) in vec4 iB;
out vec3 vW; out float vS;
void main(){
  vec3 p=aP; float w=abs(aW), f=iB.x; // f = ângulo da asa
  p.y+=sin(f)*w*.55+sin(f-.9)*max(w-.5,0.)*.5; p.x*=1.-abs(sin(f))*.18*w;
  float cb=cos(iB.y), sb=sin(iB.y); p.xy=mat2(cb,sb,-sb,cb)*p.xy;
  float cp=cos(iB.w), sp=sin(iB.w); p.yz=mat2(cp,sp,-sp,cp)*p.yz;
  float c=cos(iA.w), s=sin(iA.w); p.xz=mat2(c,-s,s,c)*p.xz;
  vW=iA.xyz+p*iB.z; vS=w; gl_Position=uVP*vec4(vW,1.);
}`;
SH.birdF = SH.common + `
in vec3 vW; in float vS; out vec4 o; uniform vec3 uFur;
void main(){ vec3 n=normalize(cross(dFdx(vW),dFdy(vW))); if(dot(n,uEye-vW)<0.) n=-n; vec3 c=vec3(.020,.017,.026)+uAmb*.02+uSunC*.012*vS+uFur*(uAmb*(.6+.4*n.y)+uSunC*max(dot(n,uSun)*.8+.2,0.)); o=vec4(fogged(c,vW),1.); }`;

// partículas: xyz tamanho | rgb alfa (alfa 0 = aditivo puro)
SH.partV = SH.common + `
layout(location=0) in vec2 aP; layout(location=3) in vec4 iA; layout(location=4) in vec4 iB; layout(location=5) in float iK;
uniform vec3 uR,uU; out vec2 vP; out vec4 vC; out float vK;
void main(){ vec2 e=vec2(1.); if(iK>5.5) e.x=.25+.75*abs(sin(uT*13.+iA.w*900.)); else if(iK>3.5&&iK<4.5) e=vec2(.035,1.);
  vec3 w=iA.xyz+(uR*aP.x*e.x+uU*aP.y*e.y)*iA.w; vP=aP; vC=iB; vK=iK>5.5?3.:iK>4.5?0.:iK>2.5?2.:iK; gl_Position=uVP*vec4(w,1.); }`;
SH.partF = `#version 300 es
precision highp float; in vec2 vP; in vec4 vC; in float vK; out vec4 o;
void main(){
  float r=length(vP); if(r>1.) discard; float a;
  if(vK<.5) a=exp(-r*r*5.)*.55+smoothstep(.30,.0,r)*1.5; // alma, vaga-lume
  else if(vK<1.5) a=pow(1.-r,1.4)*(.75+.25*sin(vP.x*5.+vP.y*4.)); // esporo
  else if(vK<2.5) a=smoothstep(1.,.6,abs(vP.x)*2.2+abs(vP.y)); // palha
  else { vec2 q=vec2(abs(vP.x),vP.y); a=max(smoothstep(1.,.8,length((q-vec2(.47,.30))/vec2(.46,.50))),smoothstep(1.,.8,length((q-vec2(.36,-.42))/vec2(.34,.38)))); } // borboleta
  a*=1.-smoothstep(.85,1.,r);
  o=vec4(vC.rgb*a,vC.a*a);
}`;
// poeira dourada / vaga-lumes flutuando ao redor da câmera
SH.moteV = SH.common + `
layout(location=0) in vec2 aP; uniform vec3 uR,uU,uMote; uniform float uFly; out vec2 vP; out vec4 vC; out float vK;
float h1(float n){return fract(sin(n)*43758.5453);}
void main(){
  float i=float(gl_InstanceID); vec3 b=vec3(h1(i+.1),h1(i+7.3),h1(i+3.7)); vec3 S=vec3(36.,4.5,36.);
  vec3 p=b*S+vec3(uT*.35+sin(uT*.5+i)*.8,sin(uT*.4+i*1.7)*.5,uT*.2+cos(uT*.43+i*2.)*.8);
  p.xz=mod(p.xz-uEye.xz,S.xz)-S.xz*.5+uEye.xz; p.y=hgt(p.xz)+.6+b.y*4.;
  float d=distance(p,uEye); float tw=mix(.6+.4*sin(uT*1.3+i),pow(max(sin(uT*.9+i*2.4),0.),3.)*3.,uFly);
  float sz=mix(.018,.05,uFly)*(.6+b.x);
  vP=aP; vK=0.; vC=vec4(uMote*tw*smoothstep(18.,9.,d)*smoothstep(.6,2.,d),0.);
  gl_Position=uVP*vec4(p+(uR*aP.x+uU*aP.y)*sz,1.);
}`;
SH.waveV = SH.common + `
layout(location=0) in vec2 aP; uniform vec4 uWv; uniform vec2 uWd; out vec2 vP; out vec3 vW;
void main(){ float a=uWd.x+aP.x*uWd.y; vec2 p=uWv.xy+vec2(sin(a),-cos(a))*(uWv.z-(1.-aP.y)*2.4*(1.-aP.x*aP.x*.5));
  vP=aP; vW=vec3(p.x,hgt(p)+.35+aP.y*1.0+.12*sin(aP.x*40.+uT*9.),p.y); gl_Position=uVP*vec4(vW,1.); }`;
SH.waveF = `#version 300 es
precision highp float; in vec2 vP; uniform vec4 uWv; uniform float uT; out vec4 o;
void main(){ float s=.5+.5*sin(vP.x*46.+vP.y*7.-uT*5.), y=clamp(vP.y,0.,1.); float a=pow(y,2.5)*smoothstep(1.,.45,abs(vP.x))*(.35+.65*s)*uWv.w;
  a+=smoothstep(.86,1.,y)*smoothstep(1.,.5,abs(vP.x))*uWv.w*.35; o=vec4(max(vec3(.40,.85,.72)*a*.40,0.),clamp(a*.06,0.,1.)); }`;

SH.quadV = `#version 300 es
precision highp float; out vec2 vU; void main(){ vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.); vU=p*.5+.5; gl_Position=vec4(p,0.,1.); }`;

// Panorama do céu: nuvens volumétricas calculadas em faixas, poucas por quadro.
SH.bakeF = `#version 300 es
precision highp float; precision highp sampler3D; in vec2 vU; out vec4 o;
uniform sampler3D uN; uniform vec3 uSun,uZen,uHor,uGlow,uCl,uCs; uniform float uCT,uCov,uNight;
float nz(vec3 p){return texture(uN,p).r;}
float dens(vec3 p,bool fine){
  float h=(p.y-1.)/2.4; if(h<0.||h>1.) return 0.;
  vec3 q=p+vec3(uCT,0.,uCT*.35);
  float cov=nz(vec3(q.xz*.021,.37).xzy);
  float n=nz(q*.085)*.62+nz(q*.23+.4)*.26;
  n+=fine?nz(q*.62)*.085+nz(q*1.7)*.035:.06;
  float th=uCov-(cov-.70)*.55+h*h*.24+.03*h;
  return clamp((n-th)*5.5,0.,1.)*smoothstep(0.,.07,h);
}
float h21(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  float az=(vU.x-.5)*6.2831853, el=pow(vU.y,1.6)*1.5707963;
  vec3 d=vec3(sin(az)*cos(el),sin(el),-cos(az)*cos(el));
  float s=max(dot(d,uSun),0.);
  vec3 sky=mix(uHor,mix(uZen*vec3(2.,1.75,1.45),uZen,smoothstep(.1,.8,d.y)),1.-exp(-d.y*7.5));
  float lowS=exp(-d.y*5.);
  sky+=uGlow*(pow(s,6.)*.10+pow(s,40.)*.35+lowS*pow(s,3.)*.16);
  if(uNight>.01){ vec2 g=vec2(az*90.*cos(el),el*90.), c=floor(g); float r=h21(c); vec2 off=vec2(h21(c+3.1),h21(c+9.7))*.6+.2;
    float st=smoothstep(.13,.0,distance(fract(g),off))*step(.90,r)*(.4+r*8.*fract(r*77.)); sky+=vec3(.8,.9,1.)*st*uNight*smoothstep(.03,.3,d.y)*.32; }
  float y=max(d.y,.012), t0=1./y, t1=min(3.4/y,t0+16.);
  vec3 acc=vec3(0.); float T=1.;
  if(t0<46.){
    const int N=72; float dt=(t1-t0)/float(N), t=t0+dt*(.25+.5*h21(gl_FragCoord.xy));
    float ph=.55+.9*pow(s,10.)+.45*s*s;
    for(int i=0;i<N;i++){ vec3 p=d*t; float r=dens(p,true);
      if(r>.002){ float L=0.; for(int j=1;j<=5;j++) L+=dens(p+uSun*float(j)*float(j)*.045,false)*float(j)*.09;
        float hh=(p.y-1.)/2.4; float li=exp(-L*5.)*.85+exp(-L*1.3)*.28; float ds=r*dt*5.5;
        vec3 c=uCl*li*li*1.25*ph*(1.-.45*exp(-r*7.))+uCs*(.55+.75*hh);
        float a=1.-exp(-ds); acc+=T*a*mix(c,uHor+uGlow*.05,1.-exp(-t*.045)); T*=1.-a; if(T<.02) break; }
      t+=dt; }
    float ff=smoothstep(46.,24.,t0); acc*=ff; T=mix(1.,T,ff);
  }
  // cirros finos no alto
  vec2 cp=d.xz/max(d.y+.08,.08); float ci=nz(vec3(cp.x*.045+uCT*.01,cp.y*.16,.2))*.6+nz(vec3(cp*vec2(.13,.5),.7))*.4;
  sky=mix(sky,uCl*.75+uCs*.4,smoothstep(.74,.95,ci)*.40*smoothstep(.05,.4,d.y));
  o=vec4(sky*T+acc,1.);
}`;
SH.skyV = `#version 300 es
precision highp float; out vec2 vN; void main(){ vN=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.); gl_Position=vec4(vN,.99999,1.); }`;
SH.skyF = `#version 300 es
precision highp float; in vec2 vN; out vec4 o; uniform sampler2D uA,uB; uniform float uMix,uNight,uEcl,uNev; uniform vec3 uF,uR,uU,uSun,uSunC,uFog; uniform vec2 uTan;
void main(){
  vec3 d=normalize(uF+uR*vN.x*uTan.x+uU*vN.y*uTan.y); float el=max(asin(clamp(d.y,-1.,1.)),0.);
  vec2 u=vec2(atan(d.x,-d.z)/6.2831853+.5,pow(el/1.5707963,.625));
  vec3 c=mix(textureLod(uA,u,0.).rgb,textureLod(uB,u,0.).rgb,uMix);
  float s=dot(d,uSun); float vis=1.-smoothstep(.55,1.3,dot(c,vec3(.33)))*.6;
  float disc=mix(smoothstep(.99935,.99965,s),smoothstep(.99915,.99930,s),uNight);
  if(uNight>.5){ vec3 r=normalize(cross(uSun,vec3(0.,1.,0.))); vec2 m=vec2(dot(d,r),d.y-uSun.y)*40.; disc*=.72+.28*sin(m.x*3.+sin(m.y*4.)*1.5); }
  c+=mix(uSunC*5.,vec3(1.5,1.6,1.7),uNight)*disc*vis*(1.-uEcl);
  if(uEcl>.01){ float a=acos(clamp(s,-1.,1.)); vec3 r=normalize(cross(uSun,vec3(0.,1.,0.))), k=cross(r,uSun); float th=atan(dot(d,k),dot(d,r)); float ray=.75+.25*sin(th*7.+1.)*sin(th*3.); c+=uSunC*uEcl*step(.055,a)*(exp(-(a-.055)*42.)*2.4+exp(-(a-.055)*9.)*.35*ray); c=mix(c,vec3(.006,.004,.006),smoothstep(.0575,.055,a)*uEcl); }
  c=mix(c,uFog,uNev*exp(-max(d.y,0.)*2.6));
  c=mix(c,uFog,smoothstep(.02,-.03,d.y)); o=vec4(c,1.);
}`;

SH.downF = `#version 300 es
precision highp float; in vec2 vU; out vec4 o; uniform sampler2D uS; uniform vec2 uPx; uniform float uTh;
void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 k=vec2(i&1,i>>1)*2.-1.; c+=min(texture(uS,vU+k*uPx).rgb,vec3(12.)); } c*=.25;
  if(uTh>0.){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(uTh,uTh*2.4,l); } o=vec4(c,1.); }`;
SH.upF = `#version 300 es
precision highp float; in vec2 vU; out vec4 o; uniform sampler2D uS; uniform vec2 uPx; uniform float uGain;
void main(){ vec3 c=texture(uS,vU).rgb*4.; for(int i=0;i<4;i++){ vec2 k=vec2(i&1,i>>1)*2.-1.; c+=texture(uS,vU+k*uPx).rgb; vec2 a=i<2?vec2(k.x,0.):vec2(0.,k.x); c+=texture(uS,vU+a*uPx*1.4).rgb*2.; }
  o=vec4(c/16.*uGain,1.); }`;
SH.compF = `#version 300 es
precision highp float; in vec2 vU; out vec4 o; uniform sampler2D uS,uB; uniform vec3 uSunS,uTint; uniform float uT,uExp,uDim,uAsp,uHour;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  vec3 c=texture(uS,vU).rgb+texture(uB,vU).rgb*.24;
  if(uSunS.z>0.){ vec3 r=vec3(0.); vec2 st=(uSunS.xy-vU)/14.; float j=h(gl_FragCoord.xy); for(int i=0;i<12;i++) r+=min(texture(uB,vU+st*(float(i)+j)).rgb,vec3(2.))*(1.-float(i)/12.);
    c+=r*.011*uSunS.z; }
  c*=uExp; c=mix(c,c*vec3(1.22,1.06,.74)+vec3(.03,.015,0.),uHour);
  c=aces(c); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.10);
  c=mix(c*uTint,c,smoothstep(.0,.55,l));
  vec2 q=(vU-.5)*vec2(min(uAsp,1.6)/1.6,1.); c*=1.-smoothstep(.30,.95,length(q))*.62;
  c=pow(c,vec3(1./2.2)); c+=(h(gl_FragCoord.xy+fract(uT)*91.)-.5)*.018; o=vec4(c*uDim,1.);
}`;
