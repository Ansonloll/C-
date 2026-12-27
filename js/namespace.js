(function () {
  "use strict";

  var existing = window.CPP_GUIDE && typeof window.CPP_GUIDE === "object" ? window.CPP_GUIDE : {};

  function escapeHtmlPlaceholder(text) {
    return String(text == null ? "" : text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function enrichTopic(lecture, topic) {
    return Object.assign({}, topic, {
      lectureId: lecture.id,
      lectureNumber: lecture.number,
      lectureTitle: lecture.title
    });
  }

  var guide = {
    syllabus: existing.syllabus !== undefined ? existing.syllabus : null,
    lectures: Array.isArray(existing.lectures) ? existing.lectures : [],
    diagrams: existing.diagrams && typeof existing.diagrams === "object" ? existing.diagrams : {},
    highlightCpp: typeof existing.highlightCpp === "function"
      ? existing.highlightCpp
      : function (code) {
          return escapeHtmlPlaceholder(code);
        },
    renderCodeLines: typeof existing.renderCodeLines === "function"
      ? existing.renderCodeLines
      : function (code) {
          var lines = String(code == null ? "" : code).replace(/\r\n?/g, "\n").split("\n");
          return lines
            .map(function (line, idx) {
              return (
                '<div class="code-line">' +
                '<span class="code-ln">' + (idx + 1) + "</span>" +
                '<span class="code-src">' + escapeHtmlPlaceholder(line) + "</span>" +
                "</div>"
              );
            })
            .join("");
        },

    registerSyllabus: function (data) {
      guide.syllabus = data;
      return data;
    },

    registerLecture: function (data) {
      if (!data || typeof data !== "object") {
        return null;
      }
      var replaced = false;
      for (var i = 0; i < guide.lectures.length; i++) {
        if (guide.lectures[i] && guide.lectures[i].id === data.id) {
          guide.lectures[i] = data;
          replaced = true;
          break;
        }
      }
      if (!replaced) {
        guide.lectures.push(data);
      }
      guide.lectures.sort(function (a, b) {
        return Number(a && a.number) - Number(b && b.number);
      });
      return data;
    },

    registerDiagrams: function (map) {
      if (!map || typeof map !== "object") {
        return guide.diagrams;
      }
      var keys = Object.keys(map);
      for (var i = 0; i < keys.length; i++) {
        var key = keys[i];
        guide.diagrams[key] = map[key];
      }
      return guide.diagrams;
    },

    getAllTopics: function () {
      var result = [];
      for (var i = 0; i < guide.lectures.length; i++) {
        var lecture = guide.lectures[i];
        if (!lecture || !Array.isArray(lecture.topics)) {
          continue;
        }
        for (var j = 0; j < lecture.topics.length; j++) {
          result.push(enrichTopic(lecture, lecture.topics[j]));
        }
      }
      return result;
    },

    getTopicById: function (topicId) {
      if (!topicId) {
        return null;
      }
      for (var i = 0; i < guide.lectures.length; i++) {
        var lecture = guide.lectures[i];
        if (!lecture || !Array.isArray(lecture.topics)) {
          continue;
        }
        for (var j = 0; j < lecture.topics.length; j++) {
          var topic = lecture.topics[j];
          if (topic && topic.id === topicId) {
            return enrichTopic(lecture, topic);
          }
        }
      }
      return null;
    }
  };

  window.CPP_GUIDE = guide;
})();
