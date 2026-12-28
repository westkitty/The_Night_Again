//#include common
//#include light
in vec3 vL,vN,vW,vV,vC;flat in vec3 vO,vH;flat in vec4 vI,vJ;flat in vec4 vF;flat in vec2 vB;
uniform float uMirror,uJag;uniform vec3 uHero;
layout(location=0) out vec4 o;
float box(vec2 f,vec2 a,vec2 b,vec2 w){vec2 q=smoothstep(a-w*.5,a+w*.5,f)*(1.-smoothstep(b-w*.5,b+w*.5,f));return q.x*q.y;}
float el(vec2 p,vec2 c,vec2 r){return length((p-c)/r)-1.;}
// who has been sitting in the one window all along
float cat(vec2 p){
  float d=min(el(p,vec2(3.2,.62),vec2(.34,.6)),el(p,vec2(3.14,1.36),vec2(.25,.22)));
  d=min(d,el(p,vec2(3.3,.3),vec2(.46,.3)));
  vec2 e=vec2(abs(p.x-3.14),p.y);
  d=min(d,max(max(-(e.y-1.42),e.x-.25),(e.y-1.72)*.9+abs(e.x-.17)*2.1));
  float t=abs(length(p-vec2(3.78,.36))-.26);d=min(d,p.y<.42?(t-.055)*5.:1.);
  return d;
}
vec3 bulb(float h){return h<.55?vec3(1.,.56,.24):h<.8?vec3(1.,.76,.5):h<.95?vec3(.82,.93,1.):vec3(.35,.5,1.);}
void main(){
  if(uMirror>.5&&vW.y<0.)discard;
  float id=vI.x,H=vI.y,st=vI.z,hue=vI.w,brk=vJ.x,sd=vJ.z;
  bool ff=gl_FrontFacing!=(uMirror>.5);bool inner=vJ.y>.5||!ff;
  vec3 n=normalize(ff?vN:-vN);
  vec3 V=normalize(vW-uCam);
  vec2 uv=abs(vO.x)>.5?vec2(vL.z,vL.y):abs(vO.z)>.5?vec2(vL.x,vL.y):vL.xz;
  float nz=textureLod(uN2,uv*.013+id*.37,0.).r;
  if(uJag>.5&&brk>0.){ // torn edges: nothing breaks along a ruled line
    vec3 e=vH-abs(vC);e+=abs(vO)*1e3;float m=min(e.x,min(e.y,e.z));
    float t=texture(uN2,uv*.031+sd*.13).g*.65+texture(uN2,uv*.11+sd*.7).r*.35;
    if(m<(t-.28)*brk*min(8.,min(vH.x,vH.z)*.95))discard;
  }
  float fall=uT-vF.z,pw=power(vF.x,id);
  float burn=uE>0?ss(0.,6.,uT-vF.y):0.,flame=burn*(1.-ss(22.,48.,uT-vF.y));
  vec3 alb,em=vec3(0.);float glass=0.,rough=1.;
  float day=uGlow.w;
  if(inner){
    float fl=fract(uv.y/3.9);vec2 rm=floor(uv/vec2(5.,3.9));
    float slab=abs(vO.y)>.5?1.:max(step(fl,.14),step(fract(uv.x/5.),.05));
    alb=mix(vec3(.05,.045,.04)*(.4+h2(rm+id)),vec3(.24,.225,.21),slab)*(.55+.9*nz);
    em=HOT*flame*(1.-slab)*(.6+2.2*textureLod(uN2,uv*.03+vec2(0.,-uC*.15),0.).g)*1.3;
  }else if(vO.y>.5||st>7.5){
    alb=vec3(.085,.085,.09)*(.6+.8*nz);
    if(st>7.5&&st<8.5)alb=vec3(.2,.19,.18);
    if(st>9.5){alb=vec3(.12,.13,.14);if(vL.y>H-14.)em=vec3(1.,.95,.85)*2.6*pw;}
  }else{
    vec2 cs=st<.5?vec2(4.5,3.9):st<1.5?vec2(3.2,3.6):st<2.5?vec2(2.7,3.1):st<3.5?vec2(6.,3.8):vec2(4.5,3.9);
    vec2 a=st<.5?vec2(.025,.05):st<1.5?vec2(.24,.26):st<2.5?vec2(.28,.28):st<3.5?vec2(.0,.42):vec2(.05,.06);
    vec2 b=st<.5?vec2(.975,.95):st<1.5?vec2(.76,.84):st<2.5?vec2(.72,.8):st<3.5?vec2(1.,.86):vec2(.95,.94);
    vec2 g=uv/cs,fw=max(fwidth(g),1e-4);float px=max(fw.x,fw.y);
    vec2 ds=vO.xz;float fs=id*7.+ds.x*3.+ds.y*11.;
    float L=floor(clamp(log2(px*1.3),0.,5.)),sc=exp2(L);
    vec2 g2=floor(g/sc),f=fract(g);
    float occ=st<.5?.36:st<1.5?.3:st<2.5?.42:st<3.5?.34:.44;
    occ*=.35+1.3*h1(id*1.9);
    float run=h2(vec2(floor(g2.x*sc/7.)+fs,g2.y*3.+fs));
    float oc=sat(occ*mix(1.,st==2.?1.:2.4*step(.58,run),.85));
    float lt=step(h2(g2+fs*1.3+L*31.),oc);
    // now and then someone goes to bed
    lt*=step(.02,fract(h2(g2*1.7+fs)+uC*.0004));
    float v=mix(lt,oc,1.-exp2(-L*.55));
    vec2 bw=b-a;float area=bw.x*bw.y;
    float m=mix(box(f,a,b,fw),area,ss(.45,1.3,px));
    if(st<.5||st>3.5){float q=abs(fract(g.x*3.)-.5);m*=1.-.75*smoothstep(.47-fw.x*1.5,.485,q)*(1.-ss(.1,.35,px));m*=1.-.8*(1.-smoothstep(.0,.03+fw.y,abs(f.y-.27)))*(1.-ss(.1,.35,px));}
    vec3 tone=bulb(st==2.||st==1.?h2(g2+fs)*.93:h1(fs+floor(g2.y/3.))*.5+h2(g2+fs)*.45);
    float amp=.3+2.*pow(h2(g2*2.3+fs),2.6);
    vec3 room=vec3(.62);
    vec3 dl=normalize(vV);vec3 tn=abs(vO.x)>.5?vec3(dl.z,dl.y,-dl.x*vO.x):vec3(dl.x,dl.y,-dl.z*vO.z);
    bool hero=st>3.5&&st<4.5&&vO.z>.5&&floor(g)==uHero.xy;
    if(px<.3){ // look in
      vec2 p=(f-a)/(b-a)*cs;float D=cs.x*1.25;
      vec3 q=max(abs(tn),1e-4)*sign(tn+1e-6);
      float tz=D/max(q.z,.02),tx=((q.x>0.?cs.x:0.)-p.x)/q.x,ty=((q.y>0.?cs.y:0.)-p.y)/q.y,t=min(tz,min(tx,ty));
      vec3 hp=vec3(p,0.)+tn*t;vec2 rs=g2+fs;
      vec3 wall=mix(vec3(.75,.7,.62),vec3(h2(rs+5.),h2(rs+6.),h2(rs+7.)),.13);
      float s;
      if(t==ty&&q.y>0.)s=.4+4.5*box(vec2(hp.x/cs.x,fract(hp.z/2.5)),vec2(.3,.35),vec2(.7,.6),vec2(.05));
      else if(t==ty)s=.2;
      else{s=.12+.62*pow(hp.y/cs.y,1.5);if(t==tz){float w=h2(rs+9.);s*=1.-.6*box(hp.xy/cs,vec2(.15+.3*w,.4),vec2(.4+.4*w,.72),vec2(.02));s*=1.-.7*step(hp.y,.7+w)*step(w*.6,hp.x/cs.x);}else s*=.75;}
      vec3 rc=wall*s;
      float bl=h2(rs+13.);if(bl<.34)rc=mix(rc,vec3(.3,.28,.25)*(.85+.15*sin(p.y*42.))*(.5+.7*p.y/cs.y),step(bl*2.6,p.y/cs.y+.15));
      room=mix(rc,room,ss(.12,.3,px));
      if(hero){
        float l=length(hp.xy-vec2(1.,1.5));
        rc=vec3(.95,.72,.45)*(.35+1.9*exp(-l*1.1));
        rc=mix(rc,vec3(.2,.1,.06),t==tz?box(hp.xy,vec2(2.,1.9),vec2(3.3,3.1),vec2(.05))*.8:0.);
        vec2 lp=p-vec2(1.,0.);if(abs(lp.x)<.045&&lp.y<1.25)rc=vec3(.05);
        if(lp.y>1.2&&lp.y<1.75&&abs(lp.x)<.48-.35*(lp.y-1.2))rc=vec3(2.6,1.7,.85);
        float c=cat(p);float aa=max(fwidth(c),.01);rc=mix(vec3(.012,.009,.007),rc,smoothstep(-aa,aa,c));
        room=rc;
      }
    }
    if(hero){v=1.;amp=1.9;tone=vec3(1.,.66,.36);pw=1.;L=0.;}
    float broken=uE>0?ss(0.,.05,brk):0.;
    if(uE==3||uE==1||uE==5)broken=max(broken,step(h2(g2+fs+3.),.8*ss(0.,4.,uT-vF.w)));
    if(uE==7)broken=max(broken,step(h2(g2+fs+3.),.75*ss(9.,17.,uT-vF.w)));
    if(uE==8)broken=max(broken,step(h2(g2+fs+3.),ss(4.,24.,uT)));
    if(hero)broken=ss(0.,.6,brk);
    float bz=uE==8?0.:1.-burn;
    em=tone*room*v*amp*pw*m*(1.-broken)*(hero?1.:bz)*1.5;
    // walls
    vec3 brick=mix(vec3(.2,.1,.07),vec3(.3,.25,.2),h1(id+4.));
    vec3 conc=mix(vec3(.24,.23,.22),vec3(.34,.31,.27),h1(id+8.));
    alb=st<.5||st>3.5?vec3(.05,.055,.06):st==2.?brick:conc;
    alb*=.72+.55*nz;
    float mull=st<.5||st>3.5?1.:0.;
    vec3 pane=mix(vec3(.018,.02,.024),vec3(.01),broken);
    alb=mix(alb,pane,m);
    glass=m*(1.-broken)*(mull>.5?1.:.6);
    // fire inside
    if(burn>0.&&uE!=8){
      float fl=textureLod(uN2,vec2(uv.x*.02,uv.y*.013-uC*.21)+id*.17,0.).g;
      float hi=ss(-.15,.1,burn*1.25-uv.y/max(H,1.)*.9+.75*(h2(vec2(floor(g.x/5.),floor(g.y/2.))+fs)-.62));
      em+=HOT*vec3(1.,1.1,1.2)*flame*hi*m*(.12+7.*pow(fl,3.6))*(.4+.9*h1(id+3.));
      alb*=mix(1.,.14,burn*hi);glass*=1.-hi*burn;
    }
    // lit crowns
    if(H>150.&&h1(id+31.)>.6&&uv.y>H-8.)em+=mix(vec3(1.,.8,.5),vec3(.45,.65,1.),step(.7,h1(id+32.)))*.75*exp(-(H-uv.y)*.42)*pw*(1.-broken);
    // the square, and its screens
    if(uv.y<44.&&uv.y>7.&&length(vB-vec2(-60.,460.))<250.&&h2(floor(uv/vec2(21.,13.))+fs)>.42){
      vec2 s=uv/vec2(21.,13.);vec2 q=fract(s);vec2 c=floor(s)+fs;float tk=floor(uC*.35+h2(c)*9.);
      vec3 pc=.5+.5*cos(vec3(0.,2.1,4.2)+h2(c+tk)*6.3+q.x*2.*h2(c+tk+1.)+uC*.4);
      pc*=.35+1.3*step(.45,textureLod(uN2,q*.06+h2(c+tk+2.),1.).r);
      em=mix(em,pc*pc*3.2*pw*(1.-broken),box(q,vec2(.03,.05),vec2(.97,.95),fwidth(s)));
    }
  }
  // what has settled on it
  if(uE==7){
    float a=uT-vF.w,up=ss(0.,1.,a*.055*1.3-uv.y/max(H,1.)+.25*nz)*ss(0.,3.,a);
    float ic=up*(.74+.26*ss(.3,.7,texture(uN2,uv*.11).r));
    alb=mix(alb,vec3(.62,.74,.86),ic*(vO.y>.5?1.:.85));glass*=1.-ic*.7;em*=1.-ic*.75;
  }
  if(uE==8){
    float gr=ss(.0,1.,ss(8.,58.,uT)*1.35-mix(uv.y,vW.y,sat(brk*2.))/(60.+70.*h1(id))*.6-.35+.75*(nz-.35));
    alb=mix(alb,alb*vec3(.55,.5,.44),ss(3.,20.,uT));
    vec3 lf=mix(vec3(.022,.042,.012),vec3(.085,.11,.032),texture(uN2,uv*.09).g)*(.6+.8*texture(uN2,uv*.37).r);
    alb=mix(alb,lf,gr);glass*=1.-gr;
  }
  if(uE==3||uE==4){float ch=ss(1.,10.,uT-(uE==3?vF.w:vF.y));alb*=mix(1.,.38,ch);}
  if(brk>0.&&uE!=7&&uE!=8)alb=mix(alb,vec3(.2,.185,.165)*(.6+.7*nz),brk*.45);
  vec3 c=alb*around(vW,n);
  // the street's own light, climbing the walls
  float bp=power(blk(vB).y,3.);
  c+=alb*lampC(vB)*1.5*exp(-max(vW.y,0.)/9.)*bp*(1.-sat(n.y))*step(vW.y,H);
  if(glass>0.){
    vec3 R=reflect(V,n);float fr=.045+.955*pow(1.-sat(-dot(n,V)),5.);
    vec3 rf=skyc(vec3(R.x,abs(R.y)*.9+.02,R.z),1.);
    // other towers stand in the way of most of the sky
    vec2 q=vec2(atan(R.z,R.x)*22.,R.y*46.)+vW.xz*.004;float tw=step(R.y,.18+.35*h2(vec2(q.x*.5,id)));
    rf=mix(rf,vec3(.9,.66,.44)*.3*pow(textureLod(uN2,q*.09+id,1.).r,3.)*uGlow.x+rf*.25,tw*.85);
    float f0=st<.5||st>3.5?.13:0.;
    c+=rf*(fr+f0)*glass;
    if(uSun.w>0.)c+=uSunC*uSun.w*pow(sat(dot(R,uSun.xyz)),900.)*14.*glass*shadow(vW,n);
  }
  o=vec4(c+em,1.);
}
