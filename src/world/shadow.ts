import * as T from 'three'

// Orthographic silhouette for small props, independent of the large sun
// shadow atlas. Shader discards (spent paper and shrinking wicks) survive.
export function makeShadow(renderer: T.WebGLRenderer, scene: T.Scene, road: T.Material) {
  const light = new T.OrthographicCamera(-1.32, 1.32, 1.32, -1.32, 0.08, 9)
  light.layers.set(3)
  const map = new T.WebGLRenderTarget(384, 384, { generateMipmaps: true, minFilter: T.LinearMipMapLinearFilter })
  const matrix = new T.Matrix4()
  const shadow = new T.Uniform(0)
  const previous = road.onBeforeCompile.bind(road)
  road.onBeforeCompile = (shader, webgl) => {
    previous(shader, webgl)
    Object.assign(shader.uniforms, {
      silhouette: { value: map.texture },
      groundView: { value: matrix },
      shadowStrength: shadow,
    })
    shader.fragmentShader =
      'uniform sampler2D silhouette; uniform mat4 groundView; uniform float shadowStrength;\n' +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
        vec2 st=(groundView*vec4(worldPos,1.)).xy*.5+.5;
        if(shadowStrength>.001&&all(lessThan(abs(st-.5),vec2(.497)))){
          float s=textureLod(silhouette,st,.7).a*.39+
                  textureLod(silhouette,st,1.85).a*.38+
                  textureLod(silhouette,st,3.8).a*.23;
          outgoingLight*=1.-s*shadowStrength;
        }
        #include <opaque_fragment>
      `,
      )
  }
  const aim = new T.Vector3(),
    sun = new T.Vector3(2.1, 2.6, 1.4)
  let baked = false,
    span = 1.32
  return (object: T.Object3D, day: number, moving: boolean, chainAnchor?: T.Vector3, groupExtent?: number) => {
    if (!object.visible || object.position.y > 1.8) {
      shadow.value = 0
      baked = false
      return
    }
    shadow.value = (0.39 + 0.29 * day) * T.MathUtils.clamp(1.3 - object.position.y, 0, 1)
    // An unfolded chain pivots about one end. Keep the receiver centred on
    // the actual placement, with extra coverage for the loose paper nearby.
    const center = chainAnchor ?? object.position
    const extent = groupExtent ?? (chainAnchor ? 2.36 : 1.32)
    if (span !== extent) {
      span = extent
      light.far = Math.max(9, extent * 3)
      light.left = light.bottom = -extent
      light.right = light.top = extent
      light.updateProjectionMatrix()
      const size = extent > 2.36 ? 1024 : extent > 1.32 ? 640 : 384
      map.setSize(size, size)
      baked = false
    }
    if (!moving && baked && aim.x === center.x && aim.z === center.z) return
    aim.copy(center).setY(0)
    light.position.copy(aim).addScaledVector(sun, Math.max(1, extent / 2.36))
    light.lookAt(aim)
    light.updateMatrixWorld()
    matrix.multiplyMatrices(light.projectionMatrix, light.matrixWorldInverse)
    const alpha = renderer.getClearAlpha(),
      pending = renderer.shadowMap.needsUpdate
    renderer.shadowMap.needsUpdate = false
    renderer.setClearAlpha(0)
    renderer.setRenderTarget(map)
    renderer.render(scene, light)
    renderer.setRenderTarget(null)
    renderer.setClearAlpha(alpha)
    renderer.shadowMap.needsUpdate = pending
    baked = !moving
  }
}
