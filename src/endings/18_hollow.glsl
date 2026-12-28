//@common
#define HOLE XX(0)
// when the street here is taken up, and how much of it has gone
float takenA(vec2 p){float l=length(p-EP),re=XX(1).y;return l<re?TT-(6.5+pow(l/re,1.25)*34.+1.4):-1.;}
//@shift
{float l=length(p-EP);float pull=ss(2.,22.,TT)*(1.-ss(51.5,53.,TT));y+=pull*(26.*exp(-l*l/2.6e5)+9.*exp(-l/900.)*sin(l*.017-TT*2.1))*step(p.y,coast(p.x));}
//@rest
{float l=length(p-EP),re=XX(1).y*.86,a=ss(0.,7.,takenA(p));if(a>0.){float q=sat(l/re);y-=a*(300.*sqrt(max(0.,1.-q*q))*ss(1.02,.93,q)+7.*textureLod(uN2,p*.006,0.).r);}}
//@street
{float a=ss(0.,3.,takenA(p));if(a>0.){float re=XX(1).y*.86,q=length(p-EP)/re;float bd=fract((vW.y+6.*n1)/19.),lay=h1(floor((vW.y+6.*n1)/19.));vec3 rk=mix(vec3(.080,.062,.050),vec3(.21,.18,.15),lay*.7+.3*n2)*(.5+.6*n3)*(.6+.4*ss(0.,.2,bd));
alb=mix(alb,rk,a);em*=1.-a;wet=mix(wet,.30*ss(.6,.2,q)*ss(53.,58.,TT),a);gao=mix(gao,1.,a);
float glo=ss(53.,53.6,TT)*exp(-(TT-53.)/7.);float v=pow(1.-abs(texture(uN2,p*.0021+.1*texture(uN2,p*.0009).r).r*2.-1.),26.)*ss(.40,.72,texture(uN2,p*.00041+.3).g);em+=mix(vec3(.5,.62,1.),vec3(1.),v)*glo*v*.9*a;}}
//@car
{float a=takenA(p.xz)+1.2+r*2.;if(a>0.){own=true;vec3 C=vec3(EP.x,470.,EP.y);float k=sat(a/(7.+length(p.xz-EP)/230.)),k2=k*k*(1.6-.6*k);vec3 v=p-C;float an=4.6*k*k*k+k2;float nl=1.-k2;p=C+vec3(v.x*cos(an)-v.z*sin(an),v.y*(1.-.7*k),v.x*sin(an)+v.z*cos(an))*nl;R=rotAx(vec3(r-.5,.4,.3),a*1.5*r);if(k>.97)ok=false;}}
//@treegrow
if(takenA(b)>0.)g=1.-ss(0.,2.,takenA(b));
//@shore
at=20.+length(p.xz-EP)/70.;
//@bend
if(HOLE.w>.5){ // light goes past it the long way
vec4 h0=uIV*vec4(vU*2.-1.,1.,1.);vec3 D0=normalize(h0.xyz/h0.w-uCam),C=HOLE.xyz-uCam;float L0=length(C);vec3 cd=C/L0;float mu=dot(D0,cd);
if(mu>0.){float b=L0*sqrt(max(1.-mu*mu,0.)),rs=HOLE.w;float z0=ld(textureLod(uDepth,vU,0.).r);if(z0>L0*.72){float df=min(rs*rs*1.55/max(b*b,rs*rs*.35),2.6)*exp(-b/(rs*9.));vec3 side=normalize(D0-cd*mu+1e-6);float th=acos(clamp(mu,-1.,1.)),t2=th-df*atan(rs*1.4,L0)*1.25;vec3 D2=normalize(cd*cos(t2)+side*sin(t2));vec4 q=uVP*vec4(uCam+D2*L0,1.);if(q.w>0.){u=clamp(q.xy/q.w*.5+.5,.002,.998);}}}}
//@lens
if(HOLE.w>.5){
vec3 C=HOLE.xyz-uCam;float L0=length(C),mu=dot(D,C/L0),b=L0*sqrt(max(1.-mu*mu,0.)),rs=HOLE.w;
if(mu>0.&&ld(textureLod(uDepth,vU,0.).r)>L0-rs*3.6){
  c*=ss(rs*.96,rs*1.05,b); // nothing comes back from here
  float ph=exp(-pow((b-rs*1.13)/(rs*.035),2.))*3.0+exp(-pow((b-rs*1.24)/(rs*.06),2.))*.7;
  // the wheel of what it is eating: seen flat, and again bent up over the top
  vec3 ax=normalize(vec3(.22,1.,.12)),fw_=D;float dn=dot(fw_,ax),tt=dot(C,ax)/(abs(dn)<1e-4?1e-4:dn);vec3 hp=fw_*tt-C;float rr=length(hp);vec3 e1=normalize(cross(ax,vec3(0.,0.,1.))),e2=cross(ax,e1);float an=atan(dot(hp,e2),dot(hp,e1));
  float n=textureLod(uN2,vec2(an*.95+TT*.23*rs/max(rr,rs),rr/rs*.23),0.).r,n2=textureLod(uN2,vec2(an*2.9+TT*.5*rs/max(rr,rs),rr/rs*.9),0.).g;
  float dk=ss(1.35*rs,1.7*rs,rr)*ss(4.6*rs,1.9*rs,rr)*(.25+1.7*n*n+.7*n2*n2),dop=1.+.75*dot(normalize(cross(ax,hp)),normalize(cross(vec3(0.,1.,0.),D)));
  bool front=tt<L0;float show=front?1.:ss(rs*.98,rs*1.06,b);
  vec3 up=normalize(ax-D*dot(ax,D));float sideUp=dot(normalize(D*L0-C*mu*0.-C+1e-3),up);
  float arc=exp(-pow((b-rs*1.62)/(rs*.23),2.))*ss(-.25,.75,abs(sideUp))*(.35+1.2*n);
  vec3 hot=mix(vec3(1.,.42,.12),vec3(1.,.86,.68),ss(3.2*rs,1.4*rs,rr));
  c+=(hot*dk*dop*show*1.7+vec3(1.,.70,.42)*arc*1.1+vec3(1.,.88,.74)*ph)*XX(1).x;
}}
{vec3 C=HOLE.xyz-uCam;float m=acos(clamp(dot(D,normalize(C)),-1.,1.))*length(C);c+=vec3(.8,.9,1.)*XX(1).w*(26.*exp(-m*m/9000.)+2.2*exp(-m/420.));}
//@air
{vec3 v=p-HOLE.xyz;float r=length(v);if(HOLE.w>1.&&r<1500.){float an=atan(v.z,v.x),n=textureLod(uN3,vec3(cos(an+900./max(r,140.)-TT*.5),v.y/520.,sin(an+900./max(r,140.)-TT*.5))*.6+r/1300.+TT*.03,0.).g;float col=exp(-pow(length(v.xz)/(120.+.55*max(-v.y,0.)),2.)*1.2)*step(v.y,40.);d+=(.0065*col*ss(.45,.75,n)+.0030*exp(-r/330.)*ss(.5,.8,n))*XX(1).x;al=.6;}}
