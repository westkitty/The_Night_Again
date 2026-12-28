//#include common
//#include tear
in vec3 vL,vN,vW,vV,vC;flat in vec3 vO,vH;flat in vec4 vI,vJ;flat in vec4 vF;flat in vec2 vB;flat in vec2 vK;layout(location=0) out vec4 o;
void main(){if(tear(vL,vC,vH,vO,vK.x,vK.y,vI.x*.7+vJ.z*step(1e5,vK.y))<0.)discard;o=vec4(1.);}
