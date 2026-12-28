//@common
// where it went into the ground it wrote something down
float litch(vec2 p,out float hot){hot=0.;float m=0.;for(int i=0;i<22;i++){vec4 h=XX(i);float a=TT-h.z;if(a<0.)continue;vec2 d=p-h.xy;float r=length(d);if(r>250.)continue;float an=atan(d.y,d.x),R=(120.+110.*h.w)*ss(0.,.5,a);
  float w=(textureLod(uN2,p*.0034+h.w,0.).r-.5)*2.6+(textureLod(uN2,p*.013+h.w,0.).g-.5)*.9,k=0.;
  for(int j=0;j<2;j++){float n=j<1?7.:15.,q=abs(fract((an+w*(j<1?.55:.8))*n/6.2832+h.w)-.5)*6.2832/n*r;k=max(k,(j<1?1.:.6)*ss(j<1?3.4:2.2,.3,q));}
  k*=ss(R,R*.35,r)*ss(8.,20.,r);m=max(m,k);hot=max(hot,k*(exp(-a*.55)*2.2+.30*exp(-a*.05)));}return m;}
//@street
{float hot,k=litch(p,hot);alb=mix(alb,vec3(.03,.032,.040),k*.8);wet=max(wet,k*.9);em+=mix(vec3(.36,.30,1.),vec3(.85,.88,1.),sat(hot-.4))*hot*1.25;}
//@wall2
{for(int i=0;i<22;i++){vec4 h=XX(i);if(abs(h.x-vB.x)+abs(h.y-vB.y)<1.){float a=TT-h.z;if(a>0.){float n=textureLod(uN2,vec2(uv.y*.011+h.w,uv.x*.004),0.).r,q=abs(uv.x-(n-.5)*46.);float k=ss(1.7,.2,q);em+=mix(vec3(.45,.40,1.),vec3(1.,.55,.25),ss(0.,3.,a))*k*(6.*exp(-a*1.4)+.7*exp(-a*.12));alb*=1.-.8*ss(5.,1.,q);}}}}
//@cloudlight
c+=vec3(.42,.40,1.)*XX(22).x*.10*pow(sat(d*1.6),2.)*exp(-h*3.)*exp(-length(p.xz-vec2(60.,42.))/1800.);
//@shore
at=30.+20.*h2(p.xz);
