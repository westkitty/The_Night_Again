//@common
#define LIFTED XX(0).x
float freeA(vec2 p){return TT-5.-length(p-EP)/118.;}
//@water
{float a=freeA(p),k=LIFTED*ss(0.,16.,a);if(h<0.&&p.y>coast(p.x)-20.){float n=textureLod(uN2,p*.0021+vec2(TT*.002,0.),0.).r;h+=k*(30.*pow(ss(.46,.80,n),1.5)+1.5*sin(p.x*.05+TT*.8)*sin(p.y*.043-TT*.6))*ss(-20.,160.,p.y-coast(p.x));}}
//@debris
if(k-floor(k/5.)*5.<3.5&&A.y>7.5){own=true; // what comes loose goes up slowly, and then does not
float a=uT-A.x-r.x*9.,v=6.+16.*r.y,u=v*a*a/(a+6.),H2=60.+520.*r2.y,back=XX(0).z;float gy=hill(i0.xy)+rubY(i0.xy)*step(.5,XX(0).y);
p=vec3(i0.x+(r2.x-.5)*iW*2.6,gy+H*r.z*.6+H2*(1.-exp(-u/H2)),i0.y+(r2.z-.5)*iW*2.6);p.xz+=vec2(sin(a*.11+k),cos(a*.09+k*2.))*14.*sat(a*.05);
p.y=max(gy+.4,p.y-10.*back*back);ok=a>0.;R=rotAx(r2-.5,(a-min(back,8.)*0.)*.35*(r.x+.2));s*=1.15;}
//@car
{float a=freeA(p.xz)-3.-7.*r;if(a>0.){own=true;float back=XX(0).z,v=3.+7.*r,u=v*a*a/(a+7.),H2=26.+150.*fract(r*13.);float y=H2*(1.-exp(-u/H2))-10.*back*back;p.y+=max(y,0.);float land=y<0.&&back>0.?1.:0.;
R=rotAx(vec3(r-.5,.3,fract(r*5.)-.5),min(a,60.)*.11*(1.-.0*land)+land*1.2);q.y*=1.-.45*land;}}
//@carskin
g*=1.;
//@street
{float a=freeA(p);if(a>0.&&city){float k=ss(0.,10.,a),e=abs(texture(uN2,p*.0033+.2).r-.5+.06*(n2-.5));float ck=(1.-smoothstep(.006*k,.006*k+.004+fw*.002,e));alb*=1.-.8*ck;wet*=1.-.6*k;em*=1.-ck;}}
//@air
{float a=freeA(q);if(a>0.){float k=LIFTED*ss(0.,14.,a);float n=turb(vec3(p.x,p.y-TT*8.*(1.-XX(0).y),p.z)/190.);d+=.0034*k*ss(.52,.80,n)*exp(-y/210.);al=.7;}}
//@shore
at=48.5;
