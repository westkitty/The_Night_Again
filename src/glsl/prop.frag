//#include common
//#include light
in vec3 vW,vN,vL;flat in vec2 vK;layout(location=0) out vec4 o;
void main(){
  vec3 n=normalize(vN),V=normalize(vW-uCam),a;float g=0.;int k=int(vK.x+.5);
  if(k>7)a=vec3(.045,.047,.050);
  else{float h=h1(vK.y*3.1);a=h<.28?vec3(.012):h<.46?vec3(.22):h<.62?vec3(.10,.105,.11):h<.70?vec3(.20,.012,.010):h<.78?vec3(.012,.030,.10):h<.9?vec3(.36,.25,.02):vec3(.03,.05,.04);g=.7;
    if(k==1){a=vec3(.006);g=1.;}if(k==2){a=vec3(.008);g=0.;}
    if(uE==1||uE==3||uE==4)a=mix(a,vec3(.07,.062,.053),.65*ss(0.,9.,uT-blk(vW.xz).w)),g*=1.-.8*ss(0.,9.,uT-blk(vW.xz).w);
    if(uE==7){float s=iceAt(vW.xz)*(.45+.55*sat(n.y));a=mix(a,vec3(.42,.49,.56),s);g*=1.-s;}
    if(uE==8){float s=ss(8.,40.,uT);a=mix(a,mix(vec3(.10,.045,.02),vec3(.05,.075,.02),texture(uN2,vW.xz*.4+vW.y*.3).r*sat(n.y+.4)),s);g*=1.-s;}}
  vec3 c=a*around(vW,n);
  if(g>0.){vec3 R=reflect(V,n);float fr=.04+.96*pow(1.-sat(-dot(n,V)),5.);vec3 l=skyc(vec3(R.x,abs(R.y),R.z),2.);l+=vec3(1.,.72,.45)*.5*pow(textureLod(uN2,vec2(atan(R.z,R.x)*.8+vW.x*.02,R.y*1.5),1.).r*1.25,5.)*uGlow.x;c+=l*fr*g*1.6;}
  o=vec4(c,1.);
}
