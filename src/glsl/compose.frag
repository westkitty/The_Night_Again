//#include common
in vec2 vU;layout(location=0) out vec4 o;uniform sampler2D uCol,uDepth,uVol;uniform vec2 uVR,uNF;uniform mat4 uIV,uVP;
float ld(float z){return uNF.x*uNF.y/(uNF.y-z*(uNF.y-uNF.x));}
void main(){
  vec2 u=vU;
  //#hook bend
  vec3 c=textureLod(uCol,u,0.).rgb;float z=textureLod(uDepth,u,0.).r,l=ld(z);
  vec4 h=uIV*vec4(vU*2.-1.,1.,1.);vec3 D=normalize(h.xyz/h.w-uCam);
  if(z<.99999){float f=1.-exp(-pow(l/(uGlow.w>.3?9000.:15000.),1.5));vec3 s=textureLod(uSky,vec2(atan(D.z,D.x)*.1591549+.5,.1),2.).rgb;c=mix(c,s,f);}
  // borrow only from neighbours at a like distance
  vec4 a=vec4(0.);float w=0.;
  for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){
    vec2 g=floor(u*uVR-.5)+vec2(x,y)+.5,q=g/uVR;float d=ld(textureLod(uDepth,q,0.).r);
    vec2 r=(g-u*uVR)/1.5;float k=exp(-dot(r,r))/(.03+abs(d-l)/max(l,1.));a+=textureLod(uVol,q,0.)*k;w+=k;}
  a/=w;c=c*a.a+a.rgb;
  //#hook lens
  o=vec4(c,1.);
}
