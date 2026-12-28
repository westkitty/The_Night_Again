precision highp float;in vec2 vQ;uniform vec4 uFl;layout(location=0) out vec4 o;
void main(){float x=abs(vQ.x);o=vec4((vec3(1.)*exp(-x*x*60.)*26.+vec3(.45,.6,1.)*exp(-x*5.)*2.2)*vQ.y*uFl.w*smoothstep(1.,.7,x),0.);}
