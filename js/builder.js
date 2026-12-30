/* ==========================================================================
   Interactive Resume & Bio-Data Builder Logic (jQuery + LocalStorage)
   ========================================================================== */

(function (window, $) {
  "use strict";

  var Store = window.ResumeStore;
  var UI = window.ResumeUI;
  var state = Store.loadData();
  var previewMode = "resume";
  var saveTimer = null;

  function esc(val) {
    return Store.escapeHtml(val == null ? "" : val);
  }

  function scheduleSave() {
    clearTimeout(saveTimer);
    state.isDemo = false;
    $("#autosave-status").text("Saving…");
    saveTimer = setTimeout(function () {
      var ok = Store.saveData(state);
      UI.hydrateBrand(state);
      $("#autosave-status").text(ok ? "Saved to browser ✓" : "Storage full");
    }, 260);
    renderPreview();
  }

  function renderPreview() {
    var prefs = Store.loadPrefs();
    var $mount = $("#builder-preview");
    if (previewMode === "resume") {
      $mount.html(UI.buildResumeHtml(state, prefs.template));
      UI.animateSkillBars($mount);
    } else {
      $mount.html(UI.buildBiodataHtml(state));
    }
  }

  function fillSimpleFields() {
    var p = state.profile || {};
    var b = state.biodata || {};
    $("#b-photo-preview").attr("src", state.photo || "assets/profile.jpg");

    $("[data-profile]").each(function () {
      var key = $(this).data("profile");
      $(this).val(p[key] || "");
    });
    $("[data-biodata]").each(function () {
      var key = $(this).data("biodata");
      $(this).val(b[key] || "");
    });

    $("#b-tools").val((state.tools || []).join(", "));
    $("#b-certs").val((state.certifications || []).join("\n"));
    $("#b-achievements").val((state.achievements || []).join("\n"));
    $("#b-spline-url").val(state.splineUrl || "");
  }

  function renderEducationList() {
    var html = (state.education || [])
      .map(function (item, idx) {
        return (
          '<div class="repeater-item" data-index="' + idx + '">' +
          '<div class="repeater-item-head"><span>Education #' + (idx + 1) + '</span>' +
          '<button type="button" class="btn btn-danger btn-sm js-del-edu">Remove</button></div>' +
          '<div class="field"><label>Degree / Class</label><input type="text" data-field="degree" value="' + esc(item.degree) + '"></div>' +
          '<div class="field"><label>Institution / School</label><input type="text" data-field="institution" value="' + esc(item.institution) + '"></div>' +
          '<div class="form-row-2">' +
          '<div class="field"><label>Period</label><input type="text" data-field="period" value="' + esc(item.period) + '"></div>' +
          '<div class="field"><label>Score / CGPA</label><input type="text" data-field="score" value="' + esc(item.score) + '"></div>' +
          "</div>" +
          '<div class="field"><label>Details</label><textarea rows="2" data-field="details">' + esc(item.details) + "</textarea></div>" +
          "</div>"
        );
      })
      .join("");
    $("#edu-list").html(html);
  }

  function renderExperienceList() {
    var html = (state.experience || [])
      .map(function (item, idx) {
        return (
          '<div class="repeater-item" data-index="' + idx + '">' +
          '<div class="repeater-item-head"><span>Experience #' + (idx + 1) + '</span>' +
          '<button type="button" class="btn btn-danger btn-sm js-del-exp">Remove</button></div>' +
          '<div class="field"><label>Role / Title</label><input type="text" data-field="role" value="' + esc(item.role) + '"></div>' +
          '<div class="field"><label>Organization</label><input type="text" data-field="organization" value="' + esc(item.organization) + '"></div>' +
          '<div class="form-row-2">' +
          '<div class="field"><label>Period</label><input type="text" data-field="period" value="' + esc(item.period) + '"></div>' +
          '<div class="field"><label>Location</label><input type="text" data-field="location" value="' + esc(item.location) + '"></div>' +
          "</div>" +
          '<div class="field"><label>Highlights (one per line)</label><textarea rows="3" data-field="bullets">' + esc((item.bullets || []).join("\n")) + "</textarea></div>" +
          "</div>"
        );
      })
      .join("");
    $("#exp-list").html(html);
  }

  function renderProjectsList() {
    var html = (state.projects || [])
      .map(function (item, idx) {
        return (
          '<div class="repeater-item" data-index="' + idx + '">' +
          '<div class="repeater-item-head"><span>Project #' + (idx + 1) + '</span>' +
          '<button type="button" class="btn btn-danger btn-sm js-del-proj">Remove</button></div>' +
          '<div class="field"><label>Project Title</label><input type="text" data-field="title" value="' + esc(item.title) + '"></div>' +
          '<div class="field"><label>Tech Stack</label><input type="text" data-field="stack" value="' + esc(item.stack) + '"></div>' +
          '<div class="field"><label>Description</label><textarea rows="2" data-field="description">' + esc(item.description) + "</textarea></div>" +
          '<div class="field"><label>Link (GitHub / Live)</label><input type="url" data-field="link" value="' + esc(item.link) + '"></div>' +
          "</div>"
        );
      })
      .join("");
    $("#proj-list").html(html);
  }

  function renderSkillsList() {
    var html = (state.skills || [])
      .map(function (item, idx) {
        var lvl = Math.max(5, Math.min(100, parseInt(item.level, 10) || 70));
        return (
          '<div class="repeater-item" data-index="' + idx + '">' +
          '<div class="repeater-item-head"><span>Skill #' + (idx + 1) + '</span>' +
          '<button type="button" class="btn btn-danger btn-sm js-del-skill">Remove</button></div>' +
          '<div class="field"><label>Skill Name</label><input type="text" data-field="name" value="' + esc(item.name) + '"></div>' +
          '<div class="field"><label>Proficiency: <strong class="js-lvl-val">' + lvl + '%</strong></label>' +
          '<input type="range" min="10" max="100" step="2" data-field="level" value="' + lvl + '"></div>' +
          "</div>"
        );
      })
      .join("");
    $("#skills-list").html(html);
  }

  function renderAllEditorLists() {
    fillSimpleFields();
    renderEducationList();
    renderExperienceList();
    renderProjectsList();
    renderSkillsList();
    renderPreview();
  }

  function bindEvents() {
    // Tabs
    $(".builder-tab").on("click", function () {
      var target = $(this).data("tab");
      $(".builder-tab").removeClass("active");
      $(this).addClass("active");
      $(".tab-pane").removeClass("active");
      $("#tab-" + target).addClass("active");
    });

    // Preview switcher
    $(".js-preview-mode").on("click", function () {
      previewMode = $(this).data("mode");
      $(".js-preview-mode").removeClass("active");
      $(this).addClass("active");
      renderPreview();
    });

    // Profile & biodata inputs
    $(document).on("input", "[data-profile]", function () {
      state.profile[$(this).data("profile")] = $(this).val();
      scheduleSave();
    });

    $(document).on("input", "[data-biodata]", function () {
      state.biodata[$(this).data("biodata")] = $(this).val();
      scheduleSave();
    });

    $("#b-tools").on("input", function () {
      state.tools = $(this)
        .val()
        .split(",")
        .map(function (s) { return s.trim(); })
        .filter(Boolean);
      scheduleSave();
    });

    $("#b-certs").on("input", function () {
      state.certifications = $(this)
        .val()
        .split("\n")
        .map(function (s) { return s.trim(); })
        .filter(Boolean);
      scheduleSave();
    });

    $("#b-achievements").on("input", function () {
      state.achievements = $(this)
        .val()
        .split("\n")
        .map(function (s) { return s.trim(); })
        .filter(Boolean);
      scheduleSave();
    });

    $("#b-spline-url").on("input", function () {
      state.splineUrl = $(this).val().trim();
      scheduleSave();
    });

    // Photo upload
    $("#b-photo-input").on("change", function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      if (file.size > 2 * 1024 * 1024) {
        UI.showToast("Please choose an image smaller than 2 MB.", "error");
        return;
      }
      var reader = new FileReader();
      reader.onload = function (ev) {
        state.photo = ev.target.result;
        $("#b-photo-preview").attr("src", state.photo);
        scheduleSave();
        UI.showToast("Profile photo updated!", "success");
      };
      reader.readAsDataURL(file);
    });

    $("#b-photo-reset").on("click", function () {
      state.photo = "assets/profile.jpg";
      $("#b-photo-preview").attr("src", state.photo);
      scheduleSave();
      UI.showToast("Default photo restored.", "success");
    });

    // Education repeater
    $("#add-edu-btn").on("click", function () {
      state.education.push({ degree: "New Qualification", institution: "Institution Name", period: "2024 – 2026", score: "", details: "" });
      renderEducationList();
      scheduleSave();
    });
    $("#edu-list").on("click", ".js-del-edu", function () {
      var idx = $(this).closest(".repeater-item").data("index");
      state.education.splice(idx, 1);
      renderEducationList();
      scheduleSave();
    });
    $("#edu-list").on("input", "[data-field]", function () {
      var idx = $(this).closest(".repeater-item").data("index");
      state.education[idx][$(this).data("field")] = $(this).val();
      scheduleSave();
    });

    // Experience repeater
    $("#add-exp-btn").on("click", function () {
      state.experience.push({ role: "Role Title", organization: "Company Name", period: "2025 – Present", location: "", bullets: ["Describe your impact here."] });
      renderExperienceList();
      scheduleSave();
    });
    $("#exp-list").on("click", ".js-del-exp", function () {
      var idx = $(this).closest(".repeater-item").data("index");
      state.experience.splice(idx, 1);
      renderExperienceList();
      scheduleSave();
    });
    $("#exp-list").on("input", "[data-field]", function () {
      var idx = $(this).closest(".repeater-item").data("index");
      var field = $(this).data("field");
      if (field === "bullets") {
        state.experience[idx].bullets = $(this).val().split("\n").map(function (s) { return s.trim(); }).filter(Boolean);
      } else {
        state.experience[idx][field] = $(this).val();
      }
      scheduleSave();
    });

    // Projects repeater
    $("#add-proj-btn").on("click", function () {
      state.projects.push({ title: "New Project", stack: "HTML · CSS · JS", description: "Short summary of what you built.", link: "" });
      renderProjectsList();
      scheduleSave();
    });
    $("#proj-list").on("click", ".js-del-proj", function () {
      var idx = $(this).closest(".repeater-item").data("index");
      state.projects.splice(idx, 1);
      renderProjectsList();
      scheduleSave();
    });
    $("#proj-list").on("input", "[data-field]", function () {
      var idx = $(this).closest(".repeater-item").data("index");
      state.projects[idx][$(this).data("field")] = $(this).val();
      scheduleSave();
    });

    // Skills repeater
    $("#add-skill-btn").on("click", function () {
      state.skills.push({ name: "New Skill", level: 75 });
      renderSkillsList();
      scheduleSave();
    });
    $("#skills-list").on("click", ".js-del-skill", function () {
      var idx = $(this).closest(".repeater-item").data("index");
      state.skills.splice(idx, 1);
      renderSkillsList();
      scheduleSave();
    });
    $("#skills-list").on("input", "[data-field]", function () {
      var $item = $(this).closest(".repeater-item");
      var idx = $item.data("index");
      var field = $(this).data("field");
      var val = $(this).val();
      if (field === "level") {
        state.skills[idx].level = parseInt(val, 10) || 0;
        $item.find(".js-lvl-val").text(val + "%");
      } else {
        state.skills[idx][field] = val;
      }
      scheduleSave();
    });

    // Template switcher inside builder
    $("#b-template-select").on("change", function () {
      var prefs = Store.loadPrefs();
      prefs.template = $(this).val();
      Store.savePrefs(prefs);
      UI.applyPrefs(prefs);
      renderPreview();
    });

    // Export JSON
    $("#export-json-btn").on("click", function () {
      var blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "resume-biodata-backup.json";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      UI.showToast("Exported JSON backup!", "success");
    });

    // Import JSON
    $("#import-json-input").on("change", function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function (ev) {
        try {
          var parsed = JSON.parse(ev.target.result);
          if (!parsed || typeof parsed !== "object" || !parsed.profile) {
            throw new Error("Invalid file format");
          }
          state = parsed;
          state.isDemo = false;
          Store.saveData(state);
          UI.hydrateBrand(state);
          renderAllEditorLists();
          UI.showToast("Backup imported successfully!", "success");
        } catch (err) {
          UI.showToast("Could not import JSON file.", "error");
        }
      };
      reader.readAsText(file);
      $(this).val("");
    });

    // Reset to default
    $("#reset-builder-btn").on("click", function () {
      if (!window.confirm("Reset all Resume & Bio-Data fields back to the default template?")) return;
      state = Store.resetData();
      UI.hydrateBrand(state);
      renderAllEditorLists();
      $("#autosave-status").text("Reset to defaults");
      UI.showToast("Reset to default template.", "success");
    });
  }

  $(function () {
    if ($("body").data("page") !== "builder") return;
    var prefs = Store.loadPrefs();
    $("#b-template-select").val(prefs.template || "aurora");
    renderAllEditorLists();
    bindEvents();
  });
})(window, window.jQuery);
