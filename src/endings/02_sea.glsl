//@common
float zfront(float x){return coast(x)+2400.-(TT-9.)*150.+(x-EP.x)*(x-EP.x)*6e-5;}
//@water
if(h<0.){
float s=p.y-zfront(p.x);
float A=(100.+60.*uS)*mix(1.,.42,ss(46.,74.,TT))*ss(8.,17.,TT);
float pull=-19.*ss(2.,13.,TT);
float up=ss(-55.,45.,s);
h+=mix(pull,A*(.4+.6*exp(-max(s,0.)/620.)),up);
h+=up*2.5*sin(s*.021+p.x*.013)*sin(p.x*.007-s*.011)*mix(1.,.3,ss(50.,66.,TT));}
//@glass
if(vL.y+hill(vB)<waterH(vW.xz)+6.)broken=1.;
//@wall2
if(brk>0.){alb*=.42;wetr=.6;}
{float wl=waterH(vW.xz),wt=ss(30.,0.,vW.y-wl)*ss(9.,12.,TT);alb*=1.-.45*wt;wetr=max(wetr,.5*wt);}
//@street
{float lvl=waterH(p);alb*=mix(1.,.45,ss(-2.,3.,lvl));wet=max(wet,.7*(1.-ss(-6.,-14.,lvl))*0.);}
//@shore
at=9.+(coast(p.x)+2400.-p.z)/150.;
//@debrisrest
{p.y=max(p.y,waterH(p.xz)-.3);p.xz+=vec2(A.z,A.w)*260.*(1.-exp(-t/11.))*r.x;p.y=max(baseY(p.xz),waterH(p.xz))+.2;}
//@car
if(dead>0.){own=true;p.xz+=vec2((r-.5)*22.,-34.*(.6+r))*min(dead,14.)*exp(-dead*.03);p.y+=max(waterH(p.xz)-streetY(p.xz)-1.2+.5*sin(uT*1.3+r*40.),0.);R=rotAx(a,min(dead,5.)*.7+.12*sin(uT+r*30.));if(r<.55&&dead>6.)ok=false;}
//@flow
s=p.y-zfront(p.x);storm=ss(-160.,30.,s)*mix(1.,.22,ss(46.,64.,TT));fl=vec2(0.,TT*mix(0.,42.,ss(-60.,60.,s)));if(lakeR(p)<1.4&&p.y<-2600.)storm=0.;
//@body
{float up=ss(-52.,24.,s),th=ss(-58.,-20.,s)*(1.-ss(26.,120.,s));
c+=mix(vec3(.010,.030,.028),vec3(.030,.095,.082),up)*around(vW,normalize(vec3(V.x,.5,V.z)))*th*1.5;
c+=vec3(.42,.52,.36)*uGlow.x*th*up*.10;}
//@foam
if(!(lakeR(p)<1.4&&p.y<-2600.)){
face=ss(-72.,-30.,s)*(1.-ss(10.,60.,s));fq=vec2(p.x,p.y*.25+vW.y*1.15+TT*17.*face+fl.y*(1.-face));
float lip=ss(-10.,22.,s)*(1.-ss(50.,190.,s)),ft=ss(-84.,-56.,s)*(1.-ss(-52.,-26.,s));
float rib=textureLod(uN3,vec3(p.x/34.,(vW.y+TT*24.)/210.,.4),0.).g*.6+textureLod(uN3,vec3(p.x/13.,(vW.y+TT*31.)/110.,.1),0.).b*.4;
A=max(max(lip*1.05,ft*.95),face*ss(.42,.78,rib)*.78);A=max(A,storm*(.30+.45*ss(.40,.62,h2_))*ss(20.,120.,s));
A=max(A,.9*(1.-ss(.5,5.,depth))*step(-2.,gy));
float hold=0.;for(int i=0;i<5;i++){float k=float(i);hold=max(hold,textureLod(uF1,mapuv(p+vec2(0.,k*13.-4.)),.4).b*(1.-k*.2));}A=max(A,ss(.42,1.0,hold)*.85*ss(60.,110.,s)*mix(1.,.30,ss(52.,70.,TT)));}
//@air
float s=p.z-zfront(p.x);
if(abs(s)<420.){float wh=waterH(q),u=p.y-wh,n=turb(p/150.+vec3(0.,-TT*.05,TT*.5));
  float sp=exp(-pow((s-22.)/50.,2.))*exp(-max(u,0.)/30.)*step(-3.,u)*step(20.,wh+20.)*ss(10.,16.,TT);n=n*.5+.5*textureLod(uN3,vec3(p.x,p.y+TT*9.,p.z+TT*150.)/64.,0.).g;d+=.038*sp*ss(.48,.74,n+.1*sp);
  sp=exp(-max(u,0.)/16.)*ss(0.,60.,s)*exp(-s/260.)*step(-5.,u);d+=.008*sp*n;al=.95;}
