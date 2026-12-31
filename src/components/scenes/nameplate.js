import { CanvasTexture, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PerspectiveCamera, PlaneGeometry, PMREMGenerator, Scene, SRGBColorSpace, WebGLRenderer,
  ACESFilmicToneMapping, DirectionalLight, Color } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export function mountNameplate(canvas, word, paused) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.4;
  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, .04);
  scene.environment = environment.texture;
  room.dispose(); pmrem.dispose();
  const camera = new PerspectiveCamera(32, 1, .1, 40);
  camera.position.z = 10;
  const group = new Group();
  const geometry = new RoundedBoxGeometry(5.8, 1.4, .8, 5, .16);
  const material = new MeshStandardMaterial({
    color: new Color("#140208"), metalness: .85, roughness: .07,
    envMapIntensity: 2.5,
  });
  group.add(new Mesh(geometry, material));
  const surface = document.createElement("canvas");
  surface.width = 1536; surface.height = 320;
  const ctx = surface.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.font = "500 290px Arial";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(word, 768, 170, 1450);
  const texture = new CanvasTexture(surface); texture.colorSpace = SRGBColorSpace;
  const letters = new MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false });
  const plane = new PlaneGeometry(5.5, 1.16);
  const front = new Mesh(plane, letters);
  front.position.z = .405; group.add(front);
  const back = new Mesh(plane, letters);
  back.position.z = -.405; back.rotation.y = Math.PI; group.add(back);
  // A second inscription inside the bevel gives the block a reflected edge.
  const top = new Mesh(plane, letters);
  top.scale.y = .45; top.position.y = .701; top.rotation.x = -Math.PI / 2; group.add(top);
  const light = new DirectionalLight("#ff3652", 5); light.position.set(4,3,4); scene.add(light);
  scene.add(group);
  let visible = false, frame = 0, last = 0, time = 0, px = 0, py = 0, tx = 0, ty = 0;
  function draw() {
    group.rotation.set(.4 + Math.sin(time * .45) * .12 + py * .18,
      -.38 + Math.sin(time * .3) * .2 + px * .3, .18 + Math.sin(time * .38) * .07);
    group.position.y = Math.sin(time * .65) * .12;
    renderer.render(scene, camera);
    canvas.parentElement.classList.add("ready");
  }
  function tick(now) {
    frame = 0;
    if (!visible || document.hidden || paused) return;
    const elapsed = Math.min(50, now - last);
    last = now; time += elapsed / 1000;
    px += (tx - px) * .07; py += (ty - py) * .07;
    draw(); frame = requestAnimationFrame(tick);
  }
  function restart() { cancelAnimationFrame(frame); frame = 0; if (visible && !paused && !document.hidden) frame = requestAnimationFrame(tick); }
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = Math.max(8, 3.65 / (Math.tan(16 * Math.PI / 180) * camera.aspect));
    camera.updateProjectionMatrix(); draw();
  }
  function pointer(e) {
    if (e.pointerType !== "mouse" || paused || !visible) return;
    tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5;
  }
  const view = new IntersectionObserver(([e]) => { visible = e.isIntersecting; restart(); });
  view.observe(canvas);
  const size = new ResizeObserver(resize); size.observe(canvas);
  window.addEventListener("pointermove", pointer, { passive: true });
  document.addEventListener("visibilitychange", restart);
  function lost(e) { e.preventDefault(); cancelAnimationFrame(frame); visible = false; canvas.parentElement.classList.remove("ready"); }
  canvas.addEventListener("webglcontextlost", lost);
  return {
    setPaused(value) { paused = value; if (paused) { px = py = 0; draw(); } restart(); },
    dispose() {
      cancelAnimationFrame(frame); view.disconnect(); size.disconnect();
      window.removeEventListener("pointermove", pointer); document.removeEventListener("visibilitychange", restart);
      canvas.removeEventListener("webglcontextlost", lost);
      geometry.dispose(); material.dispose(); plane.dispose(); letters.dispose(); texture.dispose(); environment.dispose();
      renderer.dispose(); canvas.parentElement?.classList.remove("ready");
    },
  };
}
