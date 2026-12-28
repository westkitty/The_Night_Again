// where a car is, which way it points, and whether it is still going. aB=(speed, start, line, axis+dir)
vec3 carAt(vec4 aB,out vec2 dv,out float on,out float dead){
  float ax=step(1.5,abs(aB.w)),dr=sign(aB.w);
  float t0=uC-uT,len=ax<.5?3960.:5900.,s0=mod(aB.y+aB.x*t0,len);
  vec2 a=ax<.5?vec2(aB.z,-2560.+(dr>0.?s0:len-s0)):vec2(-2950.+(dr>0.?s0:len-s0),aB.z);
  vec4 B=blk(a);float stop=uE==9?B.y+2.:B.w,u=min(uT,stop),s=mod(aB.y+aB.x*(t0+u),len);
  if(uE==0){s=mod(aB.y+aB.x*uC,len);stop=1e6;}
  s=dr>0.?s:len-s;vec3 p=ax<.5?vec3(aB.z,0.,-2560.+s):vec3(-2950.+s,0.,aB.z);
  dv=ax<.5?vec2(0.,dr):vec2(dr,0.);on=uT>stop+(uE==9?9.*h1(aB.y):1.5)?0.:1.;dead=max(0.,uT-stop);
  if(p.z>coast(p.x)-14.){on=0.;p.y=-900.;}
  return p;
}
