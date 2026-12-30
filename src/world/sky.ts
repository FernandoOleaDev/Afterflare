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
      float cloudBank(vec2 q){
        float cloud=0., amp=.5;
        for(int i=0;i<8;i++){
          cloud+=amp*noise(q);
          q=mat2(1.63,1.31,-1.31,1.63)*q+19.81; amp*=.51;
        }
        return cloud;
      }
      void main(){
        vec3 v=normalize(ray);
        float h=max(.001,v.y);
        vec3 solar=normalize(vec3(21.,26.,14.));
        vec3 lunar=normalize(vec3(-.24,.462,-1.));
        float sun=max(0.,dot(v,solar));
        float moon=max(0.,dot(v,lunar));
        // A thin haze catches city light below the cloud deck.
        float mist=exp(-6.3*h);
        float town=pow(max(0.,-v.z),7.);
        vec3 dusk=mix(vec3(.021,.039,.078),vec3(.236,.302,.428),mist);
        dusk+=vec3(.178,.069,.009)*exp(-9.7*h)*(.51+town);
        vec3 light=mix(vec3(.136,.365,.642),vec3(.868,.911,.946),exp(-3.2*h));
        light+=vec3(.142,.095,.047)*exp(-13.*h);
        // Intersect a curved layer so detail stays bounded at the horizon.
        vec2 uv=2.86*v.xz/(h+sqrt(h*h+.017))*(1.-cameraPosition.y*.0022)+cameraPosition.xz*.0032;
        uv+=vec2(noise(uv*1.6),noise(uv*2.7+31.))*.19;
        float cloud=cloudBank(uv);
        float cover=smoothstep(.486,.693,cloud)*smoothstep(.0,.13,h);
        // Keep both exposures while transitioning. At the endpoints one
        // whole shading path has exactly zero weight.
        if(day<1.){
          vec2 st=v.xz/(1.+h)*216.;
          dusk+=vec3(.85,.89,1.)*smoothstep(.16,.55,h)*(starfield(st)+.48*starfield(st*1.41));
          // Resolve lunar relief inside the disk separately from forward scatter.
          vec2 local=vec2(dot(v,normalize(cross(lunar,vec3(0.,1.,0.)))),
                          dot(v,normalize(cross(lunar,cross(lunar,vec3(0.,1.,0.))))))/.0087;
          float radius=length(local);
          float mask=1.-smoothstep(.91,1.075,radius);
          float albedo=.64+.52*noise(local*2.9)+.25*noise(local*9.);
          float phase=mix(.054,1.,smoothstep(-.28,.11,local.x+.62*sqrt(max(0.,1.-radius*radius))));
          dusk+=vec3(.74,.82,.96)*(.122*pow(moon,24.)+.261*pow(moon,489.)
                                +mask*phase*albedo*(1.15-.31*min(1.,radius*radius)));
          dusk=mix(dusk,vec3(.159,.211,.321)+mist*.145,cover*.39);
        }
        if(day>0.){
          float shade=clamp(.53+(cloud-cloudBank(uv+solar.xz*.074))*4.1,.0,1.);
          vec3 water=mix(vec3(.62,.705,.806),vec3(1.,.992,.979),shade);
          light=mix(light,water+.084*smoothstep(.65,.89,cloud),cover*.96);
          light+=vec3(1.,.904,.76)*(.29*pow(sun,9.)+.52*pow(sun,102.)+2.6*pow(sun,7400.))*(1.-.53*cover);
        }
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
