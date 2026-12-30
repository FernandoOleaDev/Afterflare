import * as T from 'three'

// A direction field over a sphere. Points on the cloud layer are obtained
// by intersecting the view ray with an elevated layer above the district.
export function atmosphere(scene: T.Scene, day: T.Uniform<number>) {
  const mesh = new T.Mesh(
    new T.SphereGeometry(480, 40, 24),
    new T.ShaderMaterial({
      uniforms: { day },
      side: T.BackSide,
      depthWrite: false,
      vertexShader: `
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,
      fragmentShader: `
      uniform float day;
      varying vec3 ray;
      float hash(vec2 p) {
        vec3 h=fract(vec3(p.xyx)*.1031);
        h+=dot(h,h.yzx+33.33);
        return fract((h.x+h.y)*h.z);
      }
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
                   mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
      }
      float starfield(vec2 d) {
        vec2 cell=floor(d);
        vec2 pos=.15+.70*vec2(hash(cell+97.),hash(cell+39.));
        float r=length(fract(d)-pos);
        return step(.945,hash(cell))*exp(-r*r*200.)*(.25+.48*hash(cell+30.));
      }
      void main(){
        vec3 v=normalize(ray);
        float h=max(.001,v.y);
        float sun=max(0.,dot(v,normalize(vec3(21.,26.,14.))));
        float moon=max(0.,dot(v,normalize(vec3(-.72,.45,-1.))));
        vec3 dusk=mix(vec3(.016,.029,.087),vec3(.195,.29,.492),exp(-5.3*h));
        dusk+=vec3(.115,.065,.016)*exp(-17.*h);
        vec3 light=mix(vec3(.116,.397,.756),vec3(.89,.928,.98),exp(-3.85*h));
        vec2 uv=1.19*(v.xz/(h+.025)*(1.-cameraPosition.y*.0028)+cameraPosition.xz*.0028);
        float cloud=0., amp=.51;
        for(int i=0;i<6;i++) {
          cloud+=amp*noise(uv); uv=mat2(1.63,1.14,-1.14,1.63)*uv+19.81; amp*=.51;
        }
        float cover=smoothstep(.48,.82,cloud)*smoothstep(.0,.13,h);
        vec2 st=v.xz/(1.+h)*216.;
        dusk+=vec3(.82,.9,1.)*smoothstep(.08,.38,h)*(starfield(st)+.52*starfield(st*1.41));
        dusk+=vec3(.48,.63,.94)*(.092*pow(moon,22.)+.15*pow(moon,400.)+1.5*smoothstep(.99989,.99993,moon));
        dusk=mix(dusk,vec3(.162,.221,.38),cover*.34);
        light=mix(light,vec3(.93,.956,.993)+(cloud-.56)*.32,cover);
        light+=vec3(1.,.884,.71)*(.33*pow(sun,9.)+.52*pow(sun,102.)+2.*pow(sun,4000.));
        vec3 col=mix(dusk,light,day)+(hash(gl_FragCoord.xy)-.5)*.006;
        gl_FragColor=sRGBTransferEOTF(vec4(col,1.));
      }
    `,
    }),
  )
  mesh.renderOrder = 990
  mesh.name = 'Atmósfera'
  mesh.frustumCulled = false
  scene.add(mesh)
  return mesh
}
