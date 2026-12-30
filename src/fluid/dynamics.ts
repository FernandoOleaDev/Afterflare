// WebGL 2 slices a 3D image into one tiled framebuffer. Cells are centred at
// half-integers in the solver, including Z. Keep integer lookups off atlas
// seams, even in the reduced-resolution software path.
export const grid = /* glsl */ `
  uniform vec3 cells;
  uniform vec2 tiles;
  uniform vec3 minCorner,gridMove;
  uniform float dx,dt,seconds,fine,gridRatio;
  uniform vec4 mouth,vessel,patchOrigin;
  uniform vec3 patchCells;
  uniform float patchWeight;
  // Normalized distance to the edges of the nested domain. Ignore the
  // lower face when both domains share the street as a solid floor.
  float patchEdge(vec3 w){
    vec3 f=(w-patchOrigin.xyz)/(patchOrigin.w*patchCells);
    vec2 side=abs(f.xz*2.-1.);
    return max(max(side.x,side.y),max(f.y,patchOrigin.y>patchOrigin.w?1.-1.74*f.y:0.));
  }
  uniform vec3 air;
  uniform sampler2D flow,dye,guessV,guessD,curlMap,pressureMap,displacement;
  const vec3 X=vec3(1.,0.,0.), Y=vec3(0.,1.,0.), Z=vec3(0.,0.,1.);
  vec3 voxel(){
    vec2 k=floor(gl_FragCoord.xy/cells.xy);
    return vec3(mod(gl_FragCoord.xy,cells.xy),k.y*tiles.x+k.x+.5);
  }
  vec2 sliceUV(vec2 xy, float z){
    return (vec2(mod(z,tiles.x),floor(z/tiles.x))+xy/cells.xy)/tiles;
  }
  vec4 getCell(sampler2D field,vec3 p){
    vec3 k=floor(clamp(p,vec3(.5),cells-.5));
    vec2 tile=vec2(mod(k.z,tiles.x),floor(k.z/tiles.x));
    return texelFetch(field,ivec2(tile*cells.xy+k.xy),0);
  }
  vec4 linearCell(sampler2D field, vec3 p) {
    vec3 k=clamp(p,vec3(.5),cells-.5);
    float z=floor(k.z-.5);
    return mix(textureLod(field,sliceUV(k.xy,z),0.),textureLod(field,sliceUV(k.xy,min(z+1.,cells.z-1.)),0.),fract(k.z-.5));
  }
  bool outside(vec3 p){
    return any(lessThan(p,vec3(0.)))||any(greaterThanEqual(p,cells));
  }
  float floorY(vec3 p){
    float x=abs(minCorner.x+p.x*dx);
    return ((x>7.? .14:0.)-minCorner.y)/dx;
  }
  bool wall(vec3 p){
    vec3 w=minCorner+p*dx;
    // The outlet is the open boundary. The cylindrical sleeve below it
    // displaces air, including the cells between the aperture and street.
    if(vessel.w>0. && w.y<vessel.y-.25*dx && distance(w.xz,vessel.xz)<vessel.w)return true;
    return abs(w.x)>9.65 && w.y<7.6 && w.z>-60. && w.z<48.;
  }
  vec3 clipVelocity(vec3 p,vec3 v) {
    if(p.y<floorY(p)+.96)v.y=max(0.,v.y);
    if(wall(p+X))v.x=min(0.,v.x);
    if(wall(p-X))v.x=max(0.,v.x);
    if(vessel.w>0.){
      if(wall(p+Z))v.z=min(0.,v.z);
      if(wall(p-Z))v.z=max(0.,v.z);
      if(wall(p-Y))v.y=max(0.,v.y);
    }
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
    vec3 p=voxel()*gridRatio+gridMove;
    vec3 offset=(getCell(flow,p).xyz+air)*(.5*dt*gridRatio/dx);
    vec3 foot=p-(linearCell(flow,p-offset).xyz+air)*(dt*gridRatio/dx);
    if(outside(foot)){nextV=nextD=vec4(0.);return;}
    nextV=linearCell(flow,foot);
    nextD=linearCell(dye,foot)*min(2.,gridRatio);
  }
`

export const sourceCapacity = 32
export const correct =
  pair +
  /* glsl */ `
  layout(location=2) out vec4 nextOffset;
  uniform int eventCount;
  uniform vec3 emissionMin,emissionMax;
  const int capacity=${sourceCapacity};
  uniform vec4 source[capacity], tail[capacity], momentum[capacity], pigment[capacity];
  uniform float lift, decay;
  uniform sampler2D patchDye,patchFlow;
  vec4 patchSample(sampler2D field,vec3 p){
    vec3 k=clamp(p,vec3(.5),patchCells-.5);
    float z=floor(k.z-.5),next=min(z+1.,patchCells.z-1.);
    vec2 layoutSize=vec2(patchCells.z/8.,8.);
    vec2 a=vec2(mod(z,layoutSize.x),floor(z/layoutSize.x));
    vec2 b=vec2(mod(next,layoutSize.x),floor(next/layoutSize.x));
    vec2 st=k.xy/patchCells.xy;
    return mix(textureLod(field,(a+st)/layoutSize,0.),textureLod(field,(b+st)/layoutSize,0.),fract(k.z-.5));
  }
  // Restriction of cell averages in the overlap. Filter momentum before
  // dividing by mass, so a thin, fast jet does not slow down just because
  // it crosses into larger cells. The outer grid projects the result.
  void restrictField(vec3 world,inout vec4 d,inout vec4 v){
    float blend=patchWeight*(1.-smoothstep(.72,.93,patchEdge(world)));
    if(blend<.0001)return;
    vec3 p=(world-patchOrigin.xyz)/patchOrigin.w;
    float spacing=dx/(patchOrigin.w*3.);
    vec4 ink=vec4(0.),thermal=vec4(0.);
    for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
      vec3 k=p+spacing*vec3(float(x),float(y),float(z));
      vec4 f=patchSample(patchDye,k);
      vec4 u=patchSample(patchFlow,k);
      ink+=f;
      thermal+=vec4(u.xyz*(f.a+.004),u.w);
    }
    thermal.xyz/=ink.a+.004*27.;
    thermal.w/=27.;
    d=mix(d,ink/27.,blend);
    v=mix(v,thermal,blend);
  }
  // A bounded MacCormack step. The reverse trajectory ends on the new
  // grid, while the reference samples must come from the old domain.
  void main(){
    vec3 p=voxel(),old=p*gridRatio+gridMove;
    vec3 world=minCorner+p*dx;
    nextOffset=vec4(0.);
    if(p.y<floorY(p)||wall(p)){nextV=nextD=vec4(0.);return;}
    vec4 v=getCell(guessV,p),d=getCell(guessD,p);
    vec3 reverseFoot=p+(v.xyz+air)*dt/dx;
    if(gridRatio==1. && !outside(old) && !outside(reverseFoot)){
      vec4 dv=.5*(getCell(flow,old)-linearCell(guessV,reverseFoot));
      v+=clamp(dv,-.16,.16)*.68;
      if(d.a>.00009){
        vec4 original=getCell(dye,old);
        vec4 correction=.5*(original-linearCell(guessD,reverseFoot));
        float peak=max(getCell(guessD,p+X).a,getCell(guessD,p-X).a);
        peak=max(peak,max(getCell(guessD,p+Y).a,getCell(guessD,p-Y).a));
        peak=max(peak,max(getCell(guessD,p+Z).a,getCell(guessD,p-Z).a));
        float limit=.64*d.a;
        float cap=max(max(original.a,d.a),peak);
        vec4 corrected=max(vec4(0.),d+clamp(correction,-limit,limit)*.9);
        d=corrected*min(1.,cap/max(.000001,corrected.a));
        d.rgb=min(d.rgb,vec3(1.13*d.a));
        // Advect local texture displacement, relative to the background
        // wind. Exponential renewal bounds the stretching of tiny filaments.
        vec3 local=v.xyz*dt/dx;
        vec3 foot=old-local-air*dt/dx;
        vec4 memory=outside(foot)?vec4(0.):linearCell(displacement,foot);
        nextOffset.xyz=(memory.xyz+local)*exp(-dt*(dx>.25?.64:mix(2.9,6.7,fine)));
        nextOffset.w=memory.w*exp(-dt*15.);
      }
    }
    v.xyz*=exp(-dt*((dx>.25?.36:.56)+.12*length(v.xyz)));
    v.w=max(0.,v.w*exp(-dt*.89));
    d*=exp(-dt*decay);
    // Gaussian swept sources stay on a moving emitter even between updates.
    // Impart a toroidal return flow about each jet, from curl(u × r exp(-r²)).
    // A compact directional lobe carries the impulse of a spreading report.
    // The swept Gaussian has compact support out to three widths. Most
    // of a plume sees none of the active emitters, especially at a burst.
    bool affected=all(greaterThanEqual(world,emissionMin))&&all(lessThanEqual(world,emissionMax));
    for(int i=0;i<capacity;++i){
      if(!affected)break;
      if(i>=eventCount)break;
      vec3 delta=world-source[i].xyz;
      vec3 segment=tail[i].xyz;
      delta-=segment*clamp(dot(delta,segment)/max(dot(segment,segment),1e-10),0.,1.);
      delta/=source[i].w;
      float r2=dot(delta,delta);
      if(r2>9.)continue;
      float g=exp(-r2);
      if(vessel.w>0.&&distance(source[i].xyz,vessel.xyz)<.001){
        // Integrate an outward flux over the aperture's upper half space.
        g*=smoothstep(-.46,.24,delta.y*source[i].w/dx);
      }
      vec3 u=momentum[i].xyz;
      float amount=g*pigment[i].w;
      float forward=dot(delta,u);
      float launch=tail[i].w;
      vec3 turn=delta*forward-u*r2;
      vec3 jet=u+turn*.42;
      float lobe=clamp(forward/(.08+length(u)),0.,2.);
      jet=mix(jet,u*(.06+lobe*lobe*1.35)+delta*.14,launch);
      v.xyz+=g*momentum[i].w*(jet-(1.-launch)*v.xyz*.61);
      // Carry a short-lived volume source separately from the rotational
      // impulse. Equal, opposite impulses still displace the surrounding air.
      nextOffset.w=min(1.37,nextOffset.w+launch*g*.19*length(u)*dx/source[i].w);
      v.w+=amount*.82;
      d+=vec4(pigment[i].rgb,1.)*amount;
    }
    v.y+=dt*(min(3.,v.w)*lift-.11*min(1.2,d.a));
    if(patchWeight>0.)restrictField(world,d,v);
    vec3 room=min(vec3(p.x,minCorner.y>dx?p.y:100.,p.z),cells-p);
    float distanceToEdge=min(room.x,min(room.y,room.z));
    float edge=smoothstep(.04,4.6,distanceToEdge);
    if(patchWeight<0. && distanceToEdge<5.){
      // Prolong the previous outer solution into the fine boundary cells.
      // Incoming currents carry temperature and dye back across the seam.
      // Outgoing fluid remains free to leave the fine domain.
      vec3 k=(world-patchOrigin.xyz)/patchOrigin.w;
      vec4 outer=patchSample(patchFlow,k);
      vec3 normal=sign(p-.5*cells)*step(room,vec3(distanceToEdge+.01));
      float incoming=smoothstep(-.012,.084,-dot(normal,outer.xyz+air));
      float weight=1.-smoothstep(.45,5.,distanceToEdge);
      v.xyz=mix(v.xyz,outer.xyz,weight*(.27+.73*incoming));
      v.w=mix(v.w,outer.w,weight*incoming);
      d=mix(d,patchSample(patchDye,k),weight*incoming);
      edge=mix(edge,1.,incoming);
    }
    v.xyz=clipVelocity(p,v.xyz+air)-air;
    nextV=vec4(clamp(v.xyz,-7.,7.),min(3.,v.w))*edge;
    nextD=d*(edge/max(1.,d.a/6.4));
  }
`
export const curl = /* glsl */ `
  out vec4 result;
  void main(){
    vec3 p=voxel();
    vec3 a=getCell(flow,p+X).xyz-getCell(flow,p-X).xyz;
    vec3 b=getCell(flow,p+Y).xyz-getCell(flow,p-Y).xyz;
    vec3 c=getCell(flow,p+Z).xyz-getCell(flow,p-Z).xyz;
    vec3 omega=.5*vec3(b.z-c.y,c.x-a.z,a.y-b.x);
    result=vec4(omega,length(omega));
  }
`
// Confinement is a force. Project it together with buoyancy and jets to
// avoid adding compressible motion to an already projected velocity field.
export const confine = /* glsl */ `
  out vec4 result;
  float strength(vec3 p){return getCell(curlMap,p).a;}
  void main(){
    vec3 p=voxel();
    vec3 N=vec3(strength(p+X)-strength(p-X),strength(p+Y)-strength(p-Y),strength(p+Z)-strength(p-Z));
    N*=inversesqrt(dot(N,N)+.000002);
    vec4 v=getCell(flow,p),spin=getCell(curlMap,p);
    float activity=smoothstep(.001,.12,getCell(dye,p).a+v.w);
    float gain=mix(4.5,12.8+fine*3.,activity)/(1.+spin.a*.61);
    v.xyz+=cross(N,spin.xyz)*min(.44,dt*gain);
    if(activity>.01){
      // A divergence-free sum of transverse waves seeds asymmetric rolls
      // in otherwise perfectly vertical jets. Project its envelope below.
      vec3 q=(minCorner+p*dx)/dx*.37+vec3(.39,-.71,.23)*seconds;
      vec3 eddy=sin(q.yzx+cos(q.zxy))-.63*cos(1.81*q.zxy+sin(q.yzx));
      v.xyz+=eddy*activity*smoothstep(.009,.096,spin.w)*dt*min(.32,3.*dx+.11);
    }
    result=v;
  }
`
export const divergence = /* glsl */ `
  out vec4 result;
  void main(){
    vec3 p=voxel();
    // Pair a backward divergence with a forward pressure gradient. Their
    // composition matches the six-neighbour operator in the Jacobi solve.
    vec3 v=getCell(flow,p).xyz;
    vec3 low=vec3(getCell(flow,p-X).x,getCell(flow,p-Y).y,getCell(flow,p-Z).z);
    if(p.y<floorY(p)+1.)low.y=0.;
    float target=getCell(displacement,p).w;
    result=vec4(0.,0.,0.,dot(v-low,vec3(1.))-target);
  }
`
export const pressure = /* glsl */ `
  out vec4 result;
  void main(){
    // This stencil runs 10–14 times per step. Walk the atlas directly
    // instead of converting each of seven taps back to 3D and retiling.
    // Clamp X and Y locally; only Z crosses a tile row or column.
    ivec2 p=ivec2(gl_FragCoord.xy);
    vec2 tile=floor(gl_FragCoord.xy/cells.xy);
    ivec2 lo=ivec2(tile*cells.xy),hi=lo+ivec2(cells.xy)-1;
    ivec2 row=ivec2(cells.x,0.),wrap=ivec2((1.-tiles.x)*cells.x,cells.y);
    ivec2 front=tile.x<tiles.x-1.?p+row:tile.y<tiles.y-1.?p+wrap:p;
    ivec2 back=tile.x>0.?p-row:tile.y>0.?p-wrap:p;
    float sum=texelFetch(pressureMap,min(p+ivec2(1,0),hi),0).r+
      texelFetch(pressureMap,max(p-ivec2(1,0),lo),0).r+
      texelFetch(pressureMap,min(p+ivec2(0,1),hi),0).r+
      texelFetch(pressureMap,max(p-ivec2(0,1),lo),0).r+
      texelFetch(pressureMap,front,0).r+texelFetch(pressureMap,back,0).r;
    result=vec4((sum-texelFetch(curlMap,p,0).a)/6.,0.,0.,1.);
  }
`
export const project = /* glsl */ `
  uniform vec4 inlet;
  out vec4 result;
  void main(){
    vec3 p=voxel();
    vec3 grad=vec3(getCell(pressureMap,p+X).r,getCell(pressureMap,p+Y).r,getCell(pressureMap,p+Z).r)-getCell(pressureMap,p).r;
    vec4 v=getCell(flow,p);
    vec3 velocity=clipVelocity(p,clamp(v.xyz-grad,-7.,7.)+air);
    if(inlet.w>0.){
      // Projection should remove divergence in air, not the prescribed
      // inflow at the open face of a solid. Reimpose it on that face.
      vec3 rel=minCorner+p*dx-vessel.xyz;
      float radius=max(.84*dx,inlet.w);
      float inflow=1.-smoothstep(.42,1.52,length(rel.xz)/radius);
      inflow*=1.-smoothstep(.6,1.6,abs(rel.y)/dx);
      velocity=mix(velocity,inlet.xyz,inflow);
    }
    result=vec4(velocity-air,v.w);
  }
`
