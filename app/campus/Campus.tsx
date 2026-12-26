import { useEffect, useRef } from "react";

export function Campus() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = host.current!;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let cleanup: (() => void) | undefined;
    let generation = 0;

    async function update() {
      const id = ++generation;
      cleanup?.();
      cleanup = undefined;
      if (preference.matches) return;
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("webgl2", {
        antialias: true,
        alpha: false,
      });
      if (!context) return;
      try {
        const { mount } = await import("./scene");
        if (generation !== id) return;
        const dispose = await mount(element, context);
        if (generation !== id) dispose();
        else cleanup = dispose;
      } catch {
        // The poster stays in place on unsupported GPUs or failed asset loads.
        canvas.remove();
      }
    }
    update();
    preference.addEventListener("change", update);
    return () => {
      generation++;
      preference.removeEventListener("change", update);
      cleanup?.();
    };
  }, []);
  return <div className="campus" ref={host} aria-hidden="true" />;
}
