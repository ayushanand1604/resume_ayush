/* ==========================================================================
   Shared Site Interactivity & Dynamic Resume / Bio-Data Renderer (jQuery)
   ========================================================================== */

(function (window, $) {
  "use strict";

  var Store = window.ResumeStore;
  var esc = Store.escapeHtml;

  // SVG icon library for crisp inline graphics
  var ICONS = {
    mail: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    phone: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    map: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    github: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
    linkedin: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>',
    leetcode: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    globe: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
    sun: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    desktop: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>',
    mobile: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>'
  };

  function detectOSAndDevice() {
    var ua = (navigator.userAgent || "").toLowerCase();
    var platform = (navigator.platform || "").toLowerCase();
    var touchPoints = navigator.maxTouchPoints || 0;

    var isIPadOS = platform === "macintel" && touchPoints > 1;
    var isIOS = /iphone|ipad|ipod/.test(ua) || isIPadOS;
    var isAndroid = /android/.test(ua);
    var isMobileUA = isIOS || isAndroid || /webos|blackberry|iemobile|opera mini|mobile/.test(ua);

    if (isIOS) {
      return { os: "ios", label: "iOS", autoDevice: "mobile" };
    }
    if (isAndroid || isMobileUA) {
      return { os: isAndroid ? "android" : "mobile", label: isAndroid ? "Android" : "Mobile", autoDevice: "mobile" };
    }
    if (/win/.test(platform) || /windows/.test(ua)) {
      return { os: "windows", label: "Windows", autoDevice: "desktop" };
    }
    if (/mac/.test(platform) || /macintosh|mac os x/.test(ua)) {
      return { os: "mac", label: "Mac", autoDevice: "desktop" };
    }
    var narrow = (window.innerWidth || document.documentElement.clientWidth || 1200) <= 768;
    return { os: "pc", label: "PC", autoDevice: narrow ? "mobile" : "desktop" };
  }

  function applyViewMode(prefs) {
    var p = prefs || Store.loadPrefs();
    var mode = p.viewMode || "auto";
    var detected = detectOSAndDevice();
    var effectiveDevice = mode === "desktop" || mode === "mobile" ? mode : detected.autoDevice;

    $("html")
      .attr("data-os", detected.os)
      .attr("data-device", effectiveDevice)
      .attr("data-view-mode", mode);

    // Adjust viewport meta when Desktop mode is forced on mobile/iOS, or restore responsive fit
    var viewportMeta = document.querySelector('meta[name="viewport"]');
    if (viewportMeta) {
      if (effectiveDevice === "desktop" && detected.autoDevice === "mobile") {
        viewportMeta.setAttribute("content", "width=1180, viewport-fit=cover");
      } else {
        viewportMeta.setAttribute("content", "width=device-width, initial-scale=1.0, viewport-fit=cover");
      }
    }

    var $viewBtn = $("#view-mode-toggle");
    if ($viewBtn.length) {
      var icon = effectiveDevice === "mobile" ? ICONS.mobile : ICONS.desktop;
      var text =
        mode === "auto"
          ? "Auto · " + (effectiveDevice === "mobile" ? "Mobile" : "Desktop")
          : effectiveDevice === "mobile"
            ? "Mobile"
            : "Desktop";
      var titleText =
        "Detected OS: " +
        detected.label +
        " | Active layout: " +
        (effectiveDevice === "mobile" ? "Mobile / iOS fit" : "Desktop size") +
        " (click to switch Auto / Desktop / Mobile)";
      $viewBtn
        .html(icon + '<span class="view-mode-label">' + text + "</span>")
        .attr("title", titleText)
        .attr("aria-label", titleText);
    }
  }

  function showToast(message, type) {
    var $toast = $("#app-toast");
    if (!$toast.length) {
      $toast = $('<div id="app-toast" class="toast" role="status" aria-live="polite"></div>').appendTo("body");
    }
    $toast
      .removeClass("toast-success toast-error show")
      .addClass(type === "error" ? "toast-error" : "toast-success")
      .text(message);
    // Force reflow to restart animation
    void $toast[0].offsetWidth;
    $toast.addClass("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(function () {
      $toast.removeClass("show");
    }, 3200);
  }

  function applyPrefs(prefs) {
    var p = prefs || Store.loadPrefs();
    $("html").attr("data-theme", p.theme).attr("data-accent", p.accent);
    applyViewMode(p);
    $(".accent-swatch").removeClass("active");
    $('.accent-swatch[data-accent="' + p.accent + '"]').addClass("active");
    var $themeBtn = $("#theme-toggle");
    if ($themeBtn.length) {
      $themeBtn.html(p.theme === "dark" ? ICONS.sun : ICONS.moon);
      $themeBtn.attr("aria-label", p.theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }
    var $resumePaper = $("#resume-paper");
    if ($resumePaper.length) {
      $resumePaper
        .removeClass("template-modern template-classic template-sidebar template-aurora")
        .addClass("template-" + (p.template || "aurora"));
      var $tplSel = $("#template-select");
      if ($tplSel.length) $tplSel.val(p.template || "aurora");
    }
  }

  function buildResumeHtml(data, template) {
    var p = data.profile || {};
    var photo = data.photo || "assets/profile.jpg";
    var tplClass = "template-" + (template || "modern");

    var contacts = [];
    if (p.email) {
      contacts.push('<a class="contact-item" href="mailto:' + esc(p.email) + '">' + ICONS.mail + '<span>' + esc(p.email) + "</span></a>");
    }
    if (p.phone) {
      contacts.push('<a class="contact-item" href="tel:' + esc(p.phone.replace(/\s+/g, "")) + '">' + ICONS.phone + '<span>' + esc(p.phone) + "</span></a>");
    }
    if (p.location) {
      contacts.push('<span class="contact-item">' + ICONS.map + '<span>' + esc(p.location) + "</span></span>");
    }
    if (p.github) {
      contacts.push('<a class="contact-item" href="' + esc(Store.safeUrl(p.github)) + '">' + ICONS.github + '<span>' + esc(Store.shortUrl(p.github)) + "</span></a>");
    }
    if (p.linkedin) {
      contacts.push('<a class="contact-item" href="' + esc(Store.safeUrl(p.linkedin)) + '">' + ICONS.linkedin + '<span>' + esc(Store.shortUrl(p.linkedin)) + "</span></a>");
    }
    if (p.leetcode) {
      contacts.push('<a class="contact-item" href="' + esc(Store.safeUrl(p.leetcode)) + '">' + ICONS.leetcode + '<span>' + esc(Store.shortUrl(p.leetcode)) + "</span></a>");
    }
    if (p.portfolio) {
      contacts.push('<a class="contact-item" href="' + esc(Store.safeUrl(p.portfolio)) + '" target="_blank" rel="noopener">' + ICONS.globe + '<span>' + esc(Store.shortUrl(p.portfolio)) + "</span></a>");
    }

    var expHtml = (data.experience || [])
      .map(function (item) {
        var bullets = (item.bullets || [])
          .filter(Boolean)
          .map(function (b) {
            return "<li>" + esc(b) + "</li>";
          })
          .join("");
        return (
          '<article class="timeline-item">' +
          '<div class="timeline-head">' +
          '<h4 class="timeline-title">' + esc(item.role) + "</h4>" +
          '<time class="timeline-date">' + esc(item.period) + "</time>" +
          "</div>" +
          '<div class="timeline-org">' + esc(item.organization) + (item.location ? " · " + esc(item.location) : "") + "</div>" +
          (bullets ? '<ul class="timeline-list">' + bullets + "</ul>" : "") +
          "</article>"
        );
      })
      .join("");

    var eduHtml = (data.education || [])
      .map(function (item) {
        return (
          '<article class="timeline-item">' +
          '<div class="timeline-head">' +
          '<h4 class="timeline-title">' + esc(item.degree) + "</h4>" +
          '<time class="timeline-date">' + esc(item.period) + "</time>" +
          "</div>" +
          '<div class="timeline-org">' + esc(item.institution) + (item.score ? " · " + esc(item.score) : "") + "</div>" +
          (item.details ? '<p class="timeline-desc">' + esc(item.details) + "</p>" : "") +
          "</article>"
        );
      })
      .join("");

    var projectsHtml = (data.projects || [])
      .map(function (proj) {
        return (
          '<article class="project-item">' +
          '<div class="project-item-head">' +
          "<h4>" + esc(proj.title) + "</h4>" +
          (proj.stack ? '<span class="project-stack">' + esc(proj.stack) + "</span>" : "") +
          "</div>" +
          (proj.description ? "<p>" + esc(proj.description) + "</p>" : "") +
          (proj.link
            ? '<a class="project-link no-print" href="' + esc(Store.safeUrl(proj.link)) + '" target="_blank" rel="noopener">View Repository / Demo →</a>'
            : "") +
          "</article>"
        );
      })
      .join("");

    var skillsHtml = (data.skills || [])
      .map(function (sk) {
        var lvl = Math.max(5, Math.min(100, parseInt(sk.level, 10) || 0));
        return (
          '<div class="skill-row">' +
          '<div class="skill-row-head"><span>' + esc(sk.name) + "</span><span>" + lvl + "%</span></div>" +
          '<div class="skill-track"><div class="skill-fill" data-level="' + lvl + '"></div></div>' +
          "</div>"
        );
      })
      .join("");

    var toolsHtml = (data.tools || [])
      .filter(Boolean)
      .map(function (t) {
        return '<span class="tag">' + esc(t) + "</span>";
      })
      .join("");

    var certsHtml = (data.certifications || [])
      .filter(Boolean)
      .map(function (c) {
        return "<li>" + esc(c) + "</li>";
      })
      .join("");

    var achHtml = (data.achievements || [])
      .filter(Boolean)
      .map(function (a) {
        return "<li>" + esc(a) + "</li>";
      })
      .join("");

    return (
      '<article id="resume-paper" class="document-paper resume-paper ' + tplClass + '">' +
      '<header class="resume-header">' +
      '<img class="resume-photo" src="' + esc(photo) + '" alt="Portrait of ' + esc(p.fullName) + '" />' +
      "<div>" +
      '<h2 class="resume-name">' + esc(p.fullName) + "</h2>" +
      '<p class="resume-headline">' + esc(p.headline) + "</p>" +
      '<div class="contact-strip">' + contacts.join("") + "</div>" +
      "</div>" +
      "</header>" +
      '<div class="resume-body">' +
      '<div class="resume-main">' +
      (p.summary
        ? '<section class="resume-section"><h3 class="resume-section-title">Professional Summary</h3><p class="resume-summary-text">' + esc(p.summary) + "</p></section>"
        : "") +
      (eduHtml
        ? '<section class="resume-section"><h3 class="resume-section-title">Education</h3><div class="timeline">' + eduHtml + "</div></section>"
        : "") +
      (expHtml
        ? '<section class="resume-section"><h3 class="resume-section-title">Experience</h3><div class="timeline">' + expHtml + "</div></section>"
        : "") +
      (projectsHtml
        ? '<section class="resume-section"><h3 class="resume-section-title">Projects</h3><div class="project-grid">' + projectsHtml + "</div></section>"
        : "") +
      "</div>" +
      '<aside class="resume-side">' +
      (skillsHtml
        ? '<section class="resume-section"><h3 class="resume-section-title">Technical Skills</h3><div class="skills-list">' + skillsHtml + "</div></section>"
        : "") +
      (toolsHtml
        ? '<section class="resume-section"><h3 class="resume-section-title">Tools & Platforms</h3><div class="tag-list">' + toolsHtml + "</div></section>"
        : "") +
      (certsHtml
        ? '<section class="resume-section"><h3 class="resume-section-title">Certifications</h3><ul class="side-list">' + certsHtml + "</ul></section>"
        : "") +
      (achHtml
        ? '<section class="resume-section"><h3 class="resume-section-title">Achievements</h3><ul class="side-list">' + achHtml + "</ul></section>"
        : "") +
      (data.biodata && data.biodata.languages
        ? '<section class="resume-section"><h3 class="resume-section-title">Languages</h3><p class="timeline-desc">' + esc(data.biodata.languages) + "</p></section>"
        : "") +
      "</aside>" +
      "</div>" +
      "</article>"
    );
  }

  function buildBiodataHtml(data) {
    var p = data.profile || {};
    var b = data.biodata || {};
    var photo = data.photo || "assets/profile.jpg";

    var eduRows = (data.education || [])
      .map(function (item) {
        return (
          "<tr>" +
          "<td><strong>" + esc(item.degree) + "</strong></td>" +
          "<td>" + esc(item.institution) + "</td>" +
          "<td>" + esc(item.period) + "</td>" +
          "<td>" + esc(item.score || "—") + "</td>" +
          "</tr>"
        );
      })
      .join("");

    return (
      '<article class="document-paper biodata-paper">' +
      '<div class="biodata-top">' +
      '<div class="biodata-title-block">' +
      "<h2>Bio-Data</h2>" +
      "<p>" + esc(p.fullName) + " · " + esc(p.headline) + "</p>" +
      "</div>" +
      '<img class="biodata-photo" src="' + esc(photo) + '" alt="Passport portrait of ' + esc(p.fullName) + '" />' +
      "</div>" +
      '<section class="biodata-group">' +
      '<h3 class="biodata-group-title">1. Personal Information</h3>' +
      '<div class="table-scroll"><table class="biodata-table"><tbody>' +
      "<tr><th>Full Name</th><td>" + esc(p.fullName) + "</td></tr>" +
      "<tr><th>Date of Birth</th><td>" + esc(b.dob) + "</td></tr>" +
      "<tr><th>Gender</th><td>" + esc(b.gender) + "</td></tr>" +
      "<tr><th>Nationality</th><td>" + esc(b.nationality) + "</td></tr>" +
      "<tr><th>Marital Status</th><td>" + esc(b.maritalStatus) + "</td></tr>" +
      "<tr><th>Languages Known</th><td>" + esc(b.languages) + "</td></tr>" +
      "<tr><th>Blood Group</th><td>" + esc(b.bloodGroup) + "</td></tr>" +
      (b.religion ? "<tr><th>Religion</th><td>" + esc(b.religion) + "</td></tr>" : "") +
      "<tr><th>Hobbies & Interests</th><td>" + esc(b.hobbies) + "</td></tr>" +
      "</tbody></table></div>" +
      "</section>" +
      '<section class="biodata-group">' +
      '<h3 class="biodata-group-title">2. Family Background</h3>' +
      '<div class="table-scroll"><table class="biodata-table"><tbody>' +
      "<tr><th>Father's Name</th><td>" + esc(b.fatherName) + "</td></tr>" +
      "<tr><th>Mother's Name</th><td>" + esc(b.motherName) + "</td></tr>" +
      "</tbody></table></div>" +
      "</section>" +
      '<section class="biodata-group">' +
      '<h3 class="biodata-group-title">3. Educational Qualifications</h3>' +
      '<div class="table-scroll"><table class="biodata-table edu-table">' +
      "<thead><tr><th>Qualification</th><th>Institution / Board</th><th>Year</th><th>Score / CGPA</th></tr></thead>" +
      "<tbody>" + eduRows + "</tbody>" +
      "</table></div>" +
      "</section>" +
      '<section class="biodata-group">' +
      '<h3 class="biodata-group-title">4. Contact & Address Details</h3>' +
      '<div class="table-scroll"><table class="biodata-table"><tbody>' +
      "<tr><th>Email Address</th><td>" + esc(p.email) + "</td></tr>" +
      "<tr><th>Mobile Number</th><td>" + esc(p.phone) + "</td></tr>" +
      "<tr><th>Current Address</th><td>" + esc(b.currentAddress) + "</td></tr>" +
      "<tr><th>Permanent Address</th><td>" + esc(b.permanentAddress) + "</td></tr>" +
      (p.github ? '<tr><th>GitHub</th><td><a href="' + esc(Store.safeUrl(p.github)) + '">' + esc(p.github) + "</a></td></tr>" : "") +
      (p.linkedin ? '<tr><th>LinkedIn</th><td><a href="' + esc(Store.safeUrl(p.linkedin)) + '">' + esc(p.linkedin) + "</a></td></tr>" : "") +
      (p.leetcode ? '<tr><th>LeetCode</th><td><a href="' + esc(Store.safeUrl(p.leetcode)) + '">' + esc(p.leetcode) + "</a></td></tr>" : "") +
      "</tbody></table></div>" +
      "</section>" +
      '<section class="declaration-box">' +
      '<h3 class="resume-section-title" style="margin-bottom:10px;">Declaration</h3>' +
      "<p>" + esc(b.declaration) + "</p>" +
      '<div class="signature-row">' +
      '<div class="signature-meta">' +
      "<div><strong>Date:</strong> " + esc(b.date) + "</div>" +
      "<div><strong>Place:</strong> " + esc(b.place) + "</div>" +
      "</div>" +
      '<div class="signature-line">' +
      '<div class="signature-script">' + esc(p.fullName) + "</div>" +
      '<small style="color:var(--text-muted);">Signature</small>' +
      "</div>" +
      "</div>" +
      "</section>" +
      "</article>"
    );
  }

  function animateSkillBars($scope) {
    var $ctx = $scope && $scope.length ? $scope : $(document);
    $ctx.find(".skill-fill").each(function () {
      var $bar = $(this);
      var level = $bar.data("level") || 0;
      setTimeout(function () {
        $bar.css("width", level + "%");
      }, 60);
    });
  }

  function hydrateBrand(data) {
    var name = (data.profile && data.profile.fullName) || "AYUSH ANAND";
    var initial = name.trim().charAt(0).toUpperCase() || "A";
    $(".js-brand-name").text(name);
    $(".js-brand-initial").text(initial);
    $(".js-year").text(new Date().getFullYear());
    if (data.isDemo) {
      $(".demo-banner").show();
    } else {
      $(".demo-banner").hide();
    }
  }

  function hydrateHome(data) {
    var p = data.profile || {};
    $(".js-hero-name").text(p.fullName);
    if (!$("#hero-typewriter").length) {
      $(".js-hero-role").text(p.headline);
    }
    $(".js-hero-summary").text(p.summary);
    $(".js-hero-location").text(p.location);
    $(".js-hero-email").text(p.email).attr("href", "mailto:" + p.email);
    $(".js-hero-availability").text(p.availability || "Open to Opportunities");
    $(".js-hero-photo").attr("src", data.photo || "assets/profile.jpg").attr("alt", "Portrait of " + p.fullName);
    $(".js-stat-projects").text((data.projects || []).length);
    $(".js-stat-skills").text((data.skills || []).length);
    $(".js-stat-certs").text((data.certifications || []).length);
    $(".js-stat-edu").text(p.yearsLabel || "B.E.");

    var $skillsPreview = $("#home-skills-preview");
    if ($skillsPreview.length) {
      var html = (data.skills || [])
        .slice(0, 6)
        .map(function (sk) {
          var lvl = Math.max(5, Math.min(100, parseInt(sk.level, 10) || 0));
          return (
            '<div class="skill-row">' +
            '<div class="skill-row-head"><span>' + esc(sk.name) + "</span><span>" + lvl + "%</span></div>" +
            '<div class="skill-track"><div class="skill-fill" data-level="' + lvl + '"></div></div>' +
            "</div>"
          );
        })
        .join("");
      $skillsPreview.html(html);
      animateSkillBars($skillsPreview);
    }

    var $projectsPreview = $("#home-projects-preview");
    if ($projectsPreview.length) {
      var pHtml = (data.projects || [])
        .slice(0, 3)
        .map(function (proj) {
          return (
            '<article class="card card-hover reveal is-visible">' +
            '<span class="badge">' + esc(proj.stack || "Project") + "</span>" +
            '<h3 style="margin-top:14px;">' + esc(proj.title) + "</h3>" +
            "<p>" + esc(proj.description) + "</p>" +
            (proj.link
              ? '<a class="card-link" href="' + esc(Store.safeUrl(proj.link)) + '" target="_blank" rel="noopener">View Project →</a>'
              : "") +
            "</article>"
          );
        })
        .join("");
      $projectsPreview.html(pHtml);
    }
  }

  function hydrateContact(data) {
    var p = data.profile || {};
    var b = data.biodata || {};
    $(".js-contact-email").text(p.email).attr("href", "mailto:" + p.email);
    $(".js-contact-phone").text(p.phone).attr("href", "tel:" + (p.phone || "").replace(/\s+/g, ""));
    $(".js-contact-location").text(b.currentAddress || p.location);
    $(".js-contact-github").text(Store.shortUrl(p.github) || "GitHub Profile").attr("href", Store.safeUrl(p.github));
    $(".js-contact-linkedin").text(Store.shortUrl(p.linkedin) || "LinkedIn Profile").attr("href", Store.safeUrl(p.linkedin));
    $(".js-contact-leetcode").text(Store.shortUrl(p.leetcode) || "LeetCode Profile").attr("href", Store.safeUrl(p.leetcode));
  }

  function downloadVCard(data) {
    var p = data.profile || {};
    var vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "FN:" + (p.fullName || "AYUSH ANAND"),
      "TITLE:" + (p.headline || ""),
      "EMAIL:" + (p.email || ""),
      "TEL:" + (p.phone || ""),
      "ADR:;;" + (p.location || ""),
      "URL:" + (p.portfolio || p.github || ""),
      "END:VCARD"
    ].join("\r\n");

    var blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = ((p.fullName || "contact").toLowerCase().replace(/[^a-z0-9]+/g, "-") || "contact") + ".vcf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("Contact card (.vcf) downloaded!", "success");
  }

  function initScrollReveal() {
    var $items = $(".reveal");
    if (!$items.length) return;
    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              $(entry.target).addClass("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      $items.each(function () {
        observer.observe(this);
      });
    } else {
      $items.addClass("is-visible");
    }
  }

  function initContactForm() {
    var $form = $("#contact-form");
    if (!$form.length) return;

    var $msg = $("#c-message");
    $msg.on("input", function () {
      var len = $(this).val().length;
      $("#msg-count").text(len + " / 600");
    });

    $form.on("submit", function (e) {
      e.preventDefault();
      var valid = true;

      var name = $("#c-name").val().trim();
      var email = $("#c-email").val().trim();
      var subject = $("#c-subject").val().trim();
      var message = $msg.val().trim();

      $(".field").removeClass("has-error");

      if (name.length < 2) {
        $("#c-name").closest(".field").addClass("has-error");
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        $("#c-email").closest(".field").addClass("has-error");
        valid = false;
      }
      if (subject.length < 3) {
        $("#c-subject").closest(".field").addClass("has-error");
        valid = false;
      }
      if (message.length < 10) {
        $msg.closest(".field").addClass("has-error");
        valid = false;
      }

      if (!valid) {
        showToast("Please fix the highlighted fields.", "error");
        return;
      }

      var recipient = "ayushanand1604@gmail.com";
      var $btn = $form.find('button[type="submit"]');
      $btn.prop("disabled", true).text("Sending...");

      setTimeout(function () {
        $btn.prop("disabled", false).text("Send Message");
        $("#contact-success").slideDown(220);
        var mailto =
          "mailto:" +
          encodeURIComponent(recipient) +
          "?subject=" +
          encodeURIComponent(subject + " — from " + name) +
          "&body=" +
          encodeURIComponent(message + "\n\nReply to: " + email);
        $("#mailto-fallback").attr("href", mailto).show();
        window.location.href = mailto;
        $form[0].reset();
        $("#msg-count").text("0 / 600");
        showToast("Opening your email app to send to " + recipient, "success");
      }, 450);
    });
  }

  // Expose helper API for builder.js
  window.ResumeUI = {
    buildResumeHtml: buildResumeHtml,
    buildBiodataHtml: buildBiodataHtml,
    animateSkillBars: animateSkillBars,
    showToast: showToast,
    applyPrefs: applyPrefs,
    hydrateBrand: hydrateBrand
  };

  $(function () {
    var prefs = Store.loadPrefs();
    var data = Store.loadData();
    var page = $("body").data("page");

    applyPrefs(prefs);
    hydrateBrand(data);

    // Highlight active nav link
    var file = window.location.pathname.split("/").pop() || "index.html";
    $(".nav-links a").each(function () {
      var href = $(this).attr("href");
      if (href === file || (file === "" && href === "index.html")) {
        $(this).addClass("active");
      }
    });

    // Mobile nav toggle
    $("#menu-toggle").on("click", function () {
      var $nav = $("#nav-links");
      var isOpen = $nav.toggleClass("open").hasClass("open");
      $(this).attr("aria-expanded", String(isOpen));
    });

    // Close mobile menu on link click
    $(".nav-links a").on("click", function () {
      $("#nav-links").removeClass("open");
      $("#menu-toggle").attr("aria-expanded", "false");
    });

    // Dark/Light mode toggle
    $("#theme-toggle").on("click", function () {
      var current = Store.loadPrefs();
      current.theme = current.theme === "dark" ? "light" : "dark";
      Store.savePrefs(current);
      applyPrefs(current);
    });

    // Device / View Mode toggle (Auto -> Desktop -> Mobile)
    $("#view-mode-toggle").on("click", function () {
      var current = Store.loadPrefs();
      var order = ["auto", "desktop", "mobile"];
      var idx = order.indexOf(current.viewMode || "auto");
      var next = order[(idx + 1) % order.length];
      current.viewMode = next;
      Store.savePrefs(current);
      applyPrefs(current);
      var detected = detectOSAndDevice();
      var msg =
        next === "auto"
          ? "Auto mode (" + detected.label + " → " + (detected.autoDevice === "mobile" ? "Mobile fit" : "Desktop size") + ")"
          : next === "desktop"
            ? "Desktop view enabled (Windows / Mac size)"
            : "Mobile view enabled (iOS / Phone fit)";
      showToast(msg, "success");
    });

    // Accent swatches
    $(document).on("click", ".accent-swatch", function () {
      var accent = $(this).data("accent");
      var current = Store.loadPrefs();
      current.accent = accent;
      Store.savePrefs(current);
      applyPrefs(current);
      showToast("Accent theme updated: " + accent, "success");
    });

    // Template switcher on resume.html
    $("#template-select").on("change", function () {
      var tpl = $(this).val();
      var current = Store.loadPrefs();
      current.template = tpl;
      Store.savePrefs(current);
      applyPrefs(current);
      showToast("Template switched to " + tpl, "success");
    });

    // Print / Save PDF buttons
    $(document).on("click", ".js-print-btn", function () {
      window.print();
    });

    // Download vCard
    $(document).on("click", ".js-download-vcard", function () {
      downloadVCard(Store.loadData());
    });

    // Scroll to top button
    var $scrollBtn = $("#scroll-top-btn");
    $(window).on("scroll", function () {
      if ($(window).scrollTop() > 320) {
        $scrollBtn.addClass("show");
      } else {
        $scrollBtn.removeClass("show");
      }
    });
    $scrollBtn.on("click", function () {
      $("html, body").animate({ scrollTop: 0 }, 380);
    });

    // Page-specific hydration
    if (page === "home") {
      hydrateHome(data);
    } else if (page === "resume") {
      var $mount = $("#resume-mount");
      $mount.html(buildResumeHtml(data, prefs.template));
      animateSkillBars($mount);
    } else if (page === "biodata") {
      $("#biodata-mount").html(buildBiodataHtml(data));
    } else if (page === "contact") {
      hydrateContact(data);
      initContactForm();
    }

    initScrollReveal();
  });
})(window, window.jQuery);
