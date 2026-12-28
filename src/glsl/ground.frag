//#include common
//#include light
in vec3 vW;in float vD;uniform sampler2D uMir;uniform vec2 uRes;
layout(location=0) out vec4 o;
float hw(float k){return abs(k)<.5?22.:mod(abs(k),6.)<.5?15.:10.;}
float hz(float k){return mod(abs(k),7.)<.5?13.:8.;}
void main(){
  vec2 p=vW.xz;vec3 V=normalize(vW-uCam);float dist=length(vW-uCam);
  vec3 n=normalize(cross(dFdy(vW),dFdx(vW)));if(n.y<0.)n=-n;
  float n1=texture(uN2,p*.0061).r,n2=texture(uN2,p*.047).g,n3=texture(uN2,p*.29).r;
  float fw=max(length(dFdx(p)),length(dFdy(p)));
  bool city=abs(p.x)<3000.&&p.y>-2604.&&p.y<coast(p.x)-1.;
  vec3 alb=vec3(.045,.05,.04)*(.5+n1),em=vec3(0.);float wet=0.;
  float bp=0.;
  if(city){
    vec4 B=blk(p);bp=power(B.y,h2(floor(p/PITCH)));
    vec2 k=floor(p/PITCH+.5),q=p-k*PITCH;
    float wx=hw(k.x),wz=hz(k.y);
    float inx=1.-smoothstep(wx-4.-fw,wx-4.+fw,abs(q.x)),inz=1.-smoothstep(wz-3.-fw,wz-3.+fw,abs(q.y));
    float road=max(inx,inz),walk=max(step(abs(q.x),wx),step(abs(q.y),wz));
    alb=mix(vec3(.11,.105,.1),vec3(.17,.165,.155),walk)*(.6+.7*n2);
    vec2 pk=step(vec2(-600.,-924.),p)*step(p,vec2(-120.,-336.));
    float park=pk.x*pk.y*(1.-walk);
    alb=mix(alb,vec3(.03,.045,.018)*(.6+n2+n3*.5),park);
    alb=mix(alb,vec3(.03,.031,.034)*(.65+.7*n1+.2*n3),road);
    // paint
    float fade=1.-ss(.25,1.6,fw);
    float both=inx*inz;
    float dash=step(.5,fract(p.y/9.))*inx*(1.-both)+0.;float dz=step(.5,fract(p.x/9.))*inz*(1.-both);
    float ln=(1.-smoothstep(.08,.16+fw,abs(abs(q.x)-(wx-4.)*.5)))*dash+(1.-smoothstep(.08,.16+fw,abs(q.y)))*dz;
    if(wx>21.)ln+=(1.-smoothstep(.1,.2+fw,abs(abs(q.x)-.35)))*inx*(1.-both);
    float zb=step(.5,fract(q.x/1.3))*step(abs(abs(q.y)-wz-1.),1.7)*inx+step(.5,fract(q.y/1.3))*step(abs(abs(q.x)-wx-1.),1.7)*inz;
    alb+=vec3(.22)*(ln+zb*.8)*fade*(.5+.5*n2);
    wet=road*(.35+.65*ss(.42,.62,n1*.7+n2*.3))+walk*(1.-road)*.25;
    // lamps, both sides of every street
    vec2 a=vec2(abs(q.x)-wx+2.,p.y-(floor(p.y/42.)+.5)*42.),b=vec2(p.x-(floor(p.x/40.)+.5)*40.,abs(q.y)-wz+2.);
    float l=1./pow(1.+dot(a,a)/70.,1.7)+1./pow(1.+dot(b,b)/60.,1.7);
    em+=alb*lampC(p)*l*3.2*bp;
    // slow river of headlights between them
    em+=alb*vec3(1.,.8,.6)*road*.18*bp;
    // shop windows spill onto the pavement
    em+=alb*vec3(1.,.75,.5)*(walk-road)*1.6*bp*step(.4,h2(floor(p/17.)))*exp(-length(p)/1300.);
  }else if(baseY(p)>-1.){
    // the rest of it, out to the hills: lights getting smaller until they run together
    float pw=uE>0?power(mix(4.,30.,h2(floor(p/900.)))*(uE==8?.2:1.)+(uE==9?22.:uE==8?0.:4.),h2(floor(p/300.))):1.;
    float dn=ss(9800.,3000.,length(p))*(.4+1.2*n1);
    float fa=sqrt(length(dFdx(p))*length(dFdy(p)))+.01;float cs=52.*exp2(floor(max(0.,log2(fa/7.))));vec2 c=floor(p/cs),f=fract(p/cs)-.5+.6*(vec2(h2(c+7.),h2(c+9.))-.5);
    float r=max(fa/cs*.7,.035),sp=exp(-dot(f,f)/(r*r))*min(1.,.0025/(r*r)+.02);
    em+=lampC(p*.7)*pw*dn*(sp*step(.45,h2(c))*mix(6.,2.2,ss(4000.,7000.,length(p)))+.008);
  }else alb=vec3(.07,.062,.05)*(.6+.7*n2);
  // what has been done to it
  vec4 f1=textureLod(uF1,mapuv(p),0.);
  float rub=ss(.4,3.5,f1.r)*(.75+.5*n2),crush=0.;
  if(city&&uE>0){
    vec3 rc=mix(vec3(.1,.093,.085),vec3(.25,.235,.21),texture(uN2,p*.09).r)*(.45+1.1*n3);
    if(uE==7)rc=mix(rc,vec3(.6,.7,.8),.6);
    alb=mix(alb,rc,sat(rub));wet*=1.-sat(rub);em*=1.-sat(rub);
    vec3 bn=vec3(texture(uN2,p*.031).r-.5,0.,texture(uN2,p*.031+.4).g-.5);n=normalize(n+bn*1.3*sat(rub));
  }
  if(uE==1){
    float a=uT-length(p-uEp)/420.;
    float cr=abs(texture(uN2,p*.0016+.2).r-.5+.12*(n1-.5)+.03*(n2-.5));
    float w=.0035*ss(0.,5.,a);cr=1.-smoothstep(w,w+.002+fw*.0012,cr);alb*=1.-.94*cr;em*=1.-cr;wet*=1.-cr;
  }
  if(uE==3&&uT>9.){
    float r=length(p-uEp),t=uT-9.,R=mix(300.,560.,sat(uS-.5)),in_=1.-ss(R*.9,R*1.5,r);
    float hit=ss(0.,1.,(r<t*520.?1.:0.));
    alb=mix(alb,vec3(.045,.04,.036)*(.5+n2),hit*.75);wet*=1.-hit;
    float vein=pow(1.-abs(n1*2.-1.),7.)+.6*pow(1.-abs(texture(uN2,p*.021).r*2.-1.),9.);
    em+=HOT*in_*(vein*5.+.9*ss(.55,.8,n2))*exp(-t/26.)*step(r,t*520.);
    alb*=1.-.4*in_;
  }
  if(uE==4)alb*=1.-.65*ss(2.,16.,uT-blk(p).z);
  if(uE==6&&vD<-1.){
    float st=texture(uN2,vec2((p.x+p.y)*.002,vW.y*.017)).r;
    if(n.y<.75){alb=mix(vec3(.13,.09,.06),vec3(.3,.24,.18),st)*(.5+.8*n2);em*=0.;wet=0.;}
    em*=ss(-60.,-5.,vD);
    em+=alb*vec3(1.,.72,.5)*(.55*exp(vD/120.)+.12*exp(vD/420.))*(.15+uGlow.x)+HOT*1.5*(1.-.6*ss(50.,68.,uT))*exp(-length(p-uEp)/1500.)*exp(-(vW.y+1100.)/130.)*pow(1.-abs(texture(uN2,p*.0031).r*2.-1.),5.)*(.12+2.2*pow(texture(uN2,p*.00043+.6).g,2.));
  }
  if(uE==7){float a=uT-length(p-uEp)/110.,sn=ss(1.,26.,a)*(.75+.5*n1);alb=mix(alb,vec3(.68,.76,.86)*(.85+.2*n3),sat(sn));wet*=1.-sat(sn);em*=1.-.7*sat(sn);}
  if(uE==8&&city){
    float g=sat(ss(6.,42.,uT)*1.7-.55+n1*.5+.3*n2-.3);
    vec3 gc=mix(vec3(.045,.075,.022),vec3(.15,.17,.06),n2)*(.6+.8*n3);
    alb=mix(alb,gc,g);wet*=1.-g;
  }
  float lvl=-3.;if(uE==2){lvl=waterH(p);alb*=mix(1.,.45,ss(-2.,3.,lvl));}
  vec3 c=alb*around(vW,n)+em;
  if(wet>.01){
    vec3 bn=vec3(texture(uN2,p*.13+uC*.004).r-.5,0.,texture(uN2,p*.13+.37).g-.5);
    vec3 N=normalize(n+bn*.09);vec3 R=reflect(V,N);
    float fr=.03+.97*pow(1.-sat(-dot(N,V)),5.);
    vec2 s=gl_FragCoord.xy/uRes+bn.xz*vec2(.05,.09);
    vec4 m=vec4(0.);for(int i=0;i<5;i++)m+=textureLod(uMir,s+vec2(0.,(float(i)-2.)*.011*(.4+n2)),1.)*.2;
    vec3 rf=mix(skyc(vec3(R.x,abs(R.y),R.z),2.),m.rgb,min(m.a,1.));
    c+=rf*(fr+.035)*wet*(uE==1&&uT>12.?0.4:1.);
  }
  o=vec4(c,1.);
}
