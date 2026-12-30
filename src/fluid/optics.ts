// Store premultiplied in-scattered radiance. A transmission integral toward
// the key light is shared by all camera rays that intersect the same cell.
export const scatter = /* glsl */ `
  uniform vec3 lightAt,flash;
  uniform float day,extinction;
  out vec4 result;
  const vec3 sun=vec3(.58,.71,.39);
  float thickness(vec3 p,vec3 direction,float reach){
    float optical=0.;
    float previous=0.;
    for(int i=1;i<=13;i++){
      float k=float(i);
      float offset=min(reach,k*(.61+k*.289));
      vec3 at=p+direction*offset;
      if(any(lessThan(at,vec3(0.)))||any(greaterThan(at,cells)))break;
      optical+=linearCell(dye,at).a*(offset-previous);
      previous=offset;
      if(offset>=reach)break;
    }
    return optical*dx*extinction;
  }
  void main(){
    vec3 p=voxel();
    vec4 ink=getCell(dye,p);
    if(ink.a<.00028){result=vec4(0.);return;}
    vec3 particle=ink.rgb/ink.a;
    vec3 w=minCorner+p*dx;
    float tau=thickness(p,sun,65.);
    float visibility=exp(-tau);
    float diffuse=exp(-tau*.31);
    float sky=exp(-.51*extinction*dx*(getCell(dye,p+Y*2.).a+getCell(dye,p+Y*5.).a+getCell(dye,p+Y*9.).a));
    float bounce=.44+.56*smoothstep(-.1,1.65,w.y);
    vec3 ambient=mix(vec3(.042,.062,.105),vec3(.268,.301,.359),day)*bounce*(.34+.66*sky);
    vec3 direct=mix(vec3(.062,.079,.151),vec3(.744,.702,.63),day)*(.025+.76*visibility+.215*diffuse);
    vec3 toFlash=lightAt-w;
    float dist=length(toFlash)+.0001;
    float through=1.;
    if(dot(flash,flash)>.0001)through=.17+.83*exp(-.81*thickness(p,toFlash/dist,dist/dx));
    vec3 impact=flash/(.11+dist*dist)*through;
    if(dx<.01) impact=flash*.21/(.00135+dist*dist)*through;
    float lampZ=clamp(round((w.z+51.)/15.),.0,6.)*15.-51.;
    vec3 toLamp=vec3(7.55-abs(w.x),4.56-w.y,lampZ-w.z);
    float r=length(toLamp)+.0001;
    vec3 street=(1.-day)*vec3(5.3,2.52,1.08)/(1.+r*r);
    if(day<.99&&w.y<9.)street*=.23+.77*exp(-thickness(p,toLamp/r,r/dx));
    result=vec4(particle*(ambient+direct+street+impact)+impact*.022,1.)*ink.a;
  }
`

// A separate ray from each visible receiver finds its path to the sun or
// nearest lantern, even when the eye ray misses the cloud completely.
export const march = /* glsl */ `
  precision highp sampler3D;
  uniform sampler3D detail;
  uniform sampler2D lit,sceneZ;
  uniform vec2 screenSize;
  uniform vec3 cameraEye,drift;
  uniform mat4 unproject;
  uniform float day,fade,extinction;
  out vec4 result;
  const vec3 sun=vec3(.58,.71,.39);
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
    if(dx>.01 && depth<.99999 && hit.y<9.){
      if(day>.001)shade=day*.61*occlusion(hit,sun,150.,jitter);
      if(day<.999&&dx<.25){
        float z=clamp(round((hit.z+51.)/15.),0.,6.)*15.-51.;
        vec3 lamp=vec3(mix(-7.55,7.55,step(.0,hit.x)),4.56,z)-hit;
        float len=length(lamp)+.0001;
        shade+=(1.-day)*.44*occlusion(hit,lamp/len,len,jitter);
      }
    }
    if(span.y<=span.x){result=vec4(0.,0.,0.,shade);return;}
    float stride=max(dx*.74,(span.y-span.x)/144.);
    float t=span.x+jitter*stride;
    float transmit=1.;
    vec3 color=vec3(0.);
    float phase=1.+day*.4*pow(max(0.,dot(ray,sun)),6.);
    for(int i=0;i<146;i++){
      if(t>=span.y||transmit<.006)break;
      vec3 w=cameraEye+ray*t;
      vec3 p=(w-minCorner)/dx;
      vec4 v=linearCell(lit,p);
      if(v.a>.00065){
        vec3 q=(w-drift)*(.022/dx);
        vec4 n=texture(detail,q);
        vec4 micro=texture(detail,q*2.82+n.zxy*.145);
        vec3 twist=((n.xyz-.5)*3.37+(micro.xyz-.5)*1.37);
        v=mix(v,linearCell(lit,p+twist),.89);
        float lace=texture(detail,q*6.28+.18*micro.zxy).w;
        float turbulent=max(.012,.96+1.4*(n.w-.5)+1.04*(micro.w-.5)+.57*(lace-.5));
        float scatter=1.-exp(-v.a*turbulent*extinction*stride*fade);
        color+=transmit*scatter*(v.rgb/max(.0001,v.a))*phase;
        transmit*=1.-scatter;
      }
      t+=stride;
    }
    result=vec4(color,1.-transmit*(1.-shade));
  }
`
