//#include common
//#include light
//#include tear
in vec3 vL,vN,vW,vV,vC;flat in vec3 vO,vH;flat in vec4 vI,vJ;flat in vec4 vF;flat in vec2 vB;flat in vec2 vK;flat in float vI2;
uniform float uMirror;uniform vec3 uHero;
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
vec3 bulb(float h){return h<.6?mix(vec3(1.,.50,.19),vec3(1.,.63,.32),h*1.6):h<.86?vec3(1.,.77,.52):h<.97?vec3(.84,.93,1.):vec3(.40,.54,1.);}
// a wall seen side on is not flat: ledges and piers catch a little light and leave a little dark below
float relief(float x,float w){return smoothstep(0.,w,x)*smoothstep(1.,1.-w,x);}
void main(){
  if(uMirror>.5&&vW.y<0.)discard;
  float id=vI.x,H=vI.y,st=vI.z,hue=vI.w,brk=vJ.x,sd=vJ.z,edge=1.;
#ifdef BROKEN
  edge=tear(vL,vC,vH,vO,vK.x,vK.y,id*.7+sd*step(1e5,vK.y));if(edge<0.)discard;
#endif
  bool ff=gl_FrontFacing!=(uMirror>.5);bool inner=vJ.y>.5||!ff;
  vec3 n=normalize(ff?vN:-vN);
  vec3 V=normalize(vW-uCam);float dist=length(vW-uCam);
  vec2 uv=abs(vO.x)>.5?vec2(vL.z,vL.y):abs(vO.z)>.5?vec2(vL.x,vL.y):vL.xz;
  bool rnd=vI2>0.&&abs(vN.y)<.5&&abs(vO.y)<.5;vec3 cn=normalize(vec3(vC.x,0.,vC.z)+1e-5);if(rnd)uv=vec2(atan(vC.z,vC.x)*floor(vI2*1.3963+.5)*.7161972*1.,vL.y);
  vec4 na=textureLod(uN2,uv*.013+id*.37,0.),nb=texture(uN2,uv*.11+id*.11);float nz=na.r;
  float fall=uT-vF.z,pw=power(vF.x,id);
  float burn=ENDED>0?ss(0.,6.,uT-vF.y):0.,flame=burn*(1.-ss(22.,48.,uT-vF.y));
  vec3 alb,em=vec3(0.);float glass=0.,ao=1.,wetr=0.;
  float day=uGlow.w,dirt=1.;
  if(inner){
    float fl=fract(uv.y/3.9);vec2 rm=floor(uv/vec2(5.,3.9));
    float slab=abs(vO.y)>.5?1.:max(step(fl,.12),step(fract(uv.x/5.),.04));
    alb=mix(vec3(.030,.027,.025)*(.4+h2(rm+id)),vec3(.15,.14,.125),slab)*(.45+1.1*nz);
    ao=mix(.35,1.,slab);
    em=HOT*flame*(1.-slab)*(.3+2.*pow(textureLod(uN2,uv*.03+vec2(0.,-uC*.15),0.).g*1.3,3.))*1.1;
  }else if(vO.y>.5||st>7.5){
    // roofs: gravel, seams, patched tar, a wet shine where it pools
    alb=vec3(.070,.068,.070)*(.45+.6*nz+.55*nb.g);
    float seam=smoothstep(.03,.0,abs(fract(uv.x/3.4+.5)-.5)/max(1.,fwidth(uv.x)*3.));alb*=1.-.25*seam;
    vec2 e=vH.xz-abs(vC.xz);float par=1.-ss(.25,.6+fwidth(uv.x),min(e.x,e.y));
    if(vO.y>.5&&st<7.5){ao=.55+.45*ss(0.,2.5,min(e.x,e.y));if(int(vJ.w)>=0)alb=mix(alb,vec3(.16,.15,.14),par*.0);wetr=ss(.52,.66,na.g)*.5;}
    if(st>7.5&&st<8.5){alb=mix(vec3(.15,.15,.145),vec3(.10,.095,.09),h1(sd))*(.55+.7*nb.r);float lv=step(.5,fract(uv.y*2.2));if(vO.y<.5)alb*=.62+.38*lv;}
    if(st>8.5&&st<9.5)alb=vec3(.16,.155,.15)*(.6+.6*nb.g);
    if(st>9.5&&st<10.5){alb=vec3(.12,.13,.14);if(vL.y>H-14.)em=vec3(1.,.95,.85)*2.6*pw;}
    if(st>10.5&&st<11.5){float pl=step(.12,fract(uv.x*2.3));alb=vec3(.10,.062,.038)*(.5+.5*pl)*(.6+.7*nb.b);}
    if(st>11.5&&st<12.5){alb=vec3(.13,.125,.12)*(.6+.6*nb.g);if(vL.y<60.)em=vec3(1.,.66,.36)*.05*pw*exp(-max(vL.y-6.,0.)*.03);}
    if(st>12.5&&st<13.5){alb=vec3(.12,.11,.10);vec2 q=vec2(uv.x,uv.y-105.);float cr=length(q),an=atan(q.x,q.y);if(vO.y<.5&&cr<7.2){ // the clock. it has always said the same time
      float tk=step(.86,cos(an*12.))*step(5.4,cr)*step(cr,6.5),hd=step(abs(q.x*cos(-.9)-q.y*sin(-.9)),.34)*step(0.,q.x*sin(-.9)+q.y*cos(-.9))*step(cr,3.9)+step(abs(q.x),.22)*step(0.,q.y)*step(cr,5.6);
      em=vec3(1.,.82,.52)*1.5*(1.-min(tk+hd,1.)*.96)*(.75+.25*cr/7.)*step(cr,6.9)*pw*(1.-ss(0.,.1,brk));}}
    if(st>13.5&&st<14.5){float rib=.7+.3*step(.12,fract(uv.x/5.4));alb=mix(vec3(.05,.10,.085),vec3(.10,.17,.15),nb.g)*rib;em=vec3(1.,.70,.40)*.085*rib*pw*(1.-brk);}
    if(st>15.5){alb=vec3(.21,.20,.185)*(.55+.6*nz)*(.85+.15*step(.03,fract(uv.y/6.)))*(1.-.35*ss(.5,.75,textureLod(uN2,vec2(uv.x*.05,uv.y*.004),0.).b));float qx=abs(fract(uv.x/48.)-.5);em=alb*vec3(1.,.76,.50)*pw*(1.-brk)*1.5*exp(-qx*qx*16.)*exp(-max(vL.y-4.,0.)*.026)*sat(.35+n.z);}
    else if(st>14.5)em=vec3(1.,.74,.44)*1.7*pw*(1.-ss(0.,.1,brk))*(.6+.4*step(.2,fract(uv.x/2.2)));
  }else{
    // 0 curtain wall  1 stone, punched  2 brick  3 ribbon  4 the tall one  5 piers  6 balconies
    vec2 cs=st<.5?vec2(4.5,3.9):st<1.5?vec2(3.2,3.6):st<2.5?vec2(2.7,3.1):st<3.5?vec2(6.,3.8):st<4.5?vec2(4.5,3.9):st<5.5?vec2(2.4,3.7):vec2(5.4,3.1);
    vec2 a=st<.5?vec2(.025,.05):st<1.5?vec2(.24,.26):st<2.5?vec2(.28,.28):st<3.5?vec2(.0,.42):st<4.5?vec2(.05,.06):st<5.5?vec2(.27,.20):vec2(.06,.10);
    vec2 b=st<.5?vec2(.975,.95):st<1.5?vec2(.76,.84):st<2.5?vec2(.72,.8):st<3.5?vec2(1.,.86):st<4.5?vec2(.95,.94):st<5.5?vec2(.73,.86):vec2(.94,.84);
    bool gls_=st<.5||(st>3.5&&st<4.5);
    vec2 g=uv/cs,fw=max(fwidth(g),1e-4);float px=max(fw.x,fw.y),nearK=1.-ss(.10,.34,px);
    vec2 ds=vO.xz;float fs=id*7.+ds.x*3.+ds.y*11.;
    float L=floor(clamp(log2(px*1.3),0.,5.)),sc=exp2(L);
    vec2 g2=floor(g/sc),f=fract(g);
    vec3 dl=normalize(vV);vec3 tn=abs(vO.x)>.5?vec3(dl.z,dl.y,-dl.x*vO.x):vec3(dl.x,dl.y,-dl.z*vO.z);if(rnd)tn=vec3(-dl.x*cn.z+dl.z*cn.x,dl.y,-dot(dl,cn));
    // the glass sits back from the wall, so from the side you see the reveal instead
    float m,rev=0.;vec2 bw=b-a;float area=bw.x*bw.y,m0=box(f,a,b,fw);
    if(!gls_&&nearK>0.){vec2 sh=tn.xy/max(tn.z,.12)*(st>5.5?1.1:.34)/cs;vec2 r=f+sh;float mi=box(r,a,b,fw);rev=m0*(1.-mi)*nearK;m=mix(m0,m0*mi,nearK);}else m=m0;
    m=mix(m,area,ss(.45,1.3,px));
    float occ=st<.5?.34:st<1.5?.27:st<2.5?.40:st<3.5?.31:st<4.5?.44:st<5.5?.24:.46;
    occ*=.30+1.4*h1(id*1.9);
    float run=h2(vec2(floor(g2.x*sc/7.)+fs,g2.y*3.+fs)),home=st==2.||st>5.5?1.:0.;
    float oc=sat(occ*mix(1.,home>.5?1.:2.4*step(.58,run),.85));
    float lt=step(h2(g2+fs*1.3+L*31.),oc);
    lt*=step(.02,fract(h2(g2*1.7+fs)+uC*.0004)); // now and then someone goes to bed
    float v=mix(lt,oc,1.-exp2(-L*.55));
    if(gls_){float q=abs(fract(g.x*3.)-.5);m*=1.-.78*smoothstep(.47-fw.x*1.5,.485,q)*(1.-ss(.1,.35,px));m*=1.-.8*(1.-smoothstep(.0,.03+fw.y,abs(f.y-.27)))*(1.-ss(.1,.35,px));}
    else{vec2 c=(f-a)/bw;float q=min(abs(c.x-.5),st==1.?abs(c.y-.55):9.);m*=1.-.85*(1.-smoothstep(.012,.03+fw.x,q))*nearK;}
    vec3 tone=bulb(home>.5||st==1.?h2(g2+fs)*.90:h1(fs+floor(g2.y/3.))*.5+h2(g2+fs)*.45);
    float amp=.22+2.1*pow(h2(g2*2.3+fs),3.);
    vec3 room=vec3(.52);
    bool hero=st>3.5&&st<4.5&&vO.z>.5&&floor(g)==uHero.xy;
#ifndef LITE
    if(px<.3){ // look in
      vec2 p=(f-a)/bw*cs;float D=cs.x*1.25;
      vec3 q=max(abs(tn),1e-4)*sign(tn+1e-6);
      float tz=D/max(q.z,.02),tx=((q.x>0.?cs.x:0.)-p.x)/q.x,ty=((q.y>0.?cs.y:0.)-p.y)/q.y,t=min(tz,min(tx,ty));
      vec3 hp=vec3(p,0.)+tn*t;vec2 rs=g2+fs;
      vec3 wall=mix(vec3(.75,.7,.62),vec3(h2(rs+5.),h2(rs+6.),h2(rs+7.)),.16);
      float s;
      if(t==ty&&q.y>0.)s=.4+4.2*box(vec2(hp.x/cs.x,fract(hp.z/2.5)),vec2(.3,.35),vec2(.7,.6),vec2(.05));
      else if(t==ty)s=.17;
      else{s=.10+.60*pow(hp.y/cs.y,1.5);if(t==tz){float w=h2(rs+9.);s*=1.-.6*box(hp.xy/cs,vec2(.15+.3*w,.4),vec2(.4+.4*w,.72),vec2(.02));s*=1.-.75*step(hp.y,.7+w)*step(w*.6,hp.x/cs.x);}else s*=.7;}
      // something standing in the middle of the floor
      float zf=D*(.3+.35*h2(rs+21.)),tf=zf/max(q.z,.02);if(tf<t){vec2 fp=p+tn.xy*tf;float fx=h2(rs+22.)*cs.x*.6;if(fp.y<.75+.6*h2(rs+23.)&&fp.x>fx&&fp.x<fx+1.1+h2(rs+24.))s*=.28;}
      vec3 rc=wall*s;
      float bl=h2(rs+13.);if(bl<.38){float cur=home>.5?.5+.5*sin(p.x*19.+3.*h2(rs)):.85+.15*sin(p.y*42.);rc=mix(rc,vec3(.34,.29,.23)*cur*(.45+.6*p.y/cs.y),home>.5?step(abs(p.x/cs.x-.5),.5)*step(bl*1.3,abs(p.x/cs.x-.5)):step(bl*2.6,p.y/cs.y+.15));}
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
#endif
    if(hero){v=1.;amp=1.9;tone=vec3(1.,.66,.36);pw=1.;L=0.;}
    float broken=ENDED>0?ss(0.,.05,brk):0.,pn_=h2(g2+fs+3.);
    if(GLASSBLOW>0)broken=max(broken,step(pn_,.8*ss(0.,4.,uT-vF.w)));
    //#hook glass
    if(hero)broken=ss(0.,.6,brk);
    float bz=HEATK>0.?1.-burn:1.;
    em=tone*room*v*amp*pw*m*(1.-broken)*(hero?1.:bz)*1.35;
    // walls
    vec3 brick=mix(vec3(.135,.060,.042),vec3(.20,.155,.118),h1(id+4.))*mix(.8,1.2,h1(id+5.));
    vec3 conc=mix(vec3(.150,.143,.135),vec3(.225,.200,.168),h1(id+8.))*mix(.7,1.1,h1(id+9.));
    alb=gls_?mix(vec3(.040,.045,.050),vec3(.075,.070,.062),h1(id+10.)):home>.5?brick:conc;
    float grime=.62+.55*nz+.38*(nb.g-.5),streak=textureLod(uN2,vec2(uv.x*.21,uv.y*.006)+id,0.).b;
    dirt=grime*(1.-.42*ss(.46,.75,streak)*(gls_?.3:1.))*mix(1.,.80,ss(18.,0.,vL.y));
    if(!gls_&&nearK>0.){
      if(st==2.){vec2 bk=uv/vec2(.24,.08);bk.x+=.5*step(.5,fract(bk.y*.5));vec2 bf=fract(bk);float bfw=max(fwidth(uv.x)/.24,1e-4);float mo=(1.-smoothstep(0.,.14+bfw,bf.x)*smoothstep(0.,.22+bfw*2.,bf.y));dirt*=mix(1.,(.84+.32*h2(floor(bk)+id))*(1.-.35*mo),1.-ss(.3,1.2,bfw));}
      else dirt*=1.-.28*(1.-smoothstep(.0,.012+fw.y,abs(f.y-.02)))*nearK;
      float led=1.-smoothstep(.0,.05+fw.y,abs(f.y-a.y+.05));alb*=1.+.55*led*nearK; // sills
      ao*=mix(1.,.62+.38*smoothstep(0.,.13,abs(f.y-b.y-.0)+step(b.y,f.y)*.13),.8*nearK);
    }
    if(st==5.){float pr=relief(f.x,.16);alb*=mix(1.,1.18-.42*pr,nearK);ao*=mix(1.,1.-.35*pr*(1.-m),nearK);}
    if(st>5.5){float rail=box(f,vec2(.03,.10),vec2(.97,.36),fw);alb=mix(alb,vec3(.10,.115,.12),rail*.7*nearK);m*=1.-rail*.55*nearK;em*=1.-rail*.55*nearK;ao*=mix(1.,.55+.45*f.y,nearK*.6);}
    ao*=1.-.55*rev;alb=mix(alb,alb*(tn.y<0.&&f.y<a.y+.3?1.35:.72),rev);em+=tone*room*v*amp*pw*rev*(1.-broken)*bz*.16;
    vec3 pane=mix(vec3(.012,.014,.017),vec3(.004),broken);
    alb=mix(alb*dirt,pane,m);
    glass=m*(1.-broken)*(gls_?1.:.7);
    // the street floor: shops, their signs, the ones with the shutter down
    float gy=vL.y;
    if(gy<4.9&&st!=8.&&(home<.5||h1(id+61.)>.35)){
      vec2 sg=vec2(uv.x/6.5,gy);float si=floor(sg.x)+fs,sf=fract(sg.x),sr=h1(si*3.1);float sw=fwidth(sg.x)+.004,yw=fwidth(gy)+.01;
      float gls=box(vec2(sf,gy),vec2(.05,.55),vec2(.95,3.35),vec2(sw,yw)),open=step(.34,sr);
      vec3 st_=bulb(h1(si+2.)*.92)*(.45+.9*h1(si+7.));
      float goods=.35+.9*textureLod(uN2,vec2(sf*.35+sr,gy*.10+sr*3.),0.).g*ss(2.6,.6,gy)+.55*ss(1.8,3.3,gy);
      vec3 shop=st_*goods*goods*1.5;float bars=.6+.4*step(.4,fract(gy*5.));
      alb=mix(vec3(.05,.047,.045)*dirt,vec3(.07,.07,.072)*bars,gls*(1.-open));glass=gls*open*.8*(1.-broken);
      em=shop*gls*open*pw*(1.-broken)*bz;
      float sb=box(vec2(sf,gy),vec2(.07,3.5),vec2(.93,4.35),vec2(sw,yw));vec3 sc_=.5+.5*cos(vec3(0.,2.1,4.2)+h1(si+11.)*6.3);sc_=mix(sc_,vec3(1.,.9,.75),.45);
      vec2 lt_=vec2(sf*15.,(gy-3.62)*3.);float gly=step(.42,h2(floor(lt_*vec2(3.,3.))+si*7.))*step(.16,fract(lt_.x))*step(0.,lt_.y)*step(lt_.y,1.8)*step(.2,sf)*step(sf,.2+.5*h1(si+12.)+.1);
      em+=sb*open*pw*(1.-broken)*bz*(sc_*.10+sc_*1.9*mix(gly,.22,ss(.02,.12,sw)))*step(.25,h1(si+14.));alb=mix(alb,sc_*.10,sb);
    }
    // fire inside
    if(HEATK>0.&&burn>0.){
      float fl=textureLod(uN2,vec2(uv.x*.02,uv.y*.013-uC*.21)+id*.17,0.).g,fl2=textureLod(uN2,vec2(uv.x*.09,uv.y*.05-uC*.62)+id,0.).r;
      float hi=ss(-.15,.1,burn*1.25-uv.y/max(H,1.)*.9+.75*(h2(vec2(floor(g.x/5.),floor(g.y/2.))+fs)-.62));
      float in_=pow(sat(fl*.7+fl2*.5),4.6)*6.2;
      em+=mix(vec3(1.,.22,.035),vec3(1.,.58,.20),sat(in_*.5))*flame*hi*m*(.05+in_)*(.4+.9*h1(id+3.));
      em+=HOT*flame*hi*(1.-m)*.10*in_*ss(.3,1.,f.y); // and licking up the wall above
      alb*=mix(1.,.10,burn*hi*ss(.0,.5,.35+nz));glass*=1.-hi*burn;
    }
    if(H>150.&&h1(id+31.)>.6&&uv.y>H-8.)em+=mix(vec3(1.,.8,.5),vec3(.45,.65,1.),step(.7,h1(id+32.)))*.75*exp(-(H-uv.y)*.42)*pw*(1.-broken);
    if(st>3.5&&st<4.5&&uv.y>356.&&uv.y<430.)em+=vec3(1.,.82,.58)*.42*(1.-m)*pw*exp(-abs(uv.y-(uv.y>371.?372.:357.))*.16)*(1.-ss(0.,.3,brk)); // the tall one, lit at its shoulders
    // the square, and its screens
    if(uv.y<44.&&uv.y>7.&&length(vB-vec2(-60.,460.))<250.&&h2(floor(uv/vec2(21.,13.))+fs)>.42){
      vec2 s=uv/vec2(21.,13.);vec2 q=fract(s);vec2 c=floor(s)+fs;float tk=floor(uC*.35+h2(c)*9.);
      vec3 pc=.5+.5*cos(vec3(0.,2.1,4.2)+h2(c+tk)*6.3+q.x*2.*h2(c+tk+1.)+uC*.4);
      pc*=.35+1.3*step(.45,textureLod(uN2,q*.06+h2(c+tk+2.),1.).r);
      vec2 dt=fract(uv*2.6);float led=mix(ss(.5,.2,length(dt-.5))*2.,1.,ss(.15,.6,fwidth(uv.x)*2.6));
      em=mix(em,mix(pc*pc,vec3(dot(pc*pc,vec3(.33))),.30)*1.05*led*pw*(1.-broken),box(q,vec2(.03,.05),vec2(.97,.95),fwidth(s)));
    }
  }
  // what has settled on it
  //#hook wall
  if(CHAR>0){float ch=ss(1.,10.,uT-(CHAR>1?vF.w:vF.y));alb*=mix(1.,.34,ch*ss(.15,.55,nz+.15));}
  if(brk>0.&&RUBSKIN>0){ // torn concrete, and the dust of everything else
    vec3 du=vec3(.118,.106,.092)*(.4+1.1*nb.r);vec3 vA=vec3(1.);vA*=RUBTINT;du*=vA;
    float up=sat(n.y*.6+.4);alb=mix(alb,du,brk*(.35+.5*up));glass*=1.-.8*brk;ao*=mix(1.,.72+.28*n.y,brk*.6);
#ifdef BROKEN
    float lip=1.-ss(0.,.07,edge);alb=mix(alb,vec3(.17,.155,.135)*(.5+nb.g),lip*.8);ao*=1.-.4*ss(.04,.12,edge)*(1.-ss(.12,.3,edge));
#endif
  }
  //#hook wall2
  vec3 c=alb*around(vW,n)*ao;
  // colour thrown up by the shops and headlights below
  if(vW.y<30.){float bp=power(blk(vB).y,3.);c+=alb*ao*vec3(1.,.70,.46)*.55*exp(-max(vW.y,0.)/6.5)*bp*(1.-sat(n.y))*exp(-length(vB)/1700.);}
  if(glass+wetr>0.){
    vec3 N=n;if(!inner&&vO.y<.5&&st!=2.){vec2 pn=vec2(h2(floor(uv/vec2(1.5,3.9))+id),h2(floor(uv/vec2(1.5,3.9))+id+9.))-.5;N=normalize(n+(vN.yzx*pn.x+vec3(0.,pn.y,0.))*.014);}
    vec3 R=reflect(V,N);float fr=.045+.955*pow(1.-sat(-dot(N,V)),5.);
    vec3 rf=skyc(vec3(R.x,abs(R.y)*.9+.02,R.z),1.);
    // other towers stand in the way of most of the sky
    vec2 q=vec2(atan(R.z,R.x)*22.,R.y*46.)+vW.xz*.004;float tw=step(R.y,.18+.35*h2(vec2(q.x*.5,id)));
    rf=mix(rf,vec3(.9,.62,.38)*.22*pow(textureLod(uN2,q*.09+id,1.).r,3.)*uGlow.x+rf*.22,tw*.85);
    float f0=st<.5||(st>3.5&&st<4.5)?.11:0.;
    c+=rf*(fr+f0)*(glass+wetr*.6);
    if(uSun.w>0.)c+=uSunC*uSun.w*pow(sat(dot(R,uSun.xyz)),900.)*14.*glass*shadow(vW,n);
  }
  o=vec4(c+em,1.);
}
