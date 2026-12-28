//@common
#define AUTUMN XX(0).x
#define WINTER XX(0).y
vec3 season(vec3 lf,float n){lf=mix(lf,mix(vec3(.16,.050,.010),vec3(.22,.12,.018),n)*(lf.g*9.+.25),AUTUMN*.85);return mix(lf,vec3(.44,.47,.52)*(.6+.5*n),WINTER*.8);}
//@glass
broken=max(broken,step(pn_,ss(4.,24.,TT)));
//@wall
float gr=ss(.0,1.,ss(8.,58.,TT)*1.35-mix(uv.y,vW.y-hill(vB),sat(brk*2.))/(60.+70.*h1(id))*.6-.35+.75*(nz-.35)+.3*(nb.r-.5));
float rust=textureLod(uN2,vec2(uv.x*.12,uv.y*.004)+id*.7,0.).g;alb=mix(alb,alb*vec3(.60,.54,.46),ss(3.,20.,TT));alb=mix(alb,vec3(.13,.062,.030)*(.5+nb.g),ss(.55,.8,rust)*ss(10.,36.,TT)*.7);
float lv=texture(uN2,uv*.37).r;vec3 lf=season(mix(vec3(.022,.040,.012),vec3(.105,.130,.036),nb.g)*(.35+1.2*lv),lv);
alb=mix(alb,lf,gr);glass*=1.-gr;ao*=mix(1.,.45+.9*lv,gr);if(vO.y>.5)alb=mix(alb,vec3(.55,.58,.62),WINTER*.9);
//@street
if(city){float g=sat(ss(6.,42.,TT)*1.7-.55+n1*.5+.3*n2-.3);
vec3 gc=season(mix(vec3(.040,.066,.019),vec3(.145,.155,.055),n2)*(.45+.6*n3+.5*n4),n3);
float cr=1.-smoothstep(.0,.03*ss(3.,20.,TT)+fw*.02,abs(texture(uN2,p*.017+.13).b-.5));alb=mix(alb,gc,cr*ss(4.,14.,TT)*(1.-g));
alb=mix(alb,gc,g);wet*=1.-g;gao*=mix(1.,.55+.7*n3,g);n=normalize(n+vec3(n3-.5,0.,n4-.5)*.8*g);
float pool=ss(.60,.68,n1*.7+n2*.3)*road*ss(24.,44.,TT);alb=mix(alb,vec3(.02,.028,.018),pool);wet=mix(wet,1.,pool);n=normalize(mix(n,vec3(0.,1.,0.),pool));alb=mix(alb,vec3(.55,.58,.62)*(.8+.3*n3),WINTER*.9*(1.-pool*.6));}
else alb=mix(alb,vec3(.55,.58,.62)*(.8+.3*n3),WINTER*.7*step(0.,baseY(p)+.5));
//@rubble
vA=mix(vA,mix(vec3(.03,.05,.014),vec3(.09,.10,.032),fract(vA.r*91.)),ss(16.,46.,TT));
//@treegrow
g=i0.z<.5?1.+.5*ss(5.,50.,TT):ss(6.+34.*r.x,30.+34.*r.x,TT);
//@leaf
a=season(a*1.25,n);
//@carskin
{float s=ss(8.,40.,TT);a=mix(a,mix(vec3(.10,.045,.02),vec3(.05,.075,.02),texture(uN2,vW.xz*.4+vW.y*.3).r*sat(n.y+.4)),s);g*=1.-s;}
//@car
q.y*=mix(1.,.72,ss(10.,50.,TT));
//@shore
at=4.;
