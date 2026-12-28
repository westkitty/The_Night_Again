// shared by every program. the city is a pure function of uT, the seconds since the strike:
// nothing here remembers anything, so running uT backwards undoes it exactly.
uniform int uE;            // which ending: 0 none 1 quake 2 sea 3 impact 4 fire 5 tornado 6 ground opens 7 freeze 8 abandonment 9 blackout
uniform float uT,uS,uC;    // seconds since the strike, its size, the city's own clock
uniform vec2 uEp;          // where it was touched
uniform vec3 uCam;
uniform sampler2D uBlk;    // per block: when it falls, when its power goes, when it burns, when the thing arrives
uniform sampler2D uFa,uFb; // per building: (fall, manner, direction) and (power, burn, rate, arrival)
uniform sampler2D uF0,uF1; // over the city from above: (dust, dust*height, heat, light) and (rubble, char, flood foam, -)
uniform sampler2D uSky,uN2;
uniform highp sampler3D uN3;
uniform vec4 uGlow;        // light the whole city throws up, whole-city heat, dark-adapted exposure, day
uniform vec4 uSun;         // direction, strength
uniform vec3 uSunC;
uniform vec4 uKey;         // a light with a place: position, reach
uniform vec3 uKeyC;
uniform vec4 uTor;         // the funnel: x, z, strength, turn
uniform vec4 uFl;          // lightning: place, strength
uniform vec4 uCl;          // cloud: how much, brightness, lowering, turn
const vec2 PITCH=vec2(120.,84.);
const float MAPW=7680.;
float h1(float n){uint x=floatBitsToUint(n+.5)*747796405u+2891336453u;x=((x>>((x>>28u)+4u))^x)*277803737u;x=(x>>22u)^x;return float(x)*(1./4294967296.);}
float h2(vec2 p){ivec2 i=ivec2(floor(p));uint x=uint(i.x)*1597334677u^uint(i.y)*3812015801u;x=((x>>((x>>28u)+4u))^x)*277803737u;x=(x>>22u)^x;return float(x)*(1./4294967296.);}
vec3 h3(float n){return vec3(h1(n),h1(n*1.37+17.3),h1(n*2.11+91.7));}
float sat(float x){return clamp(x,0.,1.);}
float ss(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);}
float coast(float x){return 1420.+60.*sin(x*.0017+1.)+35.*sin(x*.0043);}
float hw(float k){return abs(k)<.5?22.:mod(abs(k),6.)<.5?15.:10.;}
float hz(float k){return mod(abs(k),7.)<.5?13.:8.;}
float ns(vec3 p){return textureLod(uN3,p,0.).a;}
vec2 mapuv(vec2 p){return p/MAPW+.5;}
vec4 blk(vec2 p){ivec2 c=ivec2(floor(p/PITCH))+32;if(any(lessThan(c,ivec2(0)))||any(greaterThan(c,ivec2(63))))return vec4(1e6);return texelFetch(uBlk,c,0);}
float power(float tp,float s){float a=uT-tp;if(a<-1.4)return 1.;if(a>0.)return 0.;return mix(.06,1.,step(.45,h1(floor(uC*4.)+s*97.)));}
float zfront(float x){return coast(x)+2400.-(uT-9.)*150.+(x-uEp.x)*(x-uEp.x)*6e-5;}
float waterH(vec2 p){
  float h=-3.;
  if(uE==2){
    float s=p.y-zfront(p.x);
    float A=(100.+60.*uS)*mix(1.,.42,ss(46.,74.,uT))*ss(8.,17.,uT);
    float pull=-19.*ss(2.,13.,uT);
    float up=ss(-55.,45.,s);
    h+=mix(pull,A*(.4+.6*exp(-max(s,0.)/620.)),up);
    h+=up*2.5*sin(s*.021+p.x*.013)*sin(p.x*.007-s*.011);
  }
  return h;
}
float quakeY(vec2 p){
  if(uE!=1)return 0.;
  float a=uT-length(p-uEp)/420.;
  if(a<=0.)return 0.;
  return (2.5+3.*uS)*sin(a*2.7)*ss(0.,1.2,a)*exp(-a*.17);
}
float craterY(vec2 p){
  if(uE!=3||uT<9.)return 0.;
  float R=mix(300.,560.,sat(uS-.5)),r=length(p-uEp)/R,k=ss(0.,2.6,uT-9.);
  return k*(-150.*(1.-ss(0.,1.,r))+46.*exp(-pow((r-1.12)*3.6,2.)));
}
float slabY(vec2 p){
  if(uE!=6)return 0.;
  float a=uT-blk(p).x;
  return a<=0.?0.:-min(6.*a*a,1100.);
}
float baseY(vec2 p){
  float y=0.,d=p.y-coast(p.x);
  y-=ss(-2.,4.,d)*(4.+26.*ss(0.,900.,d));
  y+=ss(2500.,2700.,d)*34.;
  float r=length(p*vec2(1.,1.15));
  float m=ss(3600.,9000.,r);
  if(m>0.)y+=m*(120.+620.*pow(textureLod(uN2,p*3.1e-5+.31,0.).r,1.6))*(d>2500.||d<0.?1.:0.);
  return y;
}
vec2 torPath(float t){return vec2(uTor.w+1250.*sin(t*.105+uEp.x*.001),2350.-72.*t);}
// what the pieces come to rest on, and where the street has got to
float rubY(vec2 p){return textureLod(uF1,mapuv(p),0.).r*(.35+1.2*textureLod(uN2,p*.011,0.).r);}
float landY(vec2 p){return baseY(p)+craterY(p)+rubY(p);}
float streetY(vec2 p){float s=slabY(p);return baseY(p)+quakeY(p)+craterY(p)+s+(s>-1.?rubY(p):0.);}
float iceAt(vec2 p){return uE==7?ss(1.,22.,uT-length(p-uEp)/110.):0.;}
