// street lamps, beacons, aircraft, and the cars. one point each, never smaller than its light
//#include common
layout(location=0) in vec4 aA;layout(location=1) in vec4 aB;uniform mat4 uVP;uniform float uPx,uFoc,uMirror;out vec3 vC;
void main(){
  vec3 p=aA.xyz;float k=aA.w,sz=1.6;vec3 c=vec3(0.);
  if(k<.5){ // lamp
    vec4 B=blk(p.xz);if(uE>0&&p.z>coast(p.x)-10.)B=vec4(uE==3?9.+length(p.xz-uEp)/520.:uE==2?9.+(coast(p.x)+2400.-p.z)/150.:uE==9?27.+p.z*.002:uE==8?4.:14.);float pw=power(B.y,h2(p.xz));if(uT>B.x+1.)pw=0.;if(uE==2&&waterH(p.xz)>p.y)pw=0.;
    c=mix(vec3(1.,.55,.2),vec3(1.,.86,.68),step(.42,h2(floor(p.xz/vec2(720.,588.))+3.)))*3.4*pw;p.y+=quakeY(p.xz);sz=1.1;
  }else if(k<1.5){ // beacon: aB=(tp id fetch) building id, phase
    ivec2 tx=ivec2(int(aB.x)&127,int(aB.x)>>7);float tp=1e6,tc=1e6;if(uE>0){tp=texelFetch(uFb,tx,0).x;tc=texelFetch(uFa,tx,0).x;}
    c=vec3(1.,.06,.03)*9.*power(tp,aB.x)*step(uT,tc)*(.25+.75*ss(.3,.9,sin(uC*2.1+aB.y)));sz=2.2;
  }else if(k<2.5){ // aircraft
    float s=mod(aB.x+uC*aB.y,16000.)-8000.;p=vec3(p.x+s*aB.z,p.y,p.z+s*aB.w);
    float st=step(.93,fract(uC*.9+aB.x));c=vec3(1.,.9,.8)*(3.+30.*st);sz=2.;
    if(uE==3&&uT>9.&&length(p.xz-uEp)<(uT-9.)*520.)c=vec3(0.);
  }else{ // car: aB=(speed, start, line, axis+dir)
    float ax=step(1.5,abs(aB.w)),dr=sign(aB.w);
    float t0=uC-uT,len=ax<.5?3960.:5900.,s0=mod(aB.y+aB.x*t0,len);
    vec2 a=ax<.5?vec2(aB.z,-2560.+(dr>0.?s0:len-s0)):vec2(-2950.+(dr>0.?s0:len-s0),aB.z);
    vec4 B=blk(a);float stop=uE==9?B.y+2.:B.w,u=min(uT,stop),s=mod(aB.y+aB.x*(t0+u),len);
    s=dr>0.?s:len-s;p=ax<.5?vec3(aB.z,.9,-2560.+s):vec3(-2950.+s,.9,aB.z);
    vec2 dv=ax<.5?vec2(0.,dr):vec2(dr,0.);vec2 v=normalize(uCam.xz-p.xz);
    float f=dot(dv,v);float on=uT>stop+(uE==9?9.*h1(aB.y):1.5)?0.:1.;
    if(p.z>coast(p.x)-14.)on=0.;
    p.xz+=dv*(f>0.?2.2:-2.2);p.y+=quakeY(p.xz);
    c=(f>0.?vec3(1.,.9,.74)*(2.+11.*pow(f,6.)):vec3(1.,.05,.02)*3.2)*on;sz=.9;
  }
  if(uMirror>.5)p.y=-p.y;
  gl_Position=uVP*vec4(p,1.);float d=max(gl_Position.w,1.),px=sz*uFoc/d,mn=1.7*uPx;
  gl_PointSize=clamp(px*2.,mn,(k>.5&&k<1.5?9.:34.)*uPx);float e=min(1.,pow(px*2./mn,2.));
  vC=c*max(e,.0)*mix(1.,.55,ss(14.,34.,gl_PointSize/uPx));if(dot(c,c)<1e-6)gl_Position=vec4(2.,2.,2.,1.);
}
