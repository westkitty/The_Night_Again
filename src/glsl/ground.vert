//#include common
layout(location=0) in vec2 aG;uniform mat4 uVP;uniform float uWater;
out vec3 vW;out float vD;
void main(){
  vec2 p=aG;float y;vD=0.;
  if(uWater>.5)y=waterH(p);
  else{vD=dropY(p);y=streetY(p);}
  vW=vec3(p.x,y,p.y);gl_Position=uVP*vec4(vW,1.);
}
