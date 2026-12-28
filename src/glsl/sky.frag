//#include common
in vec2 vU;layout(location=0) out vec4 o;uniform mat4 uIV;uniform mat3 uStar;uniform float uDark;
float n3(vec3 p){return textureLod(uN3,p,0.).r;}
void main(){
  vec4 h=uIV*vec4(vU*2.-1.,1.,1.);vec3 d=normalize(h.xyz/h.w-uCam);
  float y=max(d.y,0.);vec4 s=textureLod(uSky,vec2(atan(d.z,d.x)*.1591549+.5,sqrt(y)),0.);
  vec3 c=s.rgb;
  if(uDark>.001&&d.y>-.02){
    vec3 e=uStar*d;float b=e.y,l=atan(e.z,e.x); // the band lies on y=0, its heart at l=0
    float core=exp(-l*l*1.1);
    vec3 q=e*1.7+3.;
    float w=n3(q*.35)-.5,f=n3(q*.8)*.5+n3(q*2.1)*.3+n3(q*5.3)*.2,g=n3(q*1.3+.4)*.55+n3(q*3.7+.1)*.3+n3(q*9.)*.15;
    float wd=.105+.10*core,bb=b+w*.13;
    float band=exp(-bb*bb/(wd*wd))*(.35+1.1*core)+.9*exp(-(bb*bb*16.+l*l*5.));
    float dust=ss(.44,.66,g+.33*exp(-pow((bb-.012+w*.09)/.055,2.))*(.55+.6*core)-.04);
    vec3 m=mix(vec3(.62,.74,1.),vec3(1.,.8,.56),sat(core*.95+.1))*band*(.35+1.3*f*f*1.9);
    m*=mix(vec3(1.),vec3(.2,.115,.075),dust*sat(band*2.2));
    m+=vec3(1.,.22,.3)*pow(sat(n3(q*2.9+.7)*1.75-.72),3.)*band*.45; // glowing gas
    float gr=h2(e.xz*900.+e.y*700.);m*=.82+.4*gr;
    c+=(m*.0125+vec3(.0005,.0007,.0011))*uDark*s.a*ss(-.01,.16,d.y);
  }
  if(uGlow.w>0.)c+=uSunC*uSun.w*uGlow.w*smoothstep(.99985,.99993,dot(d,uSun.xyz))*30.*s.a;
  o=vec4(c,1.);
}
