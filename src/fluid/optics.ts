// Cache premultiplied in-scattered radiance. Reuse transmission toward each
// light for all the eye rays intersecting this cell. The street pass can
// supply the actual building and tree shadows from the directional PCF map.
export const scatter = /* glsl */ `
  uniform vec3 lightAt,flash;
  uniform float day,extinction;

  out vec4 result;
  const vec3 sun=normalize(vec3(.58,.71,.39));
  #ifdef STREET_SHADOW
    precision highp sampler2DShadow;
    uniform sampler2DShadow sunlight;
    uniform mat4 fromLight;
    float exposed(vec3 world){
      vec4 ndc=fromLight*vec4(world,1.);
      vec3 uv=ndc.xyz/ndc.w;
      if(any(greaterThan(abs(uv-.5),vec3(.5))))return 1.;
      uv.z-=.00017;
      vec2 penumbra=.85/vec2(textureSize(sunlight,0));
      return .25*(texture(sunlight,uv+vec3(penumbra,0.))+
        texture(sunlight,uv-vec3(penumbra,0.))+
        texture(sunlight,uv+vec3(penumbra.x,-penumbra.y,0.))+
        texture(sunlight,uv+vec3(-penumbra.x,penumbra.y,0.)));
    }
  #endif
  float thickness(vec3 p,vec3 direction,float reach){
    float optical=0.,previous=0.;
    for(int i=1;i<=16;i++){
      float k=float(i);
      float offset=min(reach,k*(.61+k*.237));
      vec3 at=p+direction*(.5*(offset+previous));
      if(outside(at))break;
      optical+=linearCell(dye,at).a*(offset-previous);
      previous=offset;
      if(offset>=reach||optical*dx*extinction>13.)break;
    }
    return optical*dx*extinction;
  }
  void main(){
    vec3 p=voxel();
    vec4 ink=getCell(dye,p);
    if(ink.a<.00012){result=vec4(0.);return;}
    vec3 particle=ink.rgb/ink.a;
    vec3 w=minCorner+p*dx;
    if(patchWeight!=0.){
      // A partition of unity in the same world coordinates as the exchange.
      // No radial hole at the origin and no overlapping optical thickness.
      float outer=smoothstep(.48,.79,patchEdge(w));
      ink*=patchWeight>0.?mix(1.,outer,patchWeight):1.-outer;
    }
    float tau=thickness(p,sun,70.);
    float visibility=exp(-tau);
    float diffuse=exp(-tau*.31);
    float sceneSun=1.;
    #ifdef STREET_SHADOW
      sceneSun=exposed(w);
    #endif
    // Approximate a diffuse sky with a widening upward cone. Cloud cores
    // receive some indirect light even where direct transmission is zero.
    float cover=2.*getCell(dye,p+Y).a+3.*getCell(dye,p+Y*3.+X).a+
      5.*getCell(dye,p+Y*7.-Z*2.).a+8.*getCell(dye,p+Y*13.-X*3.).a+
      11.*getCell(dye,p+Y*21.+Z*5.).a;
    float sky=exp(-.51*extinction*dx*cover);
    float bounce=.59+.41*smoothstep(-.1,1.65,w.y);
    vec3 ambient=mix(vec3(.042,.062,.105),vec3(.32,.371,.449),day)*bounce*(.35+.65*sky);
    vec3 direct=mix(vec3(.052,.069,.13),vec3(.824,.76,.645),day)*
        (.023+sceneSun*.78*visibility+(.07+.127*sceneSun)*diffuse);
    // The upper plume is lit from below by the town and from above
    // by the sky. A later shell illuminates the same advected field.
    if(dx>.25)ambient+=(1.-day)*vec3(.081,.059,.044)*(.46+.54*sky);
    vec3 toFlash=lightAt-w;
    float dist=length(toFlash)+.0001;
    float through=1.;
    if(dot(flash,flash)>.0001)through=.105+.895*exp(-.91*thickness(p,toFlash/dist,dist/dx));
    vec3 impact=flash/(.11+dist*dist)*through;
    if(dx>.25)impact=flash/(1.9+dist*dist)*through;
    if(fine>.9) impact=flash*.18/(.0029+dist*dist)*through;
    impact/=1.+.118*max(impact.r,max(impact.g,impact.b));
    float lampZ=clamp(round((w.z+51.)/15.),.0,6.)*15.-51.;
    vec3 toLamp=vec3(mix(-7.55,7.55,step(0.,w.x)),4.56,lampZ)-w;
    float r=length(toLamp)+.0001;
    vec3 street=(1.-day)*vec3(5.3,2.52,1.08)/(1.+r*r);
    if(day<.99&&w.y<9.)street*=.23+.77*exp(-thickness(p,toLamp/r,r/dx));
    result=vec4(particle*(ambient+direct+street+impact)+impact*.022,1.)*ink.a;
  }
`

// One texel per 8³ block. Pad the block by one voxel on all sides for
// the trilinear footprint at its faces. A bilinear tap touches four
// nonnegative densities, so its value is at least 1/4 of their maximum.
// Keep the cutoff well below one fourth of the eye-ray threshold.
export const occupancy = /* glsl */ `
  uniform sampler2D lit;
  out float result;
  void main(){
    vec2 k=floor(gl_FragCoord.xy);
    float zTile=floor(gl_FragCoord.x*8./cells.x);
    vec3 base=8.*vec3(k.x-zTile*(cells.x/8.),k.y,zTile);
    result=0.;
    for(int z=-1;z<=8;z++){
      float slice=clamp(base.z+float(z),0.,cells.z-1.);
      for(int y=0;y<=8;y+=2)for(int x=0;x<=8;x+=2){
        vec2 xy=clamp(base.xy+vec2(float(x),float(y)),vec2(.5),cells.xy-.5);
        if(textureLod(lit,sliceUV(xy,slice),0.).a>.00002){result=1.;return;}
      }
    }
  }
`

// A separate ray from each visible receiver finds its path to the sun or
// nearest lantern, even when the eye ray misses the cloud completely.
export const march = /* glsl */ `
  precision highp sampler3D;
  uniform sampler3D detail;
  uniform sampler2D lit,sceneZ,occupied;
  uniform vec2 screenSize;
  uniform vec3 cameraEye,drift;
  uniform mat4 unproject;
  uniform float day,fade,extinction;
  out vec4 result;
  const vec3 sun=normalize(vec3(.58,.71,.39));
  float grain(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
  vec2 bounds(vec3 pos,vec3 ray,float distanceLimit){
    vec3 inv=1./(ray+vec3(1e-8));
    vec3 a=(minCorner-pos)*inv;
    vec3 b=(minCorner+cells*dx-pos)*inv;
    vec3 near=min(a,b),far=max(a,b);
    return vec2(max(0.,max(max(near.x,near.y),near.z)),min(distanceLimit,min(min(far.x,far.y),far.z)));
  }
  float occlusion(vec3 p,vec3 d,float distanceLimit,float noise){
    vec2 span=bounds(p,d,distanceLimit);
    if(span.x>=span.y)return 0.;
    float stepLen=(span.y-span.x)/32.;
    float path=0.;
    vec3 a=(p-minCorner+d*(span.x+noise*stepLen))/dx;
    for(int i=0;i<32;i++){
      path+=linearCell(lit,a).a;
      a+=d*(stepLen/dx);
    }
    return 1.-exp(-path*stepLen*extinction*fade*.91);
  }
  void main(){
    vec2 uv=gl_FragCoord.xy/screenSize;
    float depth=texture(sceneZ,uv).r;
    vec4 point=unproject*vec4(2.*uv-1.,2.*depth-1.,1.);
    vec3 hit=point.xyz/point.w;
    vec3 ray=hit-cameraEye;
    float distanceToScene=length(ray);
    ray/=distanceToScene;
    vec2 span=bounds(cameraEye,ray,distanceToScene);
    float jitter=grain(gl_FragCoord.xy);
    float shade=0.;
    if(fine<.9 && depth<.99999 && hit.y<9.){
      if(day>.001)shade=day*.61*occlusion(hit,sun,150.,jitter);
      if(day<.999&&dx<.25){
        float z=clamp(round((hit.z+51.)/15.),0.,6.)*15.-51.;
        vec3 lamp=vec3(mix(-7.55,7.55,step(.0,hit.x)),4.56,z)-hit;
        float len=length(lamp)+.0001;
        shade+=(1.-day)*.44*occlusion(hit,lamp/len,len,jitter);
      }
    }
    if(span.y<=span.x){result=vec4(0.,0.,0.,shade);return;}
    float stride=max(dx*mix(.66,.44,fine),(span.y-span.x)/mix(156.,202.,fine));
    float first=span.x+mix(jitter,.5,.5*fine)*stride;
    vec3 side=step(vec3(0.),ray);
    vec3 inverseStep=(2.*side-1.)/max(abs(ray*stride/dx),vec3(1e-8));
    float sampleIndex=0.,inspect=0.;
    float transmit=1.;
    vec3 color=vec3(0.);
    // Anisotropic forward lobe (Henyey-Greenstein) over an isotropic
    // multiply scattered component. Keep the angular result continuous.
    float mu=dot(ray,sun);
    float phase=1.+day*.17*(.7399/pow(1.2601-1.02*mu,1.5)-1.);
    for(int i=0;i<204;i++){
      float t=first+sampleIndex*stride;
      if(t>=span.y||transmit<.006)break;
      vec3 w=cameraEye+ray*t;
      vec3 p=(w-minCorner)/dx;
      if(sampleIndex>=inspect){
        // Visit the next block just before its first lattice sample. Keep
        // the original jitter and stride; never march a longer distance
        // through a nonempty block, even for rays travelling backwards.
        vec3 block=clamp(floor(p/8.),vec3(0.),cells/8.-1.);
        vec3 toFace=(8.*(block+side)-p)*inverseStep;
        float steps=min(toFace.x,min(toFace.y,toFace.z));
        inspect=sampleIndex+max(1.,ceil(steps-.002));
        ivec2 at=ivec2(block.x+block.z*(cells.x/8.),block.y);
        if(texelFetch(occupied,at,0).r==0.){
          sampleIndex=inspect;
          continue;
        }
      }
      vec4 v=linearCell(lit,p);
      if(v.a>.00025){
        // Use the transported displacement instead of scrolling a mask over
        // smoke. Small curls move with each individual rising billow.
        vec3 offset=linearCell(displacement,p).xyz;
        vec3 q=((w-drift)-offset*dx)*(dx>.25?.161:.027/min(dx,.086));
        vec4 n=textureLod(detail,q,0.);
        vec4 micro=textureLod(detail,q*2.53+n.zxy*.131,0.);
        vec3 twist=((n.xyz-.5)*4.84+(micro.xyz-.5)*2.21)*(1.-.44*fine);
        // Do not optically warp the column off its physical origin.
        float freeFlow=mix(1.,smoothstep(.015,.138,distance(w,mouth.xyz)),mouth.w);
        v=mix(v,linearCell(lit,p+twist*freeFlow*min(1.,(dx>.25?.36:.092)/dx)),.91);
        if(vessel.w>0.){
          // A trilinear footprint at a coarse boundary must not paint
          // pigment through the cylindrical shell or below the lid.
          float r=distance(w.xz,vessel.xz);
          float surface=max(w.y-vessel.y,r-vessel.w);
          v*=smoothstep(-.009,.008,surface);
          if(fine<.1) v*=mix(smoothstep(-.02,.16,w.y-vessel.y),1.,smoothstep(.38,1.04,r));
        }
        float lace=textureLod(detail,q*5.31+.16*micro.zxy,0.).w;
        float turbulent=max(.019,.98+(1.-.26*fine)*(1.89*(n.w-.5)+1.55*(micro.w-.5)+.95*(lace-.5)));
        turbulent=mix(1.,turbulent,freeFlow);
        float surface=textureLod(detail,q*2.53+n.zxy*.131+sun*.064,0.).w;
        float relief=clamp(1.+day*.76*(micro.w-surface),.62,1.34);
        float scatter=1.-exp(-v.a*turbulent*extinction*stride*fade);
        color+=transmit*scatter*(v.rgb/max(.0001,v.a))*phase*relief;
        transmit*=1.-scatter;
      }
      sampleIndex+=1.;
    }
    result=vec4(color,1.-transmit*(1.-shade));
  }
`
