//@common
#define PLUME XX(0)
float pfr(vec2 p){float a=atan(p.y-VENT.y,p.x-VENT.x);return length(p-VENT)*(1.+.012*sin(a*19.)+.008*sin(a*47.+1.));}
float ashAt(vec2 p){return ss(14.,60.,TT)*.35+.65*ss(0.,5.,TT-26.-pfr(p)/300.);}
//@rest
if(TT>26.){float a=TT-26.-pfr(p)/300.;y+=ss(0.,14.,a)*(p.y<coast(p.x)-6.?1.:0.)*(3.+5.*textureLod(uN2,p*.0037,0.).r+7.*ss(300.,-2300.,p.y))*ss(3.,8.,abs(p.x-riverX(p.y))-20.);}
//@cloudlight
c+=vec3(1.,.30,.06)*PLUME.x*1.5*exp(-length(p.xz-VENT)/3600.);
//@street
{float as=ashAt(p)*(.75+.5*n1);float dr=texture(uN2,vec2(p.x*.021+p.y*.013,p.y*.017)).r;
alb=mix(alb,vec3(.155,.148,.145)*(.62+.6*dr+.2*n3),sat(as*1.25));wet*=1.-sat(as*1.4);em*=1.-.85*sat(as);n=normalize(n+vec3(dr-.5,0.,n3-.5)*.5*sat(as));
// what comes down the cone: a skin that keeps cracking over something bright
float cr=length(p-VENT);if(cr<4300.&&TT>4.){float an=atan(p.y-VENT.y,p.x-VENT.x),w=(texture(uN2,p*.00031).r-.5)*1.15+(texture(uN2,p*.0013).g-.5)*.30;
  float ch=1e3;for(int i=0;i<5;i++){float a0=float(i)*1.02-.25+.25*sin(float(i)*4.);ch=min(ch,abs(an-a0-w*.62)*cr);}
  float reach=(TT-6.-3.*h1(floor(an*3.)))*78.,on=ss(reach,reach-260.,cr)*ss(34.+cr*.035,8.,ch);
  float sk=texture(uN2,vec2(ch*.012,cr*.0042-TT*.035)).r,s2=texture(uN2,p*.031).g;float hot=pow(1.-abs(sk*2.-1.),3.)*.8+.30*s2;
  em+=mix(vec3(1.,.10,.01),vec3(1.,.52,.13),sat(hot*1.2-cr/9000.))*on*hot*mix(5.,1.5,ss(300.,3800.,cr))*(1.-.35*ss(58.,74.,TT));alb*=1.-.9*on;
  em+=vec3(1.,.22,.03)*2.2*ss(360.,120.,cr)*PLUME.x;}}
//@wall2
{float as=ashAt(vB);float up=sat(n.y);alb=mix(alb,vec3(.155,.148,.145)*(.7+.6*nb.r),as*(up*.95+.38*(1.-up)*(.5+nz)));glass*=1.-.75*as;wetr*=1.-as;}
//@carskin
{float s=ashAt(vW.xz)*(.35+.65*sat(n.y));a=mix(a,vec3(.15,.143,.14),s);g*=1.-s;}
//@leaf
a=mix(a,vec3(.13,.125,.12),ashAt(vW.xz)*.85);
//@body
c=mix(c,vec3(.05,.048,.047)*around(vW,vec3(0.,1.,0.)),.8*ashAt(p));
//@shore
at=26.+pfr(p.xz)/300.;
//@air
if(TT>26.){ // it does not fall on the city, it runs at it: a grey wall with a floor of fire
float r=pfr(q),R=(TT-26.)*300.,b=R-r;if(b>-260.&&r>300.){
float n=textureLod(uN3,vec3(p.x+TT*40.,p.y-TT*34.,p.z+TT*70.)/520.,0.).g*.6+textureLod(uN3,vec3(p.x+TT*50.,p.y-TT*52.,p.z+TT*80.)/170.,0.).g*.4;
float hh=(95.+190.*exp(-max(b,0.)/700.)*ss(-120.,160.,b)+120.*(n-.55))*mix(1.,.45,ss(8.,30.,TT-26.-r/300.))*exp(-max(0.,TT-26.-r/300.)/26.)*ss(9200.,6800.,r);
float k=ss(hh,hh*.35,y+(n-.6)*220.)*ss(-90.,60.,b+(n-.6)*420.);
d+=.030*k*(.45+n);al=mix(al,.34,k);e+=vec3(1.,.22,.03)*k*.0022*exp(-y/36.)*ss(.55,.8,n)*exp(-max(b,0.)/900.);}}
//@beyond
if(PLUME.x>.0){ // the column, seen from the city as a thing with weight
vec3 o0=uCam-vec3(VENT.x,1330.,VENT.y);float H=max(PLUME.y,1.),dl=length(D.xz)+1e-4;vec2 dn=D.xz/dl;
float tb=-dot(o0.xz,dn)/dl,mx=2100.+1700.*PLUME.z,mi=length(o0.xz+D.xz*tb);
if(mi<mx&&T>.02){float hw=sqrt(mx*mx-mi*mi)/dl,ta=max(tb-hw,0.),te=min(min(tb+hw,whole),D.y>.001?(H+1300.-o0.y)/D.y:1e6);if(D.y>.001)ta=max(ta,(-60.-o0.y)/D.y);
if(te>ta){float dt=(te-ta)/30.,t=ta+dt*fract(ig*1.3+uJ+.2);for(int i=0;i<30;i++){
  vec3 p=o0+D*t;float h=p.y/H;vec2 lean=vec2(.10,.13)*max(p.y,0.)*(.4+.6*p.y/4300.)*PLUME.z;vec2 v=p.xz-lean;float r=length(v);
  vec3 s=vec3(p.x,p.y-TT*150.,p.z)/1500.;float n=textureLod(uN3,s,0.).g*.62+textureLod(uN3,s*2.9+vec3(0.,-TT*.05,0.),0.).g*.38;
  float R=230.+max(p.y,0.)*.27+60.*sin(p.y*.004-TT*.9),um=PLUME.z*ss(.62,.95,h)*(1900.+900.*n);R=max(R,um);
  float k=ss(1.,.62,(r+(n-.62)*(340.+R*.85))/R)*ss(1.08,.86,h+(n-.6)*.25)*step(-60.,p.y);
  k*=1.-.8*ss(58.,74.,TT)*ss(.1,.6,h);
  if(k>.01){float a=1.-exp(-k*dt*.0052);vec3 out_=vec3(v.x,0.,v.y)/max(r,1.);
    float up=ss(0.,1.,.5+.5*dot(out_,uSun.xyz)+.25*(n-.5));
    vec3 c=vec3(.0085,.0080,.0095)*(.35+1.5*up)*(.25+1.6*n*n)+uSunC*uSun.w*.16*up*n;
    c+=vec3(1.,.27,.045)*(1.3*exp(-max(p.y,0.)/420.)+.10*exp(-max(p.y,0.)/1700.))*pow(n*1.4,4.)*PLUME.x;
    c+=vec3(1.,.60,.35)*uGlow.x*.020*exp(-p.y/2600.);
    if(uFl.w>.002)c+=vec3(.70,.68,1.)*uFl.w*(1.8*exp(-length(p+vec3(VENT.x,1330.,VENT.y)-uFl.xyz)/520.)+.10*exp(-length(p+vec3(VENT.x,1330.,VENT.y)-uFl.xyz)/2300.));
    L+=T*c*a;dd+=T*a*t;dw+=T*a;T*=1.-a;if(T<.02)break;}
  t+=dt;}}}}
