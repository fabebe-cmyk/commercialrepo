/* ══ HeroScene ════════════════════════════════════════════
   The hero is the camera view. A real driveway beside a brick building
   is drawn in i3-blue dots: everything the cameras record and nobody has
   time to watch. Where i3 is looking, at the person crossing the alarm
   zone, the dots turn into clear video. Dots near the mouse warm up from
   blue to i3 violet and pink.

   Copied from platform-shoppers-landing/assets/js/HeroScene.js (Dec 15
   2026). Changed here: RATIO, LOOK, LOOK_PHONE, the brightness curve
   (this footage is daylight) and where the window sits (right half of the
   hero, with the event card over its lower right corner; the form that
   used to be there moved to the bottom of the page on Dec 16 2026).

   One WebGL canvas draws all of it, for two reasons:
   1. Speed scores. A <video> or poster this size would become the
      page's Largest Contentful Paint and push it back by a second or
      more. Canvas pixels are not counted, so the headline stays the LCP.
   2. The clear window and the dots come from the same frame, so they
      can never drift apart.

   Without a graphics chip (remote desktops, old office PCs, and the
   machines Google's speed test runs on) the same picture is painted once
   as a still. If the browser will not let the page read the footage (the
   page opened straight from a folder, or assets on another domain), the
   copy in hero-embed.js is used. If that fails too, .hero.nogl hides the
   scene and the rest of the hero is unaffected.

   Use: HeroScene({hero, canvas, scene, seen, evt, poster, video, embed, still}) */

(function () {
  "use strict";

  /* size of one dot cell in CSS pixels. 6 is the widest that still reads as
     a person on a driveway; 8 and up turns into texture */
  var PITCH = 6;
  /* most pixels one frame may draw. A 1440 hero at 2x would be six million,
     which an office laptop's graphics chip feels */
  var MAX_PIXELS = 3200000;
  /* width ÷ height of the footage, and where the walk across the alarm zone
     sits in it. The window holds the parked car, the whole walk and the red
     "Alarm" label */
  var RATIO = 1440 / 724;
  var LOOK = { x: 0.325, y: 0.505, w: 0.416, h: 0.816 };
  var LOOK_PHONE = { x: 0.325, y: 0.42, w: 0.416, h: 0.65 };

  var VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
  var FRAG = [
    "precision highp float;",
    "uniform vec2 R;",   /* hero size, CSS px */
    "uniform float D;",  /* canvas px per CSS px */
    "uniform vec4 F;",   /* footage: x, y, w, h */
    "uniform vec4 W;",   /* clear window: centre x, y, half w, half h */
    "uniform float I;",  /* intro, 0 to 1: the picture spreads out from the window */
    "uniform float P;",
    "uniform vec3 M;",   /* mouse: x, y, and how warm, 0 to 1 */
    "uniform sampler2D T;",
    "float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}",
    "float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);",
    " return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}",
    "float lum(vec2 u){return dot(texture2D(T,clamp(u,.002,.998)).rgb,vec3(.299,.587,.114));}",
    "void main(){",
    " vec2 p=vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D;",
    " vec2 c=(floor(p/P)+.5)*P;",
    " vec2 u=(c-F.xy)/F.zw,e=vec2(P*.28)/F.zw;",
    /* the footage has no edge: it thins out into the plain dots around it */
    " float inside=smoothstep(0.,.16,u.x)*smoothstep(1.,.88,u.x)*smoothstep(0.,.24,u.y)*smoothstep(1.,.74,u.y);",
    " float far=length(c-W.xy);",
    " float front=I*1500.;",
    " inside*=smoothstep(front,front-320.,far);",
    /* four samples a cell, so a dot is the average of its patch, not one noisy pixel */
    " float l=.25*(lum(u+e)+lum(u-e)+lum(u+vec2(e.x,-e.y))+lum(u+vec2(-e.x,e.y)));",
    " l=smoothstep(.06,.80,l);",
    " float m=exp(-dot(c-M.xy,c-M.xy)/9800.)*M.z;",
    " float n=noise(c*.0065);",
    " float r=mix(P*(.07+.13*n),P*(.08+.43*l),inside)*(1.+.3*m);",
    " float a=1.-smoothstep(r-.5,r+.5,length(p-c));",
    " a*=mix(.10+.22*n,.26+.56*l,inside)+.12*m;",
    /* heat: i3 pink beside the window, through violet, back to blue */
    " float q=length(max(abs(c-W.xy)-W.zw,0.));",
    " float h=max(exp(-q*q/9000.)*I*.86,m*.9);",
    " vec3 cool=mix(vec3(.08,.35,.60),vec3(.55,.78,.96),l*inside+.25*(1.-inside));",
    " vec3 warm=mix(vec3(.10,.42,.72),vec3(.56,.27,.62),smoothstep(.06,.5,h));",
    " warm=mix(warm,vec3(.90,.20,.50),smoothstep(.5,1.,h));",
    " vec3 col=mix(cool,warm,h*.78);",
    " vec4 dots=vec4(col*a,a);",
    /* the clear window: a rounded box cut straight through to the video */
    " vec2 b=abs(p-W.xy)-W.zw+10.;",
    " float d=length(max(b,0.))+min(max(b.x,b.y),0.)-10.;",
    " float win=(1.-smoothstep(-.6/D,.6/D,d))*step(2.,W.z);",
    " vec3 clear=texture2D(T,clamp((p-F.xy)/F.zw,0.,1.)).rgb;",
    " gl_FragColor=mix(dots,vec4(clear,1.),win);",
    "}"
  ].join("\n");

  function HeroScene(o) {
    var hero = o.hero, canvas = o.canvas, scene = o.scene, seen = o.seen, evt = o.evt, still = !!o.still;
    var fail = function () { dead = true; hero.classList.add("nogl", "lit"); };
    var clip = o.video, embedded = false, built = false;
    /* the browser refused to hand over the pixels: start again from the copy in hero-embed.js */
    var blocked = function () {
      ready = false;
      if (embedded || !o.embed) return fail();
      embedded = true;
      var s = document.createElement("script");
      s.src = o.embed; s.onerror = fail;
      s.onload = function () {
        if (!window.HERO_EMBED) return fail();
        clip = window.HERO_EMBED.video; img.src = window.HERO_EMBED.poster;
      };
      document.head.appendChild(s);
    };
    var flat = null, img = new Image(), U = {}, prog = null;

    var W = 0, H = 0, D = 1, foot = { x: 0, y: 0, w: 0, h: 0 }, home = { x: 0, y: 0, w: 0, h: 0 };
    var open = still ? 1 : 0;
    var mouse = { x: 0, y: 0, tx: 0, ty: 0, on: 0, goal: 0 };
    var intro = still ? 1 : 0, ready = false, visible = true, raf = 0, prev = 0, dead = false;
    var vid = null, paused = still;

    /* reduced motion and data saver get the still too, so they skip WebGL */
    var gl = !still && canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power", failIfMajorPerformanceCaveat: true });
    if (gl) compile(); else toStill();
    if (still) hero.classList.add("flat");

    function toStill() { still = paused = true; open = intro = 1; goFlat(); }

    /* swap to a plain 2D canvas. A canvas that has held WebGL cannot change over, so it is replaced */
    function goFlat() {
      var c = canvas.cloneNode(false);
      canvas.parentNode.replaceChild(c, canvas); canvas = c;
      flat = c.getContext("2d"); gl = null;
      hero.classList.add("flat");
    }

    /* compiling can take a quarter of a second, so it is started here and only
       asked about once the browser says it is done. Asking earlier blocks the page */
    function compile() {
      var sh = function (type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
      prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
    }
    function whenCompiled(next) {
      if (!gl || built) return next();
      var ext = gl.getExtension("KHR_parallel_shader_compile");
      (function wait() {
        if (gl && ext && !gl.getProgramParameter(prog, ext.COMPLETION_STATUS_KHR)) return setTimeout(wait, 30);
        if (gl && !setup()) toStill();
        built = true;
        next();
      })();
    }
    function setup() {
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      var at = gl.getAttribLocation(prog, "a");
      gl.enableVertexAttribArray(at);
      gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
      ["R", "D", "F", "W", "I", "P", "M"].forEach(function (k) { U[k] = gl.getUniformLocation(prog, k); });
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      return true;
    }

    function layout() {
      var hb = hero.getBoundingClientRect(), sb = scene.getBoundingClientRect();
      W = hb.width; H = hb.height;
      D = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(MAX_PIXELS / (W * H)));
      canvas.width = Math.round(W * D); canvas.height = Math.round(H * D);
      if (gl) gl.viewport(0, 0, canvas.width, canvas.height);
      var beside = sb.left - hb.left > W * 0.4;
      var look = beside ? LOOK : LOOK_PHONE;
      if (beside) {
        /* beside the headline: the window starts at the left of the scene, the event card covers
           its lower right corner, and the picture runs on to the edge of the screen */
        home.w = Math.min(sb.width - evt.offsetWidth + 96, (sb.height - 14) * look.w * RATIO / look.h);
        foot.w = home.w / look.w; foot.h = foot.w / RATIO;
        foot.x = sb.left - hb.left + 7 + home.w / 2 - look.x * foot.w;
        foot.y = sb.top - hb.top + 7 - (look.y - look.h / 2) * foot.h;
      } else {
        /* stacked, the window fills the column and the event card hangs off its lower edge */
        home.w = Math.min(sb.width - 14, (sb.height - 112) * look.w * RATIO / look.h);
        foot.w = home.w / look.w; foot.h = foot.w / RATIO;
        foot.x = sb.left - hb.left + sb.width / 2 - look.x * foot.w;
        foot.y = sb.top - hb.top + 7 - (look.y - look.h / 2) * foot.h;
      }
      home.h = look.h * foot.h;
      home.x = foot.x + look.x * foot.w; home.y = foot.y + look.y * foot.h;
      /* the corner marks are HTML, so they stay sharp at any pixel ratio */
      seen.style.width = home.w + "px"; seen.style.height = home.h + "px";
      seen.style.left = home.x - home.w / 2 + "px"; seen.style.top = home.y - home.h / 2 + "px";
    }

    function draw() {
      if (!ready || dead) return;
      if (flat) return paint();
      gl.uniform2f(U.R, W, H); gl.uniform1f(U.D, D); gl.uniform1f(U.P, PITCH);
      gl.uniform4f(U.F, foot.x, foot.y, foot.w, foot.h);
      gl.uniform4f(U.W, home.x, home.y, home.w / 2 * open, home.h / 2 * open);
      gl.uniform3f(U.M, mouse.x, mouse.y, mouse.on);
      gl.uniform1f(U.I, intro);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    /* the still: the same dots and the same clear window, painted once in 2D */
    function paint() {
      var cols = Math.ceil(foot.w / PITCH), rows = Math.ceil(foot.h / PITCH), small = document.createElement("canvas"), px;
      small.width = cols; small.height = rows;
      var s = small.getContext("2d"), smooth = function (a, b, v) { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
      s.drawImage(img, 0, 0, cols, rows);
      try { px = s.getImageData(0, 0, cols, rows).data; } catch (e) { return blocked(); }
      flat.setTransform(D, 0, 0, D, 0, 0); flat.clearRect(0, 0, W, H);
      for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++) {
        var u = (i + 0.5) / cols, v = (j + 0.5) / rows, x = foot.x + u * foot.w, y = foot.y + v * foot.h, k = (j * cols + i) * 4;
        var inside = smooth(0, 0.16, u) * smooth(1, 0.88, u) * smooth(0, 0.24, v) * smooth(1, 0.74, v);
        if (inside < 0.04 || x < 0 || x > W) continue;
        var l = smooth(0.06, 0.80, (0.299 * px[k] + 0.587 * px[k + 1] + 0.114 * px[k + 2]) / 255);
        var qx = Math.max(Math.abs(x - home.x) - home.w / 2, 0), qy = Math.max(Math.abs(y - home.y) - home.h / 2, 0);
        if (!qx && !qy) continue;
        var h = Math.exp(-(qx * qx + qy * qy) / 9000) * 0.67, mix = function (a, b) { return Math.round(a + (b - a) * h); };
        flat.fillStyle = "rgba(" + mix(20 + 120 * l, 190) + "," + mix(89 + 110 * l, 62) + "," + mix(153 + 92 * l, 145) + "," + (0.26 + 0.56 * l) * inside + ")";
        flat.beginPath(); flat.arc(x, y, PITCH * (0.08 + 0.43 * l), 0, 6.2832); flat.fill();
      }
      var kx = img.naturalWidth / foot.w, ky = img.naturalHeight / foot.h, wx = home.x - home.w / 2, wy = home.y - home.h / 2;
      flat.save(); flat.beginPath();
      if (flat.roundRect) flat.roundRect(wx, wy, home.w, home.h, 10); else flat.rect(wx, wy, home.w, home.h);
      flat.clip();
      flat.drawImage(img, (wx - foot.x) * kx, (wy - foot.y) * ky, home.w * kx, home.h * ky, wx, wy, home.w, home.h);
      flat.restore();
    }

    function upload(src) {
      if (flat) return (ready = true);
      /* throws when the browser counts the file as another site's */
      try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src); ready = true; return true; }
      catch (e) { blocked(); return false; }
    }

    /* the loop runs only while the picture is opening or the mouse is moving;
       once settled, a new video frame is the only thing that redraws */
    var ease = function (t) { return 1 - Math.pow(1 - t, 4); };
    var clock = 0;
    function step(now) {
      var dt = Math.min(0.05, (now - prev) / 1000); prev = now;
      if (clock < 2.2 && !still) {
        clock += dt;
        intro = ease(Math.min(1, clock / 1.7));
        open = ease(Math.min(1, Math.max(0, (clock - 0.25) / 0.8)));
        if (clock > 0.55) hero.classList.add("lit");
      }
      var k = 1 - Math.pow(0.0008, dt);
      mouse.x += (mouse.tx - mouse.x) * k; mouse.y += (mouse.ty - mouse.y) * k;
      mouse.on += (mouse.goal - mouse.on) * (1 - Math.pow(0.02, dt));
      var moving = Math.abs(mouse.tx - mouse.x) + Math.abs(mouse.ty - mouse.y) > 0.4 || Math.abs(mouse.goal - mouse.on) > 0.01;
      if (!moving) mouse.on = mouse.goal;
      draw();
      raf = visible && !dead && (moving || (clock < 2.2 && !still)) ? requestAnimationFrame(step) : 0;
    }
    function run() { if (!raf && visible && !dead && !flat) { prev = performance.now(); raf = requestAnimationFrame(step); } }

    function frame() {
      if (dead || !vid) return;
      if (vid.readyState >= 2 && visible && !vid.paused) { if (!upload(vid)) return; if (!raf) draw(); }
      next();
    }
    function next() {
      if (vid.requestVideoFrameCallback) vid.requestVideoFrameCallback(frame);
      else setTimeout(function () { requestAnimationFrame(frame); }, 66);
    }
    function play() {
      if (!vid || paused || !visible) return;
      var p = vid.play(); if (p && p.catch) p.catch(function () {});
    }

    img.onerror = fail;
    img.onload = function () { whenCompiled(begin); };
    function begin() {
      layout();
      if (!upload(img)) return;
      if (still) { draw(); if (ready) hero.classList.add("lit"); return; }
      run();
      vid = document.createElement("video");
      vid.muted = true; vid.loop = true; vid.playsInline = true; vid.setAttribute("playsinline", ""); vid.preload = "auto";
      vid.src = clip;
      next(); play();
    }
    img.src = o.poster;

    if ("ResizeObserver" in window) new ResizeObserver(function () { if (ready && !dead) { layout(); draw(); } }).observe(hero);
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) {
      visible = es[es.length - 1].isIntersecting;
      if (visible) { play(); if (ready && !still) run(); } else if (vid) vid.pause();
    }).observe(hero);
    if (gl) canvas.addEventListener("webglcontextlost", function () {
      if (vid) vid.pause();
      vid = null; toStill(); layout(); draw();
    });

    if (!still) {
      hero.addEventListener("pointermove", function (e) {
        if (e.pointerType === "touch") return;
        var b = hero.getBoundingClientRect();
        mouse.tx = e.clientX - b.left; mouse.ty = e.clientY - b.top;
        if (mouse.on < 0.02) { mouse.x = mouse.tx; mouse.y = mouse.ty; }
        mouse.goal = 1;
        run();
      }, { passive: true });
      hero.addEventListener("pointerleave", function () { mouse.goal = 0; run(); });
    }

    return {
      pause: function (p) { paused = p; if (p) { if (vid) vid.pause(); } else play(); }
    };
  }

  window.HeroScene = HeroScene;
})();
