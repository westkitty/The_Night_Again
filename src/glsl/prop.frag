//#include common
//#include light
in vec3 vW,vN,vL;flat in vec2 vK;layout(location=0) out vec4 o;
void main(){
  vec3 n=normalize(vN),V=normalize(vW-uCam),a;float g=0.;int k=int(vK.x+.5);
  if(k>7)a=vec3(.045,.047,.050);
  else{float h=h1(vK.y*3.1);a=h<.28?vec3(.012):h<.46?vec3(.22):h<.62?vec3(.10,.105,.11):h<.70?vec3(.20,.012,.010):h<.78?vec3(.012,.030,.10):h<.9?vec3(.36,.25,.02):vec3(.03,.05,.04);g=.7;
    if(k==1){a=vec3(.006);g=1.;}if(k==2){a=vec3(.008);g=0.;}
    if(CARDUST>0)a=mix(a,vec3(.07,.062,.053),.65*ss(0.,9.,uT-blk(vW.xz).w)),g*=1.-.8*ss(0.,9.,uT-blk(vW.xz).w);
    //#hook carskin
  }
  vec3 c=a*around(vW,n);
  if(g>0.){vec3 R=reflect(V,n);float fr=.04+.96*pow(1.-sat(-dot(n,V)),5.);vec3 l=skyc(vec3(R.x,abs(R.y),R.z),2.);l+=vec3(1.,.72,.45)*.5*pow(textureLod(uN2,vec2(atan(R.z,R.x)*.8+vW.x*.02,R.y*1.5),1.).r*1.25,5.)*uGlow.x;c+=l*fr*g*1.6;}
  o=vec4(c,1.);
}
