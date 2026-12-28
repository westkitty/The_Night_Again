// ---- the register of endings. each one lives in src/endings/ as two files with one name: what happens (.js), and
// what it looks like (.glsl). everything that needs to know about an ending asks here. nothing anywhere else counts them ----
const ENDS=[null],BY={};
const FAMILIES=[['earth','Earth'],['water','Water'],['air','Atmosphere'],['time','Time'],['space','Space'],['visitors','Visitors'],['giants','Giants'],['life','Life']];
// name, family, line (one sentence for the catalogue), D (seconds until it is over), still (how long the quiet after it is kept),
// beats [first sign, strike, height, aftermath], ask (what a touch decides), mech (ways a building may go: see pose.glsl),
// defs (switches for the shared shaders), place(ep), setup(c), fate(f,b,r,c), block(o,x,z,c), light(s,T,c), nums(x,T,c),
// icon (a line drawing, 22 by 22, for the ring in the corner), shots [{t,f(T,c,u)}], shake(T,eye,c), sound {..}, hit(audio,x,c), eye (how far the eye opens), moon (how strong the moon is left)
function ending(key,o){const E=Object.assign({key,still:12,eye:6,moon:.17,gone:[.40,.02],mech:[],defs:{},shots:[],pad:260,sound:{},water:0,beats:[0,2,20,40]},o);E.id=ENDS.length;E.t={D:E.D,still:E.still};ENDS.push(E);BY[key]=E;return E}
// two endings in one night. the first to reach a thing decides what becomes of it, and it is decided once
const PAIRS=[];
// eye: how far the eye opens once the second has begun, when the two would blind each other
const pair=(a,b,at,name,line,eye)=>PAIRS.push({a,b,at,name,line,eye,id:'c'+PAIRS.length});
const lerpAt=(a,t,dt)=>{t=Math.max(0,t/dt);const i=Math.min(a.length-2,t|0),f=Math.min(1,t-i);return mix(a[i],a[i+1],f)};
// a value from a few fixed moments: at(T,[[0,1],[5,3]])
const keys_=(T,l)=>{if(T<=l[0][0])return l[0][1];for(let i=1;i<l.length;i++)if(T<l[i][0]){const u=ss(l[i-1][0],l[i][0],T),a=l[i-1][1],b=l[i][1];return Array.isArray(a)?a.map((v,k)=>mix(v,b[k],u)):mix(a,b,u)}return l[l.length-1][1]};
