//@drop
{float a=uT-blk(p).x;y+=a<=0.?0.:-min(6.*a*a,1100.);}
//@debrisrest
{float a=uT-A.x;p.y-=min(6.*a*a,900.);}
//@street
if(city){ // it shows first as a line between one paving stone and the next
float mt=1e6;for(int i=0;i<4;i++){vec2 e=vec2(i<2?float(i*2-1):0.,i>1?float(i*2-5):0.)*PITCH*.5;mt=min(mt,blk(p+e).x);}
float wn=ss(-9.,-.5,uT-mt)*step(vD,.1)*step(-.1,vD),cr=abs(texture(uN2,p*.0052+.4).r-.5+.10*(n2-.5));float ck=(1.-smoothstep(.012*wn,.012*wn+.004+fw*.003,cr))*wn;alb*=1.-.95*ck;em*=1.-ck;wet*=1.-ck;}
if(vD<-1.){
float u=(p.x+p.y),st=texture(uN2,vec2(u*.0013,vW.y*.011)).r,s2=texture(uN2,vec2(u*.013,vW.y*.10)).g,s3=texture(uN2,vec2(u*.07,vW.y*.043)).b;
if(n.y<.75){ // the walls: fill, clay, pipes, then rock in its beds
  float bd=fract(vW.y/17.+st*2.4),lay=h1(floor(vW.y/17.+st*2.4));
  alb=mix(vec3(.070,.050,.036),vec3(.20,.155,.115),lay*.7+.3*s2)*(.35+.9*s3)*(.55+.45*ss(0.,.18,bd));gao=.5+.6*s2;
  n=normalize(n+vec3(s2-.5,(bd-.5)*.35,s3-.5)*.9);em*=0.;wet=.25*ss(.55,.7,s2);
  float pipe=smoothstep(.55,.35,abs(vW.y+7.5+2.*floor(st*3.)))*step(vD,-9.);alb=mix(alb,vec3(.13,.10,.08),pipe);
}
em*=ss(-60.,-5.,vD);
float dn=sat(-vD/900.);gao*=mix(1.,.35,ss(0.,.5,dn));
em+=alb*vec3(1.,.72,.5)*(.42*exp(vD/90.)+.10*exp(vD/420.))*(.25+uGlow.x);
float mg=pow(1.-abs(texture(uN2,p*.0031).r*2.-1.),6.)*(.1+2.4*pow(texture(uN2,p*.00043+.6).g,2.));
em+=mix(vec3(1.,.13,.015),vec3(1.,.5,.12),sat(mg))*(mg*1.9+.03)*(1.-.6*ss(50.,68.,TT))*exp(-length(p-EP)/1700.)*exp(-(vW.y+1100.)/90.)*3.;
}
//@air
{float in_=ss(-3.,-60.,dropY(q));float bn=textureLod(uN3,p/260.+vec3(0.,-TT*.03,0.),0.).g;d+=in_*.0016*exp(-abs(p.y+300.)/190.)*ss(.45,.8,bn);e+=vec3(1.,.22,.03)*in_*.00030*exp(-(p.y+900.)/170.)*step(-1000.,p.y);}
