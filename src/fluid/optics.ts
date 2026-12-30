// Compute sunlight transmittance in the volume once, independent of the
// viewer. Dye is premultiplied by density so the outer wisps retain colour.
export const scatter = /* glsl */ `
  uniform vec3 lightAt,flash;
  uniform float day;
  out vec4 result;
  const vec3 sun=vec3(.58,.71,.39);
  void main(){
    vec3 p=voxel();
    vec4 ink=getCell(dye,p);
    if(ink.a<.00028){result=vec4(0.);return;}
    vec3 particle=ink.rgb/ink.a;
    vec3 w=minCorner+p*dx;
    float thickness=0.;
    for(int i=1;i<=9;i++){
      float stepLen=.63+float(i)*.53;
      float offset=float(i)*(.78+float(i)*.27);
      thickness+=linearCell(dye,p+sun*offset).a*stepLen;
    }
    float visibility=exp(-thickness*dx*4.78);
    float sky=exp(-1.28*dx*(getCell(dye,p+Y*2.).a+getCell(dye,p+Y*5.).a+getCell(dye,p+Y*9.).a));
    float bounce=.36+.64*smoothstep(-.1,1.65,w.y);
    vec3 ambient=mix(vec3(.045,.062,.105),vec3(.247,.279,.327),day)*bounce*(.38+.62*sky);
    vec3 direct=mix(vec3(.073,.086,.16),vec3(.782,.734,.688),day)*(.042+.958*visibility);
    vec3 toFlash=lightAt-w;
    vec3 impact=flash/(.11+dot(toFlash,toFlash))*(.2+.8*sky);
    if(dx<.01) impact=flash*.21/(.00135+dot(toFlash,toFlash));
    float lampZ=round((w.z+51.)/15.)*15.-51.;
    vec3 toLamp=vec3(7.55-abs(w.x),4.56-w.y,lampZ-w.z);
    vec3 street=(1.-day)*vec3(3.84,1.56,.54)/(1.+dot(toLamp,toLamp));
    result=vec4(particle*(ambient+direct+street+impact)+impact*.022,1.)*ink.a;
  }
`

// A view ray stops at the actual opaque surface, including when the camera
// enters the grid. The colour result is premultiplied and overlaid in HDR.
export const march = /* glsl */ `
  precision highp sampler3D;
  uniform sampler3D detail;
  uniform sampler2D lit,sceneZ;
  uniform vec2 screenSize;
  uniform vec3 cameraEye,drift;
  uniform mat4 unproject;
  uniform float day,fade,extinction;
  out vec4 result;
  float grain(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
  void main(){
    vec2 uv=gl_FragCoord.xy/screenSize;
    float depth=texture(sceneZ,uv).r;
    vec4 point=unproject*vec4(2.*uv-1.,2.*depth-1.,1.);
    vec3 hit=point.xyz/point.w;
    vec3 ray=hit-cameraEye;
    float distanceToScene=length(ray);
    ray/=distanceToScene;
    vec3 a=(minCorner-cameraEye)/ray;
    vec3 b=(minCorner+cells*dx-cameraEye)/ray;
    vec3 front=min(a,b),back=max(a,b);
    float start=max(0.,max(max(front.x,front.y),front.z));
    float end=min(distanceToScene,min(min(back.x,back.y),back.z));
    if(end<=start){result=vec4(0.);return;}
    float stride=max(dx*.83,(end-start)/108.);
    float t=start+grain(gl_FragCoord.xy)*stride;
    float transmit=1.;
    vec3 color=vec3(0.);
    const vec3 sun=vec3(.58,.71,.39);
    float angular=1.+day*.53*pow(max(0.,dot(ray,sun)),6.);
    // The finer density structures use two octaves of a repeating 3D field.
    for(int i=0;i<110;i++){
      if(t>=end||transmit<.009)break;
      vec3 w=cameraEye+ray*t;
      vec3 p=(w-minCorner)/dx;
      vec4 v=linearCell(lit,p);
      if(v.a>.00065){
        vec3 q=(w-drift)*(dx<.01 ? 3.42 : .32);
        vec4 n=texture(detail,q);
        vec4 micro=texture(detail,q*2.82+n.zxy*.145);
        vec3 twist=((n.xyz-.5)*4.41+(micro.xyz-.5)*1.62);
        v=mix(v,linearCell(lit,p+twist),.93);
        float lace=texture(detail,q*6.28+.18*micro.zxy).w;
        float turbulent=max(.012,.93+1.81*(n.w-.5)+1.08*(micro.w-.5)+.57*(lace-.5));
        float folds=clamp(.97+.49*(n.y-.5)+.23*(micro.z-.5)+.13*(lace-.5),.53,1.31);
        float scatter=1.-exp(-v.a*turbulent*extinction*stride*fade);
        color+=transmit*scatter*(v.rgb/max(.0001,v.a))*angular*folds;
        transmit*=1.-scatter;
      }
      t+=stride;
    }
    // March back toward the sun from the road to cast moving, soft shadows.
    if(dx>.01 && hit.y<.18 && day>.001 && distanceToScene-end<.22){
      float shade=0.;
      vec3 p=(hit-minCorner)/dx;
      for(int i=0;i<17;i++){
        float k=float(i);
        vec3 sampleAt=p+sun*(1.3+k*(.98+.187*k));
        if(any(lessThan(sampleAt,vec3(0.)))||any(greaterThan(sampleAt,cells)))break;
        shade+=linearCell(lit,sampleAt).a*(1.+k*.374);
      }
      transmit*=mix(1.,exp(-shade*dx*extinction*fade),day*.52);
    }
    result=vec4(color,1.-transmit);
  }
`
