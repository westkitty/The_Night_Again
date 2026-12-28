// the one block of noise everything soft is cut from: billows, cells, fine cells, and plain cloudiness
in vec2 vU;layout(location=0) out vec4 o;uniform float uZ,uN;
vec3 h3(vec3 p){uvec3 q=uvec3(ivec3(p))*uvec3(1597334673u,3812015801u,2798796415u);uint n=q.x^q.y^q.z;return vec3(uvec3(n,n*16807u,n*48271u)>>8u)/16777216.;}
float worley(vec3 p,float f){p*=f;vec3 i=floor(p),q=fract(p);float d=1.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 g=vec3(x,y,z),r=g+h3(mod(i+g+f,f))-q;d=min(d,dot(r,r));}return 1.-sqrt(d);}
float gr(vec3 i,vec3 q,vec3 a,float f){return dot(h3(mod(i+a,f)+71.)*2.-1.,q-a);}
float gn(vec3 p,float f){p*=f;vec3 i=floor(p),q=fract(p),u=q*q*q*(q*(q*6.-15.)+10.);
  return mix(mix(mix(gr(i,q,vec3(0),f),gr(i,q,vec3(1,0,0),f),u.x),mix(gr(i,q,vec3(0,1,0),f),gr(i,q,vec3(1,1,0),f),u.x),u.y),mix(mix(gr(i,q,vec3(0,0,1),f),gr(i,q,vec3(1,0,1),f),u.x),mix(gr(i,q,vec3(0,1,1),f),gr(i,q,vec3(1),f),u.x),u.y),u.z);}
void main(){
  vec3 p=vec3(vU,uZ);float pf=0.,a=.5,f=4.;for(int i=0;i<4;i++){pf+=a*gn(p,f);f*=2.;a*=.55;}
  pf=clamp(pf*1.05+.5,0.,1.);
  float w4=worley(p,4.),w8=worley(p,8.),w16=worley(p,16.),w32=worley(p,32.);
  float w1=w4*.625+w8*.25+w16*.125,w2=w8*.625+w16*.25+w32*.125;
  o=vec4(clamp((pf+w1*.9-.55)/.85,0.,1.),w1,w2,pf);
}
