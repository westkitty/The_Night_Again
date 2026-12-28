precision highp float;in vec4 vA;in vec4 vB;in vec4 vR;layout(location=0) out vec4 a;layout(location=1) out vec4 b;
void main(){
  float r=length(gl_PointCoord*2.-1.);if(r>1.)discard;float m=r*(vR.z+22.);float e=1.-r*r;
  float g=exp(-m*m/(vR.x*vR.x))*e,h=exp(-m*m/2100.)*e,k=exp(-m*m/(vR.y*vR.y))*e,q=exp(-m*m/(vR.w*vR.w*2.));
  a=vec4(vA.xy*g,vA.z*h,vA.w*h);b=vec4(vB.xy*k,vB.z*q,vB.w*q);
}
