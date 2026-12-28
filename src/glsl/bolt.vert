//#include common
layout(location=0) in vec4 aA;layout(location=1) in vec4 aB;layout(location=2) in vec4 aC;uniform mat4 uVP;uniform vec2 uRes;uniform float uPx,uFoc;out vec2 vQ;flat out vec4 vC; // two ends of a piece, how strong at each; its colour, and how wide (0: lightning)
void main(){
  vec4 a=uVP*vec4(aA.xyz,1.),b=uVP*vec4(aB.xyz,1.);vec2 d=normalize((b.xy/max(b.w,1.)-a.xy/max(a.w,1.))*uRes+1e-4),n=vec2(-d.y,d.x);
  int v=gl_VertexID;float e=float(v>>1),s=float(v&1)*2.-1.,k=mix(aA.w,aB.w,e);vec4 p=mix(a,b,e);
  float w=uPx*(2.+9.*k),dim=1.;if(aC.w>0.){float t=aC.w*uFoc/max(p.w,1.);w=max(t,1.6*uPx);dim=min(1.,t/w+.12);}
  p.xy+=(n*s+d*(e*2.-1.)*(aC.w>0.?.02:.3))*w/uRes*p.w*2.;
  vQ=vec2(s,k*dim);vC=aC;gl_Position=a.w>1.&&b.w>1.?p:vec4(2.,2.,2.,1.);
}
