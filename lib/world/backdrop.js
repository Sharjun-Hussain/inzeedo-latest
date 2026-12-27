// Slow, low-resolution colour field behind everything. Drawn small and scaled up, so it costs almost nothing.
const FRAG = `precision highp float;uniform vec2 r,m;uniform float t;uniform vec3 a,b,c;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.78+n(p*1.9+7.)*.22;}
void main(){vec2 u=gl_FragCoord.xy/r;vec2 s=vec2(max(1.,r.x/r.y),max(1.,r.y/r.x));vec2 p=(u-.5)*s*1.15;
float q=fb(p+vec2(t*.06,-t*.04));float w=fb(p*1.25+q*2.1+vec2(-t*.05,t*.07));
vec3 k=mix(a,b,smoothstep(.28,.78,w));k=mix(k,c,smoothstep(.5,.82,q)*smoothstep(.35,.8,w)*.85);
k+=b*.3*smoothstep(.5,0.,distance(u*s,m*s));k*=1.-.45*smoothstep(.4,1.05,length((u-.5)*vec2(1.2,1.1)));
gl_FragColor=vec4(k+(h(gl_FragCoord.xy+t)-.5)/128.,1.);}`;

export function createBackdrop(canvas) {
  const g = canvas.getContext("webgl", { antialias: false, alpha: false, depth: false });
  if (!g) return null;
  const sh = (type, src) => { const s = g.createShader(type); g.shaderSource(s, src); g.compileShader(s); return s; };
  const pr = g.createProgram();
  g.attachShader(pr, sh(g.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"));
  g.attachShader(pr, sh(g.FRAGMENT_SHADER, FRAG));
  g.linkProgram(pr);
  // The graphics chip compiles in the background. Until it is done, draw() does nothing.
  const done = g.getExtension("KHR_parallel_shader_compile"); let U = null;
  const ready = () => {
    if (U) return true;
    if (done && !g.getProgramParameter(pr, done.COMPLETION_STATUS_KHR)) return false;
    g.useProgram(pr);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
    g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
    const l = g.getAttribLocation(pr, "p");
    g.enableVertexAttribArray(l); g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0);
    U = Object.fromEntries(["r", "m", "t", "a", "b", "c"].map((k) => [k, g.getUniformLocation(pr, k)]));
    return true;
  };
  return {
    size(w, h) {
      const k = 320 / Math.max(w, h);
      canvas.width = Math.round(w * k); canvas.height = Math.round(h * k);
      g.viewport(0, 0, canvas.width, canvas.height);
    },
    draw(t, mx, my, pal) {
      if (!ready()) return;
      g.uniform2f(U.r, canvas.width, canvas.height); g.uniform2f(U.m, mx, 1 - my); g.uniform1f(U.t, t);
      g.uniform3fv(U.a, pal.subarray(0, 3)); g.uniform3fv(U.b, pal.subarray(3, 6)); g.uniform3fv(U.c, pal.subarray(6, 9));
      g.drawArrays(g.TRIANGLES, 0, 3);
    },
    dispose() { g.getExtension("WEBGL_lose_context")?.loseContext(); },
  };
}
