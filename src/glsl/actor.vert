// whatever walks. each point follows up to four bones; a coat is the same body again and again, a little further out
//#include common
layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 aU;layout(location=3) in vec4 aJ;layout(location=4) in vec4 aW;
uniform mat4 uVP;uniform vec4 uB[120];uniform int uSkin;uniform vec4 uHow;uniform float uMirror;
out vec3 vW,vN,vO;out vec4 vK;out float vS;
void main(){
  vec3 q=aP,m=aN;float sh=uHow.w>1.5?float(gl_InstanceID)/(uHow.w-1.):0.;
  if(uSkin==0){ // the ears have no bones of their own: they swing from where they are set
    float s=sign(q.x),e=ss(.125,.180,abs(q.x))*ss(.46,.54,q.y)*ss(-.10,-.17,q.z)*ss(-.375,-.33,q.z);float an=(s<0.?uHow.y:uHow.z)*e;
    vec3 pv=vec3(s*.125,.80,-.26);vec3 v=q-pv;float c=cos(an*s),n_=sin(an*s);q=pv+vec3(v.x*c-v.y*n_,v.x*n_+v.y*c,v.z);m=vec3(m.x*c-m.y*n_,m.x*n_+m.y*c,m.z);
    float len=.012+.012*ss(.35,.25,q.y)*step(-.1,q.z)+.016*ss(.30,.45,q.z)+.018*ss(.05,.0,abs(q.x))*ss(-.24,-.18,q.z)*ss(.62,.45,q.y)*step(q.z,-.12);len*=1.-.8*ss(-.36,-.41,q.z)*step(.50,q.y);len*=ss(.0,.10,q.y)*.8+.2;
    q+=normalize(m)*len*sh;q.y-=len*sh*sh*.55;q.z+=len*sh*sh*.35;}
  vec4 X=vec4(0.),Y=vec4(0.),Z=vec4(0.);for(int i=0;i<4;i++){float w=aW[i];if(uSkin!=0&&i>1)w=0.;if(w<=0.)continue;int b=int(aJ[i]+.5)*3;X+=uB[b]*w;Y+=uB[b+1]*w;Z+=uB[b+2]*w;}
  vec4 h=vec4(q,1.);vW=vec3(dot(X,h),dot(Y,h),dot(Z,h));vN=normalize(vec3(dot(X.xyz,m),dot(Y.xyz,m),dot(Z.xyz,m)));vO=aP;vK=aU;vS=sh;
  vec3 w=vW;if(uMirror>.5)w.y=-w.y;gl_Position=uVP*vec4(w,1.);
}
