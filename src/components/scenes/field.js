import { BufferGeometry, Float32BufferAttribute, PerspectiveCamera, Points,
  Scene, ShaderMaterial, WebGLRenderer } from "three";

// A sheet of light travelling through depth, with isolated motes closer
// to the lens. The vertex shader moves the points without CPU uploads.
const vertexShader = `
  uniform float time, travel, density;
  varying float light, kind;
  void main() {
    vec3 p = position;
    float t = time * .32;
    float advance = travel * .55;
    kind = step(.5,p.y);
    float phase = p.x * 1.4 + p.z * 3.5;
    if (kind < .5) {
      p.y = .69*sin(p.x*.73 + t + p.z*.9)
          + .4*sin(p.x*1.25 - t*1.16 + p.z*.47 + advance)
          + .27*cos(p.z*1.6 + t*1.4) + .36*p.z;
      p.y += 1.25*sin(advance*2.-1.45);
      light = (.17 + .38*pow(.5+.5*sin(phase-t*2.),3.)) *
        smoothstep(0.,.95,1.-abs(p.z)/2.4);
      light *= .45 + .55 * smoothstep(.25,1.3, travel);
    } else {
      float seed = position.y;
      p.y = mod(seed + t*(.23+fract(seed)*.25) + advance*.65,9.)-4.5;
      p.x += .25*sin(t*1.3+seed*12.);
      light = .35 + .5 * pow(.5 + .5*sin(seed*40.+time*1.2),3.);
    }
    vec4 mv = modelViewMatrix*vec4(p,1.);
    gl_Position = projectionMatrix*mv;
    gl_PointSize = density * clamp((kind < .5 ? 15.5 : 16.)/-mv.z, 1.1, 5.5);
    vec2 ndc = gl_Position.xy/gl_Position.w;
    float edges = smoothstep(.16, .95, length(ndc*vec2(1.,.42)));
    light *= mix(.26,1.,edges);
    light *= mix(1., smoothstep(.15,.7,abs(ndc.x)), 1.-smoothstep(.2, .9, travel));
  }
`;
const fragmentShader = `
  varying float light, kind;
  void main() {
    float d = length(gl_PointCoord-.5);
    float a = 1.-smoothstep(.12,.5,d);
    gl_FragColor = vec4(mix(vec3(.33,.98,.76),vec3(.85,1.,.92),kind),a*light);
  }
`;

export function mountField(canvas) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: false });
  if (!context) return;
  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  const scene = new Scene();
  const camera = new PerspectiveCamera(53, 1, .1, 24);
  const coordinates = [];
  const spacing = innerWidth < 760 ? .085 : .061;
  for (let x = -12; x < 12; x += spacing) {
    for (let z = -2.4; z <= 2.4; z += .092) coordinates.push(x, 0, z);
  }
  for (let i = 0; i < 580; i++) coordinates.push(22*Math.random()-11, 1+9*Math.random(), 6*Math.random()-2);
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(coordinates, 3));
  const uniforms = { time: { value: 0 }, travel: { value: 0 }, density: { value: 1 } };
  const material = new ShaderMaterial({
    uniforms, vertexShader, fragmentShader, transparent: true, depthWrite: false,
  });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  scene.add(points);
  let x = 0, y = 0, frame, last = 0;
  function resize() {
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
    const density = Math.min(devicePixelRatio, 1.5, 1650 / canvas.clientWidth);
    uniforms.density.value = density;
    renderer.setPixelRatio(density);
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  }
  function pointer(event) {
    x = event.clientX / innerWidth - .5;
    y = event.clientY / innerHeight - .5;
  }
  function animate(now) {
    if (document.hidden) return;
    frame = requestAnimationFrame(animate);
    if (now - last < 32) return;
    uniforms.time.value += Math.min(now - last, 60) / 1000;
    last = now;
    const scroll = scrollY / innerHeight;
    uniforms.travel.value = scroll;
    camera.position.x += (x * .52 - camera.position.x) * .06;
    camera.position.y += (-y * .4 - camera.position.y) * .06;
    camera.position.z = 6.6 + .65 * Math.cos(scroll * 1.7);
    renderer.render(scene, camera);
  }
  function resume() {
    cancelAnimationFrame(frame);
    if (!document.hidden) frame = requestAnimationFrame(animate);
  }
  resize();
  resume();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", pointer);
  document.addEventListener("visibilitychange", resume);
  return () => {
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", pointer);
    document.removeEventListener("visibilitychange", resume);
    cancelAnimationFrame(frame);
    material.dispose();
    geometry.dispose();
    renderer.dispose();
  };
}
