out vec2 vU;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;vU=p;gl_Position=vec4(p*2.-1.,.999999,1.);}
