// the whole sky as a small picture, made afresh each frame: what windows and water look at.
// the first copy has no cloud in it, for the part of the sky that is drawn properly later
//#include common
//#include clouds
in vec2 vU;layout(location=0) out vec4 o;layout(location=1) out vec4 oc;uniform float uAur;
vec3 aurora(vec3 d){
  vec3 c=vec3(0.);float t=uC*.011,j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));
  for(int i=0;i<56;i++){
    float fi=float(i)+j,h=.75+fi*.0241;vec2 p=d.xz*h/(d.y+.1);
    vec2 q=p*.055+vec2(t*.35,-t*.2);
    q+=(textureLod(uN2,p*.021+t*.3,0.).rg-.5)*.34;
    float a=textureLod(uN2,q,0.).r,l=1.-abs(a-.5)*2.;
    float cur=pow(sat(l),22.)*(.35+1.1*textureLod(uN2,p*.034-t*.5,0.).b);
    float ray=.30+1.35*textureLod(uN2,vec2(p.x*.31+p.y*.17+t*1.7,q.y*1.3),0.).g;
    float k=fi/56.;
    vec3 tint=mix(vec3(.10,1.,.40),mix(vec3(.25,.45,1.),vec3(.95,.16,.42),ss(.35,.95,k)),ss(.12,.6,k));
    c+=tint*cur*ray*ray*exp(-k*2.6)*(1.-exp(-k*22.));
  }
  return c*.098*ss(.0,.16,d.y)*ss(-.35,.5,-d.z*.6+d.y*.5+.25);
}
void main(){
  float an=(vU.x-.5)*6.2831853,y=vU.y*vU.y,r=sqrt(max(0.,1.-y*y));vec3 d=vec3(cos(an)*r,y,sin(an)*r);
  float se=uSun.y,day=uGlow.w,mu=dot(d,uSun.xyz);
  // the dome of light over the city is brightest toward its middle
  float toC=.5+.5*dot(normalize(d.xz+1e-5),normalize(-uCam.xz+1e-3)),far=ss(400.,2600.,length(uCam.xz));toC=mix(1.,.35+1.0*toC*toC,far);
  vec3 c=vec3(.0010,.0015,.0030)*(1.+1.4*exp(-y*7.));
  c+=uGlow.x*(vec3(1.,.58,.34)*.085*exp(-y*7.)*toC+vec3(.60,.46,.46)*.026*exp(-y*1.9)*toC+vec3(.0025,.004,.0095));
  c+=vec3(1.,.30,.06)*uGlow.y*(.30*exp(-y*4.)+.045);
  if(day<1.&&uSun.w>0.)c+=uSunC*uSun.w*(1.-day)*(.09*pow(sat(mu),5.)*.5+.45*pow(sat(mu),160.)+.018)*(1.+2.*exp(-y*6.))*.5;
  if(day>0.){
    vec3 z=mix(vec3(.045,.065,.15),vec3(.115,.27,.62),ss(0.,.45,se)),hz=mix(vec3(1.,.40,.15),vec3(.58,.70,.82),ss(.05,.5,se));
    vec3 s=mix(z,hz,exp(-y*3.6)*(.40+.60*ss(-1.,.9,mu)));
    s+=mix(vec3(1.,.42,.14),vec3(1.,.9,.75),ss(0.,.4,se))*(.45*pow(sat(mu),7.)+1.6*pow(sat(mu),90.));
    c=mix(c,s*.85,day);
  }
  if(uAur>0.)c+=aurora(d)*uAur;
  vec3 kd=uKey.xyz-uCam;float kl=length(kd);
  c+=uKeyC*uKeyS*(.05*pow(sat(dot(d,kd/kl)),3.)+.010)/(1.+kl*kl/(uKey.w*uKey.w)*.05);
  //#hook sky
  o=vec4(c,1.);
  float ds,j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));vec4 k=clouds(uCam,d,SKYSTEPS,j,c*.9,ds);
  oc=vec4(c*k.a+k.rgb,k.a);
}
