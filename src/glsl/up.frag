precision highp float;in vec2 vU;layout(location=0) out vec4 o;uniform sampler2D uTex;uniform vec2 uPx2;uniform float uAmt;
void main(){vec3 c=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)c+=textureLod(uTex,vU+vec2(x,y)*uPx2,0.).rgb*float((2-abs(x))*(2-abs(y)));o=vec4(c/16.*uAmt,1.);}
