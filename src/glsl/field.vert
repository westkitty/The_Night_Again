// each building's contribution to the city from above
//#include common
layout(location=0) in vec4 i0;layout(location=1) in vec4 i1; // bx,bz,id,H  W,-,-,-
out vec4 vA;out vec4 vB;out vec4 vR;
void main(){
  float H=i0.w,W=i1.x,vol=min(3.,H*W*W/60000.+.25);
  float tc=1e6,tp=1e6,tb=1e6,m=0.;vec2 d=vec2(0.);float rate=1.;
  if(uE>0){ivec2 tx=ivec2(int(i0.z)&127,int(i0.z)>>7);vec4 A=texelFetch(uFa,tx,0),B=texelFetch(uFb,tx,0);tc=A.x;m=A.y;d=A.zw;tp=B.x;tb=B.y;rate=B.z;}
  float a=uT-tc,on=m>.5?1.:0.;vec2 p=i0.xy;
  float dust=on*ss(0.,2.5,a)*(exp(-max(a,0.)/11.)*.98+.02)*(.35+.65*vol)*1.6;
  if(uE==2)dust*=.03;if(uE==8)dust*=.12;if(uE==7)dust*=.5;if(uE==5)dust*=.5;if(uE==6)dust*=.45*exp(-max(a,0.)/5.);
  float R=26.+W*.6+80.*(1.-exp(-max(a,0.)/7.))*(.5+.5*min(vol,1.5));
  float top=14.+H*.34*ss(0.,2.,a)+38.*(1.-exp(-max(a,0.)/14.));
  float b=uT-tb,ht=ss(0.,7.,b)*(1.-ss(24.,60.,b))*(.35+.5*min(vol,1.6))*(a>0.?.75:1.);
  if(uE==8)ht=0.;
  float pw=power(tp,i0.z)*(a>0.?0.:1.);
  float lt=pw*(.25+min(H,260.)*.011)*(W/30.);
  float rub=on*ss(.8,4.5,a)*min(21.,2.5+H*.060);if(uE==2||uE==5)rub*=.35;if(uE==6)rub=0.;if(uE==3)rub*=.6;
  float left=mix(H,H*.10+3.,on*ss(0.,5.,a));if(uE==6&&a>1.)left=0.;
  if(m>1.5&&m<2.5){p+=d*H*.42*ss(2.,8.,a*rate)*.7;}
  vA=vec4(dust,dust*top,ht,lt);vB=vec4(rub,ss(2.,14.,b),left*.01,left>1.?1.:0.);
  float RR=max(W*.85,20.);if(m>1.5&&m<2.5)RR*=1.25;
  float mx=max(max(dust>.004?R*1.9:0.,42.),max(ht>.01?70.:0.,RR*1.5));
  vR=vec4(R,RR,mx,max(W*.52,14.));
  gl_Position=vec4(p/MAPW*2.,0.,1.);gl_PointSize=2.*mx/MAPW*256.+1.5;
}
