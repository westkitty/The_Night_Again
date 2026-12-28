//#include common
in vec2 vU;layout(location=0) out vec4 o;uniform sampler2D uCol,uDepth,uVol;uniform vec2 uVR,uNF;uniform mat4 uIV;
uniform vec4 uMet,uMetA;
float ld(float z){return uNF.x*uNF.y/(uNF.y-z*(uNF.y-uNF.x));}
void main(){
  vec3 c=textureLod(uCol,vU,0.).rgb;float z=textureLod(uDepth,vU,0.).r,l=ld(z);
  vec4 h=uIV*vec4(vU*2.-1.,1.,1.);vec3 D=normalize(h.xyz/h.w-uCam);
  if(z<.99999){float f=1.-exp(-pow(l/(uGlow.w>.3?9000.:15000.),1.5));vec3 s=textureLod(uSky,vec2(atan(D.z,D.x)*.1591549+.5,.1),2.).rgb;c=mix(c,s,f);}
  // borrow only from neighbours at a like distance
  vec4 a=vec4(0.);float w=0.;
  for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){
    vec2 g=floor(vU*uVR-.5)+vec2(x,y)+.5,q=g/uVR;float d=ld(textureLod(uDepth,q,0.).r);
    vec2 r=(g-vU*uVR)/1.5;float k=exp(-dot(r,r))/(.03+abs(d-l)/max(l,1.));a+=textureLod(uVol,q,0.)*k;w+=k;}
  a/=w;c=c*a.a+a.rgb;
  if(uMet.w>0.){ // the second sun, and what it drags behind it
    vec3 A=uMet.xyz-uCam,B=uMetA.xyz-uCam;float lm=length(A);
    float vis=1.;vec4 o4=vec4(0.);
    float dl=z<.99999?l:1e6;
    float m=acos(clamp(dot(D,A/lm),-1.,1.))*lm;
    c+=vec3(1.,.82,.6)*uMet.w*(step(lm*.8,dl)*(90.*exp(-m*m/2600.)+4.*exp(-m/110.))+.20*exp(-m/800.));
    vec3 n=normalize(cross(A,B));float off=abs(dot(D,n));vec3 u=normalize(A),v=normalize(cross(n,u));
    float an=atan(dot(D,v),dot(D,u)),am=atan(dot(B,v),dot(B,u));float s=an/am;
    if(s>0.&&s<1.&&dl>lm*.8)c+=mix(vec3(1.,.7,.4),vec3(.8,.3,.12),s)*uMet.w*2.4*pow(1.-s,1.6)*exp(-pow(off/(.0016+.016*s),2.))*(.55+.9*textureLod(uN2,vec2(s*2.1-uT*.35,off*22.+.3),0.).g);
  }
  o=vec4(c,1.);
}
