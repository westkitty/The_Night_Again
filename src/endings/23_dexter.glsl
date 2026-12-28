//@common
// a pad, and four toes in front of it
float pawAt(vec2 p){float m=0.;for(int i=0;i<23;i++){vec4 h=XX(i);for(int j=0;j<2;j++){vec2 c=j<1?h.xy:h.zw;if(c.x>9e4)continue;float ix=floor(c.x),y=(c.x-ix-.05)/.9*6.2832;vec2 v=p-vec2(ix,c.y);if(abs(v.x)>30.||abs(v.y)>30.)continue;
  float cy=cos(y),sy=sin(y);v=vec2(v.x*cy-v.y*sy,v.x*sy+v.y*cy);float d=ss(11.5,9.,length((v-vec2(0.,4.))*vec2(1.,1.25)));for(int k=0;k<4;k++){float a=(float(k)-1.5)*.52;d=max(d,ss(5.6,4.,length((v-vec2(sin(a)*15.5,4.-cos(a)*17.))*vec2(1.,.8))));}m=max(m,d);}}return m;}
//@street
{float k=pawAt(p),e=abs(pawAt(p+vec2(2.,0.))-pawAt(p-vec2(2.,0.)))+abs(pawAt(p+vec2(0.,2.))-pawAt(p-vec2(0.,2.)));if(k>0.||e>0.){alb=mix(alb,vec3(.045,.040,.036)*(.5+n3+.5*n4),k*.9);wet*=1.-k;em*=1.-k;gao*=1.-.35*k;alb*=1.-.6*sat(e*.6);}}
