// what a city is made of once it is not a city: slabs, beams and lumps, lying where the rubble lies.
// a grid that goes with you, whose every stone belongs to its own spot on the ground
//#include common
//#include pose
layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;uniform mat4 uVP;uniform vec2 uGrid;out vec3 vW,vN,vA;
void main(){
  float n=uGrid.x,cs=uGrid.y,k=float(gl_InstanceID);vec2 g=vec2(mod(k,n),floor(k/n))-n*.5+floor(uCam.xz/cs);
  float s0=h2(g+cs*17.);vec3 r=h3(s0*911.+1.),r2=h3(s0*577.+5.);vec2 p=(g+.5+(r.xy-.5)*1.5)*cs;
  float rb=textureLod(uF1,mapuv(p),0.).r,d=distance(vec3(p.x,0.,p.y),uCam),R=n*cs*.5;
  float on=ss(.25,1.8,rb+r2.x*.8-.4)*(1.-ss(R*.8,R,distance(p,uCam.xz)));if(uE==6||uE==0||uE==9)on=0.;if(p.y>coast(p.x)-3.)on=0.;
  vec3 sh=r2.y<.34?vec3(1.5,.16,1.1):r2.y<.62?vec3(1.9,.16,.20):r2.y<.70?vec3(2.6,.05,.05):vec3(.7,.55,.6);
  float sz=cs*(.10+.28*r2.z*r2.z)*on;vec3 q=aP*sh*sz;
  mat3 M=rotAx(r-.5,1.1*(r.z-.5)+.2);float an=r.y*6.283;M=mat3(cos(an),0.,sin(an),0.,1.,0.,-sin(an),0.,cos(an))*M;
  float y=landY(p)+sz*.22;if(uE==2)y=max(y-1.,-50.);
  vec3 w=vec3(p.x,y,p.y)+M*q;vW=w;vN=M*aN;
  vA=r2.y<.62?mix(vec3(.075,.068,.060),vec3(.175,.158,.136),r.x):r2.y<.70?vec3(.050,.030,.020):mix(vec3(.10,.045,.032),vec3(.15,.13,.11),step(.4,r.x));
  if(uE==7)vA=mix(vA,vec3(.42,.49,.56),.75);if(uE==8)vA=mix(vA,mix(vec3(.03,.05,.014),vec3(.09,.10,.032),r.z),ss(16.,46.,uT));if(uE==4||uE==3)vA*=.42;if(uE==2)vA*=.4;
  gl_Position=on>.02?uVP*vec4(w,1.):vec4(2.,2.,2.,1.);
}
