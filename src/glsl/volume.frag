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
  vec2 q=p.xz;float y=max(p.y-hill(q),0.);
  if(ENDED>0){
    float w=turb(vec3(p.x,p.y*1.3-uT*7.,p.z)/420.);
    vec4 F=textureLod(uF0,mapuv(q+(w-.5)*130.),0.);
    if(F.r>.003){
      float h=F.g/F.r*(.45+1.2*w)+6.;
      float k=min(F.r,2.6)*exp(-pow(y/h,1.6)*1.1)*step(-40.,p.y);
      vec4 b=textureLod(uN3,vec3(p.x,p.y*1.1-uT*4.,p.z)/235.,0.),b2=textureLod(uN3,vec3(p.x,p.y-uT*6.,p.z)/71.,0.);
      float n=b.g*.62+b2.g*.26+w*.25; // cauliflower, not fog
      d+=.026*k*ss(.68,.90,n+.11*min(k,1.4));
    }
    if(SMOKE>0.&&uGlow.y>.002){ // smoke leans with the wind and carries the fire's light
      vec2 lean=vec2(.55,-.25)*y;float H=textureLod(uF0,mapuv(q-lean+(w-.5)*(60.+y*.35)),1.+min(y/260.,3.)).b;
      float s=H*exp(-y/520.)*ss(SMOKE>1.?.46:.40,SMOKE>1.?.78:.74,w*.6+.55*textureLod(uN3,vec3(p.xz-lean*.6,p.y-uT*16.).xzy/330.,0.).g+.05*H)*.0068*ss(20.,150.,y);d+=s;al=mix(al,.06,s/(d+1e-5));
      e+=vec3(1.,.27,.04)*min(H,1.6)*exp(-y/46.)*.0017*(.2+2.4*w*w)*SMOKE;
    }
  }
  //#hook air
  return d;
}
float dustLo(vec3 p){vec4 F=textureLod(uF0,mapuv(p.xz),1.);if(F.r<.003)return 0.;float y=max(p.y-hill(p.xz),0.),h=F.g/F.r*.95+6.;return .0085*min(F.r,2.6)*exp(-pow(y/h,1.6)*1.1)*ss(.45,.8,textureLod(uN3,vec3(p.x,p.y*1.1-uT*4.,p.z)/235.,0.).g);}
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
    float y=max(p.y-hill(p.xz),0.);float d=med(p,e,al);
    vec2 uv=mapuv(p.xz);
    float hz=uVo.z*(exp(-y/170.)+.35*exp(-y/40.));
    vec4 f=textureLod(uF0,uv,2.6);
    float occ=d>1e-4?exp(-120.*dustLo(p+vec3(0.,26.,0.))-150.*dustLo(p+vec3(0.,80.,0.))):1.;
    vec3 li=amb*(.25+.75*occ)+vec3(1.,.58,.31)*min(f.a,3.)*.026*exp(-y/85.)+vec3(1.,.27,.045)*min(f.b,2.)*.62*exp(-y/150.);
    if(uSun.w>0.){float sh=d>1e-4?exp(-150.*dustLo(p+uSun.xyz*34.)-170.*dustLo(p+uSun.xyz*105.)-d*30.):1.;
#if SELFSHADE
{vec3 e2;float a2;sh*=exp(-60.*med(p+uSun.xyz*110.,e2,a2));}
#endif
li+=uSunC*uSun.w*sh*ph*2.6;}
    vec3 k=uKey.xyz-p;li+=uKeyC*uKeyS*.22/(1.+dot(k,k)/(uKey.w*uKey.w));
    if(uFl.w>.002)li+=vec3(.62,.74,1.)*uFl.w*.45*exp(-length(p-uFl.xyz)/900.);
    //#hook airlight
    float s=d+hz,a=1.-exp(-s*dt);
    vec3 src=(li*(d*al+hz*.9)+e)/max(s,1e-6);
    L+=T*src*a;dd+=T*a*t;dw+=T*a;T*=1.-a;if(T<.01)break;
  }
  float whole=open?1e5:length(w4.xyz/w4.w-uCam);
  //#hook beyond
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
