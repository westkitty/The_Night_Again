//#include common
layout(location=0) in vec4 i0;layout(location=1) in float iW;uniform mat4 uVP;uniform vec3 uRt;out vec2 vP;out vec3 vI;
void main(){
  float k=float(gl_InstanceID);vec3 r=h3(k+.5);
  ivec2 tx=ivec2(int(i0.z)&127,int(i0.z)>>7);vec4 A=texelFetch(uFa,tx,0),B=texelFetch(uFb,tx,0);
  float b=uT-B.y-r.x*7.,H=i0.w,on=ss(0.,3.,b)*(1.-ss(26.,46.,b));if(uE==8||uE==9||uE==0||h1(k*1.3+.7)>.62)on=0.;
  float fallen=ss(0.,3.,uT-A.x);float hi=min(1.,b*.09);
  vec3 p=vec3(i0.x,H*hi*r.y*mix(1.,.0,fallen)+2.,i0.y);float an=floor(r.z*4.)*1.5708;vec2 e=vec2(cos(an),sin(an));
  p.xz+=(e*.5+vec2(-e.y,e.x)*(r.x-.5))*iW*mix(1.,1.7,fallen);
  float s=(4.+26.*r.y*r.x*r.x+min(H,90.)*.09)*on*(1.+.25*uS);
  vec2 c=vec2(gl_VertexID&1,gl_VertexID>>1);vP=c;vI=vec3(on,k,uC);
  vec3 w=p+uRt*(c.x-.5)*s*1.15+vec3(0.,1.,0.)*(c.y-.12)*s*2.1;w.xz+=vec2(.9,-.4)*c.y*c.y*s*.5;
  gl_Position=on>.01?uVP*vec4(w,1.):vec4(2.,2.,2.,1.);
}
