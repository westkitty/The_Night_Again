//#include common
layout(location=0) in vec4 aA;layout(location=1) in vec4 aB;uniform mat4 uVP;uniform vec2 uRes;uniform float uPx;out vec2 vQ; // two ends of a piece, and how strong at each
void main(){
  vec4 a=uVP*vec4(aA.xyz,1.),b=uVP*vec4(aB.xyz,1.);vec2 d=normalize((b.xy/max(b.w,1.)-a.xy/max(a.w,1.))*uRes+1e-4),n=vec2(-d.y,d.x);
  int v=gl_VertexID;float e=float(v>>1),s=float(v&1)*2.-1.,k=mix(aA.w,aB.w,e);vec4 p=mix(a,b,e);p.xy+=(n*s+d*(e*2.-1.)*.3)*uPx*(2.+9.*k)/uRes*p.w*2.;
  vQ=vec2(s,k);gl_Position=a.w>1.&&b.w>1.?p:vec4(2.,2.,2.,1.);
}
