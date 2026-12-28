// nothing breaks along a ruled line: eat into a loose piece with noise that belongs to the building, not the piece
float tear(vec3 L,vec3 C,vec3 H,vec3 O,float ero,float cut,float sd){
  float a=textureLod(uN3,L/31.+sd*.37,0.).a,b=textureLod(uN3,L/9.7+sd*.13,0.).g,t=(a-.5)*1.7+.5+(b-.5)*.5;
  vec3 e=H-abs(C)+abs(O)*1e3;float m=min(e.x,min(e.y,e.z));
  float k=t+.30*sat(m/3.2)-.15-ero*1.12;
#if MECHS&8192
  if(ero>1.9){ // eaten: everything but the frame goes
    vec3 g=abs(fract(L/vec3(8.6,3.9,8.6)+.5)-.5)*vec3(8.6,3.9,8.6);float col=min(max(g.x,g.z),min(max(g.y*1.6,g.z),max(g.y*1.6,g.x))),f=ero-2.;
    float wall_=t+.42*L.y*.0-.12-f*1.45;return max(wall_,(.62-.25*f+.35*(b-.5)-col)*.5);}
#endif
  if(cut<1e5)k=min(k,(cut*(.45+1.1*a)-L.y)*.09+(b-.5)*.35);
  return k;
}
