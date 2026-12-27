/* A context only when a real graphics chip will draw it. Drawing 3D on the processor makes the whole page crawl,
   so those visitors get the still version (the "flat" class) instead. */
export function realGpu(canvas, small) {
  const o = { alpha: true, depth: true, stencil: false, antialias: true, premultipliedAlpha: true, preserveDrawingBuffer: false, powerPreference: small ? "default" : "high-performance", failIfMajorPerformanceCaveat: true };
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let g = calm ? null : canvas.getContext("webgl2", o);
  const info = g?.getExtension("WEBGL_debug_renderer_info");
  if (info && /swiftshader|llvmpipe|softpipe|basic render/i.test(g.getParameter(info.UNMASKED_RENDERER_WEBGL))) { g.getExtension("WEBGL_lose_context")?.loseContext(); g = null; }
  if (!g) document.documentElement.classList.add("flat");
  return g;
}
