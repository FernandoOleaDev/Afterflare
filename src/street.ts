import * as T from 'three'
import { assetURL } from './assets'

// The street plates are projected from one fixed vantage point. Ground contacts
// and light spill are evaluated where each view ray intersects the 3D road.
export async function makeStreet(scene: T.Scene) {
  const loader = new T.TextureLoader()
  const [night, day] = await Promise.all(
    ['night', 'day'].map((name) => loader.loadAsync(assetURL('scenes/' + name + '.webp'))),
  )
  const uniforms = {
    night: { value: night },
    day: { value: day },
    daytime: { value: 0 },
    horizon: { value: 0.61 },
    aspect: { value: 1 },
    zoom: { value: 1 },
    shift: { value: 0 },
    illumination: { value: 0 },
    tint: { value: new T.Color() },
    light: { value: new T.Vector3() },
    contact: { value: new T.Vector3() },
    radius: { value: 0 },
    seed: { value: 0 },
  }
  const material = new T.ShaderMaterial({
    uniforms,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
    vertexShader: `
      varying vec2 screen;
      void main(){
        screen = vec2(uv.x,1.-uv.y);
        gl_Position = vec4(position.xy, .99999, 1.);
      }
    `,
    fragmentShader: `
      uniform sampler2D night,day;
      uniform float daytime,aspect,horizon,illumination,radius,zoom,shift,seed;
      uniform vec3 contact,light,tint;
      varying vec2 screen;
      float hash(vec2 p) {
        vec3 p3=fract(vec3(p.xyx)*.1031);
        p3+=dot(p3,p3.yzx+33.33);
        return fract((p3.x+p3.y)*p3.z);
      }
      float stone(vec2 p){
        vec2 f=fract(p);
        vec2 b=floor(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(b),hash(b+vec2(1.,0.)),f.x),
                   mix(hash(b+vec2(0.,1.)),hash(b+1.),f.x),f.y);
      }
      void main(){
        vec2 plane=vec2((screen.x-.5+shift)*aspect,screen.y-horizon)/zoom;
        vec2 ray=plane*1.06342;
        float skyScale=min(1.,.72*zoom/horizon);
        vec2 uv=vec2(.5+plane.x/max(1.82,aspect*1.035),
                     .728+(plane.y>0.?.283*(1.-exp(-3.85*plane.y)):plane.y*skyScale));
        // Let the angular photograph supply the distant road and broad lighting.
        // Fine aggregate belongs to the ground plane and moves with the lens.
        float nearRoad=smoothstep(.15,.43,plane.y);
        vec3 col=mix(texture2D(night,vec2(uv.x,1.-uv.y),1.85*nearRoad).rgb,
                     texture2D(day,vec2(uv.x,1.-uv.y),1.85*nearRoad).rgb,daytime);
        float sky=clamp((col.b-col.r-.055)*6.,0.,1.)*(1.-daytime);
        vec2 s=uv*vec2(138.,78.);
        float id=hash(floor(s));
        float r=length(fract(s)-vec2(hash(floor(s)+71.),hash(floor(s)+32.)));
        float spark=(1.-smoothstep(.0,.11,r))*step(.937,id)*(.18+.21*hash(floor(s)+516.));
        col+=sky*spark*(1.-smoothstep(.1,.57,uv.y));
        vec3 flashLight=tint*illumination*(1.-.75*daytime);
        col+=flashLight*(.025+col*.25)*(1.-.76*sky);
        if(plane.y>.0){
          float z=1.65/max(.001,ray.y);
          vec3 pos=vec3(ray.x*z,0.,-z);
          vec3 rel=pos-light;
          float d2=dot(rel,rel);
          float ground=1.-smoothstep(5.1,7.4,abs(pos.x));
          if(nearRoad>0.){
            float grain=.31*stone(pos.xz*36.)+.49*stone(pos.xz*115.)+.20*stone(pos.zx*253.);
            col+=(grain-.5)*nearRoad*(col*.69+.043);
          }
          float reflection=1./(1.+d2*.4);
          float sheen=exp(-abs(rel.x)*1.25)*smoothstep(-2.,1.,rel.z);
          col+=ground*flashLight*(reflection*.73+sheen*.36)*(col+.13);
          vec2 offset=(pos.xz-contact.xz)/max(radius,.001);
          offset.y*=1.35;
          if(radius>0.) {
            float occlusion=exp(-dot(offset,offset)*1.45);
            col*=1.-occlusion*.82;
          }
        }
        col*=1.-.26*dot(screen-.5,screen-.5);
        col+=(hash(gl_FragCoord.xy+seed)-.5)*.009;
        gl_FragColor=vec4(col,1.);
      }
    `,
  })
  const plane = new T.Mesh(new T.PlaneGeometry(2, 2), material)
  plane.frustumCulled = false
  plane.renderOrder = -100
  scene.add(plane)
  return uniforms
}
