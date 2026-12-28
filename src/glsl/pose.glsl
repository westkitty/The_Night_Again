// where one piece of one building is, at this moment
mat3 rotAx(vec3 a,float t){a=normalize(a);float c=cos(t),s=sin(t),k=1.-c;return mat3(a.x*a.x*k+c,a.x*a.y*k+a.z*s,a.x*a.z*k-a.y*s,a.x*a.y*k-a.z*s,a.y*a.y*k+c,a.y*a.z*k+a.x*s,a.x*a.z*k+a.y*s,a.y*a.z*k-a.x*s,a.z*a.z*k+c);}
struct Pose{vec3 p;mat3 R;vec3 h;float brk,ero,cut;}; // brk: come loose. ero: how much of it has gone to pieces. cut: what is left standing
Pose pose(vec2 b,float id,float H,vec3 L,vec3 hs,float seed){
  Pose o;o.h=hs;o.R=mat3(1.);o.brk=0.;o.ero=0.;o.cut=1e6;
  o.p=vec3(b.x+L.x,L.y,b.y+L.z);
  float hb=hill(b);
#define DONE {o.p.y+=hb;return o;}
  if(ENDED==0)DONE
  #define LAND(q) (landY(q)-hb)
  #define SEAT(q) (waterH(q)-hb)
  ivec2 tx=ivec2(int(id)&127,int(id)>>7);
  vec4 A=texelFetch(uFa,tx,0),B=texelFetch(uFb,tx,0);
  float tau=uT-A.x,rate=B.z,yn=L.y/max(H,1.);int m=int(A.y+.5);
  vec2 d=A.zw;vec3 r=h3(seed);
  o.p.y+=shiftY(b);
  //#hook sway
  if(m==0||tau<=0.)DONE
  float g=9.8*rate;
  vec3 ax=r-.5+vec3(.01,.02,0.);
  // the lowest storeys often outlive the rest: a torn shell with nothing on top of it
  float keep=0.;if(KEEPS>0&&m<8&&m!=6&&m!=4&&!(m==3&&rate>.42)&&H>9.)keep=step(.42,h1(id*5.1+.3))*min(H*.5,6.+24.*h1(id*2.3+.7)*h1(id*7.7));
  if(m==4)keep=step(.55,h1(id*5.1+.3))*min(H*.6,5.+9.*h1(id*2.3+.7));
  if(L.y-hs.y<keep-1.){float t=max(0.,tau-1.2);o.brk=ss(0.,1.6,t);o.cut=mix(L.y+hs.y+30.,keep,o.brk);o.ero=.36*o.brk;DONE}
  float gone=step(r.z,.38),lay=0.; // some of it simply ceases to be a piece of anything
  if(MECH(1)&&m==1){ // a floor gives way and everything above comes down through it
    float yb=H*(.10+.45*h1(id*3.7)),dl=L.y>yb?0.:sqrt(2.*(yb-L.y)/g),t=max(0.,tau-dl);
    float rest=LAND(b)+1.+r.x*2.,y=max(rest,L.y-.5*g*t*t),p=sat((L.y-y)/max(L.y-rest,1.));
    lay=ss(0.,1.7,t-.86*sqrt(2.*max(L.y-rest,0.)/g));
    vec2 od=normalize(L.xz+(r.xz-.5)*22.+.01);
    o.p.xz+=od*(3.+H*.10*r.y)*(p*.2+lay*.8);
    if(L.y>yb)o.p.xz+=d*(L.y-yb)*.2*p*(1.-lay*.4);
    o.p.y=y+(o.p.y-L.y)*(1.-p);
    o.R=rotAx(ax,(r.z-.5)*2.4*(.12*p+.88*lay));o.brk=ss(0.,.12,p);o.ero=.30*ss(.05,.6,p)+.42*lay;
  }else if(MECH(2)&&m==2){ // it goes over like a tree, and comes apart as it goes
    float k=1.55*sqrt(9.8/max(H,14.))*rate,th=min(.06*(cosh(min(k*tau,6.))-1.),1.52);
    float lag=th*(1.-.22*yn*ss(.25,1.1,th)),tl=3.95/k;lay=ss(-.35,2.,tau-tl);
    vec3 a=vec3(d.y,0.,-d.x);vec2 pv=d*min(16.,H*.12);
    mat3 M=rotAx(a,lag);vec3 v=M*vec3(L.x-pv.x,L.y,L.z-pv.y);
    vec3 sp=(r-.5)*vec3(38.,0.,38.)*(lay+.22*ss(.5,1.4,th));
    o.p=vec3(b.x+pv.x,0.,b.y+pv.y)+v+sp;
    o.p.y=max(o.p.y,LAND(o.p.xz)+1.+r.y*3.);
    o.R=M*rotAx(ax,(r.x-.5)*(1.8*lay+.4*ss(.6,1.4,th)));o.brk=ss(.10,.6,th);o.ero=.34*ss(.2,1.1,th)+.4*lay;
  }else if((MECH(3)||MECH(7))&&(m==3||m==7)){ // thrown; or, frozen through, shed piece by piece
    vec3 v;float t=tau;
    if(m==3){v=vec3(d.x,0.,d.y)*(30.+rate*190.*(.35+r.x))*(.3+.7*yn);v.y=rate*85.*r.y;v+=(r.zxy-.5)*46.;g=16.;}
    else{t=max(0.,tau-(1.-yn)*8.-r.x*5.);vec2 od=normalize(L.xz+(r.xz-.5)*9.+.01);v=vec3(od.x,0.,od.y)*(2.+7.*r.y);g=11.;}
    float rest=1.+r.z*2.,tl=(v.y+sqrt(v.y*v.y+2.*g*max(L.y-rest,.1)))/g,u=min(t,tl);
    o.p+=v*u;o.p.y-=.5*g*u*u;lay=ss(-.15,.6,t-tl);
    o.p.y=max(o.p.y,LAND(o.p.xz)+.6);
    o.R=rotAx(ax,(r.x-.5)*u*(m==3?3.2:1.5));
    o.brk=t>0.?ss(0.,.4,t):0.;o.ero=(m==3?.62:.34)*ss(0.,m==3?1.1:2.,t)+(m==3?.1:.34)*lay;
    if(m==3){o.h*=mix(1.,.24+.34*r.y,ss(.1,1.3,t));gone=max(gone,step(r.x,.45));lay=max(lay,.9*ss(.4,2.4,t));}
  }else if(MECH(4)&&m==4){ // the water goes through it, and takes it under
    float t=max(0.,tau-r.z*2.),s=ss(0.,2.4,t),run=(420.*(1.-exp(-t*t/(t+2.)/12.)))*(.25+r.x)*rate;
    o.p.xz+=d*run+(r.xy-.5)*80.*(1.-exp(-t/8.));
    bool flot=r.y>.86;float w=SEAT(o.p.xz);
    float y=flot?w-.7+.5*sin(uT*1.1+seed):mix(L.y,LAND(o.p.xz)+.8,ss(0.,2.6,t));
    o.p.y=mix(L.y,y,flot?ss(.6,3.,t):1.);
    o.R=rotAx(ax,(r.y-.5)*2.6*(1.-exp(-t/4.))+(flot?.1*sin(uT*.8+seed)*s:0.));
    o.brk=ss(0.,.35,t);o.ero=.30*ss(0.,.5,t)+.36*s;o.h*=mix(1.,flot?.08+.12*r.x:.40,ss(.0,1.6,t));gone=flot?0.:step(r.z,.6);lay=ss(.6,3.,t);
  }
#if MECHS&32
  else if(m==5){ // drawn up into the funnel, round it, and let go
    float t=max(0.,tau-r.x*3.),tr=5.+r.y*9.,u=min(t,tr);
    vec2 P=torPath(A.x+r.x*3.+u),r0=o.p.xz-torPath(A.x+r.x*3.);
    float an=atan(r0.y,r0.x)+u*(1.1+.5*r.z),y=L.y+u*(18.+34.*r.z),rd=mix(length(r0),90.+190.*r.y+y*.22,ss(0.,4.,u));
    vec2 q=P+vec2(cos(an),sin(an))*rd;
    float w=max(0.,t-tr);vec2 tv=vec2(-sin(an),cos(an))*62.;
    float tl=sqrt(2.*max(y-2.,.1)/12.),f=min(w,tl);
    o.p=vec3(q.x+tv.x*f,y-6.*f*f,q.y+tv.y*f);o.p.y=max(LAND(o.p.xz)+.5,o.p.y);
    o.R=rotAx(ax,(r.x-.5)*3.*(u+f));o.h*=mix(1.,.10+.20*r.y,ss(0.,2.2,t));o.brk=ss(0.,.7,t);o.ero=.6*ss(0.,2.,t);gone=step(r.z,.5);lay=ss(.4,2.6,t);
  }
#endif
  else if(MECH(6)&&m==6){ // the street beneath it is no longer there
    float t=tau,f=6.*t*t,th=min(.02*t*t,1.1);
    mat3 M=rotAx(vec3(d.y,0.,-d.x),th*(.8+.4*yn));vec3 v=M*L;
    o.p=vec3(b.x,-f,b.y)+v+(r-.5)*22.*ss(1.5,6.,t);
    o.R=M*rotAx(ax,(r.x-.5)*.35*max(0.,t-1.5));o.brk=ss(.8,3.,t);o.ero=.6*ss(1.2,7.,t);gone=0.;
    if(f>1050.)o.p.y=-9000.;
  }

#if MECHS>>8
  vec4 K=texelFetch(uFc,tx,0);
#endif
#if MECHS&256
  if(m==8){ // the ground lets go of it. K: how fast, how high, when it is let go of, how far it drifts
    float t=tau,v=K.x,u=v*t*t/(t+5.),rise=HOLD>0?u:K.y*(1.-exp(-u/K.y)),back=max(0.,uT-K.z),fall=back>0.?10.*back*back:0.;
    float sp=ss(4.,34.,t),spin=(h1(id*3.1)-.5)*.05*t*sat(t*.1);
    mat3 M=rotAx(vec3(h1(id*1.7)-.5,.35,h1(id*2.9)-.5),spin);
    vec3 c=vec3(0.,H*.42,0.),v3=M*(L-c);
    v3*=1.+sp*(.10+.55*r.y*r.x)*KSPREAD;v3+=(r-.5)*vec3(26.,40.,26.)*sp*sp*KSPREAD;
    vec2 at=b+d*K.w*ss(0.,40.,t)+v3.xz;float y0=c.y+rise+v3.y+4.*sin(uT*.5+id)*sp;
    float fl=LAND(at)+1.5+r.y*3.,y=max(fl,y0-fall),ld=back>0.?ss(0.,1.2,back-sqrt(max(y0-fl,0.)/10.)):0.;
    o.p=vec3(at.x+(r.x-.5)*30.*ld,y,at.y+(r.z-.5)*30.*ld);
    o.R=HOLD==1?M:M*rotAx(ax,(r.x-.5)*(sp*1.4+.03*t*sp+ld*2.));
    o.brk=ss(0.,.8,t);o.ero=.13+.22*sp+.35*ld;o.h*=mix(1.,.45+.2*r.y,ld);gone=step(r.z,.40);lay=ld;
    if(HOLD==1){gone=0.;o.brk=.002;o.ero=0.;}if(HOLD>0)o.h*=1.-ss(.84,.97,rise/K.y); // taken whole, with its lights on
  }
#endif
#if MECHS&512
  if(m==9){ // the slope it stands on goes, and it goes with it. K: how far, how fast, how much it turns
    float s=1.-exp(-tau*tau/(tau+3.)*K.y),go=K.x*s;vec2 at=b+d*go;
    float th=K.z*ss(.02,.5,s);mat3 M=rotAx(vec3(d.y,(h1(id*3.3)-.5)*1.5,-d.x),th);
    float bk=ss(.12,.85,s+.25*(r.x-.5)),sink=min(H*.35,9.)*ss(0.,.6,s);
    vec3 v=M*vec3(L.x,L.y-sink,L.z)+(r-.5)*vec3(84.,5.,84.)*bk*bk;
    float bed=landY(at+v.xz)-hb,y=landY(at)-hb+v.y;
    float fallen=bed+1.+r.y*3.;y=mix(y,min(y,mix(y,fallen,ss(.2,1.,bk))),1.);
    o.p=vec3(at.x+v.x,max(y,bed-6.),at.y+v.z);o.R=M*rotAx(ax,(r.x-.5)*2.2*bk);
    o.brk=ss(.01,.12,s);o.ero=.12*ss(0.,.3,s)+.5*bk;gone=step(r.z,.5);lay=bk;
  }
#endif
#if MECHS&1024
  if(m==10){ // it falls, in the direction that is now down. K: the middle, how long the fall takes
    vec3 C=vec3(K.x,K.y-hb,K.z);float t=max(0.,tau-(1.-yn)*5.-r.x*4.),k=sat(t/K.w),k2=k*k*(1.6-.6*k);
    vec3 v=o.p-C;float l=length(v),nl=max(l*(1.-k2),1.);
    float an=5.2*k*k*k+1.1*k2;vec3 q=v/l;q=vec3(q.x*cos(an)-q.z*sin(an),q.y*(1.-.75*k),q.x*sin(an)+q.z*cos(an));q=normalize(q);
    o.p=C+q*nl;vec3 u=abs(q.y)>.95?vec3(1.,0.,0.):vec3(0.,1.,0.),s=normalize(cross(u,q));mat3 Q=mat3(s,q,cross(s,q));
    float str=ss(.05,.7,k);mat3 W=rotAx(ax,(r.x-.5)*t*.35);
    o.R=str>.35?Q:W;float sq=mix(1.,.30,str);o.h=vec3(hs.x*sq,hs.y*mix(1.,2.8,str),hs.z*sq)*(1.-ss(.90,1.,k));
    o.brk=ss(0.,.3,t);o.ero=.42*ss(0.,.45,k);gone=0.;lay=0.;
  }
#endif
#if MECHS&2048
  if(m==11){ // something comes down on it from above. K.x: how long that takes
    float un=K.y>0.?ss(0.,K.z,uT-K.y):0.;if(un>=1.)DONE // whatever it was has got up again
    float cl=mix(mix(H+2.,2.,sat(tau/K.x)*sat(tau/K.x)),H+2.,un),top=L.y+hs.y,p=sat((top-cl)/max(top,1.));
    vec2 od=normalize(L.xz+(r.xz-.5)*20.+.01);
    float y=min(L.y,max(cl-hs.y*.3,LAND(b)+.8+r.x*2.5));
    o.p.y+=y-L.y;o.p.xz+=od*(6.+H*.16*r.y)*p;o.h.y*=mix(1.,.20,p);o.h.xz*=1.+.25*p;
    o.R=rotAx(ax,(r.x-.5)*.9*p);o.brk=ss(0.,.05,p);o.ero=.10*ss(0.,.3,p)+.44*p;lay=ss(0.,1.5,tau-K.x)*(1.-un);gone=step(r.z,.30);
  }
#endif
#if MECHS&4096
  if(m==12){ // the wind takes what it can reach, a panel at a time. K.x: how much, K.y: over how long, K.z: how hard
    float reach=mix(.35,1.,yn)*K.x,when=r.x*K.y*(1.3-yn*.6);
    if(r.z<reach&&tau>when){
      float t=tau-when,g2=4.5,vy=5.+9.*r.y;vec2 w2=d*K.z*(.7+.6*r.x);
      float fl=LAND(b)+.6,tl=(vy+sqrt(vy*vy+2.*g2*max(L.y-fl,.1)))/g2,u=min(t,tl);
      o.p.xz+=w2*u*(1.-exp(-u*.9))+vec2(-d.y,d.x)*sin(u*2.+seed)*8.*sat(u);o.p.y+=vy*u-.5*g2*u*u;o.p.y=max(o.p.y,LAND(o.p.xz)+.5);
      o.R=rotAx(ax,(r.y-.3)*u*4.);o.h*=vec3(.55,.35,.55)*mix(1.,.55,r.y);o.brk=ss(0.,.25,t);o.ero=.30+.25*ss(0.,1.,u);gone=step(r.y,.5);lay=ss(0.,1.,t-tl);
    }else{gone=0.;o.ero=.16*K.x*ss(0.,K.y,tau);o.brk=o.ero>.03?.5:0.;}
  }
#endif
#if MECHS&8192
  if(m==13){ // eaten away until only the frame is left, and then not that. K.x: how long, K.y: when the frame sags
    float a=ss(0.,K.x,tau-(1.-yn)*K.x*.35-r.x*K.x*.18),sg=max(0.,uT-K.y-r.y*2.);
    o.brk=ss(0.,.04,a);o.ero=2.+a;gone=0.;
    if(sg>0.){float k=ss(0.,7.,sg);vec2 e=d*L.y*.55*k*k;o.p.xz+=e+(r.xz-.5)*12.*k*yn;o.p.y+=(max(LAND(b)+.8+r.x*2.,L.y*(1.-.90*k*(.35+.65*yn)))-L.y);o.R=rotAx(vec3(d.y,.1,-d.x),k*(.5+.8*yn));o.h.y*=1.-.35*k;}
  }
#endif
#if MECHS&16384
  if(m==14){ // cut through, cleanly, at a slant; the top half slides off. K.x: the height of the cut
    float cy=K.x+dot(L.xz,d)*-.35;
    if(L.y-hs.y>=K.x-2.){
      float t=max(0.,tau-1.1),s=min(1.9*t*t,26.),k=max(0.,t-3.1),th=min(.05*(cosh(min(k*1.25,5.))-1.)+.05*ss(0.,3.,t),1.9),f=5.2*k*k;
      vec3 a=vec3(d.y,0.,-d.x);mat3 M=rotAx(a,th);vec3 pv=vec3(0.,K.x,0.),v=M*(L-pv)+pv;
      o.p=vec3(b.x+d.x*(s+6.*k)+v.x,v.y-s*.35-f,b.y+d.y*(s+6.*k)+v.z);
      float fl=LAND(o.p.xz)+1.+r.y*3.;lay=ss(-3.,8.,fl-o.p.y);o.p.y=max(o.p.y,fl);o.p.xz+=(r.xz-.5)*36.*lay;
      o.R=M*rotAx(ax,(r.x-.5)*(1.9*lay+.12*k));o.brk=ss(.6,1.2,tau);o.ero=.06*ss(0.,1.,t)+.12*sat(k*.3)+.42*lay;
    }else{gone=0.;o.brk=ss(.6,1.2,tau);o.ero=.03;}
  }
#endif
#if MECHS&32768
  if(m==15){ // it leans, and stays leaning. K.x: how far, K.y: over how long, K.z: how far it settles
    float k=ss(0.,1.,tau/K.y);mat3 M=rotAx(vec3(d.y,0.,-d.x),K.x*k);vec2 pv=d*min(14.,H*.1);
    vec3 v=M*vec3(L.x-pv.x,L.y,L.z-pv.y);o.p=vec3(b.x+pv.x+v.x,v.y-K.z*k,b.y+pv.y+v.z);o.R=M;gone=0.;
    float cr=step(r.z,.20)*k;o.brk=cr;o.ero=.20*cr;
  }
#endif
  o.h*=mix(1.,m==1||m==2||m==7||m==14||m==9?.34+.22*r.y:1.,lay)*(1.-gone*lay);
  DONE
}
