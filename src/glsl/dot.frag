precision highp float;in vec3 vC;layout(location=0) out vec4 o;
void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;o=vec4(vC*pow(1.-r,2.2)*2.,0.);}
