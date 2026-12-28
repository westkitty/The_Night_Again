//@glass
broken=max(broken,step(pn_,ss(3.,15.,uT-vF.w)));
//@wall
{float a=uT-vF.w;if(a>0.){float run=texture(uN2,vec2(uv.x*.16,uv.y*.011)+id*.3).r,sp=texture(uN2,uv*.23+id).g;float k=ss(.0,1.,ss(0.,16.,a)*1.5-.55+run*.8-.25*(1.-vL.y/max(H,1.)));
vec3 rust=mix(vec3(.115,.052,.022),vec3(.075,.10,.062),ss(.5,.62,sp))*(.45+1.1*run);alb=mix(alb,mix(alb*1.5+.02,rust,ss(.3,.9,k)),k*.92);glass*=1.-k;wetr=max(wetr,.35*XX(0).x*ss(0.,2.,a)*(vO.y>.5?1.:.5));em*=1.-.6*k;}}
//@wall2
if(brk>0.){vec3 st_=mix(vec3(.060,.030,.017),vec3(.10,.115,.075),ss(.45,.65,nb.r))*(.5+nb.g);alb=mix(alb,st_,.85);wetr=max(wetr,.3*XX(0).x);
#ifdef BROKEN
em+=vec3(.55,.80,.22)*.10*(1.-ss(0.,.05,edge))*XX(0).x*(.3+uGlow.x);
#endif
}
//@street
{float a=TT-5.-length(p-EP)/150.;if(a>0.){float k=ss(0.,22.,a),pit=ss(.52,.70,n2*.6+n3*.5);alb=mix(alb,mix(vec3(.070,.066,.040),vec3(.034,.060,.050),ss(.45,.6,n1))*(.4+.9*n3),k*.8);alb*=1.-.55*pit*k;n=normalize(n+vec3(n3-.5,0.,n4-.5)*.8*k*pit);em*=1.-k;
float pool=ss(.52,.60,n1*.66+n2*.34);wet=max(wet,pool*k*.95+.45*XX(0).x);em+=vec3(.16,.26,.07)*.05*pool*k*(.2+uGlow.x);}}
//@leaf
{float a=TT-5.-length(vW.xz-EP)/150.;a=ss(2.,14.,a);if(texture(uN2,vP.xy*.31+vP.z*.13).b<a*.62)discard;}
//@carskin
{float s=ss(2.,24.,TT-5.-length(vW.xz-EP)/150.);a=mix(a,vec3(.11,.055,.026)*(.4+texture(uN2,vW.xz*.6+vW.y).r),s);g*=1.-s;}
//@air
{float a=TT-5.-length(q-EP)/150.;float k=ss(0.,8.,a)*XX(0).x;float n=turb(vec3(p.x,p.y-TT*4.,p.z)/130.);d+=.0052*k*exp(-y/26.)*ss(.46,.74,n)+.0011*k*exp(-y/190.)*ss(.4,.7,n);al=.8;}
//@airlight
li*=mix(vec3(1.),vec3(.92,1.06,.62),XX(0).x);
//@cloudlight
c*=mix(vec3(1.),vec3(.95,1.08,.62),XX(0).x);
//@lens
{float g=XX(0).x*.62;if(g>.02){float rn=0.;for(int i=0;i<3;i++){float f=float(i),k=10.+f*8.;vec2 u2=vec2(atan(D.z,D.x)*k,D.y*k);u2.y=u2.y*.10+uC*(1.6+.5*f);rn+=ss(.72,.92,textureLod(uN2,u2*vec2(.9,.35)+f*.37,0.).b*.6+textureLod(uN2,u2*vec2(2.7,.5)+f*.61,0.).r*.42)*ss(0.,40.+f*70.,l);}
c+=rn*g*(textureLod(uSky,vec2(.5,.6),7.).rgb*.9+vec3(.95,.85,.40)*uGlow.x*.020);}}
