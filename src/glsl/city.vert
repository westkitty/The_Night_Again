//#include common
//#include pose
layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;
layout(location=2) in vec4 i0;layout(location=3) in vec4 i1;layout(location=4) in vec4 i2;layout(location=5) in vec4 i3;
uniform mat4 uVP;uniform float uMirror;uniform int uPart; // 0 everything, 1 only what is whole, 2 only what is not
out vec3 vL,vN,vW,vV,vC;flat out vec3 vO,vH;flat out vec4 vI,vJ;flat out vec4 vF;flat out vec2 vB;flat out vec2 vK;
void main(){
  Pose o=pose(i0.xy,i0.z,i0.w,i1.xyz,i2.xyz,i2.w);
  int fc=aN.x>.5?1:aN.x<-.5?2:aN.z>.5?4:aN.z<-.5?8:aN.y>.5?16:32;
  bool inside=(int(i3.y)&fc)==0,broke=o.brk>0.;
  vec3 w=o.p+o.R*(aP*o.h);
  vL=i1.xyz+aP*i2.xyz;vC=aP*i2.xyz;vH=i2.xyz;vO=aN;vN=o.R*aN;vV=transpose(o.R)*(w-uCam);vW=w;
  vI=vec4(i0.z,i0.w,i3.x,i3.z);vJ=vec4(o.brk,inside?1.:0.,i2.w,i1.w);vB=i0.xy;vK=vec2(o.ero,o.cut);
  vF=vec4(1e6);
  if(uE>0){ivec2 tx=ivec2(int(i0.z)&127,int(i0.z)>>7);vec4 B=texelFetch(uFb,tx,0);vF=vec4(B.x,B.y,texelFetch(uFa,tx,0).x,B.w);}
  if(uMirror>.5)w.y=-w.y;
  gl_Position=uVP*vec4(w,1.);
  if((inside&&!broke)||(uPart==1&&broke)||(uPart==2&&!broke)||max(o.h.x,max(o.h.y,o.h.z))<.15)gl_Position=vec4(2.,2.,2.,1.);
}
