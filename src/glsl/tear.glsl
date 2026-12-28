// nothing breaks along a ruled line: eat into a loose piece with noise that belongs to the building, not the piece
float tear(vec3 L,vec3 C,vec3 H,vec3 O,float ero,float cut,float sd){
  float a=textureLod(uN3,L/31.+sd*.37,0.).a,b=textureLod(uN3,L/9.7+sd*.13,0.).g,t=(a-.5)*1.7+.5+(b-.5)*.5;
  vec3 e=H-abs(C)+abs(O)*1e3;float m=min(e.x,min(e.y,e.z));
  float k=t+.30*sat(m/3.2)-.15-ero*1.12;
  if(cut<1e5)k=min(k,(cut*(.45+1.1*a)-L.y)*.09+(b-.5)*.35);
  return k;
}
