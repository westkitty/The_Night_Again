precision highp float;uniform sampler2D uN2;in vec2 vP;in vec3 vI;layout(location=0) out vec4 o;
void main(){
  vec2 p=vP;float k=fract(vI.y*.377);float t=vI.z*(.32+.15*k);
  float a=texture(uN2,vec2(p.x*.09+k,p.y*.07-t*.35)).r,b=texture(uN2,vec2(p.x*.21-k,p.y*.17-t*.8)).g;
  float x=(p.x-.5)*2.+(a-.5)*1.5*p.y;float w=mix(.8,.12,pow(p.y,.8));
  float f=1.-abs(x)/w;f=f*1.2+(b-.5)*1.6-p.y*.75+.18;f*=smoothstep(0.,.1,p.y)*smoothstep(0.,.12,p.x)*smoothstep(1.,.88,p.x);
  f=clamp(f,0.,1.);o=vec4(vec3(1.,.36*f+.09,.12*f*f)*pow(f,1.6)*11.*vI.x,0.);
}
