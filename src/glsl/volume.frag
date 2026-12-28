// dust, smoke, spray, haze, cloud and the big shapes, walked through a step at a time at low size,
// each frame leaning on the last so that few steps look like many
//#include common
//#include clouds
in vec2 vU;layout(location=0) out vec4 o;layout(location=1) out vec4 od;uniform mat4 uIV,uPV;uniform sampler2D uDepth,uHist,uHistD,uSkyC;uniform vec2 uNF;uniform vec4 uVo;uniform float uKeep,uJ;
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
      float h=F.g/F.r*(.45+1.2*w)+6.;
      float k=min(F.r,2.6)*exp(-pow(y/h,1.6)*1.1)*step(-40.,p.y);
      vec4 b=textureLod(uN3,vec3(p.x,p.y*1.1-uT*4.,p.z)/235.,0.),b2=textureLod(uN3,vec3(p.x,p.y-uT*6.,p.z)/71.,0.);
      float n=b.g*.62+b2.g*.26+w*.25; // cauliflower, not fog
      d+=.026*k*ss(.68,.90,n+.11*min(k,1.4));
    }
    if(uGlow.y>.002&&(uE==4||uE==3||uE==1)){ // smoke leans with the wind and carries the fire's light
      vec2 lean=vec2(.55,-.25)*y;float H=textureLod(uF0,mapuv(q-lean+(w-.5)*(60.+y*.35)),1.+min(y/260.,3.)).b;
      float s=H*exp(-y/520.)*ss(uE==4?.50:.40,uE==4?.80:.74,w*.6+.55*textureLod(uN3,vec3(p.xz-lean*.6,p.y-uT*16.).xzy/330.,0.).g+.05*H)*.0068*ss(20.,150.,y);d+=s;al=mix(al,.06,s/(d+1e-5));
      e+=vec3(1.,.27,.04)*min(H,1.6)*exp(-y/46.)*.0017*(.2+2.4*w*w)*(uE==4?1.6:1.);
    }
  }
  if(uE==2){
    float s=p.z-zfront(p.x);
    if(abs(s)<420.){float wh=waterH(q),u=p.y-wh,n=turb(p/150.+vec3(0.,-uT*.05,uT*.5));
      float sp=exp(-pow((s-22.)/50.,2.))*exp(-max(u,0.)/30.)*step(-3.,u)*step(20.,wh+20.)*ss(10.,16.,uT);n=n*.5+.5*textureLod(uN3,vec3(p.x,p.y+uT*9.,p.z+uT*150.)/64.,0.).g;d+=.038*sp*ss(.48,.74,n+.1*sp);
      sp=exp(-max(u,0.)/16.)*ss(0.,60.,s)*exp(-s/260.)*step(-5.,u);d+=.008*sp*n;al=.95;}
  }
  if(uE==3&&uT>9.){
    float t=uT-9.,S=.7+.4*uS;vec2 r2=q-uEp;float r=length(r2);
    float top=(1080.*(1.-exp(-t/9.))+t*7.)*S,cr=(210.+560.*(1.-exp(-t/11.)))*S;
    float sw=turb(vec3(p.x,p.y-t*40.,p.z)/760.);
    // cap: a ring of smoke turning in on itself
    vec2 c=vec2(r-cr*.55,(p.y-top)*1.25);float cap=length(c)-cr*.55;cap=min(cap,length(vec2(r,(p.y-top-cr*.1)*1.4))-cr*.72);
    float stem=r-(95.+75.*ss(0.,1.,1.-p.y/max(top,1.))*2.2)*S-30.;stem=max(stem,p.y-top);
    float bl=textureLod(uN3,vec3(p.x,p.y-t*46.,p.z)/(520.*S),0.).g*.65+textureLod(uN3,vec3(p.x,p.y-t*60.,p.z)/(170.*S),0.).g*.35;float b=min(cap,stem)+(sw-.5)*cr*.55-(bl-.62)*cr*1.15;
    float k=ss(40.,-90.,b)*ss(0.,1.5,t);
    d+=k*.026;al=mix(al,.02+.46*ss(.52,.84,bl),k);
    float heat=exp(-t/6.5)*3.4+exp(-t/13.)*.45;
    float ht=pow(sat(1.95-bl*2.05+.25*ss(top,0.,p.y)),4.)*heat;e+=mix(vec3(1.,.17,.02),vec3(1.,.62,.25),sat(ht*.35))*k*ht*.0085;
    // the fireball itself, for its moment
    float fb=length(vec3(r2.x,p.y-90.-t*60.,r2.y))-(150.+430.*(1.-exp(-t*1.3)))*S;
    e+=vec3(1.,.62,.3)*ss(60.,-60.,fb+(sw-.5)*200.)*exp(-t*1.05)*.22;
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
    float n2=turb(vec3(cos(an-uT*.9),y/500.,sin(an-uT*.9))*.6+r/900.);float n4=textureLod(uN3,vec3(cos(an+y*.004-uT*2.9)*.8,y/210.-uT*.3,sin(an+y*.004-uT*2.9)*.8),0.).g;
    k*=.35+1.0*ss(.45,.80,n4);skirt*=.4+1.1*ss(.5,.8,n4);d+=.032*k+.022*skirt*ss(.3,.6,n2);al=mix(.1,.75,ss(.3,.7,n));e+=vec3(.010,.009,.009)*k*.03*uGlow.x;
    float wall=ss(620.,1000.,y+140.*n2)*ss(1500.,350.,r);d+=wall*.010*n2;
    
  }
  if(uE==7){float a=uT-length(q-uEp)/110.;float f=exp(-a*a/14.);float n=turb(p/330.+vec3(uT*.05,0.,0.));d+=(.014*f*exp(-y/130.)+.00040*ss(0.,4.,a)*exp(-y/260.))*ss(.3,.6,n);al=.95;}
  if(uE==6){float in_=ss(-3.,-60.,slabY(q));float bn=textureLod(uN3,p/260.+vec3(0.,-uT*.03,0.),0.).g;d+=in_*.0016*exp(-abs(p.y+300.)/190.)*ss(.45,.8,bn);e+=vec3(1.,.22,.03)*in_*.00030*exp(-(p.y+900.)/170.)*step(-1000.,p.y);}
  return d;
}
float dustLo(vec3 p){vec4 F=textureLod(uF0,mapuv(p.xz),1.);if(F.r<.003)return 0.;float y=max(p.y,0.),h=F.g/F.r*.95+6.;return .0085*min(F.r,2.6)*exp(-pow(y/h,1.6)*1.1)*ss(.45,.8,textureLod(uN3,vec3(p.x,p.y*1.1-uT*4.,p.z)/235.,0.).g);}
void main(){
  vec4 h=uIV*vec4(vU*2.-1.,1.,1.);vec3 D=normalize(h.xyz/h.w-uCam);
  float z=textureLod(uDepth,vU,0.).r;vec4 w4=uIV*vec4(vU*2.-1.,z*2.-1.,1.);
  bool open=z>=.99999;
  float far=open?9000.:min(length(w4.xyz/w4.w-uCam),9000.);
  float top=uVo.x,t0=0.,t1=far;
  if(D.y>0.){if(uCam.y>top){t1=0.;}else t1=min(t1,(top-uCam.y)/D.y);}else if(uCam.y>top)t0=(uCam.y-top)/-D.y;
  float ig=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),j=fract(ig+uJ);
  vec3 L=vec3(0.);float T=1.,dd=0.,dw=0.;
  vec3 amb=textureLod(uSky,vec2(.5,.75),7.).rgb*1.5;
  float N=uVo.y,tp=t0,mu=dot(D,uSun.xyz),ph=.10+hg(mu,.62)*2.2;
  if(t1>t0)for(int i=0;i<int(N);i++){
    float u=(float(i)+1.)/N,tn=t0+(t1-t0)*u*(.30+.70*u),dt=tn-tp,t=tp+dt*j;tp=tn;
    vec3 p=uCam+D*t;vec3 e;float al;
    float y=max(p.y,0.);float d=med(p,e,al);
    vec2 uv=mapuv(p.xz);
    float hz=uVo.z*(exp(-y/170.)+.35*exp(-y/40.));
    vec4 f=textureLod(uF0,uv,2.6);
    float occ=d>1e-4?exp(-120.*dustLo(p+vec3(0.,26.,0.))-150.*dustLo(p+vec3(0.,80.,0.))):1.;
    vec3 li=amb*(.25+.75*occ)+vec3(1.,.58,.31)*min(f.a,3.)*.026*exp(-y/85.)+vec3(1.,.27,.045)*min(f.b,2.)*.62*exp(-y/150.);
    if(uSun.w>0.){float sh=d>1e-4?exp(-150.*dustLo(p+uSun.xyz*34.)-170.*dustLo(p+uSun.xyz*105.)-d*30.):1.;if(uE==3&&uT>9.){vec3 e2;float a2;sh*=exp(-60.*med(p+uSun.xyz*110.,e2,a2));}li+=uSunC*uSun.w*sh*ph*2.6;}
    vec3 k=uKey.xyz-p;li+=uKeyC*.22/(1.+dot(k,k)/(uKey.w*uKey.w));
    if(uFl.w>.002)li+=vec3(.62,.74,1.)*uFl.w*.45*exp(-length(p-uFl.xyz)/900.);
    float s=d+hz,a=1.-exp(-s*dt);
    vec3 src=(li*(d*al+hz*.9)+e)/max(s,1e-6);
    L+=T*src*a;dd+=T*a*t;dw+=T*a;T*=1.-a;if(T<.01)break;
  }
  if(open&&T>.02){
    vec3 hor=textureLod(uSkyC,vec2(atan(D.z,D.x)*.1591549+.5,sqrt(max(D.y,0.))),1.).rgb;float cd;
    vec4 c=clouds(uCam,D,int(uVo.w),fract(ig+uJ*1.7+.31),hor,cd);L+=T*c.rgb;dd+=T*(1.-c.a)*cd;dw+=T*(1.-c.a);T*=c.a;
  }
  float ds=dw>.004?dd/dw:far;o=vec4(L,T);
  if(uKeep>0.){ // where was this a moment ago
    vec4 q=uPV*vec4(uCam+D*ds,1.);vec2 pu=q.xy/q.w*.5+.5;
    if(q.w>0.&&all(greaterThan(pu,vec2(0.)))&&all(lessThan(pu,vec2(1.)))){
      vec4 hi=textureLod(uHist,pu,0.);float hd=textureLod(uHistD,pu,0.).r;
      vec4 rg=vec4(o.rgb*.8+vec3(max(o.r,max(o.g,o.b))*.25+.0006),.30);hi=clamp(hi,o-rg,o+rg);
      float k=uKeep*(1.-.7*ss(.12,.6,abs(hd-far)/max(far,1.)));o=mix(o,hi,k);
    }
  }
  od=vec4(far,0.,0.,1.);
}
