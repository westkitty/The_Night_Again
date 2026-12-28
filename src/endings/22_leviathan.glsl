//@water
{float d=length(p-XX(0).xy),k=XX(0).w*ss(-60.,30.,p.y-coast(p.x));vec2 v=p-XX(0).xy;float along=dot(v,XX(2).xy);h+=k*(13.*exp(-d*d/90000.)*(1.-.6*XX(0).z)+3.4*exp(-d/420.)*sin(d*.055-TT*2.4)+5.*exp(-pow((along-230.)/70.,2.))*exp(-abs(dot(v,vec2(-XX(2).y,XX(2).x)))/190.));}
//@foam
{vec2 v=p-XX(0).xy;float d=length(v*vec2(1.));float s=XX(0).w*ss(.38,.62,h2_)*exp(-pow((d-150.-20.*sin(atan(v.y,v.x)*5.+TT))/90.,2.))*sat(XX(0).z*3.)*sat(3.-3.*XX(0).z+1.);A=max(A,s*.9);}
//@flow
storm=max(storm,.55*XX(0).w*exp(-length(p-XX(0).xy)/520.));
//@street
{vec2 v=p-XX(0).xy;float b=-dot(v,XX(2).xy);wet=max(wet,.9*XX(0).z*ss(520.,60.,length(v)));}
//@air
{vec3 v=p-XX(1).xyz;float r2=dot(v,v);e+=vec3(1.,.66,.34)*XX(1).w*(.9/(r2/900.+6.))*.0016*(.6+.8*textureLod(uN3,p/260.+uC*.01,0.).g);}
