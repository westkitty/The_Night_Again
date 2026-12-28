// the whole sky as a small picture, made afresh each frame: what windows and water look at
//#include common
in vec2 vU;layout(location=0) out vec4 o;uniform vec4 uCl;uniform float uAur,uFlash;
float fb(vec2 p){return textureLod(uN2,p,0.).r*.55+textureLod(uN2,p*2.7+.3,0.).g*.28+textureLod(uN2,p*7.1+.7,0.).r*.17;}
vec3 aurora(vec3 d){
  vec3 c=vec3(0.);float t=uC*.011;
  for(int i=0;i<56;i++){
    float fi=float(i)+fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));float h=.75+fi*.0241;vec2 p=d.xz*h/(d.y+.1);
    vec2 q=p*.055+vec2(t*.35,-t*.2);
    q+=(textureLod(uN2,p*.021+t*.3,0.).rg-.5)*.34;
    float a=textureLod(uN2,q,0.).r,l=1.-abs(a-.5)*2.;
    float cur=pow(sat(l),22.);
    float ray=.35+1.3*textureLod(uN2,vec2(p.x*.31+p.y*.17+t*1.7,q.y*1.3),0.).g;
    float k=fi/56.;
    vec3 tint=mix(vec3(.12,1.,.42),mix(vec3(.25,.45,1.),vec3(.95,.16,.42),ss(.35,.95,k)),ss(.12,.6,k));
    c+=tint*cur*ray*ray*exp(-k*2.6)*(1.-exp(-k*22.));
  }
  return c*.086*ss(.0,.16,d.y)*ss(-.35,.5,-d.z*.6+d.y*.5+.25);
}
void main(){
  float an=(vU.x-.5)*6.2831853,y=vU.y*vU.y,r=sqrt(max(0.,1.-y*y));vec3 d=vec3(cos(an)*r,y,sin(an)*r);
  vec3 c=vec3(.0011,.0016,.003)*(1.+1.4*exp(-y*7.));
  c+=uGlow.x*(vec3(1.,.62,.38)*.075*exp(-y*7.)+vec3(.55,.5,.62)*.022*exp(-y*1.5)+vec3(.004,.006,.013));
  c+=vec3(1.,.32,.06)*uGlow.y*(.28*exp(-y*4.5)+.03);
  float se=uSun.y,day=uGlow.w;
  if(day>0.){
    float mu=dot(d,uSun.xyz);
    vec3 z=mix(vec3(.05,.07,.16),vec3(.16,.34,.72),ss(0.,.45,se)),hz=mix(vec3(1.,.42,.16),vec3(.66,.76,.86),ss(.05,.5,se));
    vec3 s=mix(z,hz,exp(-y*3.6)*(.45+.55*ss(-1.,.9,mu)));
    s+=mix(vec3(1.,.45,.16),vec3(1.,.9,.75),ss(0.,.4,se))*(.5*pow(sat(mu),7.)+1.6*pow(sat(mu),90.));
    c=mix(c,s*.85,day);
  }
  if(uAur>0.)c+=aurora(d)*uAur;
  vec3 kd=uKey.xyz-uCam;float kl=length(kd);
  c+=uKeyC*(.05*pow(sat(dot(d,kd/kl)),3.)+.012)/(1.+kl*kl/(uKey.w*uKey.w)*.05);
  // cloud
  float T=1.;
  if(uCl.x>0.){
    vec2 p=d.xz/(y+.07)*uCl.z;
    if(uE==5&&uTor.y>=0.){ // the cloud turns about the funnel
      vec2 f=normalize(vec2(uTor.x,uTor.z)-uCam.xz+.01)*min(length(uTor.xz-uCam.xz),9000.)*4e-4*uCl.z/.35;
      vec2 e=p-f;float l=length(e),w=uCl.w*1.3*exp(-l*.9);p=f+mat2(cos(w),-sin(w),sin(w),cos(w))*e;}
    p=p*.12+vec2(uC*.0011,uC*.0004);
    float q=fb(p),e=fb(p+vec2(.012,.02));
    float dn=ss(1.-uCl.x-.22,1.-uCl.x+.24,q)*ss(0.,.05,y+.03);
    vec3 lit=vec3(1.,.72,.54)*uGlow.x*(.03+.075*exp(-y*3.))*(.5+1.3*q)+vec3(1.,.32,.06)*uGlow.y*.55*(.3+q*q*2.)+vec3(.004,.005,.007);
    lit+=mix(vec3(.9,.5,.3),vec3(.8,.84,.9),ss(0.,.4,se))*day*(.25+.9*sat(q-e+.35))*.8;
    lit+=vec3(.6,.7,1.)*uFlash*(.15+2.5*pow(textureLod(uN2,p*.6+floor(uC*3.)*.13,0.).r,5.));
    lit+=uKeyC*.05*(.4+q)/(1.+kl*kl/(uKey.w*uKey.w)*.04);
    lit*=uCl.y;
    c=mix(c,lit,dn);T=1.-dn;
  }
  o=vec4(c,T);
}
