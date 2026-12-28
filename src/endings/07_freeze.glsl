//@common
float cold(vec2 p){return TT-length(p-EP)/110.;}
//@shift
y+=1.6*ss(4.,50.,cold(p))*(.3+textureLod(uN2,p*.004,0.).r)*step(p.y,coast(p.x));
//@glass
broken=max(broken,step(pn_,.75*ss(9.,17.,uT-vF.w)));
//@wall
float a=uT-vF.w,up=ss(0.,1.,a*.055*1.3-vL.y/max(H,1.)+.25*nz)*ss(0.,3.,a);
float rime=texture(uN2,uv*.11).r*.5+texture(uN2,uv*.47).g*.5,ic=up*ss(.30,.62,rime+.22*up-.12*abs(vO.y-1.)*.5);
// icicles, a storey long, from every ledge
float fr_=fract(uv.y/11.),ict=texture(uN2,vec2(uv.x*.35,floor(uv.y/11.)*.37)).r,drip=step(1.-.75*pow(sat(ict*1.5-.35),1.5)*up,fr_)*step(abs(vO.y),.5);
ic=max(ic,drip*.95);
alb=mix(alb,mix(vec3(.10,.15,.20),vec3(.40,.49,.58),rime*rime*1.5+.4*drip),ic*(vO.y>.5?1.:mix(.72,.22,sat(glass))));glass=mix(glass,.62,ic*.6);em*=1.-ic*.75;
//@street
float a=cold(p),sn=ss(1.,26.,a)*(.72+.5*n1);float dr=texture(uN2,vec2(p.x*.017+p.y*.05,p.y*.013)).r;alb=mix(alb,vec3(.50,.57,.65)*(.72+.35*dr+.12*n3),sat(sn));wet*=1.-sat(sn);em*=1.-.7*sat(sn);n=normalize(n+vec3(dr-.5,0.,n3-.5)*.35*sat(sn));
{float gl=step(.985,h2(floor(p*3.)))*pow(sat(dot(reflect(V,normalize(n+vec3(h2(floor(p*3.)+5.)-.5,0.,h2(floor(p*3.)+9.)-.5)*.9)),uSun.xyz)),30.);em+=vec3(.7,.85,1.)*gl*sat(sn)*uSun.w*9.*ss(90.,20.,dist);}
//@ice
ice=ss(1.,16.,cold(p));
//@leaf
a=mix(a,vec3(.42,.49,.56),.7*ss(2.,14.,cold(vW.xz)));
//@carskin
{float s=ss(1.,22.,cold(vW.xz))*(.45+.55*sat(n.y));a=mix(a,vec3(.42,.49,.56),s);g*=1.-s;}
//@air
float a=cold(q),f=exp(-a*a/14.),n=turb(p/330.+vec3(TT*.05,0.,0.));d+=(.014*f*exp(-y/130.)+.00040*ss(0.,4.,a)*exp(-y/260.)*(1.-.8*ss(36.,52.,TT)))*ss(.3,.6,n);al=.95;
//@sky
{ // the ring that cold air puts round a moon, and the two false moons on it
float an=acos(clamp(mu,-1.,1.)),k=ss(36.,50.,TT)*uSun.w;c+=vec3(.62,.74,.92)*k*(.055*exp(-pow((an-.384)/.018,2.))+.012*exp(-pow((an-.80)/.04,2.))+.012*step(.384,an)*exp(-(an-.384)*7.));
float sd=abs(d.y-uSun.y);c+=vec3(.9,.86,.8)*k*.20*exp(-pow((an-.392)/.026,2.))*exp(-sd*sd/.0011);}
