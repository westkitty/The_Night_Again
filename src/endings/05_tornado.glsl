//@common
#define TOR XX(0)
vec2 torPath(float t){t-=uT-TT;return vec2(TOR.w+1250.*sin(t*.105+EP.x*.001),2350.-72.*t);}
//@cloud
if(TOR.y>0.){ // the storm turns about its funnel, and hangs lowest over it
vec2 e=q-TOR.xz;float l=length(e);near=TOR.y*exp(-l*l/1.1e6);b-=520.*near;
float w=(TT*.05+1.4*TOR.y)*exp(-l/2100.);q=TOR.xz+mat2(cos(w),sin(w),-sin(w),cos(w))*e;}
//@flow
storm=max(storm,.7*exp(-length(p-TOR.xz)/600.)*TOR.y);
//@debris
if(k-floor(k/3.)*3.<.5){own=true; // riding the funnel
float a=TT-2.-r.x*20.,h=fract(r.y+a*.035)*900.,rd=(150.+h*.42+260.*r2.y*r2.y)*(.7+.3*uS),an=r.z*6.28+TT*(150./rd);
p=vec3(TOR.x+cos(an)*rd,h,TOR.z+sin(an)*rd);ok=a>0.&&TOR.z<1350.&&TOR.y>.2;s*=.8;R=rotAx(r-.5,TT*3.*r2.z);}
//@car
if(dead>0.&&distance(p.xz,TOR.xz)<420.){own=true;float t=dead;p.y+=5.*t*t*.5;p.xz+=vec2(sin(t*1.3+r*6.),cos(t*1.3+r*6.))*t*9.;R=rotAx(a,t*2.);if(t>9.)ok=false;}
//@air
if(TOR.y>0.){
float hh=sat(y/1150.);vec2 c=TOR.xz+vec2(sin(y*.004+TT*.7),cos(y*.0033+TT*.53))*(70.*hh+16.);
vec2 r2=q-c;float r=length(r2),an=atan(r2.y,r2.x);
float R=(105.+430.*pow(hh,2.4)+ 26.*exp(-y/40.))*(.7+.3*uS)*TOR.y;
float n=textureLod(uN3,vec3(cos(an+r*.0016-TT*1.5)*.45,y/950.-TT*.07,sin(an+r*.0016-TT*1.5)*.45),0.).r*.65+textureLod(uN3,vec3(cos(an-TT*2.3)*1.5,y/330.-TT*.15,sin(an-TT*2.3)*1.5),0.).r*.35;
float k=ss(R*1.2,R*.72,r+(n-.5)*R*.95);
float skirt=exp(-pow(r/(330.*TOR.y),2.))*exp(-y/85.)*TOR.y;
float n2=turb(vec3(cos(an-TT*.9),y/500.,sin(an-TT*.9))*.6+r/900.);float n4=textureLod(uN3,vec3(cos(an+y*.004-TT*2.9)*.8,y/210.-TT*.3,sin(an+y*.004-TT*2.9)*.8),0.).g;
k*=.35+1.0*ss(.45,.80,n4);skirt*=.4+1.1*ss(.5,.8,n4);d+=.032*k+.022*skirt*ss(.3,.6,n2);al=mix(.1,.75,ss(.3,.7,n));e+=vec3(.010,.009,.009)*k*.03*uGlow.x;
float wall=ss(620.,1000.,y+140.*n2)*ss(1500.,350.,r)*TOR.y;d+=wall*.010*n2;}
