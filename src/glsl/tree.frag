//#include common
//#include light
in vec3 vW,vN;in vec3 vP;layout(location=0) out vec4 o;
void main(){
  vec3 a=vec3(.05,.04,.03);
  if(vP.z>=0.){vec2 u=vP.xy;float n=texture(uN2,u*.13+vP.z*.171).r*.55+texture(uN2,u*.42+vP.z*.31).g*.45;
    if(n<.30+.36*dot(u,u))discard;a=mix(vec3(.028,.055,.014),vec3(.12,.15,.035),n*n*1.6)*(.8+.5*h1(floor(vP.z/8.)));
    if(uE==7)a=mix(a,vec3(.6,.7,.8),.7*ss(2.,14.,uT-length(vW.xz-uEp)/110.));}
  vec3 n=normalize(vN);vec3 c=a*around(vW,n);
  if(uSun.w>0.)c+=a*uSunC*uSun.w*.5*pow(sat(dot(normalize(vW-uCam),uSun.xyz)),3.);
  c+=a*lampC(vW.xz)*.6*exp(-vW.y/8.)*power(blk(vW.xz).y,2.);
  o=vec4(c,1.);
}
