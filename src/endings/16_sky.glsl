//@rest
for(int i=0;i<20;i++){vec4 h=XX(i);float a=TT-h.z;if(a<0.)continue;float R=26.+62.*h.w,r=length(p-h.xy)/R;if(r<2.6){float k=ss(0.,.7,a);y+=k*(-R*.30*(1.-ss(0.,1.,r))+R*.085*exp(-pow((r-1.15)*3.2,2.)));}}
//@street
{float glo=0.,bu=0.;for(int i=0;i<20;i++){vec4 h=XX(i);float a=TT-h.z;if(a<0.)continue;float R=26.+62.*h.w,r=length(p-h.xy)/R;if(r>5.5)continue;float an=atan(p.y-h.y,p.x-h.x),ray=ss(.42,.72,texture(uN2,vec2(an*.8+h.w*9.,r*.05)).r);
bu=max(bu,ss(1.6,1.,r)+ray*ss(5.5,1.4,r));glo=max(glo,ss(1.15,.5,r)*exp(-a/13.));}
alb=mix(alb,vec3(.028,.025,.023)*(.5+n2+.4*n3),sat(bu)*.85);wet*=1.-sat(bu);float v=pow(1.-abs(texture(uN2,p*.021).r*2.-1.),6.)+.4*n3*n3;em=em*(1.-sat(bu))+mix(vec3(1.,.14,.02),vec3(1.,.5,.16),sat(v))*glo*v*2.6;}
//@shore
at=26.+22.*h2(p.xz);
//@sky
{ // a road of wreckage, left all the way round, catching a sun that is still below the world
vec3 ax=normalize(vec3(.42,.52,-.74)),q=d;float b=dot(q,ax)-.03;vec3 e1=normalize(cross(ax,vec3(0.,1.,0.)));float an=atan(dot(q,cross(e1,ax)),dot(q,e1));
float k=XX(20).z*ss(-.01,.06,y),w=.012+.010*textureLod(uN2,vec2(an*.7,.3),0.).r;float n=textureLod(uN2,vec2(an*2.1+TT*.0012,b*9.),0.).r,g=textureLod(uN2,vec2(an*13.+TT*.004,b*37.),0.).g;
c+=vec3(1.,.90,.74)*k*exp(-pow(b/w,2.))*(.030+.26*pow(g*1.25,7.)+.05*n)+vec3(.8,.84,1.)*k*exp(-abs(b)/.05)*.006;}
