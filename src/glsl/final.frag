precision highp float;in vec2 vU;layout(location=0) out vec4 o;uniform sampler2D uTex,uBloom;uniform float uExp,uRew,uTime,uFade,uDark;uniform vec2 uRes;
vec3 aces(vec3 x){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(b*x,0.,1.);}
vec3 get(vec2 u){return textureLod(uTex,u,0.).rgb*.90+textureLod(uBloom,u,0.).rgb*.10;}
void main(){
  vec2 c=vU-.5,px=1./vec2(textureSize(uTex,0));vec3 s;
  if(uRew>.01){s=vec3(0.);float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));
    for(int i=0;i<7;i++){float k=(float(i)+j)/7.;vec2 u=.5+c*(1.-uRew*.05*k*dot(c,c)*4.);s+=vec3(get(u+c*uRew*.004).r,get(u).g,get(u-c*uRew*.004).b);}s/=7.;s*=1.+.1*uRew;}
  else{ // a little of what the lens took away, put back, never past what is there
    s=get(vU);vec3 a=get(vU+vec2(px.x,0.)),b=get(vU-vec2(px.x,0.)),d=get(vU+vec2(0.,px.y)),e=get(vU-vec2(0.,px.y));
    vec3 lo=min(s,min(min(a,b),min(d,e))),hi=max(s,max(max(a,b),max(d,e)));s=clamp(s+(s*4.-a-b-d-e)*.16,lo,hi);}
  s*=uExp;s*=1.-.42*pow(dot(c,c)*1.7,1.5);
  float l=dot(s,vec3(.2126,.7152,.0722));s=mix(s,vec3(.72,.88,1.22)*l,.55*exp(-l*16.)*uDark); // in the dark the eye loses colour, red first
  s=aces(s*1.12);s=pow(s,vec3(1./2.2));
  float g=fract(sin(dot(gl_FragCoord.xy+fract(uTime)*91.,vec2(12.9898,78.233)))*43758.5453)+fract(sin(dot(gl_FragCoord.xy+fract(uTime)*37.,vec2(39.346,11.135)))*24634.6345)-1.;
  s+=g*(.006+.011*(1.-dot(s,vec3(.33))));
  o=vec4(s*uFade,1.);
}
