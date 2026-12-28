//@common
float resA(vec2 p){float L=abs(p.x-riverX(p.y));return TT-(9.5+(p.y+2690.)/110.+max(0.,L-46.)/100.+3.*textureLod(uN2,p*.0011,0.).r);}
float resD(vec2 p){float L=abs(p.x-riverX(p.y));return (30.*exp(-L/360.)+11.*exp(-L/1700.))*(.72+.28*ss(1400.,-2600.,p.y))*(.7+.3*uS);}
float jetZ(){return max(0.,TT-7.5)*46.;}
//@water
if(p.y<-2660.&&lakeR(p)<1.4){h=min(h,XX(0).x);float gap=ss(330.,240.,abs(p.x-1140.));h=mix(h,min(h,XX(0).x*ss(-2662.,-2790.,p.y)+8.),gap*ss(8.,12.,TT)*ss(-2900.,-2700.,p.y));}
else if(hill(p)<30.){float a=resA(p);if(a>0.&&p.y<coast(p.x)+500.){float D=resD(p)*ss(500.,0.,p.y-coast(p.x));float up=ss(0.,5.,a);
h+=up*(3.*ss(500.,0.,p.y-coast(p.x))+D*mix(1.,.36,ss(8.,46.,a)))+up*exp(-a/9.)*(2.4*sin(p.x*.06+TT*2.3)*sin(p.y*.05-TT*3.1)+5.*exp(-abs(p.x-riverX(p.y))/90.));}
float nose=(p.y+2690.)/max(jetZ(),1.);if(TT>7.5&&abs(p.x-1140.)<330.&&p.y<-2150.&&nose>0.&&nose<1.)h=max(h,ss(330.,220.,abs(p.x-1140.))*(8.+44.*exp(-(p.y+2690.)/130.)*XX(0).y));}
//@glass
if(vL.y+hill(vB)<waterH(vW.xz)+3.&&hill(vB)<30.)broken=1.;
//@wall2
if(resA(vB)>0.&&hill(vB)<30.){float top_=resD(vB)*1.02+1.,k=ss(top_+1.5,top_-1.,vL.y);alb=mix(alb,alb*.42+vec3(.030,.022,.014),k*.8);wetr=max(wetr,.55*k);} // the line it left
//@street
if(resA(p)>0.||p.y<-2150.){float k=city?ss(0.,2.,resA(p)):0.;alb=mix(alb,vec3(.060,.046,.032)*(.5+n1),k*.85);wet=max(wet,k*.8);em*=1.-k;}
{float q=lakeR(p);if(p.y<-2690.&&q<1.2&&vW.y>XX(0).x){alb=vec3(.085,.070,.052)*(.5+.6*n1+.4*n2);float ln=step(.72,fract(vW.y/3.7+n2*.4));alb*=1.-.25*ln;wet=.35*n1;}}
//@shore
at=60.;
//@car
if(dead>0.&&hill(p.xz)<30.){own=true;float t=resA(p.xz);if(t>0.){vec2 dr=normalize(vec2(sign(p.x-riverX(p.z))*.5,1.));p.xz+=dr*(1.-exp(-t/14.))*(60.+150.*r);p.y+=max(waterH(p.xz)-streetY(p.xz)-1.1+.4*sin(uT*1.4+r*40.),0.);R=rotAx(a,min(t,4.)*.5+.10*sin(uT+r*30.));if(r<.4&&t>9.)ok=false;}}
//@flow
{float a=resA(p);if(p.y>-2690.&&p.y<coast(p.x)+500.&&hill(p)<30.){float v=ss(-1.,2.,a)*exp(-max(a-6.,0.)/16.);storm=max(storm,v*(.45+.55*exp(-abs(p.x-riverX(p.y))/420.)));fl=vec2(-sign(p.x-riverX(p.y))*.25,-1.)*TT*17.*0.+vec2(0.,-TT*9.)*step(abs(p.x-riverX(p.y)),200.);s=60.+a*20.;}}
//@body
c+=mix(vec3(0.),vec3(.05,.040,.026)*around(vW,vec3(0.,1.,0.)),storm);
//@foam
{float a=resA(p);if(p.y>-2690.&&p.y<coast(p.x)+500.){float fr=exp(-pow((a-1.2)/1.3,2.));A=max(A,fr*.95);A=max(A,storm*(.35+.5*ss(.4,.65,h2_)));if(p.y<-2100.&&abs(p.x-1140.)<330.)A=max(A,XX(0).y);
float hold=0.;for(int i=0;i<4;i++){float k=float(i);hold=max(hold,textureLod(uF1,mapuv(p-vec2(0.,k*12.-3.)),.4).b*(1.-k*.22));}A=max(A,ss(.12,.5,hold)*storm*.9);face=fr*.6;}}
//@air
if(TT>7.){float zz=q.y+2690.;if(zz>-40.&&zz<900.&&abs(q.x-1140.)<520.){float on=ss(7.,9.5,TT)*(1.-ss(46.,72.,TT));float n=turb(vec3(p.x,p.y-TT*9.,p.z-TT*46.)/170.);
d+=.034*on*ss(.44,.70,n+.08)*exp(-abs(q.x-1140.)/270.)*exp(-max(p.y-30.,0.)/(34.+zz*.12))*exp(-zz/420.);al=.95;}
float a=resA(q);if(hill(q)<30.&&abs(a)<5.&&q.y<coast(q.x)){float wh=waterH(q);float n=turb(vec3(p.x,p.y-TT*8.,p.z-TT*40.)/90.);d+=.020*exp(-pow((a-.6)/1.3,2.))*exp(-max(p.y-wh,0.)/9.)*ss(.42,.7,n)*exp(-abs(q.x-riverX(q.y))/800.);al=.95;}}
