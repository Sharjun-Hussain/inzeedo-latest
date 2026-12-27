// Only the parts of three.js the pages use directly, so the rest is left out of the download.
export { Color, DirectionalLight, Group, ImageBitmapLoader, LinearSRGBColorSpace, Object3D, PerspectiveCamera, SRGBColorSpace, Scene, Texture, TextureLoader, WebGLRenderer } from "three";

/* Hand the browser back between heavy steps, so scrolling and taps are never blocked for long. */
export const rest = () => new Promise((k) => setTimeout(k, 0));
export const idle = (ms = 800) => new Promise((k) => (window.requestIdleCallback ? requestIdleCallback(k, { timeout: ms }) : setTimeout(k, 60)));

/* Photos are decoded away from the main thread. Pictures that are drawn onto a canvas later need a normal image. */
export async function loadTex(T, url, asImage, anisotropy = 4) {
  let t;
  if (asImage || !window.createImageBitmap) t = await new T.TextureLoader().loadAsync(url);
  else {
    const l = new T.ImageBitmapLoader(); l.setOptions({ imageOrientation: "flipY", premultiplyAlpha: "none", colorSpaceConversion: "none" });
    t = new T.Texture(await l.loadAsync(url)); t.flipY = false; t.needsUpdate = true;
  }
  t.colorSpace = T.SRGBColorSpace; t.anisotropy = anisotropy;
  return t;
}

/* Compile an object's shaders and upload its pictures before it is first shown, one piece at a time. */
export async function warm(r, cam, scene, object) {
  await r.compileAsync(object, cam, scene).catch(() => {});
  const maps = new Set(); object.traverse((o) => { const m = o.material; if (m?.map) maps.add(m.map); if (m?.alphaMap) maps.add(m.alphaMap); });
  for (const m of maps) { r.initTexture(m); await rest(); }
}
