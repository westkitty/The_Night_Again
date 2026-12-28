//#include common
//#include light
in vec3 vW;in float vD;uniform sampler2D uMir;uniform vec2 uRes;
layout(location=0) out vec4 o;
void main(){
  vec2 p=vW.xz;
  float gy=baseY(p)+slabY(p)+max(craterY(p),0.);
  float depth=vW.y-gy;if(depth<0.||(uE!=2&&p.y<coast(p.x)-8.))discard;
  vec3 V=normalize(vW-uCam);float dist=length(vW-uCam);
  float t=uC;vec2 fl=vec2(0.);float s=1e5,storm=0.;
  if(uE==2){s=p.y-zfront(p.x);storm=ss(-160.,30.,s)*mix(1.,.35,ss(50.,70.,uT));fl=vec2(0.,uT*mix(0.,42.,ss(-60.,60.,s)));}
  if(uE==5)storm=.5*exp(-length(p-uTor.xz)/600.);
  vec2 q=p+fl;
  vec2 g=(texture(uN2,q*.0071+vec2(t*.006,t*.004)).rg-.5)*.7+(texture(uN2,q*.031-vec2(t*.011,-t*.014)).gr-.5)*.8+(texture(uN2,q*.13+vec2(-t*.03,t*.027)).rg-.5)*.5*exp(-dist/700.);
  vec3 gn=normalize(cross(dFdy(vW),dFdx(vW)));if(gn.y<0.)gn=-gn;
  float fr0=1./(1.+dist*.0011);
  vec3 n=normalize(gn+vec3(g.x,0.,g.y)*(.07+.34*storm)*(.35+.65*fr0));
  vec3 R=reflect(V,n);R.y=abs(R.y);
  float fr=.02+.98*pow(1.-sat(-dot(n,V)),5.);
  float ice=uE==7?ss(1.,16.,uT-length(p-uEp)/110.):0.;
  vec2 uv=gl_FragCoord.xy/uRes+n.xz*vec2(.16,.3);
  vec4 m=vec4(0.);float mw=0.;for(int i=0;i<9;i++){float k=float(i)/8.,a=exp(-k*1.9);vec4 q4=textureLod(uMir,uv+vec2(g.x*.012*k,(k*.30-.015)*(.35+.65*fr0)),.8+1.6*k);m+=q4*a;mw+=a;}m/=mw;m.rgb*=1.9;float ok=uE==2?1.-ss(4.,12.,abs(vW.y+3.)):1.;
  vec3 rf=mix(skyc(R,1.),m.rgb,min(m.a,1.)*ok);
  vec3 body=mix(vec3(.006,.014,.017),vec3(.12,.105,.08),storm);
  vec3 c=body*around(vW,vec3(0.,1.,0.))*1.6;
  // thin water in the face of the wave lets light through
  if(uE==2)c+=vec3(.02,.05,.045)*around(vW,normalize(vec3(V.x,.4,V.z)))*ss(-60.,-5.,s)*(1.-ss(20.,120.,s))*2.;
  c=mix(c,rf,fr*(1.-.6*ice));
  if(uE==2){float face=ss(-60.,-10.,s)*(1.-ss(20.,90.,s));c+=vec3(1.,.76,.56)*(.02+.34*uGlow.x)*face*.55*pow(texture(uN2,vec2(p.x*.006+vW.y*.002,vW.y*.009+uT*.1)).r*1.7,2.);}
  float fn=texture(uN2,q*.021).r*.55+texture(uN2,q*.083+t*.01).g*.45;
  float foam=0.;
  if(uE==2){foam=ss(-75.,-8.,s)*(1.-ss(5.,150.,s));float st=texture(uN2,vec2(p.x*.011+vW.y*.0035,vW.y*.013+uT*.16)).g*.6+texture(uN2,vec2(p.x*.043-vW.y*.006,vW.y*.031+uT*.31)).r*.4;float cr=ss(-6.,28.,s)*(1.-ss(40.,170.,s)),ft=ss(-75.,-48.,s)*(1.-ss(-48.,-25.,s));foam=max(ss(.52,.66,st)*foam*.85,max(cr*ss(.36,.6,fn),ft*ss(.3,.55,fn)))+storm*.6*pow(1.-abs(texture(uN2,q*.0046+g*.05).g*2.-1.),5.)*ss(.35,.6,fn)*ss(30.,90.,s);
    foam+=.8*ss(.5,.7,fn)*(1.-ss(.5,5.,depth))*step(-2.,gy);}
  else foam=.5*ss(.58,.75,fn)*(1.-ss(0.,1.2,depth));
  if(uE==5)foam+=ss(300.,60.,length(p-uTor.xz))*uTor.y*0.+storm*ss(.5,.7,fn);
  foam=sat(foam);
  vec3 fl2=around(vW,n)*1.2;if(uE==2)fl2+=vec3(1.,.8,.62)*.34*uGlow.x*exp(-abs(s)/300.);c=mix(c,vec3(.62,.64,.62)*fl2,foam*.85);
  if(ice>0.){vec3 al=mix(vec3(.2,.3,.36),vec3(.7,.78,.86),ss(.35,.65,texture(uN2,p*.006).r));float cr=1.-smoothstep(.0,.012+dist*4e-6,abs(texture(uN2,p*.004+.3).g-.5));c=mix(c,al*around(vW,n)*(1.-.7*cr),ice*.8);}
  if(uSun.w>0.)c+=uSunC*uSun.w*pow(sat(dot(R,uSun.xyz)),500.)*9.*(1.-ice);
  o=vec4(c,1.);
}
