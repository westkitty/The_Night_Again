// real cloud, walked through: lit from beneath by the city, from above by the moon, from inside by lightning
const float CB=1250.,CT=2750.;
float remap(float x,float a,float b){return (x-a)/(b-a);}
float cdens(vec3 p,float lod,out float h){
  float b=CB;vec2 q=p.xz;float near=0.;
  if(uE==5&&uTor.y>0.){ // the storm turns about its funnel, and hangs lowest over it
    vec2 e=q-uTor.xz;float l=length(e);near=uTor.y*exp(-l*l/1.1e6);b-=520.*near;
    float w=(uT*.05+1.4*uTor.y)*exp(-l/2100.);q=uTor.xz+mat2(cos(w),sin(w),-sin(w),cos(w))*e;}
  h=(p.y-b)/(CT-b);if(h<0.||h>1.)return 0.;
  vec3 s=vec3(q.x+uC*11.,p.y,q.y+uC*5.);
  vec4 w=textureLod(uN3,vec3(s.xz/33000.,.37),0.);
  float cov=uCl.x+(w.a-.5)*1.5+(w.g-.5)*.35+near*.6;if(cov<.03)return 0.;
  float top=mix(.32,1.,sat(uCl.x*.55+(w.a-.35)*1.4)),g=smoothstep(0.,.07,h)*smoothstep(top,top*.35,h);
  vec4 n=textureLod(uN3,s/7400.,lod);
  float d=remap(n.r*g,1.-min(cov,1.12),1.);d=remap(n.g*.35+d,.22,1.);if(d<=0.)return 0.;
  vec4 e=textureLod(uN3,s/1250.+vec3(0.,uC*.002,0.),lod+.3);float er=mix(e.b,1.-e.b,sat(h*3.));
  d=remap(d,er*.40,1.);
  return sat(d*2.4);
}
float hg(float c,float g){return (1.-g*g)/pow(1.+g*g-2.*g*c,1.5)*.0796;}
vec4 clouds(vec3 ro,vec3 rd,int N,float jit,vec3 hor,out float dist){
  dist=20000.;vec3 L=vec3(0.);float T=1.,w=0.,dd=0.;
  float lo=CB-560.*(uE==5?uTor.y:0.);
  if(rd.y<.004||uCl.x<=0.)return vec4(0.,0.,0.,1.);
  float t0=(lo-ro.y)/rd.y,t1=min((CT-ro.y)/rd.y,46000.);if(t0>t1)return vec4(0.,0.,0.,1.);
  float dt=min((t1-t0)/float(N),1300.),t=t0+dt*jit,mu=dot(rd,uSun.xyz);
  float day=uGlow.w,ph=mix(hg(mu,.72),hg(mu,-.2),.35)*7.;
  vec3 skyA=mix(vec3(.0030,.0042,.0085),mix(vec3(.10,.11,.19),vec3(.42,.54,.74),ss(.05,.5,uSun.y)),day);
  for(int i=0;i<N;i++){
    if(T<.02)break;vec3 p=ro+rd*t;float h,d=cdens(p,clamp(log2(dt/180.),0.,2.),h);
    if(d>.004){
      float r2=dot(p.xz,p.xz),sh=1.;
      if(uSun.w>0.&&uSun.y>0.){float hh,od=cdens(p+uSun.xyz*130.,1.,hh)*130.+cdens(p+uSun.xyz*430.,2.,hh)*300.;sh=exp(-od*.011)*.75+exp(-od*.0022)*.25;}
      vec3 c=skyA*(.35+.75*h);
      c+=vec3(1.,.60,.35)*uGlow.x*(.230/pow(1.+r2/1.1e7,1.35)+.006)*exp(-h*3.4)*(1.-.45*d);
      vec2 f=p.xz-uEp*.5;c+=vec3(1.,.30,.07)*uGlow.y*1.7/pow(1.+dot(f,f)/8e6,1.4)*exp(-h*3.)*(1.-.35*d);
      c+=uSunC*uSun.w*sh*ph*.42*(uE==3&&uT<9.?.3:1.);
      vec3 k=uKey.xyz-p;c+=uKeyC*.30/(1.+dot(k,k)/(uKey.w*uKey.w*4.))*(1.-.4*h);
      if(uFl.w>.002){vec3 z=uFl.xyz-p;float l=length(z);c+=vec3(.62,.72,1.)*uFl.w*(1.9*exp(-l/420.)+.24*exp(-l/1600.));}
      float a=1.-exp(-d*dt*.0085);vec3 far=mix(hor,c,exp(-t/21000.));
      L+=T*far*a*uCl.y;dd+=T*a*t;w+=T*a;T*=1.-a;
    }
    t+=dt;if(t>t1)break;
  }
  if(w>.01)dist=dd/w;
  return vec4(L,mix(T,1.,ss(.05,.004,rd.y)));
}
