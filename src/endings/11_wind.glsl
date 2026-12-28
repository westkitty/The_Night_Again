//@common
#define GALE XX(0).z
#define WDIR XX(0).w
#define WAY XX(1).x
//@cloud
{vec2 e=q-vec2(XX(0).x,0.);float l=length(e),w=(3200./max(l,1500.))*1.1+TT*.035;float eyeR=2050.,in_=ss(eyeR+500.,eyeR-150.,l);
near=(1.5*ss(eyeR-150.,eyeR+350.,l)*exp(-max(l-eyeR,0.)/3800.)-3.4*in_)*ss(3.,12.,TT);b-=uCl.z*ss(eyeR-100.,eyeR+500.,l);
float arm=sin(atan(e.y,e.x)*3.+l*.0009);near+=.5*arm*ss(4000.,7000.,l)*ss(3.,12.,TT);q=mat2(cos(w),sin(w),-sin(w),cos(w))*e;}
//@water
if(h<0.){float s=XX(1).y;h+=5.2*s*ss(2400.,-300.,p.y-coast(p.x))*(p.y>0.?1.:.3)+s*GALE*(2.6*sin(p.x*.021+p.y*.034+TT*1.9)+1.7*sin(p.x*-.043+p.y*.027+TT*2.6))*ss(-60.,60.,p.y-coast(p.x));}
//@sway
if(TT>4.){float e=GALE*pow(yn,1.4)*min(H*.030,9.);o.p.x+=e*(WDIR*.75+.45*sin(TT*(3.6-H*.005)+id));o.p.z+=e*.3*sin(TT*(4.4-H*.006)+id*2.);}
//@flow
storm=max(storm,XX(1).y*(.35+.65*GALE)*ss(-40.,60.,p.y-coast(p.x)));fl=vec2(WAY*.12,0.)*0.;
//@street
{float w=XX(1).y;wet=max(wet,w*(.55+.45*n1));alb*=1.-.35*w;em*=1.-.4*w*GALE;
float lit=step(.62,h2(floor(p/vec2(1.7,1.1))))*step(.35,n3);alb=mix(alb,vec3(.10,.09,.07)*(.4+n4),lit*.55*ss(12.,60.,TT)*(city?1.:0.));} // what it left lying about
//@treegrow
g*=1.;b+=0.;
//@debris
if(k-floor(k/2.)*2.<.5){own=true; // everything that was loose, going past
float sp=52.+34.*r.x;vec3 B=vec3(900.,130.,900.);vec3 v=vec3(WAY/70.*sp*1.,0.,0.);p=vec3(r.x,r.y*r.y,r.z)*B+vec3(v.x*r2.x+v.x*.6,0.,40.*sin(TT*.9+k));p.xz=mod(p.xz-uCam.xz+B.xz*.5,B.xz)-B.xz*.5+uCam.xz;
p.y=hill(p.xz)+1.+p.y+6.*sin(TT*(1.3+r2.y)+k)*r.y+3.;ok=r2.z<GALE*.9&&p.z<coast(p.x);s=.16+.8*r2.x*r2.x;R=rotAx(r-.5,TT*(3.+7.*r2.y));}
//@car
if(GALE>.55&&r>.80){own=true;q=rotAx(vec3(1.,0.,.1),0.)*q;p.x+=WDIR*3.*(GALE-.55);R=rotAx(vec3(0.,0.,1.),-WDIR*1.5*ss(.7,.95,GALE));}
//@air
{float g=GALE;float n=textureLod(uN3,vec3(p.x*.35-WAY*.9,p.y*1.6,p.z)/230.,0.).g,n2=textureLod(uN3,vec3(p.x*.25-WAY*1.3,p.y*2.,p.z)/90.,0.).b;d+=(.0010*g+.006*g*ss(.55,.85,n*.6+n2*.4))*exp(-y/170.)*XX(1).y;al=.9;}
//@lens
{ // rain, laid over by the wind, in three depths
float g=max(GALE,.25*XX(1).y)*(1.-XX(1).z)*ss(5.,12.,TT);if(g>.02){vec3 rt=normalize(cross(D,vec3(0.,1.,0.)));float side=rt.x*WDIR;float rn=0.;
for(int i=0;i<3;i++){float f=float(i),k=9.+f*8.;vec2 uvr=vec2(atan(D.z,D.x)*k,D.y*k);float sl=side*(1.2+1.5*g);uvr.x+=uvr.y*sl;uvr.y=uvr.y*.11+uC*(1.5+.5*f)*(1.+g);
  float s=textureLod(uN2,uvr*vec2(.9,.35)+f*.37,0.).b,w=textureLod(uN2,uvr*vec2(2.7,.5)+f*.61,0.).r;rn+=ss(.70,.92,s*.6+w*.42)*(1.-f*.22)*ss(0.,40.+f*70.,l);}
c+=rn*g*(textureLod(uSky,vec2(.5,.6),7.).rgb*.9+vec3(1.,.72,.46)*uGlow.x*.022+vec3(.6,.7,1.)*uFl.w*.12);}}
