uniform highp sampler2DShadow uSh;uniform mat4 uShM;uniform float uShOn;
float shadow(vec3 w,vec3 n){
  if(uShOn<.5)return 1.;
  vec4 q=uShM*vec4(w+n*2.6,1.);vec3 s=q.xyz*.5+.5;
  vec2 e=smoothstep(vec2(0.),vec2(.05),s.xy)*smoothstep(vec2(1.),vec2(.95),s.xy);float k=e.x*e.y;if(k<=0.||s.z>1.)return 1.;
  float r=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283,a=0.;vec2 d=vec2(cos(r),sin(r));
  for(int i=0;i<5;i++){a+=texture(uSh,vec3(s.xy+d*(.00025+.00022*float(i)),s.z-.0011));d=mat2(-.737,.675,-.675,-.737)*d;}
  return mix(1.,a*.2,k);
}
vec3 skyc(vec3 d,float l){d=normalize(d);return textureLod(uSky,vec2(atan(d.z,d.x)*.1591549+.5,sqrt(max(d.y,0.))),l).rgb;}
const vec3 WARM=vec3(1.,.62,.3),HOT=vec3(1.,.32,.06);
vec3 lampC(vec2 p){return mix(vec3(1.,.55,.2),vec3(1.,.86,.68),step(.42,h2(floor(p/vec2(720.,588.))+3.)));}
// how much sky the street can see: the walls round it, as tall as they still are
float canyon(vec3 w){w.y-=hill(w.xz);vec4 f=textureLod(uF1,mapuv(w.xz),0.);float H=f.b/max(f.a,.05)*100.,o=sat(f.a*1.1);return 1.-.78*o*(1.-ss(0.,1.,(w.y+6.)/max(H*.95,12.)));}
// the nearest lamps on both streets, falling on whatever faces them
vec3 lamps(vec3 w,vec3 n){
  w.y-=hill(w.xz);
  if(w.y>46.||w.z>coast(w.x)-6.||w.z<-2604.||abs(w.x)>2960.)return vec3(0.);
  vec2 k=floor(w.xz/PITCH+.5),q=w.xz-k*PITCH;float wx=hw(k.x),wz=hz(k.y);
  vec3 a=vec3((q.x<0.?-1.:1.)*(wx-2.)-q.x,7.8-w.y,(floor(w.z/42.)+.5)*42.-w.z),b=vec3((floor(w.x/40.)+.5)*40.-w.x,7.8-w.y,(q.y<0.?-1.:1.)*(wz-2.)-q.y);
  float ga=dot(a,a),gb=dot(b,b);vec4 B=blk(w.xz);float bp=power(B.y,h2(floor(w.xz/PITCH)))*(uT>B.x+1.?0.:1.);if(waterH(w.xz)>baseY(w.xz)+4.)bp=0.;
  
  return lampC(w.xz)*3.0*bp*(sat(dot(n,a)/sqrt(ga)*.88+.12)/pow(1.+max(ga-30.,0.)/64.,1.75)+sat(dot(n,b)/sqrt(gb)*.88+.12)/pow(1.+max(gb-30.,0.)/56.,1.75));
}
vec3 bulb0(float h){return h<.6?vec3(1.,.60,.30):h<.85?vec3(1.,.80,.56):vec3(.80,.90,1.);}
// light arriving at a rough surface
vec3 around(vec3 w,vec3 n){
  float ao=canyon(w),wy=max(w.y-hill(w.xz),0.);
  vec3 up=skyc(vec3(n.x*.7,.55+n.y*.35,n.z*.7),6.);
  vec3 c=up*(.55+.45*n.y)*1.7*ao;
  vec2 uv=mapuv(w.xz+n.xz*45.);
  vec4 f=textureLod(uF0,uv,2.);
  c+=vec3(1.,.70,.46)*min(f.a,3.)*.045*exp(-wy/95.)*(1.-.4*n.y)*(.35+.65*ao);
  c+=HOT*min(f.b,2.)*.55*exp(-wy/75.);
  float s=sat(dot(n,uSun.xyz));
  if(uSun.w>0.&&s>0.)c+=uSunC*uSun.w*s*shadow(w,n);
  vec3 k=uKey.xyz-w;float kd=dot(k,k);
  c+=uKeyC*sat(dot(n,k)/sqrt(kd)*.8+.2)/(1.+kd/(uKey.w*uKey.w));
  if(uFl.w>.002){vec3 z=uFl.xyz-w;float l=length(z);c+=vec3(.62,.72,1.)*uFl.w*.55*sat(dot(n,z)/l*.7+.3)*exp(-l/2300.);}
  return c+lamps(w,n);
}
