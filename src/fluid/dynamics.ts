// WebGL 2 cannot issue compute dispatches to a 3D image. Each draw fills all
// z-slices of a volume tiled into one colour attachment. Coordinates in the
// solver are cell centres, velocities are in scene units per second.
export const grid = /* glsl */ `
  uniform vec3 cells;
  uniform vec2 tiles;
  uniform vec3 minCorner;
  uniform float dx,dt,seconds;
  uniform vec3 air;
  uniform sampler2D flow, dye, guessV, guessD, curlMap, pressureMap;
  const vec3 X=vec3(1.,0.,0.), Y=vec3(0.,1.,0.), Z=vec3(0.,0.,1.);
  vec3 voxel(){
    vec2 k=floor(gl_FragCoord.xy/cells.xy);
    return vec3(mod(gl_FragCoord.xy,cells.xy),k.y*tiles.x+k.x+.5);
  }
  vec2 sliceUV(vec2 xy, float z){
    return (vec2(mod(z,tiles.x),floor(z/tiles.x))+xy/cells.xy)/tiles;
  }
  vec4 getCell(sampler2D field,vec3 p){
    vec3 k=clamp(p,vec3(.5),cells-.5);
    return texture(field,sliceUV(k.xy,floor(k.z)));
  }
  vec4 linearCell(sampler2D field, vec3 p) {
    vec3 k=clamp(p,vec3(.5),cells-.5);
    float z=floor(k.z-.5);
    return mix(texture(field,sliceUV(k.xy,z)),texture(field,sliceUV(k.xy,min(z+1.,cells.z-1.))),fract(k.z-.5));
  }
  float floorY(vec3 p){
    float x=abs(minCorner.x+p.x*dx);
    return ((x>7.? .14:0.)-minCorner.y)/dx;
  }
  bool wall(vec3 p){
    vec3 w=minCorner+p*dx;
    return abs(w.x)>9.65 && w.y<7.6 && w.z>-60. && w.z<48.;
  }
  vec3 clipVelocity(vec3 p,vec3 v) {
    if(p.y<floorY(p)+.96)v.y=max(0.,v.y);
    if(wall(p+X))v.x=min(0.,v.x);
    if(wall(p-X))v.x=max(0.,v.x);
    return v;
  }
`
const pair = /* glsl */ `
  layout(location=0) out vec4 nextV;
  layout(location=1) out vec4 nextD;
`

export const advect =
  pair +
  /* glsl */ `
  void main(){
    vec3 p=voxel();
    vec3 offset=(getCell(flow,p).xyz+air)*(.5*dt/dx);
    vec3 foot=p-(linearCell(flow,p-offset).xyz+air)*(dt/dx);
    nextV=linearCell(flow,foot);
    nextD=linearCell(dye,foot);
  }
`

export const correct =
  pair +
  /* glsl */ `
  uniform int eventCount;
  uniform vec4 source[16], momentum[16], pigment[16];
  uniform float lift, decay;
  // Limit reversed transport at boundaries of the plume to avoid ringing
  // and negative density. Heat and pigment travel with the velocity field.
  void main(){
    vec3 p=voxel();
    vec3 world=minCorner+p*dx;
    if(p.y<floorY(p)||wall(p)){nextV=vec4(0.);nextD=vec4(0.);return;}
    vec4 oldV=getCell(flow,p),oldD=getCell(dye,p);
    vec4 v=getCell(guessV,p),d=getCell(guessD,p);
    vec3 reverseFoot=p+(v.xyz+air)*dt/dx;
    vec4 dv=.5*(oldV-linearCell(guessV,reverseFoot));
    v+=clamp(dv,-.16,.16)*.69;
    if(d.a>.0004){
      vec4 correction=.5*(oldD-linearCell(guessD,reverseFoot));
      float limit=.42*d.a;
      d=max(vec4(0.),d+clamp(correction,-limit,limit)*.84);
    }
    v.xyz*=exp(-dt*(.84+.16*length(v.xyz)));
    v.w*=exp(-dt*1.21);
    d*=exp(-dt*decay);
    // Sources are bounded, short-lived impulses from the particle integrator.
    // The local curl is different for each event, including simultaneous ones.
    for(int i=0;i<16;++i){
      if(i>=eventCount)break;
      vec3 delta=(world-source[i].xyz)/source[i].w;
      float r2=dot(delta,delta);
      if(r2>8.)continue;
      float g=exp(-r2);
      vec3 u=momentum[i].xyz;
      float amount=g*pigment[i].w;
      v.xyz+=g*(u+cross(delta,u.yzx)*.83+delta*.32)*momentum[i].w;
      v.w+=amount*.73;
      d+=vec4(pigment[i].rgb,1.)*amount;
    }
    float temp=min(3.,v.w);
    v.y+=dt*(temp*lift-.13*min(1.2,d.a));
    v.xyz=clipVelocity(p,v.xyz+air)-air;
    // Open boundaries bleed out continuously. The street is a solid floor.
    vec3 outside=min(vec3(p.x,100.,p.z),cells-p);
    float edge=smoothstep(.04,4.6,min(outside.x,min(outside.y,outside.z)));
    nextV=vec4(clamp(v.xyz,-6.,6.),clamp(temp,0.,3.))*edge;
    nextD=d*(edge/max(1.,d.a/5.6));
  }
`
export const curlAndDivergence = /* glsl */ `
  out vec4 result;
  void main(){
    vec3 p=voxel();
    vec3 a=getCell(flow,p+X).xyz-getCell(flow,p-X).xyz;
    vec3 b=getCell(flow,p+Y).xyz-getCell(flow,p-Y).xyz;
    vec3 c=getCell(flow,p+Z).xyz-getCell(flow,p-Z).xyz;
    // Pair a backward divergence with a forward pressure gradient. Their
    // composition matches the six-neighbour operator in the Jacobi solve.
    vec3 v=getCell(flow,p).xyz;
    float div=v.x-getCell(flow,p-X).x+v.y-getCell(flow,p-Y).y+v.z-getCell(flow,p-Z).z;
    result=vec4(.5*vec3(b.z-c.y,c.x-a.z,a.y-b.x),div);
  }
`
export const pressure = /* glsl */ `
  out vec4 result;
  void main(){
    vec3 p=voxel();
    float sum=getCell(pressureMap,p+X).r+getCell(pressureMap,p-X).r+
      getCell(pressureMap,p+Y).r+getCell(pressureMap,p-Y).r+
      getCell(pressureMap,p+Z).r+getCell(pressureMap,p-Z).r;
    result=vec4((sum-getCell(curlMap,p).a)/6.,0.,0.,1.);
  }
`
export const project = /* glsl */ `
  out vec4 result;
  float strength(vec3 p){return length(getCell(curlMap,p).xyz);}
  void main(){
    vec3 p=voxel();
    vec3 grad=vec3(getCell(pressureMap,p+X).r,getCell(pressureMap,p+Y).r,getCell(pressureMap,p+Z).r)-getCell(pressureMap,p).r;
    vec3 N=vec3(strength(p+X)-strength(p-X),strength(p+Y)-strength(p-Y),strength(p+Z)-strength(p-Z));
    N*=inversesqrt(dot(N,N)+.00001);
    vec4 v=getCell(flow,p);
    vec3 w=getCell(curlMap,p).xyz;
    v.xyz+=cross(N,w)*(dt*10.46)-grad;
    result=vec4(clipVelocity(p,clamp(v.xyz,-6.,6.)+air)-air,v.w);
  }
`
