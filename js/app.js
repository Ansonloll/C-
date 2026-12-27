(function () {
  "use strict";

  var THEME_KEY = "eeee2065_theme";
  var READ_KEY = "eeee2065_read_topics";
  var LAST_TOPIC_KEY = "eeee2065_last_topic";

  var memoryStorage = Object.create(null);
  var storageWritable = true;

  function safeGetItem(key) {
    if (!storageWritable && Object.prototype.hasOwnProperty.call(memoryStorage, key)) {
      return memoryStorage[key];
    }
    try {
      return window.localStorage.getItem(key);
    } catch (err) {
      return Object.prototype.hasOwnProperty.call(memoryStorage, key) ? memoryStorage[key] : null;
    }
  }

  function safeSetItem(key, value) {
    memoryStorage[key] = String(value);
    try {
      window.localStorage.setItem(key, String(value));
      return true;
    } catch (err) {
      storageWritable = false;
      return false;
    }
  }

  function getGuide() {
    if (window.CPP_GUIDE && typeof window.CPP_GUIDE === "object") {
      return window.CPP_GUIDE;
    }
    return {
      syllabus: null,
      lectures: [],
      diagrams: {},
      getAllTopics: function () { return []; },
      getTopicById: function () { return null; },
      renderCodeLines: function (code) {
        return '<span class="code-line">' + escapeHtml(code) + "</span>";
      }
    };
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /**
   * Escape HTML first, then safely render lightweight inline `code`,
   * ***bold-italic***, **bold**, and *italic* without regex lookbehind (Safari < 16.4 safe).
   * Protects backtick spans with placeholders first so asterisks inside code stay literal
   * and **bold** can wrap `code` containing `*`.
   */
  function formatInline(raw) {
    var escaped = escapeHtml(raw);
    var codes = [];
    var s = escaped.replace(/`([^`\n]+)`/g, function (_, codeSpan) {
      var idx = codes.length;
      codes.push('<code class="inline-code">' + codeSpan + "</code>");
      return "\x01C" + idx + "\x01";
    });
    s = s.replace(/\*\*\*((?:(?!\*\*\*).)+)\*\*\*/g, "<strong><em>$1</em></strong>");
    s = s.replace(/\*\*((?:(?!\*\*).)+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/(^|[^*])\*([^\s*](?:[^*\n]*?[^\s*])?)\*(?!\*)/g, "$1<em>$2</em>");
    return s.replace(/\x01C(\d+)\x01/g, function (_, idx) {
      return codes[Number(idx)];
    });
  }

  function getInitialTheme() {
    var stored = safeGetItem(THEME_KEY);
    if (stored === "dark" || stored === "light") {
      return stored;
    }
    try {
      if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        return "dark";
      }
    } catch (err) {
      // ignore
    }
    return "light";
  }

  function applyTheme(theme) {
    var normalized = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", normalized);
    safeSetItem(THEME_KEY, normalized);
    var toggleBtn = document.getElementById("theme-toggle");
    if (toggleBtn) {
      toggleBtn.setAttribute(
        "aria-label",
        normalized === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
      toggleBtn.setAttribute(
        "title",
        normalized === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }

  // Apply theme immediately as soon as app.js executes
  applyTheme(getInitialTheme());

  var state = {
    activeLO: "ALL",
    currentTopicId: null,
    readSet: new Set(),
    expandedLectures: Object.create(null),
    filteredCollapsed: Object.create(null),
    lastTopicId: null,
    searchIndex: [],
    searchMatches: [],
    searchSelectedIdx: -1,
    currentCodeBlocks: []
  };

  function isLectureExpanded(lectureNum) {
    if (state.activeLO !== "ALL") {
      return !state.filteredCollapsed[lectureNum];
    }
    return Boolean(state.expandedLectures[lectureNum]);
  }

  var DEFAULT_LECTURE_TITLES = {
    1: "Introduction to C++ & Setup",
    2: "C++ Fundamentals, Tokens & Operators",
    3: "Arrays, Pointers, Preprocessor & File I/O",
    4: "Functions, Dynamic Memory & Strings",
    5: "Scope, Classes, Constructors & this",
    6: "Encapsulation, Constructors & Object Arrays",
    7: "Polymorphism, Overloading & Vectors",
    8: "Standard Template Library (STL)",
    9: "Inheritance in C++"
  };

  function loadCatalog() {
    var guide = getGuide();
    var syllabus = guide.syllabus || {};
    var expectedTopics = Array.isArray(syllabus.expectedTopics) ? syllabus.expectedTopics : [];
    var loadedLecturesByNum = Object.create(null);

    if (Array.isArray(guide.lectures)) {
      for (var i = 0; i < guide.lectures.length; i++) {
        var lec = guide.lectures[i];
        if (lec && typeof lec.number === "number") {
          loadedLecturesByNum[lec.number] = lec;
        }
      }
    }

    var lectures = [];
    var allTopics = [];
    var loadedTopics = [];
    var validIds = new Set();
    var topicsById = Object.create(null);

    for (var num = 1; num <= 9; num++) {
      var loaded = loadedLecturesByNum[num];
      var expectedForNum = expectedTopics.filter(function (item) {
        return item && item.lectureNumber === num;
      });

      if (loaded) {
        var enrichedTopics = (Array.isArray(loaded.topics) ? loaded.topics : []).map(function (t) {
          var enriched = Object.assign({}, t, {
            lectureId: loaded.id,
            lectureNumber: loaded.number,
            lectureTitle: loaded.title,
            examLOs: Array.isArray(t.examLOs) ? t.examLOs : [],
            labLOs: Array.isArray(t.labLOs) ? t.labLOs : [],
            isLoaded: true
          });
          validIds.add(enriched.id);
          topicsById[enriched.id] = enriched;
          allTopics.push(enriched);
          loadedTopics.push(enriched);
          return enriched;
        });

        lectures.push({
          id: loaded.id || "l" + num,
          number: num,
          title: loaded.title || DEFAULT_LECTURE_TITLES[num] || "Lecture " + num,
          overview: loaded.overview || "",
          officialLOs: Array.isArray(loaded.officialLOs) ? loaded.officialLOs : [],
          excludedNote: loaded.excludedNote || loaded.excludedMaterial || loaded.exclusions || "",
          topics: enrichedTopics,
          isLoaded: true
        });
      } else if (expectedForNum.length > 0) {
        var stubTopics = expectedForNum.map(function (st) {
          var stub = {
            id: st.id,
            code: st.code,
            title: st.title,
            lectureId: st.lectureId || "l" + num,
            lectureNumber: num,
            lectureTitle: DEFAULT_LECTURE_TITLES[num] || "Lecture " + num,
            examLOs: Array.isArray(st.examLOs) ? st.examLOs : [],
            labLOs: Array.isArray(st.labLOs) ? st.labLOs : [],
            isLoaded: false
          };
          validIds.add(stub.id);
          topicsById[stub.id] = stub;
          allTopics.push(stub);
          return stub;
        });

        lectures.push({
          id: "l" + num,
          number: num,
          title: DEFAULT_LECTURE_TITLES[num] || "Lecture " + num,
          overview: "Lecture " + num + " content file (data/lecture" + num + ".js) has not been loaded yet.",
          officialLOs: [],
          excludedNote: "",
          topics: stubTopics,
          isLoaded: false
        });
      }
    }

    // Include any valid IDs listed in expectedTopics even if edge-ordered differently
    for (var j = 0; j < expectedTopics.length; j++) {
      if (expectedTopics[j] && expectedTopics[j].id) {
        validIds.add(expectedTopics[j].id);
      }
    }

    return {
      syllabus: syllabus,
      lectures: lectures,
      allTopics: allTopics,
      loadedTopics: loadedTopics,
      validIds: validIds,
      topicsById: topicsById
    };
  }

  var catalog = null;

  function loadPersistedState() {
    var rawRead = safeGetItem(READ_KEY);
    if (rawRead) {
      try {
        var parsed = JSON.parse(rawRead);
        if (Array.isArray(parsed)) {
          for (var i = 0; i < parsed.length; i++) {
            var tid = parsed[i];
            if (typeof tid === "string" && catalog.validIds.has(tid)) {
              state.readSet.add(tid);
            }
          }
        }
      } catch (err) {
        // Ignore corrupted saved read list
      }
    }

    var savedLast = safeGetItem(LAST_TOPIC_KEY);
    if (savedLast && catalog.topicsById[savedLast] && catalog.topicsById[savedLast].isLoaded) {
      state.lastTopicId = savedLast;
    }

    // Expand Lecture 1 by default so the sidebar immediately feels alive
    state.expandedLectures[1] = true;
  }

  function persistReadSet() {
    safeSetItem(READ_KEY, JSON.stringify(Array.from(state.readSet)));
  }

  function topicMatchesLO(topic, lo) {
    if (!lo || lo === "ALL") {
      return true;
    }
    return Array.isArray(topic.examLOs) && topic.examLOs.indexOf(lo) !== -1;
  }

  function renderLoPill(label, large, loKey) {
    var cls = "lo-pill";
    if (large) {
      cls += " lo-pill-lg";
    }
    var lower = String(loKey != null ? loKey : label || "").toLowerCase();
    if (lower === "lo1" || lower === "lo2" || lower === "lo3" || lower === "lo5") {
      cls += " lo-pill-" + lower;
    } else {
      cls += " lo-pill-lab";
    }
    return '<span class="' + cls + '">' + escapeHtml(label) + "</span>";
  }

  function buildSearchIndex() {
    var entries = [];
    for (var i = 0; i < catalog.allTopics.length; i++) {
      var topic = catalog.allTopics[i];
      var textParts = [];
      var subTitles = [];

      if (topic.isLoaded) {
        if (topic.whyItMatters) {
          textParts.push(topic.whyItMatters);
        }
        var subs = Array.isArray(topic.subsections) ? topic.subsections : [];
        for (var s = 0; s < subs.length; s++) {
          var sub = subs[s];
          if (sub.title) {
            subTitles.push(sub.title);
          }
          var blocks = Array.isArray(sub.blocks) ? sub.blocks : [];
          for (var b = 0; b < blocks.length; b++) {
            var blk = blocks[b];
            if (blk.text) {
              textParts.push(blk.text);
            }
            if (blk.title) {
              textParts.push(blk.title);
            }
            if (blk.caption) {
              textParts.push(blk.caption);
            }
            if (blk.code) {
              textParts.push(blk.code);
            }
            if (Array.isArray(blk.items)) {
              textParts.push(blk.items.join(" "));
            }
            if (Array.isArray(blk.bullets)) {
              textParts.push(blk.bullets.join(" "));
            }
            if (Array.isArray(blk.explanation)) {
              textParts.push(blk.explanation.join(" "));
            } else if (typeof blk.explanation === "string") {
              textParts.push(blk.explanation);
            }
            if (Array.isArray(blk.headers)) {
              textParts.push(blk.headers.join(" "));
            }
            if (Array.isArray(blk.rows)) {
              for (var r = 0; r < blk.rows.length; r++) {
                if (Array.isArray(blk.rows[r])) {
                  textParts.push(blk.rows[r].join(" "));
                }
              }
            }
          }
        }
      }

      var rawBody = textParts.join(" ").replace(/\s+/g, " ").trim();
      entries.push({
        topic: topic,
        codeLower: String(topic.code || "").toLowerCase(),
        titleLower: String(topic.title || "").toLowerCase(),
        lectureLower: ("lecture " + topic.lectureNumber + " " + (topic.lectureTitle || "")).toLowerCase(),
        subTitlesLower: subTitles.join(" ").toLowerCase(),
        loLower: (topic.examLOs || []).concat(topic.labLOs || []).join(" ").toLowerCase(),
        bodyRaw: rawBody,
        bodyLower: rawBody.toLowerCase()
      });
    }
    state.searchIndex = entries;
  }

  function stripInlineMarkdown(text) {
    return String(text || "")
      .replace(/`([^`\n]+)`/g, "$1")
      .replace(/`/g, "")
      .replace(/\*\*\*/g, "")
      .replace(/\*\*/g, "")
      .replace(/(^|[^*])\*([^\s*](?:[^*\n]*?[^\s*])?)\*(?!\*)/g, "$1$2");
  }

  function makeSnippet(rawBody, bodyLower, queryLower) {
    if (!rawBody) {
      return "";
    }
    var idx = bodyLower.indexOf(queryLower);
    if (idx === -1) {
      var cleanFull = stripInlineMarkdown(rawBody);
      return cleanFull.slice(0, 110) + (cleanFull.length > 110 ? "…" : "");
    }
    var start = Math.max(0, idx - 40);
    var end = Math.min(rawBody.length, idx + queryLower.length + 75);
    var prefix = start > 0 ? "…" : "";
    var suffix = end < rawBody.length ? "…" : "";
    return prefix + stripInlineMarkdown(rawBody.slice(start, end).trim()) + suffix;
  }

  function runSearch(rawQuery) {
    var resultsEl = document.getElementById("search-results");
    var inputEl = document.getElementById("search-input");
    var clearBtn = document.getElementById("search-clear");
    if (!resultsEl || !inputEl) {
      return;
    }

    var query = String(rawQuery || "").trim();
    if (clearBtn) {
      clearBtn.hidden = query.length === 0;
    }
    if (!query) {
      resultsEl.hidden = true;
      resultsEl.innerHTML = "";
      inputEl.setAttribute("aria-expanded", "false");
      state.searchMatches = [];
      state.searchSelectedIdx = -1;
      return;
    }

    var qLower = query.toLowerCase();
    var terms = qLower.split(/\s+/).filter(Boolean);
    var scored = [];

    for (var i = 0; i < state.searchIndex.length; i++) {
      var item = state.searchIndex[i];
      var allTermsMatch = true;
      var score = 0;

      for (var t = 0; t < terms.length; t++) {
        var term = terms[t];
        var matched = false;
        if (item.codeLower.indexOf(term) !== -1) {
          score += 18;
          matched = true;
        }
        if (item.titleLower.indexOf(term) !== -1) {
          score += item.titleLower.indexOf(term) === 0 ? 16 : 12;
          matched = true;
        }
        if (item.subTitlesLower.indexOf(term) !== -1) {
          score += 7;
          matched = true;
        }
        if (item.loLower.indexOf(term) !== -1) {
          score += 6;
          matched = true;
        }
        if (item.lectureLower.indexOf(term) !== -1) {
          score += 4;
          matched = true;
        }
        if (item.bodyLower.indexOf(term) !== -1) {
          score += 3;
          matched = true;
        }
        if (!matched) {
          allTermsMatch = false;
          break;
        }
      }

      if (allTermsMatch) {
        if (item.topic.isLoaded) {
          score += 2;
        }
        if (topicMatchesLO(item.topic, state.activeLO)) {
          score += 1;
        }
        scored.push({
          topic: item.topic,
          score: score,
          snippet: item.topic.isLoaded
            ? makeSnippet(item.bodyRaw, item.bodyLower, terms[0])
            : "Coming soon — lecture data file not loaded yet."
        });
      }
    }

    scored.sort(function (a, b) {
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      return a.topic.lectureNumber - b.topic.lectureNumber;
    });

    state.searchMatches = scored.slice(0, 12);
    state.searchSelectedIdx = -1;

    if (state.searchMatches.length === 0) {
      resultsEl.innerHTML =
        '<div class="search-empty">No topics matched <strong>' + escapeHtml(query) + "</strong>. Try a keyword like <code>pointer</code>, <code>virtual</code>, or <code>LO3</code>.</div>";
    } else {
      var html = [];
      for (var k = 0; k < state.searchMatches.length; k++) {
        var m = state.searchMatches[k];
        var tp = m.topic;
        var pills = (tp.examLOs || []).map(function (lo) { return renderLoPill(lo, false); }).join("");
        if (!tp.isLoaded) {
          pills += '<span class="status-pill">Coming soon</span>';
        }
        html.push(
          '<button class="search-result-item" type="button" role="option" aria-selected="false" data-search-idx="' + k + '">' +
            '<div class="search-result-top">' +
              '<span class="search-result-title"><span class="search-result-code">' + escapeHtml(tp.code) + "</span>" + escapeHtml(tp.title) + "</span>" +
            "</div>" +
            '<div class="search-result-meta"><span>Lecture ' + tp.lectureNumber + "</span>" + pills + "</div>" +
            (m.snippet ? '<div class="search-result-snippet">' + escapeHtml(m.snippet) + "</div>" : "") +
          "</button>"
        );
      }
      resultsEl.innerHTML = html.join("");
    }

    resultsEl.hidden = false;
    inputEl.setAttribute("aria-expanded", "true");
  }

  function closeSearch() {
    var resultsEl = document.getElementById("search-results");
    var inputEl = document.getElementById("search-input");
    if (resultsEl) {
      resultsEl.hidden = true;
    }
    if (inputEl) {
      inputEl.setAttribute("aria-expanded", "false");
    }
    state.searchSelectedIdx = -1;
  }

  function activateSearchResult(index) {
    var match = state.searchMatches[index];
    if (!match) {
      return;
    }
    closeSearch();
    closeDrawer();
    if (match.topic.isLoaded) {
      window.location.hash = "#" + match.topic.id;
    } else {
      window.location.hash = "#home";
    }
  }

  function updateProgressUI() {
    var progressEl = document.getElementById("sidebar-progress");
    if (!progressEl) {
      return;
    }
    var total = catalog.allTopics.length;
    var readCount = 0;
    for (var i = 0; i < catalog.allTopics.length; i++) {
      if (state.readSet.has(catalog.allTopics[i].id)) {
        readCount++;
      }
    }
    var pct = total > 0 ? Math.round((readCount / total) * 100) : 0;

    progressEl.innerHTML =
      '<div class="progress-header">' +
        '<span class="progress-title">Study Progress</span>' +
        '<span class="progress-count">' + readCount + " / " + total + " topics (" + pct + "%)</span>" +
      "</div>" +
      '<div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + readCount + '">' +
        '<div class="progress-fill" style="width:' + pct + '%"></div>' +
      "</div>";
  }

  function renderSidebar() {
    updateProgressUI();

    var bannerEl = document.getElementById("sidebar-filter-banner");
    var navEl = document.getElementById("sidebar-nav");
    if (!navEl) {
      return;
    }

    var matchingTotal = 0;
    var navHtml = [];

    for (var i = 0; i < catalog.lectures.length; i++) {
      var lec = catalog.lectures[i];
      var filteredTopics = lec.topics.filter(function (tp) {
        return topicMatchesLO(tp, state.activeLO);
      });

      if (state.activeLO !== "ALL" && filteredTopics.length === 0) {
        continue;
      }

      matchingTotal += filteredTopics.length;

      var lecReadCount = 0;
      for (var r = 0; r < lec.topics.length; r++) {
        if (state.readSet.has(lec.topics[r].id)) {
          lecReadCount++;
        }
      }
      var isComplete = lec.topics.length > 0 && lecReadCount === lec.topics.length;
      var isExpanded = isLectureExpanded(lec.number);

      var topicItemsHtml = [];
      for (var j = 0; j < filteredTopics.length; j++) {
        var tp = filteredTopics[j];
        var isRead = state.readSet.has(tp.id);
        var isActive = state.currentTopicId === tp.id;
        var badges = (tp.examLOs || []).map(function (lo) { return renderLoPill(lo, false); }).join("");
        if (!tp.isLoaded) {
          badges += '<span class="status-pill">Coming soon</span>';
        }
        var inner =
          '<span class="nav-check' + (isRead ? " is-read" : "") + '" aria-hidden="true">' + (isRead ? "✓" : "") + "</span>" +
          '<span class="nav-topic-body">' +
            '<span class="nav-topic-text"><span class="nav-topic-code">' + escapeHtml(tp.code) + "</span>" + escapeHtml(tp.title) + "</span>" +
            (badges ? '<span class="nav-topic-badges">' + badges + "</span>" : "") +
          "</span>";

        if (tp.isLoaded) {
          topicItemsHtml.push(
            '<li><a class="nav-topic-link' + (isActive ? " is-active" : "") + '" href="#' + escapeHtml(tp.id) + '" data-nav-topic="' + escapeHtml(tp.id) + '"' + (isActive ? ' aria-current="page"' : "") + ">" + inner + "</a></li>"
          );
        } else {
          topicItemsHtml.push(
            '<li><span class="nav-topic-stub" aria-disabled="true" title="Lecture ' + lec.number + ' content not loaded yet">' + inner + "</span></li>"
          );
        }
      }

      navHtml.push(
        '<div class="nav-lecture' + (isExpanded ? " is-expanded" : "") + '" data-lecture-num="' + lec.number + '">' +
          '<button class="nav-lecture-btn" type="button" aria-expanded="' + (isExpanded ? "true" : "false") + '" data-toggle-lecture="' + lec.number + '">' +
            '<span class="nav-lecture-left">' +
              '<svg class="nav-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>' +
              '<span class="nav-lecture-meta">' +
                '<span class="nav-lecture-num">Lecture ' + lec.number + "</span>" +
                '<span class="nav-lecture-title">' + escapeHtml(lec.title) + "</span>" +
              "</span>" +
            "</span>" +
            '<span class="nav-lecture-pill' + (isComplete ? " is-complete" : "") + '">' + lecReadCount + "/" + lec.topics.length + "</span>" +
          "</button>" +
          '<ul class="nav-lecture-topics">' + topicItemsHtml.join("") + "</ul>" +
        "</div>"
      );
    }

    if (bannerEl) {
      if (state.activeLO === "ALL") {
        bannerEl.hidden = true;
        bannerEl.innerHTML = "";
      } else {
        bannerEl.hidden = false;
        bannerEl.innerHTML =
          "<span>Filtering: " + escapeHtml(state.activeLO) + " (" + matchingTotal + " topics)</span>" +
          '<button class="filter-reset-btn" type="button" id="sidebar-filter-reset">Show All</button>';
      }
    }

    navEl.innerHTML = navHtml.length > 0
      ? navHtml.join("")
      : '<div class="sidebar-empty">No matching topics for this filter.</div>';
  }

  function renderLoFilterButtons() {
    var buttons = document.querySelectorAll("[data-lo-filter]");
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      var isActive = btn.getAttribute("data-lo-filter") === state.activeLO;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    }
  }

  function getContinueTopic() {
    if (state.lastTopicId && catalog.topicsById[state.lastTopicId] && catalog.topicsById[state.lastTopicId].isLoaded) {
      return catalog.topicsById[state.lastTopicId];
    }
    for (var i = 0; i < catalog.loadedTopics.length; i++) {
      if (!state.readSet.has(catalog.loadedTopics[i].id)) {
        return catalog.loadedTopics[i];
      }
    }
    return catalog.loadedTopics[0] || null;
  }

  function renderHome() {
    state.currentTopicId = null;
    state.currentCodeBlocks = [];

    var root = document.getElementById("page-root");
    if (!root) {
      return;
    }

    var syllabus = catalog.syllabus || {};
    var totalTopics = catalog.allTopics.length;
    var readCount = 0;
    for (var i = 0; i < catalog.allTopics.length; i++) {
      if (state.readSet.has(catalog.allTopics[i].id)) {
        readCount++;
      }
    }
    var pct = totalTopics > 0 ? Math.round((readCount / totalTopics) * 100) : 0;
    var loadedLecturesCount = catalog.lectures.filter(function (l) { return l.isLoaded; }).length;
    var continueTopic = getContinueTopic();

    var ctaHtml = continueTopic
      ? '<a class="btn btn-primary" href="#' + escapeHtml(continueTopic.id) + '">' +
          (state.lastTopicId ? "Continue: " : "Start Studying: ") +
          escapeHtml(continueTopic.code) + " →" +
        "</a>"
      : '<span class="status-pill">Lecture files not loaded yet</span>';

    // Exam Blueprint cards (LO1, LO2, LO3, LO5)
    var examLOs = Array.isArray(syllabus.examLOs) ? syllabus.examLOs : [];
    var blueprintCardsHtml = examLOs.map(function (lo) {
      var mappedTopics = catalog.allTopics.filter(function (tp) {
        return Array.isArray(tp.examLOs) && tp.examLOs.indexOf(lo.id) !== -1;
      });
      var chips = mappedTopics.map(function (tp) {
        var readCls = state.readSet.has(tp.id) ? " is-read" : "";
        var checkPrefix = state.readSet.has(tp.id) ? "✓ " : "";
        if (tp.isLoaded) {
          return (
            '<a class="topic-chip' + readCls + '" href="#' + escapeHtml(tp.id) + '">' +
              checkPrefix + '<span class="topic-chip-code">' + escapeHtml(tp.code) + "</span> " +
              escapeHtml(tp.title) +
            "</a>"
          );
        }
        return (
          '<span class="topic-chip is-stub" aria-disabled="true" title="Coming soon">' +
            '<span class="topic-chip-code">' + escapeHtml(tp.code) + "</span> " +
            escapeHtml(tp.title) +
          "</span>"
        );
      }).join("");

      var isHighlighted = state.activeLO === lo.id;
      return (
        '<article class="blueprint-card' + (isHighlighted ? " is-highlighted" : "") + '">' +
          '<div class="blueprint-top">' +
            renderLoPill(lo.id + " · " + (lo.weight || "12.5%"), true, lo.id) +
            '<span class="blueprint-q">' + escapeHtml(lo.questionLabel || "") + "</span>" +
          "</div>" +
          '<h3 class="blueprint-title">' + escapeHtml(lo.title || lo.id) + "</h3>" +
          '<p class="blueprint-desc">' + escapeHtml(lo.description || "") + "</p>" +
          '<div class="chip-group">' + chips + "</div>" +
        "</article>"
      );
    }).join("");

    // Lab-only 1-line note
    var labOnly = Array.isArray(syllabus.labOnlyLOs) ? syllabus.labOnlyLOs : [];
    var labNoteHtml = labOnly.length > 0
      ? '<p class="lab-only-note"><strong>Lab-only Learning Outcomes (not tested as standalone exam questions):</strong> ' +
        labOnly.map(function (l) {
          return escapeHtml(l.id + " (" + (l.title || "") + ", " + (l.assessment || "") + ", " + (l.weight || "") + ")");
        }).join(" · ") +
        "</p>"
      : "";

    // Lectures 1-9 Roadmap Grid
    var roadmapHtml = catalog.lectures.map(function (lec) {
      var lecRead = 0;
      for (var t = 0; t < lec.topics.length; t++) {
        if (state.readSet.has(lec.topics[t].id)) {
          lecRead++;
        }
      }
      var lecPct = lec.topics.length > 0 ? Math.round((lecRead / lec.topics.length) * 100) : 0;

      var officialLoHtml = "";
      if (lec.officialLOs && lec.officialLOs.length > 0) {
        officialLoHtml =
          '<div class="lecture-official-los"><strong>Official Learning Outcomes:</strong><ul>' +
          lec.officialLOs.map(function (o) { return "<li>" + formatInline(o) + "</li>"; }).join("") +
          "</ul></div>";
      }

      var excludedHtml = lec.excludedNote
        ? '<p class="lecture-excluded"><strong>Out of scope:</strong> ' + formatInline(lec.excludedNote) + "</p>"
        : "";

      var topicRows = lec.topics.map(function (tp) {
        var isRead = state.readSet.has(tp.id);
        var check = '<span class="nav-check' + (isRead ? " is-read" : "") + '" aria-hidden="true">' + (isRead ? "✓" : "") + "</span>";
        var loPills = (tp.examLOs || []).map(function (lo) { return renderLoPill(lo, false); }).join("");
        var right = tp.isLoaded
          ? '<span class="nav-topic-badges">' + loPills + "</span>"
          : '<span class="status-pill">Coming soon</span>';

        if (tp.isLoaded) {
          return (
            '<li><a class="lecture-card-link" href="#' + escapeHtml(tp.id) + '">' +
              '<span class="lecture-card-link-left">' + check + '<span><span class="nav-topic-code">' + escapeHtml(tp.code) + "</span> " + escapeHtml(tp.title) + "</span></span>" +
              right +
            "</a></li>"
          );
        }
        return (
          '<li><span class="lecture-card-stub-item" aria-disabled="true">' +
            '<span class="lecture-card-link-left">' + check + '<span><span class="nav-topic-code">' + escapeHtml(tp.code) + "</span> " + escapeHtml(tp.title) + "</span></span>" +
            right +
          "</span></li>"
        );
      }).join("");

      return (
        '<article class="lecture-card' + (lec.isLoaded ? "" : " is-stub") + '">' +
          '<div class="lecture-card-top">' +
            '<span class="lecture-num-badge">Lecture ' + lec.number + "</span>" +
            '<span class="nav-lecture-pill' + (lecRead === lec.topics.length && lec.topics.length > 0 ? " is-complete" : "") + '">' + lecRead + "/" + lec.topics.length + " read</span>" +
          "</div>" +
          '<h3 class="lecture-card-title">' + escapeHtml(lec.title) + "</h3>" +
          (lec.overview ? '<p class="lecture-card-overview">' + formatInline(lec.overview) + "</p>" : "") +
          officialLoHtml +
          excludedHtml +
          '<div class="progress-track" aria-hidden="true"><div class="progress-fill" style="width:' + lecPct + '%"></div></div>' +
          '<ul class="lecture-card-links">' + topicRows + "</ul>" +
        "</article>"
      );
    }).join("");

    var courseHeading = (syllabus.courseCode || "EEEE2065") + " — " + (syllabus.courseName || "Design and Implementation of Engineering Software (C++)");
    var loadedBanner = loadedLecturesCount < 9
      ? '<p class="lab-only-note"><strong>Loaded Modules:</strong> ' + loadedLecturesCount + " of 9 lecture data files are currently loaded. Remaining chapters are shown in the syllabus roadmap as <em>Coming soon</em> and activate automatically once their <code>data/lectureN.js</code> files are added.</p>"
      : "";

    root.innerHTML =
      '<section class="hero-card">' +
        '<span class="hero-eyebrow">' + escapeHtml(syllabus.institution || "University of Nottingham Malaysia") + " · " + escapeHtml(syllabus.academicYear || "2026-2027") + "</span>" +
        '<h1 class="hero-title">' + escapeHtml(courseHeading) + "</h1>" +
        '<p class="hero-subtitle">Structured, exam-aligned reference guide covering Lectures 1–9 with syntax-highlighted C++ examples, expected output, inline architecture diagrams, and exam watch-outs. Fully offline-ready for Windows and iPad Safari.</p>' +
        '<div class="hero-progress-panel">' +
          '<div class="hero-progress-info">' +
            '<div class="hero-progress-label">' +
              "<strong>" + readCount + " of " + totalTopics + " topics read</strong>" +
              '<span class="hero-progress-pct">' + pct + "%</span>" +
            "</div>" +
            '<div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="' + totalTopics + '" aria-valuenow="' + readCount + '">' +
              '<div class="progress-fill" style="width:' + pct + '%"></div>' +
            "</div>" +
          "</div>" +
          ctaHtml +
        "</div>" +
        loadedBanner +
      "</section>" +
      '<section class="dashboard-section" aria-labelledby="blueprint-heading">' +
        '<div class="section-heading-row">' +
          '<h2 id="blueprint-heading" class="section-heading">Final Exam Blueprint (' + escapeHtml(syllabus.examWeight || "50%") + " = 4 × 12.5%)</h2>" +
          '<span class="section-subnote">' + escapeHtml(syllabus.examStructure || "Four equal exam questions mapped to LO1, LO2, LO3, and LO5") + "</span>" +
        "</div>" +
        '<div class="blueprint-grid">' + blueprintCardsHtml + "</div>" +
        labNoteHtml +
      "</section>" +
      '<section class="dashboard-section" aria-labelledby="roadmap-heading">' +
        '<div class="section-heading-row">' +
          '<h2 id="roadmap-heading" class="section-heading">Lectures 1–9 Roadmap</h2>' +
          '<span class="section-subnote">' + totalTopics + " syllabus topics across 9 lectures</span>" +
        "</div>" +
        '<div class="roadmap-grid">' + roadmapHtml + "</div>" +
      "</section>";

    document.title = "EEEE2065 C++ Study Guide";
    renderSidebar();
  }

  function renderBlock(block) {
    if (!block || typeof block !== "object") {
      return "";
    }
    var type = block.type;

    if (type === "paragraph") {
      return '<p class="block-paragraph">' + formatInline(block.text || "") + "</p>";
    }

    if (type === "bullets") {
      var items = Array.isArray(block.items) ? block.items : [];
      var bulletsTitle = block.title ? '<div class="bullets-title">' + formatInline(block.title) + "</div>" : "";
      return (
        bulletsTitle +
        '<ul class="block-bullets">' +
        items.map(function (it) { return "<li>" + formatInline(it) + "</li>"; }).join("") +
        "</ul>"
      );
    }

    if (type === "table") {
      var headers = Array.isArray(block.headers) ? block.headers : [];
      var rows = Array.isArray(block.rows) ? block.rows : [];
      var captionText = block.title || block.caption || "";
      var headHtml = headers.length > 0
        ? "<thead><tr>" + headers.map(function (h) { return "<th>" + formatInline(h) + "</th>"; }).join("") + "</tr></thead>"
        : "";
      var bodyHtml =
        "<tbody>" +
        rows.map(function (row) {
          var cells = Array.isArray(row) ? row : [];
          return "<tr>" + cells.map(function (c) { return "<td>" + formatInline(c) + "</td>"; }).join("") + "</tr>";
        }).join("") +
        "</tbody>";
      return (
        '<div class="table-card">' +
          (captionText ? '<div class="table-title">' + formatInline(captionText) + "</div>" : "") +
          '<div class="table-wrap"><table class="study-table">' + headHtml + bodyHtml + "</table></div>" +
        "</div>"
      );
    }

    if (type === "diagram") {
      var guide = getGuide();
      var diagrams = guide.diagrams || {};
      var svgMarkup = block.diagramId ? diagrams[block.diagramId] : "";
      var figTitle = block.title ? '<div class="diagram-title">' + formatInline(block.title) + "</div>" : "";
      var figCap = block.caption ? "<figcaption>" + formatInline(block.caption) + "</figcaption>" : "";
      if (!svgMarkup) {
        return (
          '<figure class="diagram-card">' +
            figTitle +
            '<div class="notice-card"><p>Diagram <code>' + escapeHtml(block.diagramId || "") + "</code> is not available.</p></div>" +
            figCap +
          "</figure>"
        );
      }
      return (
        '<figure class="diagram-card">' +
          figTitle +
          '<div class="diagram-viewport">' + svgMarkup + "</div>" +
          figCap +
        "</figure>"
      );
    }

    if (type === "code") {
      var guideObj = getGuide();
      var rawCode = String(block.code == null ? "" : block.code);
      var codeIdx = state.currentCodeBlocks.length;
      state.currentCodeBlocks.push(rawCode);

      var lang = block.language || "C++";
      var codeTitle = block.title || "Example";
      var isCompileErr = Boolean(block.expectCompileError);
      var flagHtml = "";
      if (isCompileErr) {
        flagHtml = '<span class="code-flag-error">Compile Error Demo</span>';
      } else if (block.compilable) {
        flagHtml = '<span class="code-flag-ok">Verified C++17</span>';
      }

      var highlightedHtml = typeof guideObj.renderCodeLines === "function"
        ? guideObj.renderCodeLines(rawCode)
        : '<span class="code-line">' + escapeHtml(rawCode) + "</span>";

      var outputHtml = "";
      var outText = block.expectedOutput != null ? String(block.expectedOutput) : (block.output != null ? String(block.output) : null);
      if (isCompileErr) {
        var errBody = block.errorMessage || outText || "Intentional compile-time error — this snippet is rejected by the C++ compiler to demonstrate the rule.";
        outputHtml =
          '<div class="code-output is-error">' +
            '<div class="code-output-label">Compile-Time Error (Intentional Demo)</div>' +
            "<pre>" + escapeHtml(errBody) + "</pre>" +
          "</div>";
      } else if (outText !== null && outText !== "") {
        var runMetaParts = [];
        if (Array.isArray(block.args) && block.args.length > 0) {
          runMetaParts.push("args: " + block.args.join(" "));
        }
        if (typeof block.stdin === "string" && block.stdin.length > 0) {
          runMetaParts.push("stdin: " + block.stdin.replace(/\n/g, " ↵ "));
        }
        var metaSpan = runMetaParts.length > 0
          ? ' <span class="code-output-meta">(' + escapeHtml(runMetaParts.join(" · ")) + ")</span>"
          : "";
        outputHtml =
          '<div class="code-output">' +
            '<div class="code-output-label">Expected Output' + metaSpan + "</div>" +
            "<pre>" + escapeHtml(outText) + "</pre>" +
          "</div>";
      }

      var explHtml = "";
      if (Array.isArray(block.explanation) && block.explanation.length > 0) {
        explHtml =
          '<div class="code-explanation">' +
            '<div class="code-explanation-title">Step-by-Step Explanation</div>' +
            "<ul>" + block.explanation.map(function (line) { return "<li>" + formatInline(line) + "</li>"; }).join("") + "</ul>" +
          "</div>";
      } else if (typeof block.explanation === "string" && block.explanation.trim()) {
        explHtml =
          '<div class="code-explanation">' +
            '<div class="code-explanation-title">Step-by-Step Explanation</div>' +
            '<p class="block-paragraph" style="margin:0;">' + formatInline(block.explanation) + "</p>" +
          "</div>";
      }

      return (
        '<div class="code-block">' +
          '<div class="code-header">' +
            '<div class="code-header-left">' +
              '<span class="code-lang-pill">' + escapeHtml(lang) + "</span>" +
              '<span class="code-title">' + formatInline(codeTitle) + "</span>" +
              flagHtml +
            "</div>" +
            '<button class="copy-btn" type="button" data-code-idx="' + codeIdx + '" aria-label="Copy code">' +
              '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>' +
              "<span>Copy</span>" +
            "</button>" +
          "</div>" +
          "<pre><code>" + highlightedHtml + "</code></pre>" +
          outputHtml +
          explHtml +
        "</div>"
      );
    }

    if (type === "callout") {
      var rawVariant = String(block.variant || block.kind || block.style || "note").toLowerCase();
      var variant = "note";
      var defaultTitle = "Note";
      var iconSvg = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>';

      if (rawVariant === "exam-watchout" || rawVariant === "warning" || rawVariant === "warn" || rawVariant === "trap") {
        variant = "exam-watchout";
        defaultTitle = "Exam Watch-Out";
        iconSvg = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>';
      } else if (rawVariant === "tip") {
        variant = "tip";
        defaultTitle = "Tip";
        iconSvg = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>';
      }

      var calloutTitle = block.title || defaultTitle;
      var bulletsHtml = Array.isArray(block.bullets) && block.bullets.length > 0
        ? '<ul class="callout-bullets">' + block.bullets.map(function (b) { return "<li>" + formatInline(b) + "</li>"; }).join("") + "</ul>"
        : "";

      return (
        '<aside class="callout callout-' + variant + '">' +
          '<div class="callout-header">' + iconSvg + "<span>" + formatInline(calloutTitle) + "</span></div>" +
          '<p class="callout-text">' + formatInline(block.text || "") + "</p>" +
          bulletsHtml +
        "</aside>"
      );
    }

    return "";
  }

  function renderMarkReadButton(topicId) {
    var isRead = state.readSet.has(topicId);
    return (
      '<button class="mark-read-btn' + (isRead ? " is-read" : "") + '" type="button" data-mark-read="' + escapeHtml(topicId) + '" aria-pressed="' + (isRead ? "true" : "false") + '">' +
        (isRead ? "✓ Marked as Read" : "○ Mark as Read") +
      "</button>"
    );
  }

  function renderTopic(topic) {
    state.currentTopicId = topic.id;
    state.lastTopicId = topic.id;
    state.currentCodeBlocks = [];
    state.expandedLectures[topic.lectureNumber] = true;
    delete state.filteredCollapsed[topic.lectureNumber];
    safeSetItem(LAST_TOPIC_KEY, topic.id);

    var root = document.getElementById("page-root");
    if (!root) {
      return;
    }

    var examBadges = (topic.examLOs || []).map(function (lo) {
      return renderLoPill("Exam Focus: " + lo + " · 12.5%", true, lo);
    }).join("");
    var labBadges = (topic.labLOs || []).map(function (lo) {
      return renderLoPill("Lab: " + lo, true, "lab");
    }).join("");

    var subsections = Array.isArray(topic.subsections) ? topic.subsections : [];
    var jumpChipsHtml = "";
    if (subsections.length > 1) {
      jumpChipsHtml =
        '<nav class="jump-strip" aria-label="Jump to subsection">' +
          '<span class="jump-strip-label">Jump to:</span>' +
          subsections.map(function (sub, idx) {
            var subDomId = "sub-" + String(sub.id || idx);
            var chipLabel = sub.code ? sub.code + " " + (sub.title || "") : (sub.title || "Section " + (idx + 1));
            return (
              '<button class="jump-chip" type="button" data-jump-target="' + escapeHtml(subDomId) + '">' +
                formatInline(chipLabel.trim()) +
              "</button>"
            );
          }).join("") +
        "</nav>";
    }

    var sectionsHtml = subsections.map(function (sub, idx) {
      var subDomId = "sub-" + String(sub.id || idx);
      var blocksHtml = (Array.isArray(sub.blocks) ? sub.blocks : []).map(renderBlock).join("");
      var labelPrefix = sub.code ? '<span class="subsection-code">' + escapeHtml(sub.code) + "</span>" : "";
      var titleText = sub.title || ("Section " + (idx + 1));

      if (sub.collapsible === true) {
        return (
          '<section class="subsection" id="' + escapeHtml(subDomId) + '">' +
            '<details class="collapsible-section">' +
              "<summary><span>" + labelPrefix + formatInline(titleText) + "</span></summary>" +
              '<div class="collapsible-body">' + blocksHtml + "</div>" +
            "</details>" +
          "</section>"
        );
      }

      return (
        '<section class="subsection" id="' + escapeHtml(subDomId) + '">' +
          '<h2 class="subsection-heading">' + labelPrefix + formatInline(titleText) + "</h2>" +
          blocksHtml +
        "</section>"
      );
    }).join("");

    // Related Topics cross-links
    var related = Array.isArray(topic.relatedTopics) ? topic.relatedTopics : [];
    var relatedHtml = "";
    if (related.length > 0) {
      var relChips = related.map(function (rel) {
        var relId = typeof rel === "object" && rel ? rel.topicId : rel;
        var relReason = typeof rel === "object" && rel && rel.reason ? rel.reason : "";
        var target = catalog.topicsById[relId];
        if (!target) {
          return "";
        }
        var label = '<span class="topic-chip-code">' + escapeHtml(target.code) + "</span> " + escapeHtml(target.title);
        var titleAttr = relReason ? ' title="' + escapeHtml(relReason) + '"' : "";
        if (target.isLoaded) {
          return '<a class="topic-chip" href="#' + escapeHtml(target.id) + '"' + titleAttr + ">" + label + "</a>";
        }
        return '<span class="topic-chip is-stub" aria-disabled="true"' + titleAttr + ">" + label + "</span>";
      }).filter(Boolean).join("");

      if (relChips) {
        relatedHtml =
          '<section class="related-section" aria-label="Related topics">' +
            '<h3 class="related-title">Related Topics</h3>' +
            '<div class="chip-group">' + relChips + "</div>" +
          "</section>";
      }
    }

    // Prev / Next loaded topics
    var loadedIdx = -1;
    for (var i = 0; i < catalog.loadedTopics.length; i++) {
      if (catalog.loadedTopics[i].id === topic.id) {
        loadedIdx = i;
        break;
      }
    }
    var prevTopic = loadedIdx > 0 ? catalog.loadedTopics[loadedIdx - 1] : null;
    var nextTopic = loadedIdx >= 0 && loadedIdx < catalog.loadedTopics.length - 1 ? catalog.loadedTopics[loadedIdx + 1] : null;

    var prevBtn = prevTopic
      ? '<a class="prev-next-btn" href="#' + escapeHtml(prevTopic.id) + '">' +
          '<span class="prev-next-dir">← Previous Topic</span>' +
          '<span class="prev-next-label">' + escapeHtml(prevTopic.code + " " + prevTopic.title) + "</span>" +
        "</a>"
      : '<a class="prev-next-btn" href="#home">' +
          '<span class="prev-next-dir">← Back to</span>' +
          '<span class="prev-next-label">Home / Syllabus Dashboard</span>' +
        "</a>";

    var nextBtn = nextTopic
      ? '<a class="prev-next-btn is-next" href="#' + escapeHtml(nextTopic.id) + '">' +
          '<span class="prev-next-dir">Next Topic →</span>' +
          '<span class="prev-next-label">' + escapeHtml(nextTopic.code + " " + nextTopic.title) + "</span>" +
        "</a>"
      : '<a class="prev-next-btn is-next" href="#home">' +
          '<span class="prev-next-dir">All Loaded Topics Complete →</span>' +
          '<span class="prev-next-label">Return to Dashboard</span>' +
        "</a>";

    root.innerHTML =
      '<article class="topic-article">' +
        '<div class="topic-topbar">' +
          '<div class="topic-meta-stack">' +
            '<nav class="breadcrumb" aria-label="Breadcrumb">' +
              '<a href="#home">Home</a>' +
              '<span aria-hidden="true">›</span>' +
              "<span>Lecture " + topic.lectureNumber + "</span>" +
              '<span aria-hidden="true">›</span>' +
              "<span>" + escapeHtml(topic.code) + "</span>" +
            "</nav>" +
            (examBadges || labBadges ? '<div class="topic-badges-row">' + examBadges + labBadges + "</div>" : "") +
          "</div>" +
          renderMarkReadButton(topic.id) +
        "</div>" +
        '<h1 class="topic-title"><span class="topic-code-prefix">' + escapeHtml(topic.code) + "</span>" + escapeHtml(topic.title) + "</h1>" +
        (topic.whyItMatters
          ? '<div class="why-banner"><span class="why-banner-label">Why This Matters / Exam Relevance</span>' + formatInline(topic.whyItMatters) + "</div>"
          : "") +
        jumpChipsHtml +
        sectionsHtml +
        relatedHtml +
        '<footer class="topic-footer">' +
          '<div class="topic-footer-status">' +
            '<span class="topic-footer-hint">Finished revising <strong>' + escapeHtml(topic.code) + "</strong>? Track your progress locally or sync to your iPad.</span>" +
            renderMarkReadButton(topic.id) +
          "</div>" +
          '<nav class="prev-next-nav" aria-label="Previous and next topic">' + prevBtn + nextBtn + "</nav>" +
        "</footer>" +
      "</article>";

    document.title = topic.code + " " + topic.title + " — EEEE2065 C++ Study Guide";
    renderSidebar();
  }

  function handleRoute() {
    var rawHash = String(window.location.hash || "").replace(/^#/, "");
    var trimmed = rawHash.trim();

    if (!trimmed || trimmed === "home") {
      renderHome();
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    var slashIdx = trimmed.indexOf("/");
    var topicId = slashIdx === -1 ? trimmed : trimmed.slice(0, slashIdx);
    var subId = slashIdx === -1 ? "" : trimmed.slice(slashIdx + 1);

    var guide = getGuide();
    var foundTopic = typeof guide.getTopicById === "function" ? guide.getTopicById(topicId) : null;

    if (foundTopic) {
      renderTopic(foundTopic);
      if (subId) {
        var targetSub = document.getElementById("sub-" + subId);
        if (targetSub) {
          var detailsList = targetSub.querySelectorAll("details");
          for (var dIdx = 0; dIdx < detailsList.length; dIdx++) {
            detailsList[dIdx].open = true;
          }
          targetSub.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: "auto" });
    } else {
      // Unknown hash gracefully falls back to Home Dashboard (never blank screen)
      renderHome();
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  function toggleTopicRead(topicId) {
    if (!topicId || !catalog.validIds.has(topicId)) {
      return;
    }
    if (state.readSet.has(topicId)) {
      state.readSet.delete(topicId);
    } else {
      state.readSet.add(topicId);
    }
    persistReadSet();

    var isRead = state.readSet.has(topicId);
    var btns = document.querySelectorAll('[data-mark-read="' + topicId + '"]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle("is-read", isRead);
      btns[i].setAttribute("aria-pressed", isRead ? "true" : "false");
      btns[i].textContent = isRead ? "✓ Marked as Read" : "○ Mark as Read";
    }
    renderSidebar();
  }

  function copyTextWithFallback(text, onDone) {
    function legacyCopy() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "0";
      ta.style.left = "0";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      var prevFocus = document.activeElement;
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, text.length);
      var ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (err) {
        ok = false;
      }
      document.body.removeChild(ta);
      if (prevFocus && typeof prevFocus.focus === "function") {
        try {
          prevFocus.focus();
        } catch (err) {
          // ignore
        }
      }
      onDone(ok);
    }

    if (navigator.clipboard && window.isSecureContext && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(
        function () { onDone(true); },
        function () { legacyCopy(); }
      );
      return;
    }
    legacyCopy();
  }

  /* ---------- Drawer Controls ---------- */

  function openDrawer() {
    var sidebar = document.getElementById("sidebar");
    var backdrop = document.getElementById("sidebar-backdrop");
    var toggleBtn = document.getElementById("menu-toggle");
    if (sidebar) {
      sidebar.classList.add("is-open");
    }
    if (backdrop) {
      backdrop.classList.add("is-open");
    }
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-expanded", "true");
    }
    document.body.classList.add("drawer-open");
  }

  function closeDrawer() {
    var sidebar = document.getElementById("sidebar");
    var backdrop = document.getElementById("sidebar-backdrop");
    var toggleBtn = document.getElementById("menu-toggle");
    if (sidebar) {
      sidebar.classList.remove("is-open");
    }
    if (backdrop) {
      backdrop.classList.remove("is-open");
    }
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-expanded", "false");
    }
    document.body.classList.remove("drawer-open");
  }

  /* ---------- Sync Progress Encode / Decode ---------- */

  function encodeSyncCode() {
    var payload = {
      v: 1,
      read: Array.from(state.readSet).sort()
    };
    try {
      return btoa(JSON.stringify(payload));
    } catch (err) {
      return "";
    }
  }

  function decodeSyncCode(rawInput) {
    var trimmed = String(rawInput || "").trim().replace(/\s+/g, "");
    if (!trimmed) {
      return { ok: false, error: "Please paste a sync code before updating progress." };
    }
    try {
      var decoded = atob(trimmed);
      var parsed = JSON.parse(decoded);
      if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.read)) {
        return { ok: false, error: "Invalid sync code format. Expected an exported progress object." };
      }
      if (parsed.v !== 1) {
        return { ok: false, error: "Unsupported or missing sync code version (expected version 1)." };
      }
      var validReadIds = [];
      var seen = new Set();
      for (var i = 0; i < parsed.read.length; i++) {
        var tid = parsed.read[i];
        if (typeof tid === "string" && catalog.validIds.has(tid) && !seen.has(tid)) {
          seen.add(tid);
          validReadIds.push(tid);
        }
      }
      if (parsed.read.length > 0 && validReadIds.length === 0) {
        return { ok: false, error: "No recognized topic IDs were found in that sync code. Existing progress was not changed." };
      }
      return { ok: true, read: validReadIds };
    } catch (err) {
      return { ok: false, error: "Could not decode that sync code. Make sure the full code was pasted accurately." };
    }
  }

  function showSyncStatus(message, isSuccess) {
    var statusEl = document.getElementById("sync-status");
    if (!statusEl) {
      return;
    }
    statusEl.hidden = false;
    statusEl.className = "sync-status " + (isSuccess ? "is-success" : "is-error");
    statusEl.textContent = message;
  }

  function refreshExportBox() {
    var exportEl = document.getElementById("sync-export-text");
    var metaEl = document.getElementById("sync-export-meta");
    if (exportEl) {
      exportEl.value = encodeSyncCode();
    }
    if (metaEl) {
      metaEl.textContent = state.readSet.size + " topic" + (state.readSet.size === 1 ? "" : "s") + " marked read";
    }
  }

  function openSyncModal() {
    var modal = document.getElementById("sync-modal");
    var statusEl = document.getElementById("sync-status");
    var importEl = document.getElementById("sync-import-text");
    if (!modal) {
      return;
    }
    closeDrawer();
    refreshExportBox();
    if (statusEl) {
      statusEl.hidden = true;
      statusEl.textContent = "";
    }
    if (importEl) {
      importEl.value = "";
    }
    modal.hidden = false;
    document.body.classList.add("modal-open");
    var exportEl = document.getElementById("sync-export-text");
    if (exportEl) {
      exportEl.focus();
    }
  }

  function closeSyncModal() {
    var modal = document.getElementById("sync-modal");
    if (!modal) {
      return;
    }
    modal.hidden = true;
    document.body.classList.remove("modal-open");
  }

  function applySyncRestore(mode) {
    var importEl = document.getElementById("sync-import-text");
    if (!importEl) {
      return;
    }
    var result = decodeSyncCode(importEl.value);
    if (!result.ok) {
      showSyncStatus(result.error, false);
      return;
    }

    if (mode === "replace") {
      state.readSet = new Set(result.read);
    } else {
      for (var i = 0; i < result.read.length; i++) {
        state.readSet.add(result.read[i]);
      }
    }

    persistReadSet();
    refreshExportBox();

    if (state.currentTopicId) {
      var isNowRead = state.readSet.has(state.currentTopicId);
      var readBtns = document.querySelectorAll('[data-mark-read="' + state.currentTopicId + '"]');
      for (var b = 0; b < readBtns.length; b++) {
        readBtns[b].classList.toggle("is-read", isNowRead);
        readBtns[b].setAttribute("aria-pressed", isNowRead ? "true" : "false");
        readBtns[b].textContent = isNowRead ? "✓ Marked as Read" : "○ Mark as Read";
      }
      renderSidebar();
    } else {
      renderHome();
    }

    var verb = mode === "replace" ? "Replaced" : "Merged";
    showSyncStatus(
      verb + " progress successfully (" + result.read.length + " valid topic" + (result.read.length === 1 ? "" : "s") +
      " in code; " + state.readSet.size + " total marked read).",
      true
    );
  }

  /* ---------- Event Wiring ---------- */

  function bindEvents() {
    var menuToggle = document.getElementById("menu-toggle");
    var sidebarClose = document.getElementById("sidebar-close");
    var backdrop = document.getElementById("sidebar-backdrop");
    var themeToggle = document.getElementById("theme-toggle");
    var searchInput = document.getElementById("search-input");
    var searchClear = document.getElementById("search-clear");
    var searchResults = document.getElementById("search-results");
    var syncOpenBtn = document.getElementById("sync-open-btn");
    var syncCloseBtn = document.getElementById("sync-close-btn");
    var syncModal = document.getElementById("sync-modal");
    var syncCopyBtn = document.getElementById("sync-copy-btn");
    var syncMergeBtn = document.getElementById("sync-merge-btn");
    var syncReplaceBtn = document.getElementById("sync-replace-btn");

    if (menuToggle) {
      menuToggle.addEventListener("click", function () {
        var sidebar = document.getElementById("sidebar");
        if (sidebar && sidebar.classList.contains("is-open")) {
          closeDrawer();
        } else {
          openDrawer();
        }
      });
    }
    if (sidebarClose) {
      sidebarClose.addEventListener("click", closeDrawer);
    }
    if (backdrop) {
      backdrop.addEventListener("click", closeDrawer);
    }

    if (themeToggle) {
      themeToggle.addEventListener("click", function () {
        var current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        applyTheme(current === "dark" ? "light" : "dark");
      });
    }

    // LO filter pills
    var loButtons = document.querySelectorAll("[data-lo-filter]");
    for (var i = 0; i < loButtons.length; i++) {
      loButtons[i].addEventListener("click", function () {
        var selected = this.getAttribute("data-lo-filter") || "ALL";
        state.activeLO = selected;
        state.filteredCollapsed = Object.create(null);
        renderLoFilterButtons();
        renderSidebar();
        if (!state.currentTopicId) {
          renderHome();
        }
      });
    }

    // Sidebar delegated clicks (accordion toggle, filter reset, nav close on mobile)
    var sidebar = document.getElementById("sidebar");
    if (sidebar) {
      sidebar.addEventListener("click", function (ev) {
        var resetBtn = ev.target.closest("#sidebar-filter-reset");
        if (resetBtn) {
          state.activeLO = "ALL";
          state.filteredCollapsed = Object.create(null);
          renderLoFilterButtons();
          renderSidebar();
          if (!state.currentTopicId) {
            renderHome();
          }
          return;
        }

        var toggleBtn = ev.target.closest("[data-toggle-lecture]");
        if (toggleBtn) {
          var lecNum = Number(toggleBtn.getAttribute("data-toggle-lecture"));
          var nextExpanded = !isLectureExpanded(lecNum);
          if (state.activeLO !== "ALL") {
            state.filteredCollapsed[lecNum] = !nextExpanded;
          } else {
            state.expandedLectures[lecNum] = nextExpanded;
          }
          var parent = toggleBtn.closest(".nav-lecture");
          if (parent) {
            parent.classList.toggle("is-expanded", nextExpanded);
            toggleBtn.setAttribute("aria-expanded", nextExpanded ? "true" : "false");
          }
          return;
        }

        var navLink = ev.target.closest("[data-nav-topic]");
        if (navLink && window.innerWidth < 1024) {
          closeDrawer();
        }
      });
    }

    // Main content delegated clicks (mark read, smooth jump chips, code copy)
    var mainContent = document.getElementById("main-content");
    if (mainContent) {
      mainContent.addEventListener("click", function (ev) {
        var readBtn = ev.target.closest("[data-mark-read]");
        if (readBtn) {
          toggleTopicRead(readBtn.getAttribute("data-mark-read"));
          return;
        }

        var jumpBtn = ev.target.closest("[data-jump-target]");
        if (jumpBtn) {
          var targetId = jumpBtn.getAttribute("data-jump-target");
          var targetEl = targetId ? document.getElementById(targetId) : null;
          if (targetEl) {
            var details = targetEl.querySelector("details");
            if (details) {
              details.open = true;
            }
            targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
          }
          return;
        }

        var copyBtn = ev.target.closest(".copy-btn[data-code-idx]");
        if (copyBtn) {
          var idx = Number(copyBtn.getAttribute("data-code-idx"));
          var codeText = state.currentCodeBlocks[idx];
          if (typeof codeText !== "string") {
            return;
          }
          var labelSpan = copyBtn.querySelector("span");
          copyTextWithFallback(codeText, function (ok) {
            copyBtn.classList.toggle("is-copied", ok);
            if (labelSpan) {
              labelSpan.textContent = ok ? "Copied!" : "Press Ctrl+C";
            }
            window.setTimeout(function () {
              copyBtn.classList.remove("is-copied");
              if (labelSpan) {
                labelSpan.textContent = "Copy";
              }
            }, 1800);
          });
        }
      });
    }

    // Search input & dropdown
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        runSearch(searchInput.value);
      });
      searchInput.addEventListener("focus", function () {
        if (searchInput.value.trim()) {
          runSearch(searchInput.value);
        }
      });
      searchInput.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape") {
          closeSearch();
          return;
        }
        if (searchResults && searchResults.hidden) {
          return;
        }
        if (ev.key === "ArrowDown") {
          ev.preventDefault();
          if (state.searchMatches.length === 0) {
            return;
          }
          state.searchSelectedIdx = (state.searchSelectedIdx + 1) % state.searchMatches.length;
          updateSearchSelection();
        } else if (ev.key === "ArrowUp") {
          ev.preventDefault();
          if (state.searchMatches.length === 0) {
            return;
          }
          state.searchSelectedIdx = (state.searchSelectedIdx - 1 + state.searchMatches.length) % state.searchMatches.length;
          updateSearchSelection();
        } else if (ev.key === "Enter" && state.searchSelectedIdx >= 0) {
          ev.preventDefault();
          activateSearchResult(state.searchSelectedIdx);
        }
      });
    }

    if (searchClear && searchInput) {
      searchClear.addEventListener("click", function () {
        searchInput.value = "";
        runSearch("");
        searchInput.focus();
      });
    }

    if (searchResults) {
      searchResults.addEventListener("click", function (ev) {
        var itemBtn = ev.target.closest("[data-search-idx]");
        if (itemBtn) {
          activateSearchResult(Number(itemBtn.getAttribute("data-search-idx")));
        }
      });
    }

    // Close search when clicking outside
    document.addEventListener("click", function (ev) {
      var searchWrap = ev.target.closest(".topbar-search");
      if (!searchWrap) {
        closeSearch();
      }
    });

    // Global Escape handler for modal, drawer, and search
    document.addEventListener("keydown", function (ev) {
      if (ev.key !== "Escape") {
        return;
      }
      if (syncModal && !syncModal.hidden) {
        closeSyncModal();
        return;
      }
      closeSearch();
      closeDrawer();
    });

    // Sync modal controls
    if (syncOpenBtn) {
      syncOpenBtn.addEventListener("click", openSyncModal);
    }
    if (syncCloseBtn) {
      syncCloseBtn.addEventListener("click", closeSyncModal);
    }
    if (syncModal) {
      syncModal.addEventListener("click", function (ev) {
        if (ev.target === syncModal) {
          closeSyncModal();
        }
      });
    }
    if (syncCopyBtn) {
      syncCopyBtn.addEventListener("click", function () {
        var exportEl = document.getElementById("sync-export-text");
        var code = exportEl ? exportEl.value : encodeSyncCode();
        copyTextWithFallback(code, function (ok) {
          if (ok) {
            showSyncStatus("Progress code copied to clipboard!", true);
          } else {
            if (exportEl) {
              exportEl.select();
            }
            showSyncStatus("Auto-copy was blocked. The code is selected — press Ctrl+C (or tap Copy).", false);
          }
        });
      });
    }
    if (syncMergeBtn) {
      syncMergeBtn.addEventListener("click", function () {
        applySyncRestore("merge");
      });
    }
    if (syncReplaceBtn) {
      syncReplaceBtn.addEventListener("click", function () {
        applySyncRestore("replace");
      });
    }

    function handleViewportResize() {
      if (window.innerWidth >= 1024) {
        var sb = document.getElementById("sidebar");
        if (sb && sb.classList.contains("is-open")) {
          closeDrawer();
        } else if (document.body.classList.contains("drawer-open")) {
          document.body.classList.remove("drawer-open");
        }
      }
    }

    window.addEventListener("resize", handleViewportResize);
    window.addEventListener("orientationchange", handleViewportResize);
    window.addEventListener("hashchange", handleRoute);
  }

  function updateSearchSelection() {
    var items = document.querySelectorAll("#search-results .search-result-item");
    for (var i = 0; i < items.length; i++) {
      var selected = i === state.searchSelectedIdx;
      items[i].classList.toggle("is-selected", selected);
      items[i].setAttribute("aria-selected", selected ? "true" : "false");
      if (selected && typeof items[i].scrollIntoView === "function") {
        items[i].scrollIntoView({ block: "nearest" });
      }
    }
  }

  function init() {
    catalog = loadCatalog();
    loadPersistedState();
    buildSearchIndex();
    bindEvents();
    renderLoFilterButtons();
    handleRoute();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
