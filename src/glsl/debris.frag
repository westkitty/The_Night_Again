//#include common
//#include light
in vec3 vW,vN,vA;layout(location=0) out vec4 o;
void main(){vec3 n=normalize(vN);float t=texture(uN2,vW.xz*.2+vW.y*.17).r,g=texture(uN2,vW.xz*.9+vW.y*.7).g;n=normalize(n+(vec3(t,g,t*g*2.)-.5)*.35);o=vec4(vA*(.35+.7*t+.5*g)*around(vW,n)*(.72+.28*n.y),1.);}
