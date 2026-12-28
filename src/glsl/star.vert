//#include common
layout(location=0) in vec4 aS;uniform mat4 uVP;uniform mat3 uStar;uniform float uDark,uPx;out vec3 vC;
void main(){
  vec3 d=transpose(uStar)*aS.xyz;gl_Position=uVP*vec4(uCam+d*20000.,1.);gl_Position.z=gl_Position.w*.99999;
  float m=aS.w,h=h1(float(gl_VertexID));float T=textureLod(uSky,vec2(atan(d.z,d.x)*.1591549+.5,sqrt(max(d.y,0.))),0.).a;
  float tw=1.+.35*sin(uC*(3.+5.*h)+h*40.)*exp(-max(d.y,0.)*3.);
  gl_PointSize=uPx*(1.35+min(1.5,m*.16));
  vC=mix(vec3(1.,.72,.46),vec3(.66,.8,1.),ss(.1,.75,h))*m*tw*T*uDark*ss(0.,.12,d.y)*.055;
  if(d.y<0.)gl_Position=vec4(2.,2.,2.,1.);
}
