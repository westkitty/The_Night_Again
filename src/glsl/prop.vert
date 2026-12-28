// cars and lamp posts, close enough to see what they are
//#include common
//#include car
//#include pose
layout(location=0) in vec4 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 iA;layout(location=3) in vec4 iB; // aP.w: which part
uniform mat4 uVP;uniform float uMirror;out vec3 vW,vN,vL;flat out vec2 vK;
void main(){
  vec3 p,q=aP.xyz,n=aN;bool ok=true;float k=iA.w;vec2 dv=vec2(0.,1.);mat3 R=mat3(1.);vK=vec2(aP.w,0.);
  if(k>2.5){
    float on,dead=0.;
    if(k>3.5){p=vec3(iA.x,0.,iA.z);dv=iB.xy;vec4 B=blk(p.xz);dead=uE>0?max(0.,uT-B.w):0.;vK.y=iB.z;}else{p=carAt(iB,dv,on,dead);vK.y=iB.y;}
    float r=h1(vK.y*1.7),big=step(.86,r);q*=vec3(1.+.1*big,1.+.55*big,1.+.28*big);
    ok=distance(p,uCam)<620.&&p.y>-100.&&aP.w<8.;
    if(ok&&uE>0){vec4 B=blk(p.xz);float gone=uT-B.x;vec3 a=vec3(r-.5,.3,fract(r*7.)-.5);
      if(uE==3&&uT>9.){vec2 d=normalize(p.xz-uEp+.1);float t=min(dead,2.2+r);p.xz+=d*t*(26.+30.*r);p.y+=max(0.,t*(14.+9.*r)-7.*t*t);R=rotAx(a,t*4.*(r+.3));}
      else if(uE==2&&dead>0.){p.xz+=vec2((r-.5)*22.,-34.*(.6+r))*dead*(dead<8.?1.:0.);p.y+=max(waterH(p.xz),0.);R=rotAx(a,dead*.7);if(dead>6.)ok=false;}
      else if(uE==5&&dead>0.&&distance(p.xz,uTor.xz)<420.){float t=dead;p.y+=5.*t*t*.5;p.xz+=vec2(sin(t*1.3+r*6.),cos(t*1.3+r*6.))*t*9.;R=rotAx(a,t*2.);if(t>9.)ok=false;}
      else if(gone>0.&&uE!=6&&uE!=8)q.y*=mix(1.,.45,ss(.5,2.,gone));
      if(uE==8){q.y*=mix(1.,.72,ss(10.,50.,uT));}
    }
    mat3 Y=mat3(dv.y,0.,-dv.x,0.,1.,0.,dv.x,0.,dv.y);vL=q;q=R*(Y*q);n=R*(Y*n);p.y+=streetY(p.xz);
  }else{ // lamp post: iA place, faces across the street
    p=vec3(iA.x,0.,iA.z);ok=k<.5&&distance(p,uCam)<460.&&aP.w>7.5&&iA.y<8.5&&iA.z<coast(iA.x)-4.;
    vec2 g=floor(p.xz/PITCH+.5),e=p.xz-g*PITCH;bool av=abs(abs(e.x)-hw(g.x)+2.)<.1;vec2 f=av?vec2(-sign(e.x),0.):vec2(0.,-sign(e.y));
    q=vec3(aP.x*f.y+aP.z*f.x,aP.y,aP.z*f.y-aP.x*f.x);vL=aP.xyz;n=normalize(vec3(aN.x*f.y+aN.z*f.x,aN.y,aN.z*f.y-aN.x*f.x));
    if(uE>0){vec4 B=blk(p.xz);float a=uT-B.x-.5;if(a>0.||(uE==2&&waterH(p.xz)>3.)||(uE==3&&uT>B.w)){float th=1.5*ss(0.,1.2,max(a,uT-B.w));R=rotAx(vec3(f.x+.2,0.,f.y),th);q=R*q;n=R*n;}}
    p.y+=streetY(p.xz);
  }
  vec3 w=p+q;vW=w;vN=n;if(uMirror>.5)w.y=-w.y;
  gl_Position=ok?uVP*vec4(w,1.):vec4(2.,2.,2.,1.);
}
