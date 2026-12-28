precision highp float;uniform sampler2D uN2;in vec2 vP;in vec3 vI;layout(location=0) out vec4 o;
void main(){ // a wide bed of fire: many tongues of uneven height, each torn loose at its tip
  vec2 p=vP;float k=fract(vI.y*.377)*9.,t=vI.z*(.8+.25*fract(k));
  float env=pow(max(0.,1.-pow(abs(p.x*2.-1.),2.4)),.8);
  float sw=(texture(uN2,vec2(p.x*.04+k,p.y*.05-t*.16)).r-.5)*.30*p.y,x=p.x+sw;
  float a=texture(uN2,vec2(x*.055+k,p.y*.018-t*.11)).r,b=texture(uN2,vec2(x*.15-k,p.y*.05-t*.30)).g,c=texture(uN2,vec2(x*.38+k,p.y*.14-t*.62)).b;
  float top=env*(.10+.95*smoothstep(.30,.74,a)*(.55+.6*b));
  float f=smoothstep(top,top*.25-.05,p.y+(c-.5)*.30*smoothstep(0.,.4,p.y)+(b-.5)*.18);
  f*=mix(1.,smoothstep(.34,.60,c*.6+b*.5),smoothstep(.10,.8,p.y/max(top,.05)))*env*smoothstep(-.02,.24,p.y+(b-.5)*.2);
  float h=clamp(f*1.25-p.y*.75+.10,0.,1.);
  vec3 col=mix(vec3(1.,.10,.008),mix(vec3(1.,.30,.045),vec3(1.,.66,.28),smoothstep(.5,1.,h)),smoothstep(.10,.6,h));
  o=vec4(col*f*(.5+1.4*h)*2.3*vI.x,f*.30*min(vI.x,1.));
}
