//#include common
//#include light
in vec3 vW;in float vD;uniform sampler2D uMir;uniform vec2 uRes;
layout(location=0) out vec4 o;
void main(){
  vec2 p=vW.xz;vec3 V=normalize(vW-uCam);float dist=length(vW-uCam);
  vec3 n=normalize(cross(dFdy(vW),dFdx(vW)));if(n.y<0.)n=-n;
  float n1=texture(uN2,p*.0061).r,n2=texture(uN2,p*.047).g,n3=texture(uN2,p*.29).r,n4=texture(uN2,p*1.3).b;
  float fw=max(length(dFdx(p)),length(dFdy(p)));
  bool city=abs(p.x)<3000.&&p.y>-2604.&&p.y<coast(p.x)-1.;
  vec3 alb=vec3(.035,.040,.030)*(.5+n1),em=vec3(0.);float wet=0.,gao=1.;
  float bp=0.;vec2 bump=vec2(0.);
  if(city){
    vec4 B=blk(p);bp=power(B.y,h2(floor(p/PITCH)));
    vec2 k=floor(p/PITCH+.5),q=p-k*PITCH;
    float wx=hw(k.x),wz=hz(k.y);
    float inx=1.-smoothstep(wx-4.-fw,wx-4.+fw,abs(q.x)),inz=1.-smoothstep(wz-3.-fw,wz-3.+fw,abs(q.y));
    float road=max(inx,inz),walk=max(step(abs(q.x),wx),step(abs(q.y),wz)),fade=1.-ss(.25,1.6,fw),fine=1.-ss(.05,.35,fw);
    // pavement in slabs; yards behind
    vec2 sl=abs(fract(p/1.6)-.5);float jt=1.-smoothstep(.0,.02+fw,.5-max(sl.x,sl.y));
    alb=mix(vec3(.060,.056,.052)*(.5+.9*n2),vec3(.120,.115,.108)*(.62+.5*n2+.25*n3)*(1.-.35*jt*fine)*(.9+.2*h2(floor(p/1.6))),walk);
    vec2 pk=step(vec2(-600.,-924.),p)*step(p,vec2(-120.,-336.));
    float park=pk.x*pk.y*(1.-walk);
    float path=1.-ss(1.6,2.4+fw,abs(sin(p.x*.021+1.7*sin(p.y*.013))*24.));
    alb=mix(alb,mix(vec3(.022,.036,.013)*(.5+n2+n3*.6),vec3(.10,.09,.075),path*.8),park);
    // asphalt: patched, sealed, oil down the middle of the lane, polished where wheels go
    vec2 pa=floor(p/vec2(7.3,11.9));float pt=step(.80,h2(pa))*step(.12,fract(p.x/7.3))*step(.1,fract(p.y/11.9));
    vec3 as=vec3(.024,.0245,.027)*(.55+.55*n1+.25*n3+.35*(n4-.5)*fine)*(1.-.32*pt);
    float cr=1.-smoothstep(.0,.012+fw*.02,abs(texture(uN2,p*.023+.13).b-.5));as*=1.-.45*cr*fine;
    float lane=inx>inz?q.x/(wx-4.)*(wx>21.?3.:wx>14.?2.:1.):q.y/(wz-3.)*(wz>12.?2.:1.);as*=1.+.18*cos(lane*12.566);
    alb=mix(alb,as,road);
    float curb=(1.-smoothstep(.12,.3+fw,abs(abs(q.x)-(wx-4.))))*(1.-inz)+(1.-smoothstep(.12,.3+fw,abs(abs(q.y)-(wz-3.))))*(1.-inx);alb=mix(alb,vec3(.15,.145,.135),sat(curb)*.7*fade);
    // paint, worn
    float both=inx*inz,worn=ss(.30,.62,n2*.6+n3*.5);
    float dash=step(.5,fract(p.y/9.))*inx*(1.-both),dz=step(.5,fract(p.x/9.))*inz*(1.-both);
    float ln=(1.-smoothstep(.08,.16+fw,abs(abs(q.x)-(wx-4.)*.5)))*dash+(1.-smoothstep(.08,.16+fw,abs(q.y)))*dz;
    if(wx>21.)ln+=(1.-smoothstep(.1,.2+fw,abs(abs(q.x)-.35)))*inx*(1.-both);
    ln+=(1.-smoothstep(.2,.3+fw,abs(abs(q.y)-wz-4.4)))*inx+(1.-smoothstep(.2,.3+fw,abs(abs(q.x)-wx-4.4)))*inz;
    float zb=step(.5,fract(q.x/1.3))*step(abs(abs(q.y)-wz-1.),1.7)*inx+step(.5,fract(q.y/1.3))*step(abs(abs(q.x)-wx-1.),1.7)*inz;
    alb+=vec3(.17,.165,.15)*(ln+zb*.8)*fade*worn;
    // covers and gratings
    vec2 mh=vec2(q.x-wx*.28,(fract(p.y/33.)-.5)*33.);float mr=length(mh);alb*=1.-.45*(smoothstep(.42+fw,.40,mr)-smoothstep(.30,.28,mr)*.6)*inx*fine;
    float pud=ss(.47,.60,n1*.62+n2*.38);
    wet=road*(.16+.62*pud)+walk*(1.-road)*(.12+.3*pud);alb*=1.-.35*wet;
    bump=(vec2(n4,texture(uN2,p*1.3+.5).g)-.5)*(1.-pud)*.30*fine+(vec2(n3,texture(uN2,p*.29+.5).g)-.5)*(1.-pud)*.12;
    em+=alb*vec3(1.,.74,.50)*road*.30*bp*(inx>.5?1.:.6);
    // shop windows spill onto the pavement
    float sh=h1(floor(p.x/6.5)*1.7+floor(p.y/6.5)*3.1);em+=alb*bulb0(sh)*(walk-road)*1.5*bp*step(.35,sh)*exp(-length(p)/1500.);
  }else if(baseY(p)>-1.){
    // the rest of it, out to the hills: lights getting smaller until they run together
    float pw=uE>0?power(mix(4.,30.,h2(floor(p/900.)))*(uE==8?.2:1.)+(uE==9?22.:uE==8?0.:4.),h2(floor(p/300.))):1.;
    float dn=ss(9800.,3000.,length(p))*(.4+1.2*n1);
    float fa=sqrt(length(dFdx(p))*length(dFdy(p)))+.01;float cs=52.*exp2(floor(max(0.,log2(fa/7.))));vec2 c=floor(p/cs),f=fract(p/cs)-.5+.6*(vec2(h2(c+7.),h2(c+9.))-.5);
    float r=max(fa/cs*.7,.035),sp=exp(-dot(f,f)/(r*r))*min(1.,.0025/(r*r)+.02);
    em+=lampC(p*.7)*pw*dn*(sp*step(.45,h2(c))*mix(5.,1.9,ss(4000.,7000.,length(p)))+.006);
    // roofs and yards, so that it is a place and not a scatter of lamps
    vec2 hc=floor(p/vec2(24.,19.));float roof=step(.3,h2(hc))*step(.18,fract(p.x/24.))*step(.2,fract(p.y/19.));alb=mix(alb,vec3(.07,.062,.056)*(.5+h2(hc+3.)),roof*(1.-ss(3.,14.,fw))*ss(9000.,3400.,length(p)));
  }else alb=vec3(.050,.044,.036)*(.6+.7*n2)*(.7+.6*n3);
  // what has been done to it
  vec4 f1=textureLod(uF1,mapuv(p),0.);
  float rub=ss(.3,2.6,f1.r)*(.75+.5*n2);
  if(city&&uE>0){
    float r3=texture(uN2,p*.72).r;
    vec3 rc=mix(vec3(.050,.045,.040),vec3(.165,.150,.130),texture(uN2,p*.09).r)*(.25+.9*n3+.6*r3);
    if(uE==7)rc=mix(rc,vec3(.42,.49,.56),.6);if(uE==2)rc*=vec3(.42,.38,.32);if(uE==4)rc*=.34;
    float rk=sat(rub*1.25);alb=mix(alb,rc,rk);wet*=1.-rk;em*=1.-rk;gao=mix(1.,.45+.75*n3,rk);
    vec3 bn=vec3(n2-.5+(n3-.5)*1.3+(r3-.5)*.9,0.,texture(uN2,p*.047+.4).r-.5+(texture(uN2,p*.29+.4).g-.5)*1.3+(texture(uN2,p*.72+.2).g-.5)*.9);n=normalize(n+bn*1.5*rk);
    vec4 f0=textureLod(uF0,mapuv(p),1.);if(uE!=2&&uE!=7&&uE!=8){float du=ss(.02,.5,f1.a*0.+f1.r*.2+f0.r*.4);alb=mix(alb,vec3(.105,.095,.083)*(.6+.5*n2),du*.6*(1.-rk));wet*=1.-du;}
    if(f1.g>.02&&uE!=8){float eb=pow(texture(uN2,p*.055+.1).g*1.25,9.)*pow(n3*1.3,3.);em+=vec3(1.,.24,.04)*eb*sat(f1.g)*2.6*(.6+.4*sin(uC*2.+n1*40.))*sat(uGlow.y*6.+.12);alb*=1.-.5*sat(f1.g);} // embers down in it
  }
  if(uE==1){
    float a=uT-length(p-uEp)/420.;
    float cr=abs(texture(uN2,p*.0016+.2).r-.5+.12*(n1-.5)+.03*(n2-.5));
    float w=.0045*ss(0.,5.,a),ck=1.-smoothstep(w,w+.002+fw*.0012,cr);alb*=1.-.96*ck;em*=1.-ck;wet*=1.-ck;
    float lp=smoothstep(w+.010,w+.002,cr)*(1.-ck)*ss(0.,2.,a);alb=mix(alb,vec3(.13,.115,.095)*(.5+n3),lp*.7); // lifted edges
  }
  if(uE==3&&uT>9.){
    float r=length(p-uEp),t=uT-9.,R=mix(300.,560.,sat(uS-.5)),in_=1.-ss(R*.9,R*1.5,r);
    float hit=ss(0.,1.,(r<t*520.?1.:0.));
    alb=mix(alb,vec3(.034,.030,.027)*(.4+n2+.3*n3),hit*.8);wet*=1.-hit;
    float vein=pow(1.-abs(n1*2.-1.),7.)+.6*pow(1.-abs(texture(uN2,p*.021).r*2.-1.),9.);
    em+=mix(vec3(1.,.16,.02),vec3(1.,.55,.18),sat(vein))*in_*(vein*4.2+.6*ss(.55,.8,n2))*(.4+1.1*n3)*exp(-t/26.)*step(r,t*520.);
    alb*=1.-.4*in_;
  }
  if(uE==4)alb*=1.-.65*ss(2.,16.,uT-blk(p).z);
  if(uE==6&&vD<-1.){
    float u=(p.x+p.y),st=texture(uN2,vec2(u*.0013,vW.y*.011)).r,s2=texture(uN2,vec2(u*.013,vW.y*.10)).g,s3=texture(uN2,vec2(u*.07,vW.y*.043)).b;
    if(n.y<.75){ // the walls: fill, clay, pipes, then rock in its beds
      float bd=fract(vW.y/17.+st*2.4),lay=h1(floor(vW.y/17.+st*2.4));
      alb=mix(vec3(.070,.050,.036),vec3(.20,.155,.115),lay*.7+.3*s2)*(.35+.9*s3)*(.55+.45*ss(0.,.18,bd));gao=.5+.6*s2;
      n=normalize(n+vec3(s2-.5,(bd-.5)*.35,s3-.5)*.9);em*=0.;wet=.25*ss(.55,.7,s2);
      float pipe=smoothstep(.55,.35,abs(vW.y+7.5+2.*floor(st*3.)))*step(vD,-9.);alb=mix(alb,vec3(.13,.10,.08),pipe);
    }
    em*=ss(-60.,-5.,vD);
    float dn=sat(-vD/900.);gao*=mix(1.,.35,ss(0.,.5,dn));
    em+=alb*vec3(1.,.72,.5)*(.42*exp(vD/90.))*(.15+uGlow.x);
    float mg=pow(1.-abs(texture(uN2,p*.0031).r*2.-1.),6.)*(.1+2.4*pow(texture(uN2,p*.00043+.6).g,2.));
    em+=mix(vec3(1.,.13,.015),vec3(1.,.5,.12),sat(mg))*(mg*1.9+.03)*(1.-.6*ss(50.,68.,uT))*exp(-length(p-uEp)/1700.)*exp(-(vW.y+1100.)/90.);
  }
  if(uE==7){float a=uT-length(p-uEp)/110.,sn=ss(1.,26.,a)*(.72+.5*n1);float dr=texture(uN2,vec2(p.x*.017+p.y*.05,p.y*.013)).r;alb=mix(alb,vec3(.50,.57,.65)*(.72+.35*dr+.12*n3),sat(sn));wet*=1.-sat(sn);em*=1.-.7*sat(sn);n=normalize(n+vec3(dr-.5,0.,n3-.5)*.35*sat(sn));}
  if(uE==8&&city){
    float g=sat(ss(6.,42.,uT)*1.7-.55+n1*.5+.3*n2-.3);
    vec3 gc=mix(vec3(.034,.056,.016),vec3(.125,.135,.048),n2)*(.45+.6*n3+.5*n4);
    alb=mix(alb,gc,g);wet*=1.-g;gao*=mix(1.,.55+.7*n3,g);n=normalize(n+vec3(n3-.5,0.,n4-.5)*.8*g);
  }
  float lvl=-3.;if(uE==2){lvl=waterH(p);alb*=mix(1.,.45,ss(-2.,3.,lvl));}
  n=normalize(n+vec3(bump.x,0.,bump.y)*(1.-ss(120.,700.,dist)));
  vec3 c=alb*around(vW+vec3(0.,.05,0.),n)*gao+em;
  if(wet>.01){
    vec3 bn=vec3(texture(uN2,p*.13+uC*.004).r-.5,0.,texture(uN2,p*.13+.37).g-.5);
    vec3 N=normalize(n+bn*.06);vec3 R=reflect(V,N);
    float fr=.025+.975*pow(1.-sat(-dot(N,V)),5.);
    vec2 s=gl_FragCoord.xy/uRes+(bn.xz+bump*2.)*vec2(.045,.09);
    vec4 m=vec4(0.);float mw=0.;for(int i=0;i<7;i++){float k=float(i)-2.,a=exp(-abs(k)*.45);m+=textureLod(uMir,s+vec2((n4-.5)*.004,k*.022*(.45+n2)),.6+abs(k)*.4)*a;mw+=a;}m/=mw;
    vec3 rf=mix(skyc(vec3(R.x,abs(R.y),R.z),2.),m.rgb*1.35,min(m.a,1.));
    c+=rf*(fr+.030)*wet*(uE==1&&uT>12.?0.4:1.);
  }
  o=vec4(c,1.);
}
