//#include common
layout(location=0) in vec2 aG;uniform mat4 uVP;uniform float uWater;
out vec3 vW;out float vD;
void main(){
  vec2 p=aG;float y;vD=0.;
  if(uWater>.5)y=waterH(p);
  else{vD=slabY(p);y=streetY(p);if(uE==7)y+=1.6*ss(4.,50.,uT-length(p-uEp)/110.)*(.3+textureLod(uN2,p*.004,0.).r);}
  vW=vec3(p.x,y,p.y);gl_Position=uVP*vec4(vW,1.);
}
