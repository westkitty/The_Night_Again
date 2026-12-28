//@rest
for(int i=0;i<4;i++){vec4 h=XX(i);float a=TT-h.z;if(a<-1.)continue;float l=length(p-h.xy);if(l<130.)y+=ss(-1.,1.5,a)*(7.*exp(-pow((l-52.)/14.,2.))-34.*ss(46.,18.,l)*ss(0.,3.,a));}
//@street
for(int i=0;i<4;i++){vec4 h=XX(i);float a=TT-h.z;if(a<-3.)continue;vec2 v=p-h.xy;float l=length(v),an=atan(v.y,v.x),R=110.*ss(-3.,2.,a);float ck=ss(.07,.0,abs(texture(uN2,vec2(an*1.3,l*.006)+h.x).r-.5))*ss(R,R*.4,l);float k=ss(62.,46.,l)*ss(0.,2.,a);
alb=mix(alb,vec3(.040,.034,.030)*(.4+n2+.5*n3),max(k,ck*.8));wet*=1.-max(k,ck);em=em*(1.-max(k,ck))+vec3(.35,.95,.95)*(ck*.5+ss(26.,8.,l)*.9*ss(0.,2.,a))*exp(-max(a,0.)/22.);}
//@wall2
if(brk>0.){em+=mix(vec3(.45,.40,1.),vec3(.25,1.,.85),nb.r)*.035*step(.90,fract(vL.y/9.+nb.g*.3))*(1.+2.*XX(8).x);}
//@wall
{float a=uT-vF.w;if(a>0.&&brk<=0.&&vF.z<1e5){float v=ss(.020,.0,abs(texture(uN2,uv*vec2(.021,.007)+id*.3).r-.5))*ss(0.,16.,a);em+=vec3(.25,.85,.90)*v*.16;}}
