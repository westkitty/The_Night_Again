//#include common
in vec2 vU;layout(location=0) out vec4 o;uniform mat4 uIV;uniform mat3 uStar;uniform float uDark,uDisc;uniform sampler2D uSkyC;
void main(){
  vec4 h=uIV*vec4(vU*2.-1.,1.,1.);vec3 d=normalize(h.xyz/h.w-uCam);
  float y=max(d.y,0.);vec2 u=vec2(atan(d.z,d.x)*.1591549+.5,sqrt(y));vec3 c=textureLod(uSkyC,u,0.).rgb;
  if(uDark>.001&&d.y>-.02){
    vec3 e=uStar*d;float b=e.y,l=atan(e.z,e.x); // the band lies on y=0, its heart at l=0
    float core=exp(-l*l*1.1);
    vec3 q=e*1.7+3.;
    float w=ns(q*.35)-.5,f=ns(q*.8)*.5+ns(q*2.1)*.3+ns(q*5.3)*.2,g=ns(q*1.3+.4)*.50+ns(q*3.7+.1)*.28+ns(q*9.)*.14+ns(q*19.)*.08;
    float wd=.105+.10*core,bb=b+w*.13;
    float band=exp(-bb*bb/(wd*wd))*(.35+1.1*core)+.9*exp(-(bb*bb*16.+l*l*5.));
    float dust=ss(.44,.66,g+.33*exp(-pow((bb-.012+w*.09)/.055,2.))*(.55+.6*core)-.04);
    vec3 m=mix(vec3(.62,.74,1.),vec3(1.,.8,.56),sat(core*.95+.1))*band*(.30+1.5*f*f*1.9);
    m*=mix(vec3(1.),vec3(.16,.09,.06),dust*sat(band*2.2));m*=MILKY;
    m+=vec3(1.,.22,.3)*pow(sat(ns(q*2.9+.7)*1.75-.72),3.)*band*.45; // glowing gas
    float gr=h2(e.xz*900.+e.y*700.);m*=.80+.4*gr;
    c+=(m*.0125+vec3(.0005,.0007,.0011))*uDark*ss(-.01,.16,d.y);
  }
  float a=dot(d,uSun.xyz);
  if(uGlow.w>0.)c+=uSunC*uSun.w*uGlow.w*smoothstep(.99985,.99993,a)*30.;
  else if(uSun.w>0.&&uGlow.w<=0.&&uDisc>.5&&a>.9996){ // the moon, a few days off full
    vec3 r=normalize(cross(uSun.xyz,vec3(0.,1.,0.))),v=cross(r,uSun.xyz);vec2 p=vec2(dot(d,r),dot(d,v))/.0115;float q=dot(p,p);
    if(q<1.){vec3 N=vec3(p,sqrt(1.-q));float li=ss(-.05,.35,dot(N,normalize(vec3(-.55,.25,.80)))),mr=ns(vec3(p*.21+.2,.3))*.65+ns(vec3(p*.63+.7,.6))*.35;c=mix(c,vec3(1.,.96,.88)*(.42+.75*ss(.30,.62,mr))*li*uSun.w*22.,ss(1.,.93,q));}}
  o=vec4(c,1.);
}
