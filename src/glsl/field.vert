// each building's contribution to the city from above
//#include common
layout(location=0) in vec4 i0;layout(location=1) in vec4 i1; // bx,bz,id,H  W,-,-,-
out vec4 vA;out vec4 vB;out vec4 vR;
void main(){
  float H=i0.w,W=i1.x,vol=min(3.,H*W*W/60000.+.25);
  float tc=1e6,tp=1e6,tb=1e6,m=0.;vec2 d=vec2(0.);float rate=1.,un=0.;
  if(ENDED>0){ivec2 tx=ivec2(int(i0.z)&127,int(i0.z)>>7);vec4 A=texelFetch(uFa,tx,0),B=texelFetch(uFb,tx,0);tc=A.x;m=A.y;d=A.zw;tp=B.x;tb=B.y;rate=B.z;if(m>10.5&&m<11.5){vec4 K=texelFetch(uFc,tx,0);if(K.y>0.)un=ss(0.,K.z,uT-K.y);}}
  float a=uT-tc,on=(m>.5?1.:0.)*(1.-un);vec2 p=i0.xy;
  float dust=on*ss(0.,2.5,a)*(exp(-max(a,0.)/11.)*.98+.02)*(.35+.65*vol)*1.6;
  dust*=DUSTK;if(m>5.5&&m<6.5)dust*=.5*exp(-max(a,0.)/5.);if(m>7.5&&m<8.5)dust*=.25;if(m>9.5&&m<10.5)dust*=.2;if(m>11.5&&m<13.5)dust*=.10;if(m>14.5)dust*=.12;
  float R=26.+W*.6+80.*(1.-exp(-max(a,0.)/7.))*(.5+.5*min(vol,1.5));
  float top=14.+H*.34*ss(0.,2.,a)+38.*(1.-exp(-max(a,0.)/14.));
  float b=uT-tb,ht=ss(0.,7.,b)*(1.-ss(24.,60.,b))*(.35+.5*min(vol,1.6))*(a>0.?.75:1.);
  ht*=HEATK;
  float pw=power(tp,i0.z)*(a>0.?un:1.);
  float lt=pw*(.25+min(H,260.)*.011)*(W/30.);
  float rub=on*ss(.8,4.5,a)*min(21.,2.5+H*.060);rub*=RUBK;if((m>5.5&&m<6.5)||(m>7.5&&m<8.5)||(m>9.5&&m<10.5)||m>11.5&&m<13.5||m>14.5)rub*=.08;
  if(m>8.5&&m<9.5)rub=0.;float left=mix(H,H*.10+3.,on*ss(0.,5.,a));if(((m>5.5&&m<6.5)||(m>8.5&&m<10.5))&&a>1.)left=0.;if(m>11.5&&m<13.5||m>14.5)left=H*.8;if(m>13.5&&m<14.5)left=H*.5;
  if(m>1.5&&m<2.5){p+=d*H*.42*ss(2.,8.,a*rate)*.7;}
  vA=vec4(dust,dust*top,ht,lt);vB=vec4(rub,ss(2.,14.,b),left*.01,left>1.?1.:0.);
  float RR=max(W*.85,20.);if(m>1.5&&m<2.5)RR*=1.25;
  float mx=max(max(dust>.004?R*1.9:0.,42.),max(ht>.01?70.:0.,RR*1.5));
  vR=vec4(R,RR,mx,max(W*.52,14.));
  gl_Position=vec4(p/MAPW*2.,0.,1.);gl_PointSize=2.*mx/MAPW*256.+1.5;
}
