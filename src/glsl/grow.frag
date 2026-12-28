//#include common
//#include light
in vec3 vW,vN;in vec4 vK;uniform float uMirror;layout(location=0) out vec4 o;
void main(){
  if(uMirror>.5&&vW.y<0.)discard;
  vec3 n=normalize(vN),V=normalize(vW-uCam);if(dot(n,V)>0.)n=-n;vec3 a,em=vec3(0.);
  if(vK.x<.5){float b=texture(uN2,vec2(atan(vN.z,vN.x)*.9,vW.y*.011)+vW.xz*.004).r,b2=texture(uN2,vec2(atan(vN.z,vN.x)*3.1,vW.y*.05)).g;a=mix(vec3(.030,.034,.022),vec3(.105,.095,.062),b*.7+.3*b2)*(.45+.8*b2);float ms=ss(.35,.7,vN.y*.4+b);a=mix(a,vec3(.018,.070,.034)*(.5+b2),ms*.8);n=normalize(n+vec3(b2-.5,0.,b-.5)*.8);}
  else{float q=vK.x-floor(vK.x+.0),x=q>.15?1.:0.;float k=floor(vK.x+.001);float fx=(vK.x-k)/.2;vec2 u=vec2(fract(fx+.0001),0.);
    float nn=texture(uN2,vW.xz*.055+vW.y*.043+vK.w).r*.55+texture(uN2,vW.xz*.17+vW.y*.13).g*.45;if(k<1.5){if(nn<.47)discard;a=mix(vec3(.010,.042,.026),vec3(.060,.165,.075),nn*nn*1.7);}
    else{if(nn<.42)discard;a=vec3(.30,.38,.34);em=mix(vec3(.30,1.,.70),vec3(.95,.80,1.),step(.6,h1(floor(vK.w*10.))))*(.55+.25*sin(uC*.8+vK.w*30.))*pow(vK.z,3.)*1.5;}}
  vec3 c=a*around(vW,n);if(vK.x>.9&&uSun.w>0.)c+=a*uSunC*uSun.w*.8*pow(sat(dot(V,uSun.xyz)),2.);
  o=vec4(c+em,1.);
}
