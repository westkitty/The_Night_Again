// shared by every program. the city is a pure function of uT, the seconds since the strike:
// nothing here remembers anything, so running uT backwards undoes it exactly.
// an ending adds itself at the lines marked "#hook": see 40_gl.js, and src/endings/. in those pieces
// TT is that ending's own clock, EP the place it was given, XX(i) the numbers its script hands it each frame.
uniform float uT,uS,uC;    // seconds since the strike, its size, the city's own clock
uniform float uOff;        // when the second of two endings begins
uniform vec2 uEp,uEp2;     // where it was touched
uniform vec4 uXa[24],uXb[24];
uniform vec3 uCam;
uniform sampler2D uBlk;    // per block: when it falls, when its power goes, when it burns, when the thing arrives
uniform sampler2D uFa,uFb,uFc; // per building: (fall, manner, direction), (power, burn, rate, arrival), and four numbers for the manner
uniform sampler2D uF0,uF1; // over the city from above: (dust, dust*height, heat, light) and (rubble, char, height still there, footprint)
uniform sampler2D uSky,uN2;
uniform highp sampler3D uN3;
uniform vec4 uGlow;        // light the whole city throws up, whole-city heat, dark-adapted exposure, day
uniform vec4 uSun;         // direction, strength
uniform vec3 uSunC;
uniform vec4 uKey;         // a light with a place: position, reach
uniform vec3 uKeyC;uniform float uKeyS; // its colour, and how much of it the air takes up
uniform vec4 uFl;          // lightning: place, strength
uniform vec4 uCl;          // cloud: how much, brightness, lowering, turn
const vec2 PITCH=vec2(120.,84.);
const float MAPW=7680.;
const vec3 EYE=vec3(.071,.664,-.408),NOSE=vec3(-.002,.604,-.480); // on Dexter, as he was modelled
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
// ---- the lie of the land. the same numbers are in 20_city.js ----
float hill(vec2 p){return ss(-1350.,-2750.,p.x)*ss(1330.,760.,p.y)*(118.+34.*sin(p.y*.0021+.6)+10.*sin(p.y*.0083));} // the western heights
float riverX(float z){return 1140.+18.*sin(z*.0045);}
float riverAt(vec2 p){return p.y>-2690.&&p.y<coast(p.x)+40.?abs(p.x-riverX(p.y)):1e4;}
const vec2 LAKE=vec2(1140.,-3520.);
float lakeR(vec2 p){return length((p-LAKE)/vec2(640.,830.));}
const vec2 VENT=vec2(-3300.,-5900.);
float cone(vec2 p){float r=length(p-VENT)*(1.+.10*sin(atan(p.y-VENT.y,p.x-VENT.x)*7.));if(r>4200.)return 0.;return 1500.*pow(max(0.,1.-r/4200.),2.3)-190.*ss(330.,120.,r);}
float baseY(vec2 p){
  float y=0.,d=p.y-coast(p.x);
  y-=ss(-2.,4.,d)*(4.+26.*ss(0.,900.,d));
  y+=ss(2500.,2700.,d)*34.;
  float r=length(p*vec2(1.,1.15));
  float m=ss(3600.,9000.,r);
  if(m>0.)y+=m*(120.+620.*pow(textureLod(uN2,p*3.1e-5+.31,0.).r,1.6))*(d>2500.||d<0.?1.:0.);
  if(d<0.){
    y+=hill(p);
    y=max(y,cone(p));
    float q=lakeR(p);if(q<2.1){float up=ss(2.05,1.12,q)*ss(-2610.,-2800.,p.y);float v=ss(330.,270.,abs(p.x-LAKE.x))*ss(-2712.,-2690.,p.y);y=mix(y,84.,up*(1.-v));y=mix(y,2.,ss(1.06,.80,q)*step(p.y,-2690.));}
    y-=9.*ss(39.,33.,riverAt(p));
  }
  return y;
}
float waterStill(vec2 p){return p.y<-2690.&&lakeR(p)<1.4?68.:-3.;}
//#hook common
float waterH(vec2 p){
  float h=waterStill(p);
  //#hook water
  return h;
}
// what the ground does while it happens; where it has got to afterwards; and what the pieces come to rest on
float shiftY(vec2 p){float y=0.;
  //#hook shift
  return y;}
float restY(vec2 p){float y=0.;
  //#hook rest
  return y;}
float dropY(vec2 p){float y=0.;
  //#hook drop
  return y;}
float rubY(vec2 p){return textureLod(uF1,mapuv(p),0.).r*(.35+1.2*textureLod(uN2,p*.011,0.).r);}
float landY(vec2 p){return baseY(p)+restY(p)+rubY(p);}
float streetY(vec2 p){float s=dropY(p);return baseY(p)+shiftY(p)+restY(p)+s+(s>-1.?rubY(p):0.);}
