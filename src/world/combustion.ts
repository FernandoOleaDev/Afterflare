import { SurfaceFire } from './material'
import { WIDTH, HEIGHT, ROWS, WICK, STRANDS, TOP, RODS, LINKS, LINING } from './thermal'
import * as T from 'three'
import type { Kind } from '../catalog'

type Cord = T.Mesh<T.TubeGeometry, T.MeshStandardMaterial>
const cords = new WeakMap<T.Object3D, { cord: Cord; run: number }>()

/** Trace the same arc-length parameter used by TubeGeometry and the material.
 * Most cords end at the casing. A chain shares its cord with the entire row. */
export function fuseTip(prop: T.Object3D, progress: number, out: T.Vector3, direction?: T.Vector3) {
  const shape = cords.get(prop)
  if (!shape) return null
  const distance = 1 - T.MathUtils.clamp(progress, 0, 1) * shape.run
  shape.cord.geometry.parameters.path.getPointAt(distance, out)
  shape.cord.localToWorld(out)
  if (direction) {
    shape.cord.geometry.parameters.path.getTangentAt(distance, direction)
    direction.transformDirection(shape.cord.matrixWorld)
  }
  return out
}

const state = /* glsl */ `
  uniform sampler2D afCells;
  uniform vec4 afBounds;
  uniform vec4 afBacking;
  uniform vec3 afCrease;
  uniform vec2 afSize;
  uniform vec4 afState;
  uniform vec3 afSeed;
  uniform float afPitch;
  uniform vec4 afSocket;
  varying vec2 afWeave;
  varying vec4 afPoint;
  varying float afIndex;
  // Sample the state stored in material coordinates. The only clipping
  // criterion is support remaining in the CPU sheet, never a timer.
  vec4 afSample(vec4 s,vec2 weave,float id){
    vec3 p=s.xyz;
    vec2 grid;
    if(s.w>2.5&&s.w<3.5)return vec4(afState.x,1.,0.,1.);
    if(s.w>=1.&&s.w<2.1){
      float lengthwise=s.w-1.;
      grid=vec2(clamp(lengthwise,.0,1.)*${WIDTH - 1}.+.5,${WICK}.+.5+fract(weave.y)*${STRANDS - 1}.);
    }else if(s.w>=4.){
      float pin=floor((s.w-4.)/2.);
      float where=clamp(s.w-4.-pin*2.,0.,1.);
      grid=vec2((1.-where)*${WIDTH - 1}.+.5,${RODS}.+.5+pin);
    }else{
      float theta=atan(p.x,p.z+.0000001)/6.283185307+.5;
      float v=(p.y-afBounds.x)/(afBounds.y-afBounds.x);
      #ifdef AF_SPINNER
        theta=clamp(p.x*.5+.5,.006,.994);
      #elif defined(AF_CHAIN)
        if(id>=0.){
          vec4 energy=texture2D(afCells,vec2(floor(id+.5)+.5,${LINKS}.+.5)/vec2(${WIDTH}.,${HEIGHT}.));
          float edge=smoothstep(.57,1.01,weave.y);
          return mix(vec4(0.,1.,0.,1.),energy,edge);
        }
        theta=clamp(p.x/.469+.5,.006,.994);
      #endif
      grid=vec2(theta*${WIDTH}.,clamp(v,0.,1.)*${ROWS - 1}.+.5);
      #ifdef AF_FOUNTAIN
        // The printed wrap and the heavy inner card have different
        // extents. Never switch them to the top chart at their last row.
        bool outer=s.w>.08&&s.w<.2;
        bool inner=s.w>.56&&s.w<.62;
        if(!outer&&!inner&&p.y>afBounds.y-.017){
          grid=clamp((p.xz/afSize+.5)*${WIDTH}.,.5,${WIDTH}.-.5)+vec2(0.,${TOP}.);
        }else{
          float row=outer?v:(p.y-afBacking.x)/(afBacking.y-afBacking.x);
          float layerRow=clamp(row*${ROWS}.,.5,${ROWS}.-.5);
          grid=vec2(theta*${WIDTH}.,layerRow+(outer?0.:${LINING}.));
        }
      #elif defined(AF_CAKE) || defined(AF_SMOKE) || defined(AF_ROMAN)
        if(p.y>afBounds.y-.002||id>=0.){
          grid=clamp(p.xz/afSize+.5,0.,1.)*${WIDTH - 1}.+vec2(.5,${TOP}.+.5);
        }
      #endif
    }
    return texture2D(afCells,grid/vec2(${WIDTH}.,${HEIGHT}.));
  }
`

const deform = /* glsl */ `
  afWeave = uv;
  afPoint = afSurface;
  afIndex = -1.;
  #ifdef USE_INSTANCING
    afPoint.xyz = (instanceMatrix * vec4(position, 1.)).xyz;
    afIndex = float(gl_InstanceID);
  #endif
  vec4 materialField=afSample(afPoint,uv,afIndex);
  float shrinkage=1.-materialField.g;
  #ifdef AF_FOUNTAIN
    // Keep material coordinates attached to the original fibres. The
    // axial displacement is also used by SurfaceFire.placed() on CPU.
    if(afPoint.w<1.){
      float sag=afState.y;
      float h=max(.0,afPoint.y-.079);
      float theta=atan(afPoint.x,afPoint.z+.0000001);
      float a=theta+afCrease.z;
      float envelope=min(1.,length(afPoint.xz)*7.);
      float fold=sag*(.056*sin(h*21.+a*5.)+.075*cos(h*31.-a*3.))*envelope;
      vec3 slip=vec3(h*(afCrease.x*sag+fold),-sag*h*(.73+.09*sin(a*3.)*envelope),h*(afCrease.y*sag-.6*fold));
      // Collar tori have their axes rotated a quarter turn.
      if(abs(afPoint.w-.327)<.0001)slip=vec3(slip.x,slip.z,-slip.y);
      transformed+=slip;
      if(afPoint.w>.08&&afPoint.w<.2&&shrinkage>.001){
        // The outside paper lifts off the backing first along its
        // steepest thermal gradient, opening a gap at the torn edge.
        float blister=.5+.5*sin(theta*11.+afPoint.y*41.);
        transformed.xz*=1.+(.016+.056*blister)*shrinkage;
        transformed.y-=shrinkage*(.005+.009*blister);
      }
    }
  #else
  if(shrinkage>.001){
    if(afPoint.w>.08 && afPoint.w<.2){
      // Curl away from the hotter neighbour, fold more as fibres shrink.
      vec4 delta=vec4(.0,.017,.0,.0);
      float bend=afSample(afPoint+delta,uv,afIndex).g-afSample(afPoint-delta,uv,afIndex).g;
      float radial=.027*shrinkage+.085*bend;
      transformed.xz*=1.-radial;
      transformed.y-=shrinkage*afPoint.y*.023+abs(bend)*.007;
    }else if(afPoint.w>=4.){
      transformed.xz*=1.-.73*shrinkage;
      transformed.x+=shrinkage*.012*afPoint.y*afPoint.y;
    }
  }
  #endif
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
    float down=.81+.27*smoothstep(-.8,.62,layer);
    vec3 dyed=diffuseColor.rgb*vec3(1.,.9,.76)*(.46+1.04*lint);
    diffuseColor.rgb=mix(dyed,vec3(.27,.294,.159),.51*worn);
    diffuseColor.rgb*=down*(1.+strand*.11+grainWeight*(grit-.5)*.81);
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
  vec4 state=afSample(afPoint,afWeave,afIndex);
  float localHeat=state.r;
  float paperLoss=1.-state.g;
  float residue=state.b;
  float solid=state.a;
  if(afPoint.w>2.5 && afPoint.w<3.5){
    float porous=afNoise((afPoint.xyz+afSeed)*615.);
    diffuseColor.rgb*=.46+porous;
    localHeat*=.55+porous;
  }
  if(role>=1.&&role<2.1){
    #ifdef AF_ROCKET
      // The more exposed weave breaks at the edge before its darker core.
      // Compare against the actual remaining mass in this yarn sample.
      if(solid<.19+.38*grit)discard;
    #else
      if(solid<.36)discard;
    #endif
    // The undamaged strands darken ahead of the hot core as heat crosses
    // the outer braid. Probe in material space, not in screen coordinates.
    vec4 lead=afSample(afPoint+vec4(0.,0.,0.,.019),afWeave,afIndex);
    float toast=smoothstep(.04,.59,max(lead.r,localHeat)+.21*paperLoss);
    #ifdef AF_ROCKET
      vec4 adjacent=afSample(afPoint+vec4(0.,0.,0.,.042),afWeave,afIndex);
      float singe=smoothstep(.07,.55,adjacent.r+.24*adjacent.b);
      toast=max(toast,singe*(.29+.51*grit));
    #endif
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.039,.015,.007)*(.6+fibre),toast);
  }
  #ifdef AF_FOUNTAIN
    if(role>.08 && role<.20){
      if(solid<.052+.072*grit)discard;
    }else if(role<.63){
      // Cracked plies expose dark torn edges and the hollow interior.
      // Keep the basal flange below the last paper row on the pavement.
      float casing=1.-smoothstep(.325,.72,solid);
      float margin=smoothstep(.077,.43,loc.y);
      float crazing=.68*afNoise(loc*vec3(19.,11.,19.))+.23*afNoise(loc*63.)+.09*grit;
      float cut=smoothstep(.79,.9,loc.y);
      if(solid<.04 || crazing<casing*margin*(.21+.112*cut+.18*afState.y))discard;
      residue=max(residue,paperLoss*(.51+.39*grit));
      if(role<.08)localHeat*=.22+.78*smoothstep(.018,.086,loc.y);
    }
  #else
  if(role<.5 && solid<.06)discard;
  #endif
  if(role>.56&&role<.62){
    // Retained structural cardboard chars under the outer paper. It has
    // different thermal inertia and more mineral residue than the wrapper.
    float layers=.5+.5*sin(loc.y*772.+afNoise(loc*91.)*4.5);
    float cut=smoothstep(.92,1.,afWeave.y);
    float pits=afNoise(loc*121.);
    if(cut>.3+grit*.9&&paperLoss>.9)discard;
    diffuseColor.rgb*=.42+.5*grit+.29*layers;
    #ifdef AF_FOUNTAIN
      localHeat*=.89;
    #else
      localHeat*=.55;
    #endif
    paperLoss=max(paperLoss,.86*(1.-solid));
    residue=max(residue,paperLoss*(.51+.29*pits));
  }
  if(paperLoss>.001 || localHeat>.001){
    // Colour comes from stock, carbon and mineral left at THIS location.
    float clump=afNoise((loc+afSeed)*31.);
    float fissure=1.-smoothstep(.004,.072,abs(.58*clump+.42*fibre-.529));
    float oxidized=clamp(paperLoss-residue,0.,1.);
    float scale=smoothstep(.04,.71,paperLoss);
    vec3 cinder=vec3(.014,.008,.004)*(.53+1.29*grit);
    vec3 dust=vec3(.32,.288,.253)*(.26+grit)*(.6+.58*clump);
    cinder=mix(cinder,dust,oxidized*oxidized*(1.-.77*fissure));
    #ifdef AF_FOUNTAIN
      // Pale mineral scales adhere to the carbon web between fissures.
      float powder=smoothstep(.36,.79,.64*clump+.36*grit)*(1.-fissure*.92);
      if(afPoint.w<.08 || afPoint.w>.2){
        cinder=mix(cinder,dust,(.17+.59*powder)*paperLoss);
        cinder*=.75+.27*sin(loc.y*414.+grit*6.);
      }
    #endif
    diffuseColor.rgb*=mix(vec3(1.),vec3(.53,.19,.071),smoothstep(.0,.54,paperLoss+localHeat*.25));
    diffuseColor.rgb=mix(diffuseColor.rgb,cinder,scale);
    roughnessFactor=mix(roughnessFactor,.978,scale);
    metalnessFactor*=1.-scale;
    float blister=scale*(fibre*.0013+tooth*.001+fissure*.0014);
    vec3 slope2=axisX*dFdx(blister)+axisY*dFdy(blister);
    normal=normalize(normal-grainWeight*sign(area)*slope2/max(1e-10,abs(area)));
    #ifdef AF_FOUNTAIN
      // Incandescent fibres peek through insulating ash, with brighter
      // pinholes where a fracture admits light from the inner ply.
      float air=afNoise(loc*vec3(57.,28.,57.)+afSeed);
      float openFibre=smoothstep(.24,.74,.56*air+.31*clump+.13*grit);
      localHeat*=.39+.65*openFibre+.29*fissure;
    #endif
    float red=smoothstep(.16,1.02,localHeat)*(.49+.66*grit+.29*fissure);
    float yellow=smoothstep(.55,1.21,localHeat)*red;
    totalEmissiveRadiance+=vec3(2.21,.095,.001)*red*red+vec3(1.94,.96,.061)*yellow*yellow;
  }
`

/** Each prop has its own palette, clock and 3D burn field. The surface attribute
 * stores coordinates before the display group's height normalization. Its fourth
 * component distinguishes the case (0), paper (.125), wick (1–2), plug (3) and coated wires (4–5.12). */
export function makeCombustion(prop: T.Object3D, kind: Kind, shots: number) {
  const seed = new T.Vector3().random().multiplyScalar(15)
  const materials = new Set<T.MeshStandardMaterial>()
  const geometries = new Set<T.BufferGeometry>()
  const meshes: T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>[] = []
  prop.traverse((node) => {
    // The showroom has the guard in place. In the street the visible part
    // starts at the exposed terminal, the same object used by contact tests.
    if (node.userData.transport) {
      node.visible = false
      return
    }
    if (node instanceof T.Mesh && node.material instanceof T.MeshStandardMaterial && !node.userData.loose)
      meshes.push(node)
  })
  const cord = meshes.find((mesh) => mesh.geometry instanceof T.TubeGeometry)
  if (cord) cords.set(prop, { cord: cord as Cord, run: 1 })
  const yarn = cord?.geometry instanceof T.TubeGeometry ? cord.geometry.parameters : null
  const pitch = yarn ? yarn.path.getLength() / (yarn.radius * 6.4) : 1
  const terminal = meshes.find((mesh) => mesh.userData.terminal)
  const socket = yarn
    ? new T.Vector4(...yarn.path.getPoint(0).toArray(), yarn.radius)
    : new T.Vector4(0, -2, 0, 0.01)
  const axis = new T.Vector3(0, 1, 0),
    tangent = new T.Vector3()
  const point = new T.Vector3()
  const fire = new SurfaceFire(prop, kind, shots, new T.Vector3(socket.x, socket.y, socket.z), (progress) => {
    if (!terminal || !yarn) return
    terminal.visible = progress < 1
    if (terminal.visible) {
      const edge = 1 - progress
      yarn.path.getPointAt(edge, terminal.position)
      terminal.quaternion.setFromUnitVectors(axis, yarn.path.getTangentAt(edge, tangent))
    }
  })
  if (kind === 'rocket' && yarn) fire.wick.setArc(yarn.path.getLength())
  const shell = prop.children[0]?.userData.rocketShell
  if (kind === 'rocket' && shell) fire.bounds.fromArray(shell)
  let rod = 0
  for (const mesh of meshes) {
    if (geometries.has(mesh.geometry)) mesh.geometry = mesh.geometry.clone()
    const g = mesh.geometry
    geometries.add(g)
    mesh.updateMatrix()
    const positions = g.attributes.position
    const surface = new Float32Array(positions.count * 4)
    const stick =
      kind === 'sparkler' &&
      g instanceof T.CylinderGeometry &&
      !g.parameters.openEnded &&
      g.parameters.heightSegments >= 26
    const slot = stick ? rod++ : 0
    for (let i = 0; i < positions.count; i++) {
      point.fromBufferAttribute(positions, i)
      let role = mesh.userData.finish ?? 0
      if (kind === 'fountain' && g instanceof T.TorusGeometry) role = 0.327
      else if (mesh.userData.support) role = 0.59
      else if (mesh.userData.finish == null && g instanceof T.CylinderGeometry && g.parameters.openEnded)
        role = 0.125
      else if (mesh === cord || mesh.userData.threads) role = 1 + g.attributes.uv.getX(i)
      else if (mesh === terminal) role = 3
      else if (stick) role = 4 + 2 * slot + (0.25 - point.y) / 0.45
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
      shader.uniforms.afState = { value: fire.heartbeat }
      shader.uniforms.afCells = { value: fire.surface }
      shader.uniforms.afBounds = { value: fire.bounds }
      shader.uniforms.afBacking = { value: fire.supportBounds }
      shader.uniforms.afCrease = { value: fire.crease }
      shader.uniforms.afSize = { value: fire.size }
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
  return fire
}
