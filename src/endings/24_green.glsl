//@glass
broken=max(broken,step(pn_,.7*ss(6.,26.,uT-vF.w)));
//@wall
{float a=uT-vF.w;if(a>0.){float cl=ss(0.,34.,a)*1.55*(.75+.5*h1(id*3.))-vL.y/(90.+90.*h1(id))-.10,vn=pow(1.-abs(textureLod(uN2,vec2(uv.x*.028+.03*sin(uv.y*.07),uv.y*.0052)+id*.3,0.).r*2.-1.),3.);float gr=ss(.0,.35,cl+.5*(vn-.45)+.35*(nb.r-.5));
float lv=texture(uN2,uv*.29).r,lv2=texture(uN2,uv*.93).g;vec3 lf=mix(vec3(.008,.035,.022),vec3(.050,.150,.070),lv)*(.25+1.5*lv2);alb=mix(alb,lf,gr);glass*=1.-gr;em*=1.-gr;ao*=mix(1.,.35+1.1*lv,gr);
float st2=step(.93,h2(floor(uv/3.3)+id));em+=vec3(.42,1.,.72)*st2*gr*XX(0).x*.16*(.6+.4*sin(uC*.7+h2(floor(uv/3.3))*40.))*ss(1.5,.4,length(fract(uv/3.3)-.5)*3.3);}}
//@street
{float a=TT-5.-length(p-EP)/62.;if(a>0.&&baseY(p)>-1.){float k=ss(0.,26.,a);float g=sat(k*1.8-.6+.6*n1+.3*n2-.35);vec3 gc=mix(vec3(.008,.034,.020),vec3(.045,.125,.055),n2)*(.35+.8*n3+.5*n4);
float cr=1.-smoothstep(0.,.035*ss(0.,8.,a)+fw*.02,abs(texture(uN2,p*.011+.13).b-.5));alb=mix(alb,gc,max(g,cr*ss(1.,8.,a)));wet=mix(wet,.35*ss(.55,.7,n1),g);n=normalize(n+vec3(n3-.5,0.,n4-.5)*.9*g);em*=1.-g;gao*=mix(1.,.5+.8*n3,g);
vec2 c2=floor(p/7.);float s2=step(.965,h2(c2));em+=vec3(.45,1.,.75)*s2*g*XX(0).x*.35*exp(-dot(fract(p/7.)-.5,fract(p/7.)-.5)*60.);}}
//@treegrow
{float a=TT-6.-length(b-EP)/62.-9.*r.x;g=i0.z<.5?1.+.7*ss(0.,30.,a):ss(0.,16.,a)*(1.15+.5*r.y);}
//@leaf
a=mix(vec3(.010,.040,.026),vec3(.055,.150,.070),n*n*1.6)*(.8+.5*h1(floor(vP.z/8.)));
//@carskin
{float s=ss(4.,26.,TT-5.-length(vW.xz-EP)/62.);a=mix(a,vec3(.012,.05,.028)*(.4+1.4*texture(uN2,vW.xz*.5+vW.y*.3).r),s*sat(n.y+.55));g*=1.-s;}
//@rubble
vA=mix(vA,vec3(.02,.065,.035)*(.5+fract(vA.r*91.)),ss(10.,40.,TT)*.8);
//@air
{float a=TT-5.-length(q-EP)/62.;float k=ss(6.,40.,a),n=turb(vec3(p.x+TT*3.,p.y,p.z)/260.);d+=.0016*k*exp(-y/60.)*ss(.45,.75,n);al=.9;e+=vec3(.10,.30,.20)*XX(0).x*k*exp(-y/70.)*.000035;}
//@shore
at=20.;
