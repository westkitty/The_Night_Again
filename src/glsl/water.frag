//#include common
//#include light
in vec3 vW;in float vD;uniform sampler2D uMir;uniform vec2 uRes;
layout(location=0) out vec4 o;
// trains of real wave shapes, sharp at the crest and long in the trough, each bending the next
vec2 waves(vec2 p,float k,int N,float fw,float t,out float hh){
  vec2 g=vec2(0.);float w=1.,ws=0.,it=1.3,s=0.;
  for(int i=0;i<N;i++){vec2 d=normalize(vec2(sin(it),cos(it))+vec2(.25,-.75));float om=sqrt(9.8*k),x=dot(d,p)*k+t*om+it,v=exp(sin(x)-1.),dv=v*cos(x),q=w*exp(-pow(fw*k*.42,2.));
    p-=d*dv*w*.34/k;g+=d*dv*q;s+=v*w;ws+=w;w*=.82;k*=1.24;it+=1232.399;}
  hh=s/ws;return g/ws;
}
void main(){
  vec2 p=vW.xz;
  float gy=baseY(p)+slabY(p)+max(craterY(p),0.);
  float depth=vW.y-gy;if(depth<0.||(uE!=2&&p.y<coast(p.x)-8.))discard;
  vec3 V=normalize(vW-uCam);float dist=length(vW-uCam),fw=max(length(dFdx(p)),length(dFdy(p)));
  float t=uC;vec2 fl=vec2(0.);float s=1e5,storm=0.;
  if(uE==2){s=p.y-zfront(p.x);storm=ss(-160.,30.,s)*mix(1.,.30,ss(48.,70.,uT));fl=vec2(0.,uT*mix(0.,42.,ss(-60.,60.,s)));}
  if(uE==5)storm=.7*exp(-length(p-uTor.xz)/600.);
  vec2 q=p+fl;float hh,h2_;
  vec2 g=waves(q,.16,14,fw,t,hh)*(.42+1.1*storm);
  if(storm>.02)g+=waves(q*1.02+31.,.032,9,fw,t,h2_)*1.25*storm;else h2_=.4;
  g+=(texture(uN2,q*.19+vec2(-t*.03,t*.027)).rg-.5)*.16*exp(-dist/260.);
  float wind=ss(.35,.62,texture(uN2,p*.0011+t*.0004).r);g*=.45+.75*wind; // cat's paws
  vec3 gn=normalize(cross(dFdy(vW),dFdx(vW)));if(gn.y<0.)gn=-gn;
  vec3 n=normalize(gn+vec3(-g.x,0.,-g.y)*.55);if(dot(n,-V)<.02)n=normalize(n-V*(.04+dot(n,V)));
  vec3 R=reflect(V,n);R.y=abs(R.y);
  float fr=.02+.98*pow(1.-sat(-dot(n,V)),5.);
  float ice=uE==7?ss(1.,16.,uT-length(p-uEp)/110.):0.,fr0=1./(1.+dist*.0011);
  vec2 uv=gl_FragCoord.xy/uRes+vec2(-g.x*.055,-g.y*.12)*(.35+.65*fr0);
  vec4 m=vec4(0.);float mw=0.;for(int i=0;i<9;i++){float k=float(i)/8.,a=exp(-k*1.9);vec4 q4=textureLod(uMir,uv+vec2(g.x*.02*k,(k*.26-.012)*(.35+.65*fr0)*(.4+.6*wind)),.5+1.7*k);m+=q4*a;mw+=a;}m/=mw;m.rgb*=2.5;float ok=uE==2?1.-ss(4.,12.,abs(vW.y+3.)):1.;
  vec3 rf=mix(skyc(R,1.),m.rgb,min(m.a,1.)*ok);
  vec3 body=mix(vec3(.006,.015,.019),vec3(.060,.052,.040),storm);
  vec3 c=body*around(vW,vec3(0.,1.,0.))*1.6;
  if(uE==2){ // thin water in the face of the wave lets light through, more of it toward the lip
    float up=ss(-52.,24.,s),th=ss(-58.,-20.,s)*(1.-ss(26.,120.,s));
    c+=mix(vec3(.010,.030,.028),vec3(.030,.095,.082),up)*around(vW,normalize(vec3(V.x,.5,V.z)))*th*1.5;
    c+=vec3(.42,.52,.36)*uGlow.x*th*up*.10;}
  c=mix(c,rf,fr*(1.-.6*ice)*(1.-.25*storm));
  // foam: how much there is, then a web of torn bubbles for it to lie in
  float A=0.,face=0.;vec2 fq=q;
  if(uE==2){
    face=ss(-72.,-30.,s)*(1.-ss(10.,60.,s));fq=vec2(p.x,p.y*.25+vW.y*1.15+uT*17.*face+fl.y*(1.-face));
    float lip=ss(-10.,22.,s)*(1.-ss(50.,190.,s)),ft=ss(-84.,-56.,s)*(1.-ss(-52.,-26.,s));
    float rib=textureLod(uN3,vec3(p.x/34.,(vW.y+uT*24.)/210.,.4),0.).g*.6+textureLod(uN3,vec3(p.x/13.,(vW.y+uT*31.)/110.,.1),0.).b*.4;
    A=max(max(lip*1.05,ft*.95),face*ss(.42,.78,rib)*.78);A=max(A,storm*(.30+.45*ss(.40,.62,h2_))*ss(20.,120.,s));
    A=max(A,.9*(1.-ss(.5,5.,depth))*step(-2.,gy));
    // it breaks on whatever is still standing, and trails away from it
    float hold=0.;for(int i=0;i<5;i++){float k=float(i);hold=max(hold,textureLod(uF1,mapuv(p+vec2(0.,k*13.-4.)),.4).b*(1.-k*.2));}A=max(A,ss(.42,1.0,hold)*.85*ss(60.,110.,s)*mix(1.,.45,ss(56.,75.,uT)));
  }else A=max(.75*(1.-ss(0.,1.3,depth)),storm*.7*ss(.4,.7,h2_));
  A=max(A,.34*ss(.62,.80,hh)*wind);
  if(A>.01){
    float lod=clamp(log2(fw*6.),0.,5.),big=textureLod(uN3,vec3(fq/61.,t*.008),max(lod-1.4,0.)).a;vec2 wq=fq+vec2(big,textureLod(uN3,vec3(fq/47.,.7),0.).g)*7.;
    vec4 c1=textureLod(uN3,vec3(wq/23.,t*.012),lod),c3=textureLod(uN3,vec3(wq/7.1,t*.02),lod+1.);vec4 c5=textureLod(uN3,vec3(wq/113.,t*.006),max(lod-2.3,0.));
    float pat=(1.-ss(.22,.62,c1.g))*.46+(1.-ss(.25,.66,c3.b))*.30*ss(420.,60.,dist)+(1.-ss(.25,.68,c5.b))*.30+c1.a*.24;
    float wd=.42+.55*ss(150.,1500.,dist),foam=ss(1.-A-(wd-.42)*.35,1.-A+wd,pat+.16)*ss(0.,.1,A);
    vec3 fn=normalize(n+vec3(c1.a-.5,0.,c3.b-.5)*.9);vec3 fl2=around(vW,fn)*1.1+vec3(1.,.78,.58)*uGlow.x*.26*exp(-max(abs(s)-60.,0.)/300.);
    c=mix(c,mix(vec3(.30,.31,.30),vec3(.50,.52,.51),pat)*mix(1.,.62,storm*(1.-face))*fl2,sat(foam)*.92);
  }
  if(ice>0.){
    float cl=texture(uN2,p*.006).r;vec3 al=mix(vec3(.12,.19,.24),vec3(.50,.57,.64),ss(.35,.65,cl));
    float cr=1.-smoothstep(.0,.012+dist*4e-6,abs(texture(uN2,p*.004+.3).g-.5)),c2=1.-smoothstep(0.,.02+dist*8e-6,abs(texture(uN2,p*.019+.1).b-.5));
    c=mix(c,al*around(vW,normalize(vec3(cl-.5,2.5,0.)))*(1.-.7*cr)*(1.-.35*c2)+rf*fr*.5*ss(.6,.4,cl),ice*.9);}
  if(uSun.w>0.){float k=sat(dot(R,uSun.xyz));c+=uSunC*uSun.w*(pow(k,700.)*16.+pow(k,70.)*.5)*(1.-ice)*shadow(vW,vec3(0.,1.,0.));}
  if(uFl.w>.002)c+=vec3(.62,.74,1.)*uFl.w*pow(sat(dot(R,normalize(uFl.xyz-vW))),24.)*1.2;
  o=vec4(c,1.);
}
