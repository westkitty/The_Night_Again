//@common
vec2 whirl(float y){return XX(0).xy+vec2(sin(y*.009+TT*.9),cos(y*.0075+TT*.7))*(10.+y*.09);}
//@street
alb*=1.-.65*ss(2.,16.,uT-blk(p).z);
// fire on the street itself, running ahead along whatever has been dropped there
if(city){float b=uT-blk(p).z,on=ss(-1.,3.,b)*(1.-ss(12.,30.,b));if(on>0.){vec2 q=p*.05-XX(1).xy*TT*.35;float f=texture(uN2,q).r*.6+texture(uN2,q*3.1-XX(1).xy*TT*.6).g*.5;em+=mix(vec3(1.,.16,.02),vec3(1.,.55,.18),ss(.6,.85,f))*pow(sat(f*1.45-.32),4.)*on*5.*(road*.5+.5);}}
//@air
if(XX(0).z>0.){ // where the winds meet it stands up, and turns
vec2 r2=q-whirl(p.y);float r=length(r2),an=atan(r2.y,r2.x),hh=p.y/620.;
float R=(26.+95.*hh*hh)*XX(0).z,n=textureLod(uN3,vec3(cos(an+r*.01-TT*3.4)*.35,p.y/260.-TT*.62,sin(an+r*.01-TT*3.4)*.35),0.).g,n2=textureLod(uN3,vec3(cos(an-TT*4.6)*.9,p.y/90.-TT*1.3,sin(an-TT*4.6)*.9),0.).g;
float k=ss(R*1.35,R*.35,r+(n-.6)*R*1.4)*ss(660.*XX(0).z,380.*XX(0).z,p.y)*step(0.,p.y);
e+=mix(vec3(1.,.16,.02),vec3(1.,.60,.24),ss(.5,.85,n*.5+n2*.5))*k*(.02+.24*pow(ss(.45,.95,n*.5+n2*.55),2.))*exp(-hh*1.1);
float sm=ss(R*4.2,R*1.2,r+(n2-.5)*R*2.)*ss(200.,560.,p.y)*XX(0).z;d+=.007*sm*ss(.4,.7,n);al=mix(al,.05,sm);}
