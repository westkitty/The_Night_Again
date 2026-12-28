//#include common
//#include light
in vec3 vW,vN,vO;in vec4 vK;in float vS;uniform int uSkin;uniform vec4 uTone,uHow;uniform sampler2D uTex;uniform float uMirror;layout(location=0) out vec4 o;
void main(){
  if(uMirror>.5&&vW.y<waterH(vW.xz))discard;
  vec3 n=normalize(vN),V=normalize(vW-uCam);if(dot(n,V)>0.&&uSkin!=0)n=-n;vec3 a=vec3(.05),em=vec3(0.);float gl=0.,rg=.4,wrap=0.;
  if(uSkin==0){
    a=texture(uTex,vK.xy).rgb;
    vec3 w=abs(vN);vec2 s=w.y>w.x&&w.y>w.z?vO.xz:w.x>w.z?vO.zy:vO.xy;float f=texture(uN2,s*vec2(5.5,2.2)).b*.6+texture(uN2,s*vec2(13.,4.)+.3).g*.4,big=texture(uN2,s*1.3).r;
    float ey=0.;for(int i=0;i<2;i++){vec3 c=vec3(i==0?-EYE.x:EYE.x,EYE.yz);vec3 v=(vO-c)/vec3(.036,.030,.05);ey=max(ey,ss(1.12,.98,length(v)));}
    float nose=ss(1.1,.9,length((vO-NOSE)/vec3(.042,.031,.045)));
    if(vS>0.){if(ey>.1||nose>.1)discard;if(f<.30+.42*vS)discard;}
    a*=.62+.62*f+.25*(big-.5);a*=mix(.62,1.12,uHow.w>1.5?vS:.6);
    // the lids come down
    if(ey>0.){float up=(vO.y-EYE.y)/.028,lid=.72-1.85*uHow.x+.25*(abs(vO.x)-EYE.x)/.036;if(uHow.x>.02&&up>lid){a=mix(a,vec3(.030,.020,.016)*(.7+f),ey);}else{gl=.9*ey;rg=.08;}}
    if(nose>0.){a=mix(a,a*.7,nose);gl=.35*nose;rg=.25;}
    n=normalize(n+(f-.5)*.55*normalize(cross(n,vec3(.3,1.,.2))));wrap=.35;
  }else if(uSkin==1){ // their ceramic, ribbed, and what they spin
    float m=vK.z;float r=texture(uN2,vec2(vK.x*.013*uTone.y,vK.y*3.)).r,r2=texture(uN2,vec2(vK.x*.09*uTone.y,vK.y*9.)).g;
    if(m<.5){a=mix(vec3(.018,.017,.024),vec3(.075,.068,.082),r*r)*(.6+.7*r2);gl=.35;rg=.35+.3*r;float seam=ss(.075,.0,abs(fract(vK.y*3.+.08*sin(vK.x*.05*uTone.y))-.5)-.0)*step(.42,texture(uN2,vec2(vK.x*.004*uTone.y+uC*.01,.3)).r);em=mix(vec3(.35,.30,.85),vec3(.25,.95,.80),r)*seam*uTone.x*.55;n=normalize(n+(r2-.5)*.35);}
    else if(m<2.){float p=.55+.45*sin(vK.x*.25*uTone.y-uC*3.);em=mix(vec3(.55,.42,1.),vec3(.35,1.,.86),.5+.5*sin(vK.x*.03*uTone.y+uC*.4))*(.6+1.6*p*p)*uTone.x;}
    else{em=mix(vec3(.55,.45,1.),vec3(.7,1.,.92),r)*(1.+1.5*r2)*uTone.x*1.4;}
  }else{ // hide that has never been dry, or seen
    float m=vK.z,L=vK.x,A=vK.y;vec2 u=vec2(L*.011,A*4.);float r=texture(uN2,u).r,r2=texture(uN2,u*vec2(4.,3.)+.2).g,r3=texture(uN2,u*vec2(11.,8.)).b;
    a=mix(vec3(.012,.017,.022),vec3(.075,.082,.080),r*.6+r2*.4)*(.5+.8*r3);float belly=ss(.1,-.8,n.y);a=mix(a,vec3(.16,.145,.125)*(.6+.6*r2),belly*.55);gl=.55;rg=.18+.35*r2;n=normalize(n+vec3(r2-.5,r3-.5,r-.5)*.65);
    if(m<2.5){float row=abs(fract(A*2.)-.5)*2.,cl=L/9.+floor(A*2.)*3.7;vec2 q_=vec2(fract(cl)-.5+.3*(h1(floor(cl))-.5),(row-.10-.26*h1(floor(cl)+7.)*h1(floor(cl)+3.))*9.);float at=1.,sp=ss(.30+.12*h1(floor(cl)+11.),.05,length(q_))*step(.28,h1(floor(cl)+5.));float run=.45+.55*sin(L*.022+uC*1.7);em=mix(vec3(.10,.55,1.),vec3(.30,1.,.75),r)*at*sp*(.25+run*run)*uTone.x*2.2;}
    else if(m<4.5&&m>3.5){em=mix(vec3(1.,.72,.38),vec3(1.,.90,.66),r)*uTone.y*(3.+2.*r2);a=vec3(.1);gl=0.;}
    else if(m<5.5){a=mix(vec3(.030,.035,.045),vec3(.11,.055,.060),vK.w)*(.5+r2);float ed=ss(.75,1.,vK.w);em=vec3(.12,.60,1.)*uTone.x*(ed*.8+.10*pow(r2,3.))*(.6+.4*sin(uC*1.3+L*.2));gl=.3;wrap=.5;}
    else{a=vec3(.42,.38,.30)*(.6+.5*r2);gl=.4;}
  }
  vec3 c=a*around(vW,n);
  // the whole city, from underneath
  c+=a*vec3(1.,.66,.40)*uGlow.x*(.5-.5*n.y)*(.30+1.2*exp(-max(vW.y,0.)/420.))*.55*exp(-max(length(vW.xz)-1500.,0.)/1400.);
  if(uSun.w>0.){float s=dot(n,uSun.xyz);if(wrap>0.)c+=a*uSunC*uSun.w*wrap*sat(s*.5+.5)*.35;c+=uSunC*uSun.w*.22*pow(sat(1.+dot(n,V)),3.)*sat(.5+.5*dot(V,uSun.xyz))*(uSkin==0?a*3.+.02:vec3(.25));}
  if(gl>0.){vec3 r=reflect(V,n);float F=.03+.6*pow(1.-sat(-dot(n,V)),5.);vec3 q=skyc(vec3(r.x,abs(r.y),r.z),1.+rg*6.)+vec3(1.,.70,.45)*uGlow.x*.05*ss(.25,-.3,r.y);c+=q*F*gl*3.;c+=uSunC*uSun.w*gl*pow(sat(dot(r,uSun.xyz)),mix(180.,14.,rg))*1.6;vec3 k=uKey.xyz-vW;c+=uKeyC*gl*.10*pow(sat(dot(r,normalize(k))),30.)/(1.+dot(k,k)/(uKey.w*uKey.w));}
  o=vec4(c+em,1.);
}
