//@common
#define OPEN XX(0).w
#define MOUTH XX(1)
//@street
{float l=length(p-MOUTH.xy)/MOUTH.z;float k=OPEN*ss(1.05,.95,l);float rg=exp(-pow((l-1.)/.03,2.))+.4*exp(-pow((l-.66)/.02,2.))+.3*exp(-pow((l-.33)/.02,2.));em+=(alb+.006)*vec3(.55,.80,1.)*k*1.1+vec3(.42,.65,1.)*rg*OPEN*.35*(.6+.5*n2);
float gone_=ss(2.,9.,TT-50.-l*15.)*step(l,1.)*OPEN;alb=mix(alb,vec3(.045,.038,.032)*(.4+n2+.4*n3),gone_*.8);wet*=1.-gone_*.7;}
//@shift
{float l=length(p-MOUTH.xy)/MOUTH.z;if(p.y<coast(p.x))y-=26.*sqrt(max(0.,1.-l*l))*ss(4.,16.,TT-50.);}
//@air
if(OPEN>0.){vec2 v=q-MOUTH.xy;float l=length(v)/(MOUTH.z*mix(1.,.55,sat(p.y/1000.)));if(l<1.1&&p.y<1060.){float an=atan(v.y,v.x);float n=textureLod(uN3,vec3(cos(an)*1.4,p.y/640.-TT*.10,sin(an)*1.4)+vec3(l*.4),0.).g;float w=ss(1.08,.92,l);e+=vec3(.42,.62,1.)*OPEN*w*(.25+.9*ss(.75,1.,l)+1.2*ss(.60,.85,n))*.00030;d+=.0007*OPEN*w*ss(.5,.8,n);al=.8;}}
//@car
{float l=length(p.xz-MOUTH.xy)/MOUTH.z,a=TT-50.-l*15.-r*3.;if(l<1.&&a>0.){own=true;float u=16.*a*a/(a+3.);p.y+=u;p.xz+=vec2(sin(a*.4+r*9.),cos(a*.3+r*5.))*9.*sat(a*.2);R=rotAx(vec3(r-.5,.4,fract(r*7.)-.5),a*.5*(r+.3));if(u>930.)ok=false;}}
