// where one piece of one building is, at this moment
mat3 rotAx(vec3 a,float t){a=normalize(a);float c=cos(t),s=sin(t),k=1.-c;return mat3(a.x*a.x*k+c,a.x*a.y*k+a.z*s,a.x*a.z*k-a.y*s,a.x*a.y*k-a.z*s,a.y*a.y*k+c,a.y*a.z*k+a.x*s,a.x*a.z*k+a.y*s,a.y*a.z*k-a.x*s,a.z*a.z*k+c);}
struct Pose{vec3 p;mat3 R;vec3 h;float brk,ero,cut;}; // brk: come loose. ero: how much of it has gone to pieces. cut: what is left standing
Pose pose(vec2 b,float id,float H,vec3 L,vec3 hs,float seed){
  Pose o;o.h=hs;o.R=mat3(1.);o.brk=0.;o.ero=0.;o.cut=1e6;
  o.p=vec3(b.x+L.x,L.y,b.y+L.z);
  if(uE==0)return o;
  ivec2 tx=ivec2(int(id)&127,int(id)>>7);
  vec4 A=texelFetch(uFa,tx,0),B=texelFetch(uFb,tx,0);
  float tau=uT-A.x,rate=B.z,yn=L.y/max(H,1.);int m=int(A.y+.5);
  vec2 d=A.zw;vec3 r=h3(seed);
  if(uE==1){
    float a=uT-B.w;
    if(a>0.){float e=ss(0.,1.5,a)*exp(-a*.07);o.p.xz+=d*(e*pow(yn,1.4)*min(H*.03,7.)*sin(a*(5.2-H*.007)+id));}
    o.p.y+=quakeY(b);
  }
  if(m==0||tau<=0.)return o;
  float g=9.8*rate;
  vec3 ax=r-.5+vec3(.01,.02,0.);
  // the lowest storeys often outlive the rest: a torn shell with nothing on top of it
  float keep=0.;if(m<6&&m!=4&&!(m==3&&rate>.42)&&H>9.)keep=step(.42,h1(id*5.1+.3))*min(H*.5,6.+24.*h1(id*2.3+.7)*h1(id*7.7));
  if(m==4)keep=step(.55,h1(id*5.1+.3))*min(H*.6,5.+9.*h1(id*2.3+.7));
  if(L.y-hs.y<keep-1.){float t=max(0.,tau-1.2);o.brk=ss(0.,1.6,t);o.cut=mix(L.y+hs.y+30.,keep,o.brk);o.ero=.36*o.brk;return o;}
  float gone=step(r.z,.38),lay=0.; // some of it simply ceases to be a piece of anything
  if(m==1){ // a floor gives way and everything above comes down through it
    float yb=H*(.10+.45*h1(id*3.7)),dl=L.y>yb?0.:sqrt(2.*(yb-L.y)/g),t=max(0.,tau-dl);
    float rest=landY(b)+1.+r.x*2.,y=max(rest,L.y-.5*g*t*t),p=sat((L.y-y)/max(L.y-rest,1.));
    lay=ss(0.,1.7,t-.86*sqrt(2.*max(L.y-rest,0.)/g));
    vec2 od=normalize(L.xz+(r.xz-.5)*22.+.01);
    o.p.xz+=od*(3.+H*.10*r.y)*(p*.2+lay*.8);
    if(L.y>yb)o.p.xz+=d*(L.y-yb)*.2*p*(1.-lay*.4);
    o.p.y=y+(o.p.y-L.y)*(1.-p);
    o.R=rotAx(ax,(r.z-.5)*2.4*(.12*p+.88*lay));o.brk=ss(0.,.12,p);o.ero=.30*ss(.05,.6,p)+.42*lay;
  }else if(m==2){ // it goes over like a tree, and comes apart as it goes
    float k=1.55*sqrt(9.8/max(H,14.))*rate,th=min(.06*(cosh(min(k*tau,6.))-1.),1.52);
    float lag=th*(1.-.22*yn*ss(.25,1.1,th)),tl=3.95/k;lay=ss(-.35,2.,tau-tl);
    vec3 a=vec3(d.y,0.,-d.x);vec2 pv=d*min(16.,H*.12);
    mat3 M=rotAx(a,lag);vec3 v=M*vec3(L.x-pv.x,L.y,L.z-pv.y);
    vec3 sp=(r-.5)*vec3(38.,0.,38.)*(lay+.22*ss(.5,1.4,th));
    o.p=vec3(b.x+pv.x,0.,b.y+pv.y)+v+sp;
    o.p.y=max(o.p.y,landY(o.p.xz)+1.+r.y*3.);
    o.R=M*rotAx(ax,(r.x-.5)*(1.8*lay+.4*ss(.6,1.4,th)));o.brk=ss(.10,.6,th);o.ero=.34*ss(.2,1.1,th)+.4*lay;
  }else if(m==3||m==7){ // thrown; or, frozen through, shed piece by piece
    vec3 v;float t=tau;
    if(m==3){v=vec3(d.x,0.,d.y)*(30.+rate*190.*(.35+r.x))*(.3+.7*yn);v.y=rate*85.*r.y;v+=(r.zxy-.5)*46.;g=16.;}
    else{t=max(0.,tau-(1.-yn)*8.-r.x*5.);vec2 od=normalize(L.xz+(r.xz-.5)*9.+.01);v=vec3(od.x,0.,od.y)*(2.+7.*r.y);g=11.;}
    float rest=1.+r.z*2.,tl=(v.y+sqrt(v.y*v.y+2.*g*max(L.y-rest,.1)))/g,u=min(t,tl);
    o.p+=v*u;o.p.y-=.5*g*u*u;lay=ss(-.15,.6,t-tl);
    o.p.y=max(o.p.y,landY(o.p.xz)+.6);
    o.R=rotAx(ax,(r.x-.5)*u*(m==3?3.2:1.5));
    o.brk=t>0.?ss(0.,.4,t):0.;o.ero=(m==3?.62:.34)*ss(0.,m==3?1.1:2.,t)+(m==3?.1:.34)*lay;
    if(m==3){o.h*=mix(1.,.24+.34*r.y,ss(.1,1.3,t));gone=max(gone,step(r.x,.45));lay=max(lay,.9*ss(.4,2.4,t));}
  }else if(m==4){ // the water goes through it, and takes it under
    float t=max(0.,tau-r.z*2.),s=ss(0.,2.4,t),run=(420.*(1.-exp(-t*t/(t+2.)/12.)))*(.25+r.x)*rate;
    o.p.xz+=d*run+(r.xy-.5)*80.*(1.-exp(-t/8.));
    bool flot=r.y>.86;float w=waterH(o.p.xz);
    float y=flot?w-.7+.5*sin(uT*1.1+seed):mix(L.y,landY(o.p.xz)+.8,ss(0.,2.6,t));
    o.p.y=mix(L.y,y,flot?ss(.6,3.,t):1.);
    o.R=rotAx(ax,(r.y-.5)*2.6*(1.-exp(-t/4.))+(flot?.1*sin(uT*.8+seed)*s:0.));
    o.brk=ss(0.,.35,t);o.ero=.30*ss(0.,.5,t)+.36*s;o.h*=mix(1.,flot?.08+.12*r.x:.40,ss(.0,1.6,t));gone=flot?0.:step(r.z,.6);lay=ss(.6,3.,t);
  }else if(m==5){ // drawn up into the funnel, round it, and let go
    float t=max(0.,tau-r.x*3.),tr=5.+r.y*9.,u=min(t,tr);
    vec2 P=torPath(A.x+r.x*3.+u),r0=o.p.xz-torPath(A.x+r.x*3.);
    float an=atan(r0.y,r0.x)+u*(1.1+.5*r.z),y=L.y+u*(18.+34.*r.z),rd=mix(length(r0),90.+190.*r.y+y*.22,ss(0.,4.,u));
    vec2 q=P+vec2(cos(an),sin(an))*rd;
    float w=max(0.,t-tr);vec2 tv=vec2(-sin(an),cos(an))*62.;
    float tl=sqrt(2.*max(y-2.,.1)/12.),f=min(w,tl);
    o.p=vec3(q.x+tv.x*f,y-6.*f*f,q.y+tv.y*f);o.p.y=max(landY(o.p.xz)+.5,o.p.y);
    o.R=rotAx(ax,(r.x-.5)*3.*(u+f));o.h*=mix(1.,.10+.20*r.y,ss(0.,2.2,t));o.brk=ss(0.,.7,t);o.ero=.6*ss(0.,2.,t);gone=step(r.z,.5);lay=ss(.4,2.6,t);
  }else if(m==6){ // the street beneath it is no longer there
    float t=tau,f=6.*t*t,th=min(.02*t*t,1.1);
    mat3 M=rotAx(vec3(d.y,0.,-d.x),th*(.8+.4*yn));vec3 v=M*L;
    o.p=vec3(b.x,-f,b.y)+v+(r-.5)*22.*ss(1.5,6.,t);
    o.R=M*rotAx(ax,(r.x-.5)*.35*max(0.,t-1.5));o.brk=ss(.8,3.,t);o.ero=.6*ss(1.2,7.,t);gone=0.;
    if(f>1050.)o.p.y=-9000.;
  }
  o.h*=mix(1.,m==1||m==2||m==7?.34+.22*r.y:1.,lay)*(1.-gone*lay);
  return o;
}
