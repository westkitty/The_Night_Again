//@common
// what they look with. colder in the middle, and with an edge you could cut paper on
float beamAt(vec3 w){float g=0.;for(int i=0;i<9;i++){vec4 h=XX(i);if(h.w<.01)continue;float dn=h.y-w.y;if(dn<0.)continue;float R=9.+dn*.105,l=length(w.xz-h.xz)/R;g=max(g,h.w*(ss(1.03,.97,l)*(.42+.35*ss(.80,1.,l))+.25*exp(-l*l*6.)));}return g;}
//@street
{float b=beamAt(vW);if(b>0.){float gr=step(.93,fract(p.x/6.))+step(.93,fract(p.y/6.));em+=(alb+.012)*vec3(.55,.85,1.)*b*3.2+vec3(.25,.6,.8)*gr*b*.06;}
for(int i=9;i<18;i++){vec4 h=XX(i);if(h.w<=0.)continue;vec2 q=abs(p-h.xy)-h.z;float d=max(q.x,q.y);float k=ss(1.,-1.,d)*h.w;alb=mix(alb,vec3(.020,.017,.015)*(.5+n3),k);wet*=1.-k;em=em*(1.-k)+vec3(.45,.9,1.)*exp(-abs(d)*1.1)*.35*h.w*exp(-max(TT-60.,0.)/9.);}}
//@wall2
{float b=beamAt(vW);em*=1.-.75*sat(b);float up=.35+.65*sat(n.y+.3);em+=(alb+.01)*vec3(.55,.85,1.)*b*2.4*up;float ln=step(.94,fract(vW.y/5.));em+=vec3(.3,.7,.9)*ln*b*.10;
// the city, all at once, says something back
float a=TT-35.2;if(XX(18).x>0.){float f=fract(a/1.6),k=step(0.,a)*step(a,4.8);em*=mix(1.,mix(.06,1.5,ss(.0,.10,f)*ss(.60,.50,f)),k*XX(18).x);}}
//@air
for(int i=0;i<9;i++){vec4 h=XX(i);if(h.w<.01)continue;float dn=h.y-p.y;if(dn<0.)continue;float R=9.+dn*.105,l=length(p.xz-h.xz)/R;if(l<1.15){float n=textureLod(uN3,vec3(p.x,p.y+TT*6.,p.z)/120.,0.).g;e+=vec3(.42,.75,1.)*h.w*(ss(1.06,.94,l)*(.35+.9*ss(.72,.98,l)))*(.5+n)*.00115/(1.+dn*.004);}}
