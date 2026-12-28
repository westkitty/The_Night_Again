// the one window, seen from anywhere
//#include common
//#include pose
layout(location=2) in vec4 i0;layout(location=3) in vec4 i1;layout(location=4) in vec4 i2;layout(location=5) in vec4 i3;
uniform mat4 uVP;uniform vec3 uHero,uHeroP;uniform float uPx,uFoc;out vec3 vC;
void main(){Pose o=pose(i0.xy,i0.z,i0.w,i1.xyz,i2.xyz,i2.w);vec3 w=o.p+o.R*(uHeroP-i1.xyz),n=o.R*vec3(0.,0.,1.);
  gl_Position=uVP*vec4(w+n*1.5,1.);float d=max(gl_Position.w,1.);gl_PointSize=uPx*3.;
  vC=vec3(1.,.62,.3)*7.*uHero.z*(1.-ss(0.,.5,o.brk))*sat(dot(n,normalize(uCam-w))*3.)*ss(90.,900.,d)*min(1.,1500./d+.25);}
