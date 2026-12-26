import * as T from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { architecture } from "./architecture";

const names = [
  "springs",
  "mall",
  "grove",
  "gold",
  "olive",
  "palm",
  "date",
  "agave",
] as const;
type Layer = (typeof names)[number];

export async function mount(
  host: HTMLElement,
  context: WebGL2RenderingContext,
) {
  const loader = new T.TextureLoader();
  // The two largest textures account for most of the GPU memory.
  const compact = host.clientWidth <= 740;
  const layers = await Promise.all(
    names.map(async (name) => {
      const size =
        compact && (name === "springs" || name === "mall") ? "-small" : "";
      const map = await loader.loadAsync("/campus/" + name + size + ".webp");
      map.colorSpace = T.SRGBColorSpace;
      return [name, new T.MeshBasicMaterial({ map, alphaTest: 0.42 })] as const;
    }),
  );
  function releaseTextures() {
    for (const [, material] of layers) {
      material.map?.dispose();
      material.dispose();
    }
  }
  // Avoid inserting an extra viewport above someone who already followed a link.
  if (
    !host.isConnected ||
    host.getBoundingClientRect().bottom < host.clientHeight * 0.6 ||
    context.isContextLost()
  ) {
    releaseTextures();
    return () => {};
  }
  const materials = Object.fromEntries(layers) as Record<
    Layer,
    T.MeshBasicMaterial
  >;
  const canvas = context.canvas as HTMLCanvasElement;
  const renderer = new T.WebGLRenderer({ canvas, context });
  const world = new T.Scene();
  // A viewport-filling background cannot expose the edge of a finite sky plane.
  // Clamp-to-edge extends the top of the sky on tall screens.
  const sky = materials.springs.map!;
  world.background = sky;
  const camera = new T.PerspectiveCamera(42, 1, 0.5, 900);
  const model = architecture();
  world.add(model);
  const quad = new T.PlaneGeometry();
  function layer(
    name: Layer,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
  ) {
    const mesh = new T.Mesh(quad, materials[name]);
    mesh.scale.set(w, h, 1);
    mesh.position.set(x, y, z);
    world.add(mesh);
    return mesh;
  }

  layer("mall", 0, 0, 0, 204.8, 204.8).rotation.x = -Math.PI / 2;
  function plant(name: Layer, x: number, z: number, h: number, flip = false) {
    const image = materials[name].map!.image as HTMLImageElement;
    const mesh = layer(name, x, h / 2, z, (h * image.width) / image.height, h);
    if (flip) mesh.rotation.y = Math.PI;
    mesh.material.side = T.DoubleSide;
  }
  for (let i = 0; i < 18; i++) {
    plant(
      (["olive", "gold", "grove"] as const)[i % 3],
      -105 + i * 11,
      -35 + (i % 4) * 4,
      12 + Math.sin(i * 17) * 5,
      !!(i % 2),
    );
  }
  plant("date", -32, -17, 36);
  plant("date", -27, -15, 27, true);
  plant("palm", 14, -9, 37);
  plant("palm", 20, -6, 28, true);
  plant("olive", -16, -7, 13);
  plant("gold", -11, -9, 10);
  plant("grove", 9, -12, 12);
  plant("grove", -25, 9, 20);
  plant("gold", -18, 13, 11);
  plant("palm", -26, 17, 32, true);
  plant("olive", -35, 30, 25);
  plant("grove", -39, 43, 22);
  plant("palm", 27, 18, 55, true);
  plant("grove", 29, 32, 21);
  plant("grove", -44, 61, 17);
  for (let i = 0; i < 18; i++) {
    plant("agave", -11 - i * 1.12, 26 + i * 2.3, 2.7 + (i % 3), !!(i % 2));
    plant("agave", 11.5, 10 + i * 3, 1.9 + (i % 4) * 0.37);
  }
  plant("agave", -12, 55, 6);
  plant("agave", 10, 60, 5);

  const journey = host.parentElement!.parentElement!;
  const cue = journey.querySelector<HTMLElement>(".edge")!;
  const { lerp, smoothstep } = T.MathUtils;
  let width = host.clientWidth,
    height = host.clientHeight;
  const hero = journey.querySelector<HTMLElement>(".hero")!;
  let lastPose = -1;
  function render(scroll: ScrollTrigger) {
    const traveled = (scroll.end - scroll.start) * scroll.progress;
    const mobile = width <= 740 || width <= height;
    // Settle as the first photo enters. Paper and copy keep moving independently.
    const stop = Math.max(
      1,
      Math.min(
        hero.offsetHeight * (mobile ? 0.45 : 0.39),
        scroll.end - scroll.start - height,
      ),
    );
    // The campus retraces its path on every visit, independent of one-time reveals.
    const approach = smoothstep(traveled, 0, stop);
    host.style.opacity = String(
      1 - smoothstep(traveled, height * 0.63, height * 0.85),
    );
    cue.inert = traveled >= 64;
    journey.style.setProperty("--cue", String(1 - smoothstep(traveled, 0, 64)));

    // Draw the exact end pose even on a jump, then leave the GPU idle.
    if (lastPose === approach) return;
    lastPose = approach;
    const radius = lerp(130, 76, approach);
    const angle = 0.075 * Math.sin(Math.PI * approach) - 0.055 * approach;
    const eye = lerp(9, 5.5, approach);
    const span = lerp(mobile ? 166 : 100, mobile ? 95 : 90, approach);
    const horizon = lerp(mobile ? 0.86 : 0.747, mobile ? 0.81 : 0.84, approach);
    // Leave the translated tour link clear of the tower on narrow landscape screens.
    const center = mobile ? 0.5 : lerp(0.55, 0.5, smoothstep(width, 750, 1000));
    const xPosition = lerp(mobile ? 0.56 : 0.718, center, approach);

    camera.position.set(
      radius * Math.sin(angle),
      eye,
      radius * Math.cos(angle),
    );
    camera.rotation.y = angle;
    camera.fov = T.MathUtils.radToDeg(2 * Math.atan(span / (2 * radius)));
    camera.setViewOffset(
      width,
      height,
      (0.5 - xPosition) * width,
      (0.5 - horizon) * height,
      width,
      height,
    );

    // Sample the panorama around the same horizon as the ground plane.
    const viewHeight = lerp(mobile ? 166 : 100, 104, approach);
    const viewWidth = (viewHeight * width) / height;
    sky.repeat.set(viewWidth / 320, viewHeight / 140);
    sky.offset.set(
      0.5 - xPosition * sky.repeat.x - angle * 0.16,
      (40 - (1 - horizon) * viewHeight) / 140,
    );
    renderer.render(world, camera);
  }
  gsap.registerPlugin(ScrollTrigger);
  host.append(canvas);
  const trigger = ScrollTrigger.create({
    trigger: journey,
    start: "top top",
    end: "bottom top",
    onUpdate: render,
  });
  function resize() {
    width = host.clientWidth;
    height = host.clientHeight;
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, width < 750 ? 1.5 : 1.75),
    );
    renderer.setSize(width, height, false);
    lastPose = -1;
    render(trigger);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(hero);
  observer.observe(host);
  resize();
  let disposed = false;
  function dispose() {
    if (disposed) return;
    disposed = true;
    observer.disconnect();
    trigger.kill();
    canvas.removeEventListener("webglcontextlost", dispose);
    canvas.remove();
    model.geometry.dispose();
    model.material.dispose();
    quad.dispose();
    releaseTextures();
    renderer.dispose();
    host.style.removeProperty("opacity");
    cue.inert = false;
    journey.style.removeProperty("--cue");
  }
  canvas.addEventListener("webglcontextlost", dispose);
  return dispose;
}
