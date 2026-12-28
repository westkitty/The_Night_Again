//#include common
layout(location=0) in vec3 aQ;layout(location=1) in vec4 i0;uniform mat4 uVP;uniform float uMirror;out vec3 vW,vN;out vec3 vP; // aQ: corner, which leaf-card
void main(){
  float k=float(gl_InstanceID),h=i0.w;vec3 r=h3(k+.5);vec2 b=i0.xy;float g;
  vec4 B=blk(b);
  if(i0.z<.5){g=1.;if(uE==8)g=1.+.5*ss(5.,50.,uT);else if(uE>0&&uE!=7&&uE!=9)g=1.-ss(0.,1.,uT-B.x);}
  else g=uE==8?ss(6.+34.*r.x,30.+34.*r.x,uT):0.;
  h*=g;float c=aQ.z;vec3 q=h3(k*7.+c);float y=baseY(b);
  vec3 ctr=vec3((q.x-.5)*.42,.42+.13*c,(q.z-.5)*.42)*h;
  float an=q.y*3.14+c*1.1,s=h*(.5-.045*c);
  if(c>4.5){ctr=vec3(0.,.22*h,0.);s=h*.23;an=atan(uCam.x-b.x,uCam.z-b.y);}
  vec3 rt=vec3(cos(an),0.,-sin(an)),up=normalize(vec3(q.x-.5,1.6,q.z-.5));
  vec3 l=ctr+(rt*aQ.x*(c>4.5?.09:1.)+up*aQ.y)*s;l.x+=.02*l.y*sin(uC*1.2+k);
  vec3 w=vec3(b.x,y,b.y)+l;vW=w;vN=normalize(l-vec3(0.,.4*h,0.)+vec3(0.,.12*h,0.));vP=vec3(aQ.xy,c+k*8.);if(c>4.5)vP.z=-1.;
  if(uMirror>.5)w.y=-w.y;
  gl_Position=g>.02?uVP*vec4(w,1.):vec4(2.,2.,2.,1.);
}
