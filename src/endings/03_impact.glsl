//@rest
if(TT>9.){float R=mix(300.,560.,sat(uS-.5)),r=length(p-EP)/R,k=ss(0.,2.6,TT-9.);y+=k*(-150.*(1.-ss(0.,1.,r))+46.*exp(-pow((r-1.12)*3.6,2.)));}
//@street
if(TT>9.){
float r=length(p-EP),t=TT-9.,R=mix(300.,560.,sat(uS-.5)),in_=1.-ss(R*.9,R*1.5,r);
float hit=r<t*520.?1.:0.,ray=ss(.5,.72,texture(uN2,vec2(atan(p.y-EP.y,p.x-EP.x)*.9,r*.00012)).r)*ss(2600.,500.,r);
alb=mix(alb,mix(vec3(.034,.030,.027),vec3(.17,.16,.145),ray)*(.4+n2+.3*n3),hit*.8);wet*=1.-hit;
float vein=pow(1.-abs(n1*2.-1.),7.)+.6*pow(1.-abs(texture(uN2,p*.021).r*2.-1.),9.);
em+=mix(vec3(1.,.16,.02),vec3(1.,.55,.18),sat(vein))*in_*(vein*4.2+.6*ss(.55,.8,n2))*(.4+1.1*n3)*exp(-t/22.)*hit;
alb*=1.-.4*in_;}
//@air
if(TT>9.){
float t=TT-9.,S=.7+.4*uS;vec2 r2=q-EP;float r=length(r2);
float top=(1080.*(1.-exp(-t/9.))+t*7.)*S,cr=(210.+560.*(1.-exp(-t/11.)))*S;
float sw=turb(vec3(p.x,p.y-t*40.,p.z)/760.);
vec2 c=vec2(r-cr*.55,(p.y-top)*1.25);float cap=length(c)-cr*.55;cap=min(cap,length(vec2(r,(p.y-top-cr*.1)*1.4))-cr*.72);
float stem=r-(95.+75.*ss(0.,1.,1.-p.y/max(top,1.))*2.2)*S-30.;stem=max(stem,p.y-top);
float bl=textureLod(uN3,vec3(p.x,p.y-t*46.,p.z)/(520.*S),0.).g*.65+textureLod(uN3,vec3(p.x,p.y-t*60.,p.z)/(170.*S),0.).g*.35;float b=min(cap,stem)+(sw-.5)*cr*.55-(bl-.62)*cr*1.15;
float k=ss(40.,-90.,b)*ss(0.,1.5,t);
d+=k*.026;al=mix(al,.10+.62*ss(.50,.84,bl),k);
float heat=exp(-t/5.)*3.4+exp(-t/10.)*.35;
float ht=pow(sat(1.95-bl*2.05+.25*ss(top,0.,p.y)),4.)*heat;e+=mix(vec3(1.,.17,.02),vec3(1.,.62,.25),sat(ht*.35))*k*ht*.0085;
float fb=length(vec3(r2.x,p.y-90.-t*60.,r2.y))-(150.+430.*(1.-exp(-t*1.3)))*S;
e+=vec3(1.,.62,.3)*ss(60.,-60.,fb+(sw-.5)*200.)*exp(-t*1.3)*.13;
float R=t*520.,wl=exp(-pow((r-R+60.)/120.,2.))*exp(-y/(60.+80.*exp(-t/4.)))*exp(-t/5.);
d+=wl*.03*(.4+sw);e+=vec3(1.,.5,.2)*wl*.02*exp(-t/2.4);}
//@shore
at=9.+length(p.xz-EP)/520.;
//@plane
if(TT>9.&&length(p.xz-EP)<(TT-9.)*520.)c=vec3(0.);
//@mote
if(TT>0.&&k<3600.){own=true;mxs=4.;mnd=40.; // thrown out glowing, and down again
float t=TT-9.-r.x*1.5,an=r.y*6.283,v=60.+190.*r.z*r.z,vy=95.+150.*r2.x;
float u=max(t,0.);p=vec3(EP.x+cos(an)*v*u,20.+vy*u-7.*u*u,EP.y+sin(an)*v*u);
float dead=p.y<0.||t<0.?0.:1.;c=mix(vec3(1.,.3,.06),vec3(1.,.75,.4),exp(-u*.13))*9.*exp(-u*.045)*dead;sz=.55+.7*r2.y*r2.y;}
//@car
if(TT>9.&&dead>0.){own=true;vec2 d=normalize(p.xz-EP+.1);float t=min(dead,2.2+r);p.xz+=d*t*(26.+30.*r);p.y+=max(0.,t*(14.+9.*r)-7.*t*t);R=rotAx(a,t*4.*(r+.3));}
//@lens
if(XX(0).w>0.){ // the second sun, and what it drags behind it
vec3 A=XX(0).xyz-uCam,B=XX(1).xyz-uCam;float lm=length(A),dl=z<.99999?l:1e6;
float m=acos(clamp(dot(D,A/lm),-1.,1.))*lm;
c+=vec3(1.,.82,.6)*XX(0).w*(step(lm*.8,dl)*(90.*exp(-m*m/2600.)+4.*exp(-m/110.))+.20*exp(-m/800.));
vec3 n=normalize(cross(A,B));float off=abs(dot(D,n));vec3 u=normalize(A),v=normalize(cross(n,u));
float an=atan(dot(D,v),dot(D,u)),am=atan(dot(B,v),dot(B,u)),s=an/am;
if(s>0.&&s<1.&&dl>lm*.8)c+=mix(vec3(1.,.7,.4),vec3(.8,.3,.12),s)*XX(0).w*2.4*pow(1.-s,1.6)*exp(-pow(off/(.0016+.016*s),2.))*(.55+.9*textureLod(uN2,vec2(s*2.1-TT*.35,off*22.+.3),0.).g);}
