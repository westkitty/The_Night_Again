//@common
// one slope: x how far along it has gone, y how near the middle of it
vec2 lane(vec2 p,vec4 L){float v=(p.y-L.x)/L.y+.16*sin(p.x*.0061+L.x);float t=TT-L.z;return vec2(t<=0.?0.:1.-exp(-t*t/(t+3.)*.115),max(0.,1.-v*v));}
float mudAt(vec2 p){float m=0.;for(int i=0;i<3;i++){vec2 k=lane(p,XX(i));float reach=-1420.+735.*k.y,front=mix(-2100.,reach,ss(.10,.86,k.x));m=max(m,ss(0.,.06,k.y)*ss(front+16.,front-22.,p.x)*ss(.01,.08,k.x)*ss(-2780.,-2560.,p.x));}return m;}
//@rest
if(p.x<-600.&&p.y<1330.)for(int i=0;i<3;i++){vec2 k=lane(p,XX(i));if(k.x>0.&&k.y>0.){
float n=textureLod(uN2,p*.0052,0.).r,n2=textureLod(uN2,p*.017+.3,0.).g;
float scar=ss(-2760.,-2560.,p.x)*ss(-1380.,-1680.,p.x)*ss(0.,.34,k.y);y-=scar*k.x*(44.+40.*n)*ss(0.,60.,hill(p));
float reach=-1420.+735.*k.y,front=mix(-2100.,reach,ss(.10,.86,k.x));
float dep=ss(front+10.,front-70.,p.x)*ss(-1980.,-1480.,p.x)*ss(0.,.25,k.y);y+=dep*k.x*(7.+17.*n+9.*n2)*mix(1.,.55,ss(-1400.,-800.,p.x));}}
//@street
{float m=mudAt(p);if(m>.01){float f=texture(uN2,vec2(p.x*.0043,p.y*.017)).r,f2=texture(uN2,vec2(p.x*.021,p.y*.06)+.3).g;
vec3 mu=mix(vec3(.075,.050,.031),vec3(.200,.135,.085),f*.7+.3*n3)*(.55+.7*f2);float rock=step(.80,h2(floor(p/2.6)))*step(.45,n3);mu=mix(mu,vec3(.15,.14,.13)*(.5+n4),rock*.6);
alb=mix(alb,mu,m);em*=1.-m;wet=mix(wet,.34+.4*ss(.5,.62,n2)*n1,m);n=normalize(n+vec3(f2-.5,0.,n3-.5)*1.3*m);gao=mix(gao,.55+.6*f2,m);}
wet=max(wet,.55*XX(3).x);}
//@rubble
vA=mix(vA,vec3(.075,.052,.034)*(.6+.8*fract(vA.r*77.)),.6);
//@treegrow
if(TREEFALL>0&&i0.z<.5)g=1.;
//@car
{float m=mudAt(p.xz);if(m>.3&&p.x<-600.){own=true;float t=dead;p.x+=min(t,9.)*(5.+9.*r);p.y+=1.5;R=rotAx(vec3(r-.5,.4,.8),1.1*r*ss(0.,4.,t)*3.);}}
//@air
{float g=0.;if(q.x<-500.&&q.x>-2900.){float w=turb(vec3(p.x-TT*22.,p.y-TT*3.,p.z)/250.);for(int i=0;i<3;i++){vec2 k=lane(q,XX(i));float t=TT-XX(i).z;if(t>0.&&k.y>0.){float reach=-1420.+735.*k.y,front=mix(-2100.,reach,ss(.10,.86,k.x));
g=max(g,ss(0.,.3,k.y)*exp(-pow((q.x-front+40.)/170.,2.))*exp(-t/9.)*exp(-y/46.)*ss(.40,.66,w));}}}d+=.030*g;al=mix(al,.42,sat(g*3.));}
//@lens
{float g=XX(3).x*.24;if(g>.02){float rn=0.;for(int i=0;i<2;i++){float f=float(i),k=10.+f*9.;vec2 u2=vec2(atan(D.z,D.x)*k,D.y*k);u2.y=u2.y*.10+uC*(1.6+.5*f);rn+=ss(.72,.92,textureLod(uN2,u2*vec2(.9,.35)+f*.37,0.).b*.6+textureLod(uN2,u2*vec2(2.7,.5)+f*.61,0.).r*.42)*ss(0.,40.+f*70.,l);}
c+=rn*g*(textureLod(uSky,vec2(.5,.6),7.).rgb*.9+vec3(1.,.72,.46)*uGlow.x*.020);}}
