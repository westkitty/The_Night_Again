// what is in the air close by: embers, snow, ash, spray, seeds. and what falls out of the sky after the impact
//#include common
uniform mat4 uVP;uniform vec4 uMo;uniform float uPx,uFoc;out vec3 vC;
void main(){
  float k=float(gl_VertexID);vec3 r=h3(k+.5),r2=h3(k*1.3+77.);vec3 c;float sz;vec3 p;
  if(uE==3&&k<3600.){ // thrown out glowing, and down again
    float t=uT-9.-r.x*1.5,an=r.y*6.283,v=60.+190.*r.z*r.z,vy=95.+150.*r2.x;
    float u=max(t,0.);p=vec3(uEp.x+cos(an)*v*u,20.+vy*u-7.*u*u,uEp.y+sin(an)*v*u);
    float dead=p.y<0.||t<0.?0.:1.;c=mix(vec3(1.,.3,.06),vec3(1.,.75,.4),exp(-u*.13))*9.*exp(-u*.045)*dead;sz=.55+.7*r2.y*r2.y;
  }else{
    vec3 B=vec3(520.,300.,520.);vec3 v=vec3(3.,6.,-2.);
    if(uMo.x>1.5)v=vec3(14.,-9.,5.);if(uMo.x>2.5)v=vec3(3.,-2.5,1.);if(uMo.x>3.5)v=vec3(2.,1.1,1.);
    if(uE==4){v=vec3(9.,13.,-5.);}
    p=r*B+v*(.6+.8*r2.x)*uC+3.*sin(vec3(1.1,.7,.9)*uC*(.4+r2.y)+r2*9.);
    p=mod(p-uCam+B*.5,B)-B*.5+uCam;
    float on=step(r2.z,uMo.y);if(p.y<.5)on=0.;float e=1.-ss(.6,1.,length((p-uCam)/B)*2.);
    if(uMo.x<1.5){float ht=textureLod(uF0,mapuv(p.xz),3.).b;c=vec3(1.,.36,.08)*10.*(.4+r2.x)*sat(ht*3.+uMo.z)*(.5+.5*sin(uC*9.*r2.y+k));sz=.13;}
    else{vec4 f=textureLod(uF0,mapuv(p.xz),2.);vec3 li=textureLod(uSky,vec2(.5,.8),7.).rgb*1.6+vec3(1.,.6,.32)*f.a*.05+vec3(1.,.3,.05)*f.b*.6+uSunC*uSun.w*.12;c=li*(uMo.x>2.5&&uMo.x<3.5?.35:1.)*1.5;sz=uMo.x<2.5?.1:.12;}
    c*=on*e;
  }
  gl_Position=uVP*vec4(p,1.);float d=max(gl_Position.w,.5),px=sz*uFoc/d,mn=1.25*uPx;
  gl_PointSize=clamp(px*2.,mn,(uE==3&&k<3600.?4.:7.)*uPx);vC=c*min(1.,pow(px*2./mn,2.)+.03);if(d<(uE==3&&k<3600.?40.:9.)||dot(c,c)<1e-9)gl_Position=vec4(2.,2.,2.,1.);
}
