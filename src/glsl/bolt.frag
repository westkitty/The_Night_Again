precision highp float;in vec2 vQ;flat in vec4 vC;layout(location=0) out vec4 o;
void main(){float x=abs(vQ.x);if(vC.w>0.)o=vec4(vC.rgb*vQ.y*(exp(-x*x*9.)+.35*exp(-x*3.))*smoothstep(1.,.6,x),0.);
  else o=vec4((vec3(1.)*exp(-x*x*60.)*26.+vec3(.45,.6,1.)*exp(-x*5.)*2.2)*vQ.y*vC.r*smoothstep(1.,.7,x),0.);}
