// loose pieces: from buildings, and a cloud of them for the wind to carry
//#include common
//#include pose
layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 i0;layout(location=3) in float iW;
uniform mat4 uVP;out vec3 vW,vN;out vec3 vA;
void main(){
  float k=float(gl_InstanceID);vec3 r=h3(k+.5),r2=h3(k*1.7+400.);
  ivec2 tx=ivec2(int(i0.z)&127,int(i0.z)>>7);vec4 A=texelFetch(uFa,tx,0),B=texelFetch(uFb,tx,0);
  float H=i0.w,t=uT-A.x-r.x*3.,s=.35+2.2*r2.x*r2.x*r2.x;vec3 p;mat3 R=mat3(1.);bool ok=A.y>.5&&t>0.;
  float y0=H*r.y;vec2 o=(r2.yz-.5)*iW;
  if(DEBRISK<1.&&h1(k*.7+3.)>DEBRISK)ok=false;
  bool own=false;
  //#hook debris
  if(!own){
    float an=r.z*6.283;vec3 v=vec3(cos(an),0.,sin(an))*(3.+16.*r2.z)+vec3(A.z,0.,A.w)*(A.y>1.5&&A.y<3.5?26.*r.x+(A.y>2.5?70.*B.z:0.):0.);v.y=9.*r2.y;
    float hb=hill(i0.xy);y0+=hb;
    float g=12.,tl=(v.y+sqrt(v.y*v.y+2.*g*max(y0-hb,.1)))/g,u=min(t,tl);
    p=vec3(i0.x+o.x,y0,i0.y+o.y)+v*u;p.y-=.5*g*u*u;
    if(u>=tl)p.y=max(landY(p.xz),-200.);
    //#hook debrisrest

    R=rotAx(r2-.5,r.x*9.*(u+.3));
  }
  p.y+=s*.25;vec3 q=aP*vec3(s*1.5,s*.5,s)*(.6+r2);vec3 w=p+R*q;
  vW=w;vN=R*aN;vA=mix(vec3(.055,.050,.045),vec3(.17,.155,.135),r.y);vA*=RUBTINT;
  //#hook rubble

  gl_Position=ok&&distance(p,uCam)<2600.?uVP*vec4(w,1.):vec4(2.,2.,2.,1.);
}
