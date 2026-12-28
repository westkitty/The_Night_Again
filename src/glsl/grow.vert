// things that grow: each point knows where it is headed, and when it was born
//#include common
layout(location=0) in vec4 aC;layout(location=1) in vec4 aO;layout(location=2) in vec3 aN;uniform mat4 uVP;uniform float uMirror;out vec3 vW,vN;out vec4 vK;
void main(){
  float a=uT-uOff*0.-aC.w,k=aO.w;float g=k<.5?ss(-.5,1.,a)*(.10+.90*(1.-exp(-max(a,0.)/8.))):ss(0.,k<1.7?5.:7.,a);
  vec3 c=aC.xyz;vec3 w=c+aO.xyz*g;if(k>.9)w+=vec3(.35,.1,.25)*sin(uC*vec3(1.1,.9,1.3)+c.x*.1)*min(length(aO.xyz),6.)*.12;
  if(k>.9)g*=ss(45.,95.,length(w-uCam));if(k>.9&&g<.005)w=c;
  vW=w;vN=aN;vK=vec4(k,a,g,c.x*.013+c.z*.017);if(uMirror>.5)w.y=-w.y;
  gl_Position=g>.005?uVP*vec4(w,1.):vec4(2.,2.,2.,1.);
}
