//@common
float quakeWave(vec2 p,vec2 from,float t0,float k){float a=TT-t0-length(p-from)/420.;return a<=0.?0.:k*sin(a*2.7)*ss(0.,1.2,a)*exp(-a*.17);}
float quakeY(vec2 p){float y=quakeWave(p,EP,0.,2.5+3.*uS);for(int i=0;i<2;i++)y+=quakeWave(p,XX(i).xy,XX(i).z,(2.5+3.*uS)*XX(i).w);return y;}
//@shift
y+=quakeY(p);
//@sway
float a=TT-length(b-EP)/420.;
if(a>0.){float e=ss(0.,1.5,a)*exp(-a*.07);for(int i=0;i<2;i++){float q=TT-XX(i).z-length(b-XX(i).xy)/420.;if(q>0.)e+=XX(i).w*ss(0.,1.,q)*exp(-q*.3);}
  o.p.xz+=d*(e*pow(yn,1.4)*min(H*.03,7.)*sin(a*(5.2-H*.007)+id));}
//@street
float a=TT-length(p-EP)/420.;
float cr=abs(texture(uN2,p*.0016+.2).r-.5+.12*(n1-.5)+.03*(n2-.5));
float w=.0045*ss(0.,5.,a),ck=1.-smoothstep(w,w+.002+fw*.0012,cr);alb*=1.-.96*ck;em*=1.-ck;wet*=1.-ck;
float lp=smoothstep(w+.010,w+.002,cr)*(1.-ck)*ss(0.,2.,a);alb=mix(alb,vec3(.13,.115,.095)*(.5+n3),lp*.7);wet*=1.-.6*ss(8.,14.,TT);
float liq=ss(.60,.74,texture(uN2,p*.0009+.7).g)*ss(3.,14.,a);alb=mix(alb,vec3(.055,.047,.038)*(.6+.7*n2),liq*.85);wet=max(wet,liq*.5);
//@air
// the front itself, knocking a century of dust out of every ledge as it goes by
float r=length(q-EP),R=TT*420.,f=exp(-pow((r-R+50.)/90.,2.))*exp(-y/38.)*ss(3400.,1200.,r)*ss(.2,1.,TT);
d+=.020*f*ss(.35,.65,turb(vec3(p.x,p.y-TT*9.,p.z)/210.));
//@shore
at=9.+length(p.xz-EP)/420.;
