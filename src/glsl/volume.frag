// dust, smoke, spray, haze and the big shapes, walked through a step at a time at low size
//#include common
in vec2 vU;layout(location=0) out vec4 o;uniform mat4 uIV;uniform sampler2D uDepth;uniform vec2 uNF;uniform vec4 uVo;uniform float uJit,uFlash;
#define STEPS_ int(uVo.y)
float ld(float z){return uNF.x*uNF.y/(uNF.y-z*(uNF.y-uNF.x));}
float ns(vec3 p){return textureLod(uN3,p,0.).r;}
float turb(vec3 p){return ns(p)*.6+ns(p*2.9+.3)*.28+ns(p*7.3+.6)*.12;}
// returns how thick; e is what glows, al how pale
float med(vec3 p,out vec3 e,out float al){
  e=vec3(0.);al=.55;float d=0.;
  vec3 wob=vec3(0.);
  float y=max(p.y,0.);
  vec2 q=p.xz;
  if(uE>0){
    float w=turb(vec3(p.x,p.y*1.3-uT*7.,p.z)/420.);
    vec4 F=textureLod(uF0,mapuv(q+(w-.5)*130.),0.);
    if(F.r>.003){
      float h=F.g/F.r*(.65+.9*w)+6.;
      float k=min(F.r,2.6)*exp(-pow(y/h,1.6)*1.1)*step(-40.,p.y);
      d+=.0085*k*ss(.34,.7,w+.09*k);
    }
    if(uGlow.y>.002&&(uE==4||uE==3||uE==1)){ // smoke leans with the wind and carries the fire's light
      vec2 lean=vec2(.55,-.25)*y;float H=textureLod(uF0,mapuv(q-lean+(w-.5)*(60.+y*.35)),1.+min(y/260.,3.)).b;
      float s=H*exp(-y/620.)*ss(.36,.68,w+.06*H)*.0052*ss(0.,160.,y);d+=s;al=mix(al,.16,s/(d+1e-5));
      e+=vec3(1.,.3,.05)*H*exp(-y/75.)*.0045*(.3+2.*w*w);
    }
  }
  if(uE==2){
    float s=p.z-zfront(p.x);
    if(abs(s)<420.){float wh=waterH(q),u=p.y-wh,n=turb(p/150.+vec3(0.,-uT*.05,uT*.5));
      float sp=exp(-pow((s-22.)/50.,2.))*exp(-max(u,0.)/26.)*step(-3.,u)*step(20.,wh+20.)*ss(10.,16.,uT);d+=.03*sp*ss(.42,.72,n+.1*sp);
      sp=exp(-max(u,0.)/16.)*ss(0.,60.,s)*exp(-s/260.)*step(-5.,u);d+=.008*sp*n;al=.95;}
  }
  if(uE==3&&uT>9.){
    float t=uT-9.,S=.7+.4*uS;vec2 r2=q-uEp;float r=length(r2);
    float top=(1080.*(1.-exp(-t/9.))+t*7.)*S,cr=(210.+560.*(1.-exp(-t/11.)))*S;
    float sw=turb(vec3(p.x,p.y-t*40.,p.z)/760.);
    // cap: a ring of smoke turning in on itself
    vec2 c=vec2(r-cr*.55,(p.y-top)*1.25);float cap=length(c)-cr*.55;cap=min(cap,length(vec2(r,(p.y-top-cr*.1)*1.4))-cr*.72);
    float stem=r-(95.+75.*ss(0.,1.,1.-p.y/max(top,1.))*2.2)*S-30.;stem=max(stem,p.y-top);
    float b=min(cap,stem)+ (sw-.5)*cr*.95;
    float k=ss(40.,-90.,b)*ss(0.,1.5,t);
    d+=k*.02;al=mix(al,.34,k);
    float heat=exp(-t/6.5)*3.4+exp(-t/13.)*.45;
    e+=vec3(1.,.34,.07)*k*heat*.02*pow(sat(1.35-sw*1.3+.25*ss(top,0.,p.y)),4.)*3.;
    // the fireball itself, for its moment
    float fb=length(vec3(r2.x,p.y-90.-t*60.,r2.y))-(150.+430.*(1.-exp(-t*1.3)))*S;
    e+=vec3(1.,.62,.3)*ss(60.,-60.,fb+(sw-.5)*200.)*exp(-t*1.05)*.35;
    // the wall that runs out along the ground
    float R=t*520.,wl=exp(-pow((r-R+60.)/120.,2.))*exp(-y/(60.+80.*exp(-t/4.)))*exp(-t/5.);
    d+=wl*.03*(.4+sw);e+=vec3(1.,.5,.2)*wl*.02*exp(-t/2.4);
  }
  if(uE==5&&uTor.y>0.){
    float hh=sat(y/1150.);vec2 c=uTor.xz+vec2(sin(y*.004+uT*.7),cos(y*.0033+uT*.53))*(70.*hh+16.);
    vec2 r2=q-c;float r=length(r2),an=atan(r2.y,r2.x);
    float R=(105.+430.*pow(hh,2.4)+ 26.*exp(-y/40.))*(.7+.3*uS)*uTor.y;
    float n=textureLod(uN3,vec3(cos(an+r*.0016-uT*1.5)*.45,y/950.-uT*.07,sin(an+r*.0016-uT*1.5)*.45),0.).r*.65+textureLod(uN3,vec3(cos(an-uT*2.3)*1.5,y/330.-uT*.15,sin(an-uT*2.3)*1.5),0.).r*.35;
    float k=ss(R*1.2,R*.72,r+(n-.5)*R*.95);
    float skirt=exp(-pow(r/(330.*uTor.y),2.))*exp(-y/85.)*uTor.y;
    float n2=turb(vec3(cos(an-uT*.9),y/500.,sin(an-uT*.9))*.6+r/900.);
    d+=.03*k+.02*skirt*ss(.3,.6,n2);al=mix(.1,.75,ss(.3,.7,n));e+=vec3(.010,.009,.009)*k*.03*uGlow.x;
    float wall=ss(900.,1250.,y)*ss(1900.,500.,r);d+=wall*.008*n2;
    e+=vec3(.55,.75,1.)*uFlash*k*.0022*(.3+1.6*n*n);
  }
  if(uE==7){float a=uT-length(q-uEp)/110.;float f=exp(-a*a/14.);float n=turb(p/330.+vec3(uT*.05,0.,0.));d+=(.012*f*exp(-y/130.)+.00045*ss(0.,4.,a)*exp(-y/300.))*ss(.3,.6,n);al=.95;}
  if(uE==6){float in_=ss(-3.,-60.,slabY(q));d+=in_*.0012*exp(-abs(p.y+320.)/210.)*(.4+ns(p/300.+vec3(0.,-uT*.02,0.)));e+=vec3(1.,.25,.05)*in_*.00035*exp(-(p.y+900.)/200.)*step(-1000.,p.y);}
  return d;
}
void main(){
  vec4 h=uIV*vec4(vU*2.-1.,1.,1.);vec3 D=normalize(h.xyz/h.w-uCam);
  float z=textureLod(uDepth,vU,0.).r;vec4 w4=uIV*vec4(vU*2.-1.,z*2.-1.,1.);
  float far=z>=.99999?9000.:min(length(w4.xyz/w4.w-uCam),9000.);
  float top=uVo.x,t0=0.,t1=far;
  if(D.y>0.){if(uCam.y>top){t1=0.;}else t1=min(t1,(top-uCam.y)/D.y);}else if(uCam.y>top)t0=(uCam.y-top)/-D.y;
  float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec3 L=vec3(0.);float T=1.;
  vec3 amb=textureLod(uSky,vec2(.5,.75),7.).rgb*1.5;
  float N=uVo.y,tp=t0;
  if(t1>t0)for(int i=0;i<int(N);i++){
    float u=(float(i)+1.)/N,tn=t0+(t1-t0)*u*(.35+.65*u),dt=tn-tp,t=tp+dt*j;tp=tn;
    vec3 p=uCam+D*t;vec3 e;float al;
    float y=max(p.y,0.);float d=med(p,e,al);
    vec2 uv=mapuv(p.xz);
    float hz=uVo.z*exp(-y/170.);
    vec4 f=textureLod(uF0,uv,2.6);
    vec3 li=amb+vec3(1.,.6,.32)*f.a*.030*exp(-y/110.)+vec3(1.,.3,.05)*f.b*.55*exp(-y/170.);
    li+=vec3(.6,.75,1.)*uFlash*.25*ss(0.,900.,y);
    if(uSun.w>0.){vec3 e2;float a2;float sh=d>1e-4?exp(-26.*(d+med(p+uSun.xyz*45.,e2,a2))):1.;float mu=dot(D,uSun.xyz);li+=uSunC*uSun.w*sh*(.16+.5*pow(sat(mu*.5+.5),6.));}
    vec3 k=uKey.xyz-p;li+=uKeyC*.22/(1.+dot(k,k)/(uKey.w*uKey.w));
    float s=d+hz,a=1.-exp(-s*dt);
    vec3 src=(li*(d*al+hz*.9)+e)/max(s,1e-6);
    L+=T*src*a;T*=1.-a;if(T<.01)break;
  }
  o=vec4(L,T);
}
