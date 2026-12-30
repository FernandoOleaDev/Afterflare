import * as T from 'three'
import type { Kind } from '../catalog'

type Cord = T.Mesh<T.TubeGeometry, T.MeshStandardMaterial>
const cords = new WeakMap<T.Object3D, { cord: Cord; run: number }>()

/** Trace the same arc-length parameter used by TubeGeometry and the material.
 * Most cords end at the casing. A chain shares its cord with the entire row. */
export function fuseTip(prop: T.Object3D, progress: number, out: T.Vector3) {
  const shape = cords.get(prop)
  if (!shape) return null
  const distance = 1 - T.MathUtils.clamp(progress, 0, 1) * shape.run
  shape.cord.geometry.parameters.path.getPointAt(distance, out)
  return shape.cord.localToWorld(out)
}

const state = /* glsl */ `
  // x: wick progress, y: effect progress, z: shot count, w: flicker clock
  uniform vec4 afState;
  uniform vec3 afSeed;
  uniform float afPitch;
  uniform vec4 afSocket;
  varying vec2 afWeave;
  varying vec4 afPoint;
  varying float afIndex;
`

const deform = /* glsl */ `
  afWeave = uv;
  afPoint = afSurface;
  afIndex = -1.;
  #ifdef USE_INSTANCING
    afPoint.xyz = (instanceMatrix * vec4(position, 1.)).xyz;
    afIndex = float(gl_InstanceID);
  #endif
  if (afState.y > .0) {
    vec3 loc = afPoint.xyz;
    // Paper wrinkles travel down the sleeve. The lower edge remains grounded.
    if(afPoint.w>.08 && afPoint.w<.2){
      float a=atan(loc.z,loc.x);
      float crinkle=.48*sin(6.*a+loc.y*19.+afSeed.x)
                   +.34*sin(17.*a-loc.y*10.)+.18*sin(8.*a+37.*loc.y);
      float spent=smoothstep(.04,.31,afState.y+loc.y-.87+crinkle*.094);
      float collapse=smoothstep(.83,1.,afState.y);
      #ifdef AF_ROCKET
        spent=0.;
      #endif
      #ifdef AF_SPARKLER
        spent*=.36;
      #endif
      #ifdef AF_SMOKE
        spent*=.42;
      #endif
      transformed.xz*=1.+spent*(.089*crinkle-.061*collapse);
      #if defined(AF_FOUNTAIN) || defined(AF_ROMAN)
        transformed.y-=spent*loc.y*(.031*crinkle+.092*collapse);
      #endif
    }
    #if defined(AF_SPARKLER)
      if (afPoint.w >= 4.) {
        // Most of the coating falls away. A slender warped wire remains.
        float spent = smoothstep(.01,.13,afState.y - (afPoint.w-4.));
        transformed.xz *= 1.-.73*spent;
        transformed.x += spent*.009*sin(18.*loc.y+13.*loc.x);
        transformed.z -= spent*.017*pow(max(.0,loc.y),3.);
      }
    #elif defined(AF_FOUNTAIN) || defined(AF_ROMAN)
      if (afPoint.w <.5) {
        float sink = smoothstep(.74,1.,afState.y)*smoothstep(.19,.89,loc.y);
        float fold = sin(89.*loc.x + 123.*loc.z);
        transformed.y -= sink*(.088+.036*fold);
        transformed.xz *= 1.+sink*(.13*fold-.18);
      }
    #elif defined(AF_CHAIN)
      #ifdef USE_INSTANCING
        float spent=smoothstep(.04,1.3,afState.y*afState.z - (afState.z-1.-afIndex));
        transformed.xz *= 1.-.67*spent;
      #endif
    #endif
  }
`

const noise = /* glsl */ `
  float afHash(vec3 p) {
    p=fract(p*vec3(.1031,.1030,.0973));
    p+=dot(p,p.yxz+33.33);
    return fract((p.x+p.y)*p.z);
  }
  float afNoise(vec3 p) {
    vec3 i=floor(p),u=fract(p);
    u=u*u*(3.-2.*u);
    return mix(
      mix(mix(afHash(i),afHash(i+vec3(1,0,0)),u.x),
          mix(afHash(i+vec3(0,1,0)),afHash(i+vec3(1,1,0)),u.x),u.y),
      mix(mix(afHash(i+vec3(0,0,1)),afHash(i+vec3(1,0,1)),u.x),
          mix(afHash(i+vec3(0,1,1)),afHash(i+vec3(1,1,1)),u.x),u.y),u.z);
  }
`

const char = /* glsl */ `
  vec3 loc=afPoint.xyz;
  float role=afPoint.w;
  float footprint=length(fwidth(loc));
  float grainWeight=1.-smoothstep(.0012,.0052,footprint);
  float relief=0.;
  float fibre=afNoise(loc*vec3(276.,493.,243.));
  float tooth=afNoise(loc*983.);
  float flecks=afNoise(loc*1782.);
  float grit=.53*fibre+.32*tooth+.15*flecks;
  if(role>=1. && role<=2.001){
    // Countertwisted rows alternate above and below each other. Each
    // carries a finer bundle of threads and irregular patches of dye.
    float turn = afWeave.x*afPitch;
    float a=37.6991118*(afWeave.y+turn);
    float b=37.6991118*(afWeave.y-turn*.84);
    float lay=.5+.5*cos(.5*a)*cos(.5*b);
    float aa=1.-smoothstep(.9,3.8,max(fwidth(a),fwidth(b)));
    float lint=afNoise(loc*51.+vec3(.39,1.,.51));
    float layer=mix(cos(b),cos(a),lay)*aa;
    float strand=mix(cos(4.*b+1.5*tooth),cos(5.*a+1.5*tooth),lay)*
                  (1.-smoothstep(.52,3.4,4.*fwidth(a)));
    float worn=smoothstep(.64,.94,.46*lint+.54*tooth);
    float down=.46+.64*smoothstep(-.8,.62,layer);
    vec3 dyed=diffuseColor.rgb*vec3(1.,.9,.76)*(.46+1.04*lint);
    diffuseColor.rgb=mix(dyed,vec3(.27,.294,.159),.51*worn);
    diffuseColor.rgb*=down*(1.+strand*.21+grainWeight*(grit-.5)*.81);
    diffuseColor.rgb*=.6+.4*smoothstep(.0,.13,afWeave.x);
    roughnessFactor=.68+.22*grit;
    relief=.000091*strand+.00029*grit;
  }
  if(role<.5){
    float contact=1.-smoothstep(afSocket.w*.85,afSocket.w*2.7,distance(loc,afSocket.xyz));
    float grain=afNoise(loc*vec3(83.,129.,107.));
    float freckles=afNoise(loc*vec3(207.,35.,483.));
    float linen=.62*grit+.38*freckles;
    float rough=.64*grain+.36*freckles;
    float patina=afNoise(loc*19.);
    float ink=1.+(linen-.5)*.62*grainWeight+(rough-.5)*.16;
    diffuseColor.rgb*=ink*(1.-.7*contact);
    relief=.00017*linen+.00038*rough;
    if(role>.08 && role<.20){
      // Long crease, exposed cut edge and the shadow from the lip.
      float u=afWeave.x-.358+.025*afWeave.y-.0013*sin(7.*afWeave.y);
      float seam=1.-smoothstep(.0,.0011+fwidth(u),abs(u-.00073));
      float side=1.-smoothstep(.0,.0027+fwidth(u),abs(u+.00134));
      float edge=1.-smoothstep(.0,.017,min(afWeave.y,1.-afWeave.y));
      float ridges=afNoise(loc*vec3(66.,8.,80.));
      float creased=pow(1.-abs(2.*ridges-1.),8.);
      float abrasion=smoothstep(.62,.85,.66*tooth+.34*patina);
      float scrape=smoothstep(.83,.974,freckles);
      float rub=abrasion*(.12+edge*.83+.13*side)+scrape*.17;
      diffuseColor.rgb*=.907-.37*side+.16*ridges-.078*creased;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.81,.683,.462),grainWeight*min(1.,rub+.59*seam));
      roughnessFactor=.29+.21*linen+.16*patina+.15*side;
      relief+=.00029*creased+.00045*ridges+.00011*seam;
    }else if(role>.21&&role<.26){
      // Grain follows the length of the wooden strip even as it turns.
      float bend=afNoise(loc*vec3(22.,7.,37.));
      vec3 wood=loc*vec3(338.,4.,378.)+bend*1.2;
      float line=afNoise(wood);
      float hair=afNoise(wood*vec3(3.43,5.,3.1));
      float pores=pow(max(0.,1.-line),3.);
      diffuseColor.rgb*=vec3(1.,.92,.78)*(.52+.56*line+.34*hair-.54*pores);
      diffuseColor.rgb*=1.-.53*smoothstep(.28,.38,loc.y);
      roughnessFactor=.76+.12*hair;
      relief=.00013*line+.000068*hair;
    }else if(role>.26&&role<.30){
      float a=atan(loc.z,loc.x);
      float ridge=1.-smoothstep(.0,.028+fwidth(a),abs(a-1.42-.27*grain));
      float grooves=.5+.5*sin(a*22.+patina*.87);
      float scuff=smoothstep(.71,.95,tooth);
      diffuseColor.rgb*=1.-.20*ridge-.058*grooves;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.69,.58,.40),scuff*.26*grainWeight);
      roughnessFactor=.42+.17*tooth;
      relief+=.00023*ridge+.00027*grooves;
    }else if(role>.30&&role<.36){
      // Pressed pulp with darker flecks, concentric plies and chalky fibres.
      float radius=length(loc.xz);
      float turn=atan(loc.z,loc.x);
      float crumb=afNoise(loc*vec3(328.,102.,461.));
      float pit=smoothstep(.60,.82,grit*.44+crumb*.56);
      float fine=(.25+.75*grainWeight)*(.59+1.18*grit+.34*crumb);
      float ply=.5+.5*sin(radius*940.+1.2*grain+2.6*patina+.58*sin(turn*8.));
      float rings=mix(.5,ply,(1.-smoothstep(.0012,.0048,fwidth(radius)))*(role<.33?.61:.086));
      float v=.62+.4*grain+.17*rings+.15*patina;
      diffuseColor.rgb*=v*(.53+.344*fine)*(1.-pit*.67);
      roughnessFactor=.81+.16*linen;
      relief+=.00027*rings+.00026*crumb-.00042*pit;
    }else if(role>.37&&role<.41){
      diffuseColor.rgb*=.41+.97*grit;
      diffuseColor.rgb+=vec3(.034,.024,.016)*smoothstep(.42,.82,grain+grit*.31);
      roughnessFactor=.88;
      relief+=.00081*grit+.00076*grain;
    }else if(role>.42){
      float a=atan(loc.z,loc.x);
      float rim=length(loc.xz);
      float scratches=sin(1233.*rim+grain*.38)*(1.-smoothstep(.0008,.0028,footprint));
      float sheen=pow(.5+.5*cos(a*3.+.81),8.);
      diffuseColor.rgb*=.91+.14*sheen+.09*scratches;
      metalnessFactor=.3+.3*tooth;
      roughnessFactor=.24+.31*grit;
      relief+=.000067*scratches;
    }else{
      roughnessFactor=clamp(roughnessFactor+.11*linen,.2,1.);
    }
  }
  if(role>=4.){
    float dust=afNoise(loc*232.);
    float spot=pow(1.-dust,4.);
    float glint=smoothstep(.72,.97,tooth);
    diffuseColor.rgb*=.22+.79*grit+.17*dust-.41*spot;
    metalnessFactor=.065+.31*glint;
    roughnessFactor=.77-.34*glint;
    relief=.00062*grit+.00033*dust;
  }
  // Recover the perturbation from derivatives so details follow the object
  // rather than the view. Fade high frequencies before reaching a pixel.
  vec3 deltaX=dFdx(-vViewPosition),deltaY=dFdy(-vViewPosition);
  vec3 axisX=cross(deltaY,normal),axisY=cross(normal,deltaX);
  float area=dot(deltaX,axisX);
  vec3 slope=axisX*dFdx(relief)+axisY*dFdy(relief);
  normal=normalize(normal-grainWeight*sign(area)*slope/max(1e-10,abs(area)));
  if(afPoint.w>2.5 && afPoint.w<3.5){
    // Jagged plug follows the shrinking, open tube in macro shots.
    float gritty=afNoise((afPoint.xyz+afSeed)*615.);
    diffuseColor.rgb*=.39+gritty;
    if(afState.x>0.){
      float glow=(.43+gritty*.86+.16*sin(afState.w*43.+gritty*22.))*(.53+.63*grit);
      if(role>3.1)glow*=1.33;
      glow*=.58+.42*smoothstep(.28,.76,fibre);
      totalEmissiveRadiance+=vec3(1.42,.19,.003)*glow + vec3(1.,.51,.19)*pow(glow,4.);
    }
  } else if (afState.x > 0. || afState.y > 0.) {
    float fuse=afState.x, burn=afState.y;
    float shot=burn*afState.z;
    vec3 p=afPoint.xyz;
    vec3 q=p+afSeed;
    // Material coordinates are fixed to the unspent paper, including on wings
    // and spinning bodies. Subpixel texture bands are integrated out in the distance.
    float pixel=length(fwidth(p));
    float clump=afNoise(q*6.8);
    float mottling=mix(afNoise(q*23.4),.5,smoothstep(.027,.08,pixel));
    float fibre=mix(afNoise(q*vec3(99.,138.,102.)),.5,smoothstep(.007,.032,pixel));
    float pore=mix(afNoise(q*294.),.5,smoothstep(.002,.011,pixel));
    float rough=(clump-.5)*.24+(mottling-.5)*.11+(fibre-.5)*.045+(pore-.5)*.016;
    float start=smoothstep(.59,1.,fuse);
    float phase=1.-smoothstep(.91,1.,burn);
    float pulse=sin(afState.w*43.+q.x*22.+p.y*75.)*.12+sin(afState.w*69.+q.z*17.)*.09;
    float d=-1.;  // signed distance to the glowing front
    float loss=-1.;
    float glow=0.;
    float width=.021;
    float ignition=.9;
    float mineralCover=1.;
    if (afPoint.w >= 1. && afPoint.w <= 2.001) {
      // The unburnt cord shortens from the loose end to the casing.
      float path=afPoint.w-1.;
      #ifdef AF_CHAIN
        d=path-1.+.17*fuse+.86*burn;
      #else
        d=path-1.+fuse;
        if(fuse>=1.)discard;
      #endif
      d=d*max(.7,afPitch*.51)+.034*(fibre-.5)+.026*(pore-.5)+.009*sin(18.84956*afWeave.y);
      loss=d-.048;
      width=.019;
      ignition=.79+.71*fibre;
      float cinder=smoothstep(-.13,-.014,d+.013*mottling);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.038,.018,.012),cinder);

      #ifdef AF_CHAIN
        phase=1.-smoothstep(.98,1.,burn);
      #endif
    } else {
      #ifdef AF_SPARKLER
        if(afPoint.w>=4.){
          d=(burn-(afPoint.w-4.))*.45+.011*(pore-.5);
          width=.027;
          ignition=2.6;
          phase*=start;
        }else{
          d=p.y-.66+burn*.24+rough+.53*smoothstep(.78,1.,burn);
          ignition=.045;
        }
      #elif defined(AF_CHAIN)
        if (afIndex>=0.) {
          float after=shot-(afState.z-1.-afIndex);
          d=clamp(after,-1.,1.)*.22 + rough*.45;
          loss=d-.165+.045*(fibre-.5);
          ignition=1.5;
        }else{
          d=p.y-.94+.89*burn+rough;
          loss=d-.21+.17*(clump-.5);
        }
        phase*=start;
      #elif defined(AF_CAKE)
        // Each opening goes from clean to incandescent to spent independently.
        float rows=floor(sqrt(afState.z)), cols=ceil(afState.z/rows);
        vec2 grid=vec2(cols,rows);
        vec2 span=vec2(.5,.34)+vec2(.18,.17)*grid;
        vec2 cell=clamp(p.xz/span+.5,vec2(0),vec2(.99999))*grid;
        float id=floor(cell.y)*cols+floor(cell.x);
        if(afIndex>=0.)id=afIndex;
        float after=shot-id;
        float top=smoothstep(.927,.96,p.y);
        float central=1.-smoothstep(.29,.57,length(fract(cell)-.5));
        float hot=step(.0,after)*exp(-max(.0,after)*1.9)*step(id,afState.z-.5);
        float outside=p.y-1.15+.81*burn+rough*1.69+.51*smoothstep(.71,1.,burn);
        float prior=clamp(after,-1.,1.)*.29+rough;
        d=mix(outside,max(min(outside,-.13),prior),top);
        mineralCover=mix(.82,.43*(1.-central),top);
        glow=hot*top*(.31+central*2.35);
        loss=outside-1.19+.078*(fibre-.5);
        phase*=start;
        ignition=.21;
      #elif defined(AF_ROCKET)
        d=.284+start*.131+burn*.64-p.y+rough*.68;
        // The narrow guide behind the sleeve only collects a little soot.
        if (role>.21&&role<.26) {
          d=burn*.26+rough*.36-abs(p.y-.385)-.12;
          ignition=.072;
        }
        // The airborne sleeve stays connected to the guide until the burst.
        loss=-1.;
        phase*=start;
      #elif defined(AF_CRACKER)
        d=p.y-.922+.159*start+.9*burn+rough*.42;
        phase*=start;
        ignition=.66;
      #elif defined(AF_SPINNER)
        d=.034*start+burn*1.31-length(p.xy*vec2(.72,1.))+rough;
        loss=d-.88-.47*smoothstep(.15,.55,length(p.xy));
        phase*=start;
      #elif defined(AF_SMOKE)
        d=p.y-1.014+.163*start+.72*burn+rough*1.88+.34*smoothstep(.65,1.,burn);
        mineralCover=.07+.46*mottling;
        // The rim and base remain intact, blackened by the plume.
        ignition=.26;
        phase*=start;
        glow=.31*step(.82,p.y)*(1.-smoothstep(.0,.13,length(p.xz)))*start;
      #else
        d=p.y-1.052+.169*start+.98*burn+rough*1.31;
        phase*=start;
        // A connected, ragged rim. Its cut height only varies with azimuth,
        // so no isolated pieces of the shell are left hanging in the air.
        float angle=6.2831853*afWeave.x;
        vec3 ring=vec3(cos(angle),sin(angle),.0);
        float fray=.193*(afNoise(ring*6.4+afSeed)-.5)
                    +.059*(afNoise(ring*28.3+afSeed)-.5)
                    +.038*(afNoise(ring*73.9+afSeed)-.5);
        loss=p.y-1.572+.169*start+.98*burn+fray;
        #ifdef AF_ROMAN
          glow=step(.73,p.y)*exp(-fract(shot)*7.)*.79*start;
        #endif
      #endif
    }

    // Blistered varnish, black brittle char, pale mineral flakes and fissures.
    if(afPoint.w<1. || afPoint.w>=4.){
      // During ignition, preheating stays in the immediate vicinity of the plug.
      d=mix(-.51,d,start);
      loss=mix(-.51,loss,start);
    }
    float browning=smoothstep(-.138,-.015,d);
    float black=smoothstep(-.065,.017,d);
    float ash=smoothstep(.057,.28,d+.18*(mottling-.5));
    float grit=.43*fibre+.32*pore+.25*mottling;
    float cracks=1.-smoothstep(.012,.077,abs(mottling-.51+.14*(fibre-.5)));
    cracks*=1.-smoothstep(.006,.026,pixel);
    float chalk=smoothstep(.31,.77,grit+.42*(clump-.5));
    vec3 carbon=vec3(.013,.009,.007)*(.6+1.6*grit);
    vec3 mineral=vec3(.42,.398,.359)*chalk*mineralCover*(1.-.84*cracks);
    float cavity=.43+.72*clump+.15*mottling;
    vec3 residue=carbon+ash*mineral*cavity;
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.52,.22,.07),browning);
    diffuseColor.rgb=mix(diffuseColor.rgb,residue,black);
    roughnessFactor=mix(roughnessFactor,.97,black);
    metalnessFactor*=1.-black;
    // Use the surface derivatives to perturb the normal of charred patches.
    float blister=black*(fibre*.0027+pore*.002+cracks*.003);
    vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
    if(afPoint.w>.08 && afPoint.w<.2 && length(cross(dx,dy))>1e-12){
      vec3 facet=normalize(cross(dx,dy));
      normal=normalize(mix(normal,facet,.58*black));
    }
    vec3 rx=cross(dy,normal),ry=cross(normal,dx);
    float area=dot(dx,rx);
    vec3 slope=rx*dFdx(blister)+ry*dFdy(blister);
    normal=normalize(normal-sign(area)*slope/max(1e-8,abs(area)));

    float band=max(width,min(.045,pixel*.57));
    float front=exp(-abs(d)/band);
    float embers=exp(-abs(d-.068)*13.)*cracks*smoothstep(.27,.75,fibre);
    float fissure=exp(-abs(d-.117)*7.)*smoothstep(.45,.88,grit)*cracks;
    embers+=fissure*.63;
    float heat=(glow+ignition*(front+embers*.73))*phase*(.54+grit+pulse);
    totalEmissiveRadiance+=vec3(1.86,.023,.002)*heat+
      vec3(1.,.51,.025)*heat*heat+vec3(.39,.55,.49)*pow(max(.0,heat-.78),3.);
    if(loss>.0)discard;
  }
`

/** Each prop has its own palette, clock and 3D burn field. The surface attribute
 * stores coordinates before the display group's height normalization. Its fourth
 * component distinguishes the case (0), paper (.125), wick (1–2), plug (3) and coated wires (4–5.12). */
export function makeCombustion(prop: T.Object3D, kind: Kind, shots: number) {
  const progress = new T.Vector4(0, 0, shots, 0)
  const seed = new T.Vector3().random().multiplyScalar(15)
  const materials = new Set<T.MeshStandardMaterial>()
  const geometries = new Set<T.BufferGeometry>()
  const meshes: T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>[] = []
  prop.traverse((node) => {
    if (node instanceof T.Mesh && node.material instanceof T.MeshStandardMaterial) meshes.push(node)
  })
  const cord = meshes.find((mesh) => mesh.geometry instanceof T.TubeGeometry)
  if (cord) cords.set(prop, { cord: cord as Cord, run: kind === 'chain' ? 0.17 : 1 })
  const yarn = cord?.geometry instanceof T.TubeGeometry ? cord.geometry.parameters : null
  const pitch = yarn ? yarn.path.getLength() / (yarn.radius * 6.4) : 1
  const terminal = meshes.find((mesh) => mesh.userData.terminal)
  const socket = yarn
    ? new T.Vector4(...yarn.path.getPoint(0).toArray(), yarn.radius)
    : new T.Vector4(0, -2, 0, 0.01)
  const axis = new T.Vector3(0, 1, 0),
    tangent = new T.Vector3()
  const point = new T.Vector3()
  for (const mesh of meshes) {
    if (geometries.has(mesh.geometry)) mesh.geometry = mesh.geometry.clone()
    const g = mesh.geometry
    geometries.add(g)
    mesh.updateMatrix()
    const positions = g.attributes.position
    const surface = new Float32Array(positions.count * 4)
    for (let i = 0; i < positions.count; i++) {
      point.fromBufferAttribute(positions, i)
      let role = mesh.userData.finish ?? 0
      if (g instanceof T.CylinderGeometry && g.parameters.openEnded) role = 0.125
      else if (mesh === cord || mesh.userData.threads) role = 1 + g.attributes.uv.getX(i)
      else if (mesh === terminal) role = 3
      else if (kind === 'sparkler' && g instanceof T.CylinderGeometry && g.parameters.heightSegments >= 26)
        role = 4 + (0.25 - point.y) / 0.45
      point.applyMatrix4(mesh.matrix)
      point.toArray(surface, i * 4)
      surface[i * 4 + 3] = role
    }
    g.setAttribute('afSurface', new T.BufferAttribute(surface, 4))
    const material = mesh.material
    if (materials.has(material)) continue
    materials.add(material)
    material.side = T.DoubleSide
    material.customProgramCacheKey = () => 'paper-' + kind
    material.onBeforeCompile = (shader) => {
      shader.uniforms.afState = { value: progress }
      shader.uniforms.afSeed = { value: seed }
      shader.uniforms.afPitch = { value: pitch }
      shader.uniforms.afSocket = { value: socket }
      const prefix = '#define AF_' + kind.toUpperCase() + '\n' + state
      shader.vertexShader =
        prefix +
        'attribute vec4 afSurface;\n' +
        shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + deform)
      shader.fragmentShader =
        prefix +
        noise +
        shader.fragmentShader.replace(
          '#include <emissivemap_fragment>',
          '#include <emissivemap_fragment>\n' + char,
        )
    }
    material.needsUpdate = true
  }
  return (fuse: number, burn: number, seconds = 0) => {
    if (progress.x === 0 && fuse > 0) seed.random().multiplyScalar(15)
    progress.set(T.MathUtils.clamp(fuse, 0, 1), T.MathUtils.clamp(burn, 0, 1), shots, seconds)
    if (terminal && yarn) {
      const u = 1 - (kind === 'chain' ? 0.17 * progress.x + 0.86 * progress.y : progress.x)
      terminal.visible = u > 0
      if (terminal.visible) {
        const edge = Math.min(1, u + 0.027 / Math.max(0.7, pitch * 0.51))
        yarn.path.getPointAt(edge, terminal.position)
        terminal.quaternion.setFromUnitVectors(axis, yarn.path.getTangentAt(edge, tangent))
      }
    }
  }
}
