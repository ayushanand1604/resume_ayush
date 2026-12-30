/* ==========================================================================
   Interactive 3D Canvas, Tilt Cards, Spotlight, Typewriter & Scroll Progress
   Inspired by modern Spline 3D glassmorphic developer portfolios.
   Supports optional live Spline (.splinecode) scene embed from builder.html.
   ========================================================================== */

(function (window, $) {
  "use strict";

  var prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Scroll Progress Bar
     ------------------------------------------------------------------------ */
  function initScrollProgress() {
    if ($("#scroll-progress").length) return;
    var $bar = $('<div id="scroll-progress" class="scroll-progress no-print" aria-hidden="true"></div>').appendTo("body");
    function update() {
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
      $bar.css("width", pct + "%");
    }
    $(window).on("scroll resize", update);
    update();
  }

  /* ------------------------------------------------------------------------
     2. Animated 3D Mesh / Particle Aurora Canvas (Mouse-Reactive)
     ------------------------------------------------------------------------ */
  function getAccentRgb() {
    var accent = document.documentElement.getAttribute("data-accent") || "navy";
    var isDark = document.documentElement.getAttribute("data-theme") === "dark";
    var map = {
      navy: isDark ? "96,165,250" : "29,78,216",
      emerald: isDark ? "45,212,191" : "15,118,110",
      slate: isDark ? "148,163,184" : "51,65,85",
      burgundy: isDark ? "251,113,133" : "159,18,57"
    };
    return map[accent] || map.navy;
  }

  function initHeroCanvas() {
    var canvas = document.getElementById("hero-canvas");
    if (!canvas || !canvas.getContext) return;
    if (prefersReducedMotion) return;

    var ctx = canvas.getContext("2d");
    var width = 0;
    var height = 0;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var mouse = { x: 0, y: 0, tx: 0, ty: 0, active: false };
    var nodes = [];
    var NODE_COUNT = 42;
    var rafId = null;
    var t = 0;

    function resize() {
      var rect = canvas.parentElement.getBoundingClientRect();
      width = Math.max(300, rect.width);
      height = Math.max(300, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createNodes() {
      nodes = [];
      for (var i = 0; i < NODE_COUNT; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          z: Math.random() * 1.4 + 0.4,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          r: Math.random() * 2.2 + 1.2
        });
      }
    }

    // Subtle rotating 3D polyhedron wireframe (Spline-like centerpiece on right side)
    var cubeVerts = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]
    ];
    var cubeEdges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7]
    ];

    function drawWireCube(rgb, isDark) {
      var cx = width * 0.78 + (mouse.x - 0.5) * 28;
      var cy = height * 0.46 + (mouse.y - 0.5) * 22;
      var size = Math.min(width, height) * 0.24;
      var ax = t * 0.35 + (mouse.y - 0.5) * 0.9;
      var ay = t * 0.48 + (mouse.x - 0.5) * 1.1;

      var cosX = Math.cos(ax), sinX = Math.sin(ax);
      var cosY = Math.cos(ay), sinY = Math.sin(ay);

      var projected = cubeVerts.map(function (v) {
        var x = v[0], y = v[1], z = v[2];
        var y1 = y * cosX - z * sinX;
        var z1 = y * sinX + z * cosX;
        var x2 = x * cosY + z1 * sinY;
        var z2 = -x * sinY + z1 * cosY;
        var scale = 3.1 / (3.1 - z2 * 0.55);
        return [cx + x2 * size * scale, cy + y1 * size * scale, z2];
      });

      ctx.save();
      ctx.strokeStyle = "rgba(" + rgb + "," + (isDark ? "0.22" : "0.14") + ")";
      ctx.lineWidth = 1.15;
      cubeEdges.forEach(function (edge) {
        var a = projected[edge[0]];
        var b = projected[edge[1]];
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();
      });

      projected.forEach(function (p) {
        ctx.beginPath();
        ctx.arc(p[0], p[1], 3, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(" + rgb + "," + (isDark ? "0.52" : "0.34") + ")";
        ctx.fill();
      });
      ctx.restore();
    }

    function drawOrbs(rgb, isDark) {
      var ox1 = width * 0.22 + Math.sin(t * 0.45) * 40 + (mouse.x - 0.5) * 35;
      var oy1 = height * 0.3 + Math.cos(t * 0.38) * 30;
      var g1 = ctx.createRadialGradient(ox1, oy1, 10, ox1, oy1, Math.max(width, height) * 0.42);
      g1.addColorStop(0, "rgba(" + rgb + "," + (isDark ? "0.20" : "0.13") + ")");
      g1.addColorStop(1, "rgba(" + rgb + ",0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      var ox2 = width * 0.78 + Math.cos(t * 0.42) * 36 - (mouse.x - 0.5) * 30;
      var oy2 = height * 0.56 + Math.sin(t * 0.33) * 28;
      var g2 = ctx.createRadialGradient(ox2, oy2, 10, ox2, oy2, Math.max(width, height) * 0.38);
      g2.addColorStop(0, isDark ? "rgba(139,92,246,0.16)" : "rgba(56,189,248,0.14)");
      g2.addColorStop(1, "rgba(139,92,246,0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);
    }

    function frame() {
      t += 0.012;
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;

      var rgb = getAccentRgb();
      var isDark = document.documentElement.getAttribute("data-theme") === "dark";

      ctx.clearRect(0, 0, width, height);
      drawOrbs(rgb, isDark);
      drawWireCube(rgb, isDark);

      // Update & draw constellation nodes
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        n.x += n.vx * n.z;
        n.y += n.vy * n.z;
        if (n.x < -10) n.x = width + 10;
        if (n.x > width + 10) n.x = -10;
        if (n.y < -10) n.y = height + 10;
        if (n.y > height + 10) n.y = -10;

        var px = n.x + (mouse.x - 0.5) * 18 * n.z;
        var py = n.y + (mouse.y - 0.5) * 14 * n.z;

        for (var j = i + 1; j < nodes.length; j++) {
          var m = nodes[j];
          var qx = m.x + (mouse.x - 0.5) * 18 * m.z;
          var qy = m.y + (mouse.y - 0.5) * 14 * m.z;
          var dx = px - qx;
          var dy = py - qy;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 118) {
            var alpha = (1 - dist / 118) * (isDark ? 0.24 : 0.14);
            ctx.strokeStyle = "rgba(" + rgb + "," + alpha.toFixed(3) + ")";
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(qx, qy);
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(px, py, n.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(" + rgb + "," + (isDark ? "0.48" : "0.28") + ")";
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(frame);
    }

    var $hero = $(canvas).parent();
    $hero.on("mousemove", function (e) {
      var rect = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - rect.left) / Math.max(1, rect.width);
      mouse.ty = (e.clientY - rect.top) / Math.max(1, rect.height);
      mouse.active = true;
    });
    $hero.on("mouseleave", function () {
      mouse.tx = 0.5;
      mouse.ty = 0.5;
      mouse.active = false;
    });

    mouse.x = mouse.tx = 0.5;
    mouse.y = mouse.ty = 0.5;
    resize();
    createNodes();
    frame();

    $(window).on("resize", function () {
      resize();
    });

    // Clean up if navigated away
    $(window).on("beforeunload", function () {
      if (rafId) window.cancelAnimationFrame(rafId);
    });
  }

  /* ------------------------------------------------------------------------
     3. Optional Live Spline 3D Scene Embed (.splinecode URL)
     ------------------------------------------------------------------------ */
  function initSplineEmbed() {
    var $slot = $("#spline-embed-slot");
    if (!$slot.length || !window.ResumeStore) return;
    var data = window.ResumeStore.loadData();
    var url = data.splineUrl && String(data.splineUrl).trim();
    if (!url || url.indexOf(".splinecode") === -1) return;

    var script = document.createElement("script");
    script.type = "module";
    script.src = "https://unpkg.com/@splinetool/viewer@1.9.82/build/spline-viewer.js";
    script.onload = function () {
      $slot.html('<spline-viewer url="' + window.ResumeStore.escapeHtml(url) + '"></spline-viewer>').addClass("is-active");
      $("#hero-canvas").hide();
    };
    document.head.appendChild(script);
  }

  /* ------------------------------------------------------------------------
     4. 3D Perspective Tilt + Specular Glare on Portrait Card
     ------------------------------------------------------------------------ */
  function initTiltCards() {
    if (prefersReducedMotion) return;
    $(".js-tilt").each(function () {
      var $card = $(this);
      var $glare = $card.find(".tilt-glare");
      if (!$glare.length) {
        $glare = $('<div class="tilt-glare" aria-hidden="true"></div>').appendTo($card);
      }

      $card.on("mousemove", function (e) {
        var rect = this.getBoundingClientRect();
        var px = (e.clientX - rect.left) / rect.width;
        var py = (e.clientY - rect.top) / rect.height;
        var rx = (0.5 - py) * 14;
        var ry = (px - 0.5) * 16;
        $card.css(
          "transform",
          "perspective(900px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg) translateY(-4px)"
        );
        $glare.css({
          opacity: 1,
          background:
            "radial-gradient(circle at " + (px * 100).toFixed(1) + "% " + (py * 100).toFixed(1) + "%, rgba(255,255,255,0.28), transparent 58%)"
        });
      });

      $card.on("mouseleave", function () {
        $card.css("transform", "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)");
        $glare.css("opacity", 0);
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Cursor-Tracking Spotlight Glow on Cards
     ------------------------------------------------------------------------ */
  function initCardSpotlight() {
    $(document).on("mousemove", ".card-hover", function (e) {
      var rect = this.getBoundingClientRect();
      this.style.setProperty("--mx", e.clientX - rect.left + "px");
      this.style.setProperty("--my", e.clientY - rect.top + "px");
    });
  }

  /* ------------------------------------------------------------------------
     6. Role Typewriter Animation (Hero Page)
     ------------------------------------------------------------------------ */
  function initTypewriter() {
    var $el = $("#hero-typewriter");
    if (!$el.length || prefersReducedMotion) return;

    var phrases = [
      "Aspiring Software Engineer",
      "B.Tech (5th Sem) · Sir MVIT",
      "Full-Stack Web Developer",
      "DSA & Problem-Solving Enthusiast"
    ];
    var pIdx = 0;
    var cIdx = 0;
    var deleting = false;

    function tick() {
      var phrase = phrases[pIdx];
      if (!deleting) {
        cIdx++;
        $el.text(phrase.slice(0, cIdx));
        if (cIdx === phrase.length) {
          deleting = true;
          return setTimeout(tick, 1700);
        }
        return setTimeout(tick, 58);
      } else {
        cIdx--;
        $el.text(phrase.slice(0, cIdx));
        if (cIdx === 0) {
          deleting = false;
          pIdx = (pIdx + 1) % phrases.length;
          return setTimeout(tick, 320);
        }
        return setTimeout(tick, 30);
      }
    }

    $el.text("");
    setTimeout(tick, 300);
  }

  /* ------------------------------------------------------------------------
     7. Animated Number Counters for Stats
     ------------------------------------------------------------------------ */
  function initStatCounters() {
    var $nums = $(".stat-value").filter(function () {
      return /^\d+$/.test($(this).text().trim());
    });
    if (!$nums.length || prefersReducedMotion) return;

    function runCounter(el) {
      var target = parseInt($(el).text().trim(), 10);
      if (isNaN(target) || target <= 0) return;
      var current = 0;
      var step = Math.max(1, Math.ceil(target / 18));
      var timer = setInterval(function () {
        current += step;
        if (current >= target) {
          $(el).text(target);
          clearInterval(timer);
        } else {
          $(el).text(current);
        }
      }, 42);
    }

    if ("IntersectionObserver" in window) {
      var obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              runCounter(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.3 }
      );
      $nums.each(function () {
        obs.observe(this);
      });
    }
  }

  $(function () {
    initScrollProgress();
    initHeroCanvas();
    initSplineEmbed();
    initTiltCards();
    initCardSpotlight();
    initTypewriter();
    setTimeout(initStatCounters, 180);
  });
})(window, window.jQuery);
