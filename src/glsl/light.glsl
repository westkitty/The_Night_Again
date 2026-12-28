uniform highp sampler2DShadow uSh;uniform mat4 uShM;uniform float uShOn;
float shadow(vec3 w,vec3 n){
  if(uShOn<.5)return 1.;
  vec4 q=uShM*vec4(w+n*3.,1.);vec3 s=q.xyz*.5+.5;
  if(any(lessThan(s.xy,vec2(.002)))||any(greaterThan(s.xy,vec2(.998)))||s.z>1.)return 1.;
  float a=0.;for(int i=0;i<4;i++)a+=texture(uSh,vec3(s.xy+(vec2(i&1,i>>1)-.5)*.0007,s.z-.0012));
  return a*.25;
}
vec3 skyc(vec3 d,float l){d=normalize(d);return textureLod(uSky,vec2(atan(d.z,d.x)*.1591549+.5,sqrt(max(d.y,0.))),l).rgb;}
const vec3 WARM=vec3(1.,.62,.3),HOT=vec3(1.,.32,.06);
vec3 lampC(vec2 p){return mix(vec3(1.,.55,.2),vec3(1.,.86,.68),step(.42,h2(floor(p/vec2(720.,588.))+3.)));}
// light arriving at a rough surface from everything but the lamps
vec3 around(vec3 w,vec3 n){
  vec3 up=skyc(vec3(n.x*.7,.6+n.y*.3,n.z*.7),6.);
  vec3 c=up*(.55+.45*n.y)*1.6;
  vec2 uv=mapuv(w.xz+n.xz*45.);
  vec4 f=textureLod(uF0,uv,2.);
  c+=vec3(1.,.7,.48)*f.a*.05*exp(-max(w.y,0.)/140.)*(1.-.4*n.y);
  c+=HOT*f.b*.9*exp(-max(w.y,0.)/110.);
  float s=sat(dot(n,uSun.xyz));
  if(uSun.w>0.&&s>0.)c+=uSunC*uSun.w*s*shadow(w,n);
  vec3 k=uKey.xyz-w;float kd=dot(k,k);
  c+=uKeyC*sat(dot(n,k)/sqrt(kd)*.8+.2)/(1.+kd/(uKey.w*uKey.w));
  return c;
}
