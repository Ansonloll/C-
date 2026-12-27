(function () {
  "use strict";

  var guide = (window.CPP_GUIDE = window.CPP_GUIDE || {});

  function makeSet(items) {
    var map = Object.create(null);
    for (var i = 0; i < items.length; i++) {
      map[items[i]] = true;
    }
    return map;
  }

  var KEYWORDS = makeSet([
    "alignas", "auto", "break", "case", "catch", "class", "const", "constexpr",
    "continue", "default", "delete", "do", "else", "enum", "explicit", "extern",
    "false", "for", "friend", "goto", "if", "inline", "mutable", "namespace",
    "new", "noexcept", "nullptr", "operator", "override", "private", "protected",
    "public", "return", "sizeof", "static", "static_cast", "dynamic_cast",
    "const_cast", "reinterpret_cast", "struct", "switch", "template", "this",
    "throw", "true", "try", "typedef", "typename", "union", "using", "virtual",
    "volatile", "while"
  ]);

  var TYPES = makeSet([
    "bool", "char", "double", "float", "int", "long", "short", "signed",
    "unsigned", "void", "wchar_t", "size_t", "string", "vector", "list",
    "array", "map", "unordered_map", "ifstream", "ofstream", "fstream",
    "istream", "ostream", "std", "ios", "ios_base", "cout", "cin", "cerr",
    "endl", "getline", "iterator", "pair"
  ]);

  function escapeHtml(text) {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function isIdentStart(ch) {
    return (
      (ch >= "a" && ch <= "z") ||
      (ch >= "A" && ch <= "Z") ||
      ch === "_"
    );
  }

  function isIdentPart(ch) {
    return isIdentStart(ch) || (ch >= "0" && ch <= "9");
  }

  function isDigit(ch) {
    return ch >= "0" && ch <= "9";
  }

  function isHexDigit(ch) {
    return (
      (ch >= "0" && ch <= "9") ||
      (ch >= "a" && ch <= "f") ||
      (ch >= "A" && ch <= "F")
    );
  }

  function isHorizSpace(ch) {
    return ch === " " || ch === "\t";
  }

  function isLineStart(src, idx) {
    var j = idx - 1;
    while (j >= 0 && src[j] !== "\n") {
      if (!isHorizSpace(src[j])) {
        return false;
      }
      j--;
    }
    return true;
  }

  function scanQuoted(src, startIdx, quoteChar) {
    var len = src.length;
    var i = startIdx + 1;
    while (i < len && src[i] !== "\n") {
      var ch = src[i];
      if (ch === "\\") {
        if (i + 1 < len && src[i + 1] !== "\n") {
          i += 2;
        } else {
          i += 1;
        }
      } else if (ch === quoteChar) {
        i += 1;
        break;
      } else {
        i += 1;
      }
    }
    return i;
  }

  function scanRawString(src, quoteIdx) {
    var len = src.length;
    var parenIdx = src.indexOf("(", quoteIdx + 1);
    if (parenIdx === -1) {
      return -1;
    }
    var delim = src.slice(quoteIdx + 1, parenIdx);
    for (var d = 0; d < delim.length; d++) {
      var dc = delim[d];
      if (dc === " " || dc === "\t" || dc === "\n" || dc === "\\" || dc === ")") {
        return -1;
      }
    }
    var closeMarker = ")" + delim + '"';
    var closeIdx = src.indexOf(closeMarker, parenIdx + 1);
    if (closeIdx === -1) {
      return len;
    }
    return closeIdx + closeMarker.length;
  }

  function scanBlockComment(src, startIdx) {
    var len = src.length;
    var i = startIdx + 2;
    while (i < len) {
      if (src[i] === "*" && i + 1 < len && src[i + 1] === "/") {
        return i + 2;
      }
      i += 1;
    }
    return len;
  }

  function scanLineComment(src, startIdx) {
    var len = src.length;
    var i = startIdx + 2;
    while (i < len && src[i] !== "\n") {
      i += 1;
    }
    return i;
  }

  function scanNumber(src, startIdx) {
    var len = src.length;
    var i = startIdx;

    if (src[i] === "0" && i + 1 < len && (src[i + 1] === "x" || src[i + 1] === "X")) {
      i += 2;
      while (i < len && (isHexDigit(src[i]) || src[i] === "'")) {
        i += 1;
      }
    } else if (src[i] === "0" && i + 1 < len && (src[i + 1] === "b" || src[i + 1] === "B")) {
      i += 2;
      while (i < len && (src[i] === "0" || src[i] === "1" || src[i] === "'")) {
        i += 1;
      }
    } else {
      while (i < len && (isDigit(src[i]) || src[i] === "'")) {
        i += 1;
      }
      if (i < len && src[i] === ".") {
        i += 1;
        while (i < len && (isDigit(src[i]) || src[i] === "'")) {
          i += 1;
        }
      }
      if (i < len && (src[i] === "e" || src[i] === "E")) {
        var exp = i + 1;
        if (exp < len && (src[exp] === "+" || src[exp] === "-")) {
          exp += 1;
        }
        if (exp < len && isDigit(src[exp])) {
          i = exp;
          while (i < len && (isDigit(src[i]) || src[i] === "'")) {
            i += 1;
          }
        }
      }
    }

    while (
      i < len &&
      (src[i] === "u" || src[i] === "U" || src[i] === "l" || src[i] === "L" || src[i] === "f" || src[i] === "F")
    ) {
      i += 1;
    }
    return i;
  }

  function scanPreprocessor(src, startIdx, tokens) {
    var len = src.length;
    var i = startIdx + 1;
    while (i < len && isHorizSpace(src[i])) {
      i += 1;
    }
    var nameStart = i;
    while (i < len && isIdentPart(src[i])) {
      i += 1;
    }
    var directiveName = src.slice(nameStart, i);
    tokens.push({ cls: "tok-preproc", text: src.slice(startIdx, i) });

    if (directiveName === "include" || directiveName === "include_next") {
      var spaceStart = i;
      while (i < len && isHorizSpace(src[i])) {
        i += 1;
      }
      if (i > spaceStart) {
        tokens.push({ cls: null, text: src.slice(spaceStart, i) });
      }
      if (i < len && src[i] === "<") {
        var hdrStart = i;
        i += 1;
        while (i < len && src[i] !== "\n" && src[i] !== ">") {
          i += 1;
        }
        if (i < len && src[i] === ">") {
          i += 1;
        }
        tokens.push({ cls: "tok-string", text: src.slice(hdrStart, i) });
      } else if (i < len && src[i] === '"') {
        var qEnd = scanQuoted(src, i, '"');
        tokens.push({ cls: "tok-string", text: src.slice(i, qEnd) });
        i = qEnd;
      }
    }

    var chunkStart = i;
    while (i < len && src[i] !== "\n") {
      if (src[i] === "/" && i + 1 < len && src[i + 1] === "/") {
        if (i > chunkStart) {
          var preText = src.slice(chunkStart, i);
          var trimmed = preText.replace(/[ \t]+$/, "");
          if (trimmed.length > 0) {
            tokens.push({ cls: "tok-preproc", text: trimmed });
          }
          if (trimmed.length < preText.length) {
            tokens.push({ cls: null, text: preText.slice(trimmed.length) });
          }
        }
        var lcEnd = scanLineComment(src, i);
        tokens.push({ cls: "tok-comment", text: src.slice(i, lcEnd) });
        return lcEnd;
      }
      if (src[i] === "/" && i + 1 < len && src[i + 1] === "*") {
        if (i > chunkStart) {
          var preBeforeBlock = src.slice(chunkStart, i);
          var trimmedBlock = preBeforeBlock.replace(/[ \t]+$/, "");
          if (trimmedBlock.length > 0) {
            tokens.push({ cls: "tok-preproc", text: trimmedBlock });
          }
          if (trimmedBlock.length < preBeforeBlock.length) {
            tokens.push({ cls: null, text: preBeforeBlock.slice(trimmedBlock.length) });
          }
        }
        var bcEnd = scanBlockComment(src, i);
        tokens.push({ cls: "tok-comment", text: src.slice(i, bcEnd) });
        i = bcEnd;
        chunkStart = i;
        continue;
      }
      if (src[i] === '"' || src[i] === "'") {
        if (i > chunkStart) {
          tokens.push({ cls: "tok-preproc", text: src.slice(chunkStart, i) });
        }
        var strEnd = scanQuoted(src, i, src[i]);
        tokens.push({ cls: "tok-string", text: src.slice(i, strEnd) });
        i = strEnd;
        chunkStart = i;
        continue;
      }
      if (src[i] === "\\" && i + 1 < len && src[i + 1] === "\n") {
        i += 2;
        continue;
      }
      i += 1;
    }

    if (i > chunkStart) {
      tokens.push({ cls: "tok-preproc", text: src.slice(chunkStart, i) });
    }
    return i;
  }

  /**
   * Single-pass C++ tokenizer returning an array of { cls, text } segments.
   * Never chains regex replacements over previously emitted HTML.
   */
  function tokenizeCpp(rawCode) {
    var src = String(rawCode == null ? "" : rawCode).replace(/\r\n?/g, "\n");
    var len = src.length;
    var tokens = [];
    var plainStart = -1;
    var i = 0;

    function flushPlain(endIdx) {
      if (plainStart !== -1 && endIdx > plainStart) {
        tokens.push({ cls: null, text: src.slice(plainStart, endIdx) });
      }
      plainStart = -1;
    }

    while (i < len) {
      var ch = src[i];

      // Line comments // ...
      if (ch === "/" && i + 1 < len && src[i + 1] === "/") {
        flushPlain(i);
        var lcEnd = scanLineComment(src, i);
        tokens.push({ cls: "tok-comment", text: src.slice(i, lcEnd) });
        i = lcEnd;
        continue;
      }

      // Block comments /* ... */
      if (ch === "/" && i + 1 < len && src[i + 1] === "*") {
        flushPlain(i);
        var bcEnd = scanBlockComment(src, i);
        tokens.push({ cls: "tok-comment", text: src.slice(i, bcEnd) });
        i = bcEnd;
        continue;
      }

      // Preprocessor directives at start of line
      if (ch === "#" && isLineStart(src, i)) {
        flushPlain(i);
        i = scanPreprocessor(src, i, tokens);
        continue;
      }

      // String and character literals
      if (ch === '"' || ch === "'") {
        flushPlain(i);
        var qEnd = scanQuoted(src, i, ch);
        tokens.push({ cls: "tok-string", text: src.slice(i, qEnd) });
        i = qEnd;
        continue;
      }

      // Numbers (including .5f)
      if (isDigit(ch) || (ch === "." && i + 1 < len && isDigit(src[i + 1]))) {
        flushPlain(i);
        var numEnd = scanNumber(src, i);
        tokens.push({ cls: "tok-number", text: src.slice(i, numEnd) });
        i = numEnd;
        continue;
      }

      // Identifiers, string prefixes, keywords, types, and function calls
      if (isIdentStart(ch)) {
        var idStart = i;
        i += 1;
        while (i < len && isIdentPart(src[i])) {
          i += 1;
        }
        var word = src.slice(idStart, i);

        // C++11 raw string literals: R"delim(...)delim" / u8R"..." / LR"..." / uR"..." / UR"..."
        if (
          (word === "R" || word === "LR" || word === "uR" || word === "UR" || word === "u8R") &&
          i < len &&
          src[i] === '"'
        ) {
          var rawEnd = scanRawString(src, i);
          if (rawEnd !== -1) {
            flushPlain(idStart);
            tokens.push({ cls: "tok-string", text: src.slice(idStart, rawEnd) });
            i = rawEnd;
            continue;
          }
        }

        // Prefixed string/char literals: u8"...", L"...", u"...", U"...", L'...', u'...', U'...'
        if (
          (word === "L" || word === "u" || word === "U" || word === "u8") &&
          i < len &&
          (src[i] === '"' || (word !== "u8" && src[i] === "'"))
        ) {
          flushPlain(idStart);
          var prefEnd = scanQuoted(src, i, src[i]);
          tokens.push({ cls: "tok-string", text: src.slice(idStart, prefEnd) });
          i = prefEnd;
          continue;
        }

        if (KEYWORDS[word] === true) {
          flushPlain(idStart);
          tokens.push({ cls: "tok-keyword", text: word });
          continue;
        }

        if (TYPES[word] === true) {
          flushPlain(idStart);
          tokens.push({ cls: "tok-type", text: word });
          continue;
        }

        var lookahead = i;
        while (lookahead < len && isHorizSpace(src[lookahead])) {
          lookahead += 1;
        }
        if (lookahead < len && src[lookahead] === "(") {
          flushPlain(idStart);
          tokens.push({ cls: "tok-fn", text: word });
          continue;
        }

        if (plainStart === -1) {
          plainStart = idStart;
        }
        continue;
      }

      if (plainStart === -1) {
        plainStart = i;
      }
      i += 1;
    }

    flushPlain(len);
    return tokens;
  }

  function highlightCpp(rawCode) {
    var tokens = tokenizeCpp(rawCode);
    var out = [];
    for (var i = 0; i < tokens.length; i++) {
      var tok = tokens[i];
      var safe = escapeHtml(tok.text);
      if (tok.cls) {
        out.push('<span class="' + tok.cls + '">' + safe + "</span>");
      } else {
        out.push(safe);
      }
    }
    return out.join("");
  }

  function renderCodeLines(rawCode) {
    var tokens = tokenizeCpp(rawCode);
    var lines = [[]];

    for (var i = 0; i < tokens.length; i++) {
      var tok = tokens[i];
      var parts = tok.text.split("\n");
      for (var p = 0; p < parts.length; p++) {
        if (p > 0) {
          lines.push([]);
        }
        if (parts[p].length > 0) {
          var safe = escapeHtml(parts[p]);
          if (tok.cls) {
            lines[lines.length - 1].push('<span class="' + tok.cls + '">' + safe + "</span>");
          } else {
            lines[lines.length - 1].push(safe);
          }
        }
      }
    }

    var out = new Array(lines.length);
    for (var l = 0; l < lines.length; l++) {
      out[l] = '<span class="code-line">' + lines[l].join("") + "</span>";
    }
    return out.join("");
  }

  guide.highlightCpp = highlightCpp;
  guide.renderCodeLines = renderCodeLines;
})();
