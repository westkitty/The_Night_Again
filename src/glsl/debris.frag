//#include common
//#include light
in vec3 vW,vN,vA;layout(location=0) out vec4 o;
void main(){vec3 n=normalize(vN);o=vec4(vA*(.6+.7*textureLod(uN2,vW.xz*.2+vW.y*.1,0.).r)*around(vW,n),1.);}
