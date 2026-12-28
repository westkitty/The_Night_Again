// loose pieces: from buildings, and a cloud of them for the wind to carry
//#include common
//#include pose
layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 i0;layout(location=3) in float iW;
uniform mat4 uVP;out vec3 vW,vN;out vec3 vA;
void main(){
  float k=float(gl_InstanceID);vec3 r=h3(k+.5),r2=h3(k*1.7+400.);
  ivec2 tx=ivec2(int(i0.z)&127,int(i0.z)>>7);vec4 A=texelFetch(uFa,tx,0),B=texelFetch(uFb,tx,0);
  float H=i0.w,t=uT-A.x-r.x*3.,s=.5+2.6*r2.x*r2.x;vec3 p;mat3 R=mat3(1.);bool ok=A.y>.5&&t>0.;
  float y0=H*r.y;vec2 o=(r2.yz-.5)*iW;
  if(uE==2&&k-floor(k/14.)*14.>.5)ok=false;
  if(uE==5&&k-floor(k/3.)*3.<.5){ // riding the funnel
    float a=uT-2.-r.x*20.,h=fract(r.y+a*.035)*900.,rd=(150.+h*.42+260.*r2.y*r2.y)*(.7+.3*uS),an=r.z*6.28+uT*(150./rd);
    p=vec3(uTor.x+cos(an)*rd,h,uTor.z+sin(an)*rd);ok=a>0.&&uTor.z<1350.;s*=.8;R=rotAx(r-.5,uT*3.*r2.z);
  }else{
    float an=r.z*6.283;vec3 v=vec3(cos(an),0.,sin(an))*(3.+16.*r2.z)+vec3(A.z,0.,A.w)*(A.y>1.5&&A.y<3.5?26.*r.x+(A.y>2.5?70.*B.z:0.):0.);v.y=9.*r2.y;
    if(uE==6){y0=0.;}
    float g=12.,tl=(v.y+sqrt(v.y*v.y+2.*g*y0))/g,u=min(t,tl);
    p=vec3(i0.x+o.x,y0,i0.y+o.y)+v*u;p.y-=.5*g*u*u;
    if(u>=tl)p.y+=textureLod(uF1,mapuv(p.xz),0.).r*(.35+1.2*textureLod(uN2,p.xz*.011,0.).r);
    if(uE==2){p.y=max(p.y,waterH(p.xz)-.3);p.xz+=vec2(A.z,A.w)*260.*(1.-exp(-t/11.))*r.x;p.y=max(baseY(p.xz),waterH(p.xz))+.2;}
    if(uE==6)p.y-=min(6.*t*t,900.);
    R=rotAx(r2-.5,r.x*9.*(u+.3));
  }
  p.y+=s*.25;vec3 q=aP*vec3(s*1.5,s*.5,s)*(.6+r2);vec3 w=p+R*q;
  vW=w;vN=R*aN;vA=mix(vec3(.12,.11,.1),vec3(.28,.26,.23),r.y);if(uE==7)vA=vec3(.45,.58,.68);
  gl_Position=ok&&distance(p,uCam)<2600.?uVP*vec4(w,1.):vec4(2.,2.,2.,1.);
}
