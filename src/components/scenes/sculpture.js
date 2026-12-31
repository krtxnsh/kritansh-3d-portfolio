import { BufferGeometry, Float32BufferAttribute, Mesh, PerspectiveCamera,
  Scene, ShaderMaterial, WebGLRenderer } from "three";

// Sweep a fluted cross-section around a subtly undulating ring. Periodic
// indices keep normals continuous at both seams, even under hard reflections.
function makeRing() {
  const geometry = new BufferGeometry();
  const vertices = [], indices = [], creases = [];
  const rows = 360, columns = 160;
  for (let i = 0; i < rows; ++i) {
    const u = i / rows * Math.PI * 2;
    const r = 1 + .065 * Math.sin(3*u + .4);
    for (let j = 0; j < columns; ++j) {
      const v = j / columns * Math.PI * 2;
      const wave = 5*v + 8*u + .8*Math.sin(3*u);
      const valley = Math.pow((1 - Math.cos(wave)) * .5, 2);
      const radius = (.515 - .133 * valley) * (1 + .14 * Math.cos(u*3 - .8));
      const d = r + radius * Math.cos(v);
      vertices.push(d * Math.cos(u), d * Math.sin(u), .23 * Math.sin(2*u + .6) + radius * Math.sin(v));
      creases.push(1 - valley * .74);
      const a = i*columns, b = ((i+1) % rows)*columns, k = (j+1) % columns;
      indices.push(a+j, b+j, a+k, b+j, b+k, a+k);
    }
  }
  geometry.setAttribute("position", new Float32BufferAttribute(vertices, 3));
  geometry.setAttribute("occlusion", new Float32BufferAttribute(creases, 1));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

// Analytic studio lights and an emerald horizon in reflected view space.
// Colors are authored directly in display space, without an external HDRI.
const vertexShader = `
  attribute float occlusion;
  varying vec3 n, p;
  varying float ao;
  void main(){
    vec4 pos = modelViewMatrix * vec4(position, 1.);
    p = pos.xyz;
    n = normalMatrix * normal;
    ao = occlusion;
    gl_Position = projectionMatrix * pos;
  }
`;
const fragmentShader = `
  varying vec3 n, p;
  varying float ao;
  float stripe(float y, float width, float blur){
    return 1. - smoothstep(width, width + blur + fwidth(y), abs(y));
  }
  void main(){
    vec3 N = normalize(n);
    vec3 V = normalize(-p);
    vec3 R = reflect(-V, N);
    float rim = pow(1. - max(0., dot(N, V)), 3.);
    float y = R.y + .13 * sin(R.x*5.+R.z*3.);
    vec3 col = vec3(.014,.038,.035);
    col += vec3(.08,.43,.31) * stripe(y+.13,.02,.46);
    col += vec3(.32,.78,.54) * stripe(y+.22,.018,.105);
    col += vec3(.22,.31,.28) * smoothstep(.27,.97,y);
    col += vec3(.84,1.,.98) * stripe(y-.59,.072,.115);
    col += vec3(.64,.9,.81) * stripe(y-.34,.012,.02);
    col += vec3(.35,.68,.56) * stripe(y+.82,.017,.13);
    col += vec3(.37,.61,.49) * stripe(y+.72,.009,.016);
    col += vec3(.81,.99,.94) * stripe(R.x+.77,.041,.075) * smoothstep(-.4,.6,R.z);
    col += vec3(.48,.85,.69) * pow(max(0.,dot(R,normalize(vec3(.8,.1,-.5)))), 12.);
    col *= ao;
    col = mix(col,vec3(.76,1.,.9),rim*.92);
    gl_FragColor = vec4(col,1.);
  }
`;

export function mount(canvas) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const scene = new Scene();
  const camera = new PerspectiveCamera(37, 1, .04, 20);
  const ring = new Mesh(makeRing(), new ShaderMaterial({ vertexShader, fragmentShader }));
  scene.add(ring);
  let progress = 0, targetX = 0, targetY = 0, x = 0, y = 0;
  let visible = true, frame, last = 0, time = 0;
  const group = canvas.parentElement;

  function paint() {
    const t = progress;
    const tilt = 1 - t;
    ring.rotation.set(
      (-.86 + .065 * Math.sin(time*.66) + y*.3)*tilt,
      (.13 + .115 * Math.sin(time*.42) + x*.26)*tilt,
      .53 + .09 * Math.sin(time*.33) + t*2.15, "ZXY"
    );
    ring.position.y = (.035*Math.sin(time*.86) - .025)*tilt;
    camera.position.set(.15*Math.sin(t*Math.PI), -.09*Math.sin(t*Math.PI), 8.55 - 9.9*t*t);
    renderer.render(scene, camera);
    group.classList.add("live");
  }
  function animate(now) {
    if (!visible || progress >= 1 || document.hidden) return;
    const elapsed = now - last;
    if (elapsed >= 1000/63) {
      last = now;
      time += Math.min(.05, elapsed*.001);
      x += (targetX-x)*.075;
      y += (targetY-y)*.075;
      paint();
    }
    frame = requestAnimationFrame(animate);
  }
  function restart() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(animate);
  }
  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65, 1600 / Math.max(w,h)));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Keep the drawing surface full height during the fly-through on tall screens.
    const sizeRatio = camera.aspect <= 1.2 ? Math.min(1.05, camera.aspect * 1.4) : 1;
    camera.fov = 360 / Math.PI * Math.atan(Math.tan(37 * Math.PI / 360) / sizeRatio);
    camera.updateProjectionMatrix();
    paint();
  }
  function pointer(event) {
    if (event.pointerType !== "mouse") return;
    targetX = event.clientX / innerWidth - .5;
    targetY = event.clientY / innerHeight - .5;
  }
  function lost() { group.classList.remove("live"); visible = false; }
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && !context.isContextLost();
    restart();
  });
  const size = new ResizeObserver(resize);
  size.observe(canvas);
  intersection.observe(canvas);
  window.addEventListener("pointermove", pointer);
  document.addEventListener("visibilitychange", restart);
  canvas.addEventListener("webglcontextlost", lost);
  return {
    scroll(t) {
      const paused = progress === 1;
      progress = t;
      if (paused && t < 1) restart();
    },
    dispose() {
      cancelAnimationFrame(frame);
      intersection.disconnect();
      size.disconnect();
      window.removeEventListener("pointermove", pointer);
      document.removeEventListener("visibilitychange", restart);
      canvas.removeEventListener("webglcontextlost", lost);
      ring.geometry.dispose();
      ring.material.dispose();
      renderer.dispose();
      group.classList.remove("live");
    },
  };
}
