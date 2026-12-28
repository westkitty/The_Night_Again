precision highp float;in vec2 vU;layout(location=0) out vec4 o;uniform sampler2D uTex;uniform vec2 uPx2;uniform float uFirst;
void main(){vec3 c=vec3(0.);float w=0.;for(int i=0;i<4;i++){vec2 q=(vec2(i&1,i>>1)*2.-1.)*uPx2;vec3 s=textureLod(uTex,vU+q,0.).rgb;float k=uFirst>.5?1./(1.+max(s.r,max(s.g,s.b))*uFirst):1.;c+=s*k;w+=k;}
vec3 s=c/w;o=vec4(max(min(s,vec3(400.)),0.),1.);}
