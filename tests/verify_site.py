"""Verification harness for the EEEE2065 C++ study website."""

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
import xml.etree.ElementTree as ET
from pathlib import Path

SITE_ROOT = Path(__file__).resolve().parent.parent
JS_DIR = SITE_ROOT / "js"
CSS_DIR = SITE_ROOT / "css"
DATA_DIR = SITE_ROOT / "data"

JSON_START_MARKER = "/*JSON_START*/"
JSON_END_MARKER = "/*JSON_END*/"

FORBIDDEN_SPOILER_WORDS = [
    "BankAccount",
    "ContactManager",
    "Barracuda",
    "simCircuit",
    "convertBase",
    "Coord",
    "DISPROPORTIONATE",
    "bookGenre",
    "historyGenre",
]

SPOILER_REGEX = re.compile(
    r"\b(?:" + "|".join(re.escape(word) for word in FORBIDDEN_SPOILER_WORDS) + r")\b",
    re.IGNORECASE,
)

EXPECTED_DIAGRAM_IDS = [
    "build-pipeline",
    "pop-vs-oop",
    "memory-layout",
    "cbv-vs-cbr",
    "scope-masking",
    "access-specifiers",
    "polymorphism-map",
    "stl-containers",
    "inheritance-5-types",
    "inheritance-visibility",
    "ctor-dtor-order",
]

VALID_EXAM_LOS = {"LO1", "LO2", "LO3", "LO5"}
VALID_LAB_LOS = {"LO4", "LO6"}
VALID_BLOCK_TYPES = {"paragraph", "bullets", "table", "diagram", "code", "callout"}

EXTERNAL_URL_ATTR_REGEX = re.compile(
    r"""<(?:script|link)\b[^>]*(?:src|href)\s*=\s*["'](?:https?:)?//""",
    re.IGNORECASE,
)
CSS_EXTERNAL_URL_REGEX = re.compile(
    r"""url\(\s*["']?\s*(?:https?:)?//""",
    re.IGNORECASE,
)
CSS_IMPORT_REGEX = re.compile(
    r"""@import\b""",
    re.IGNORECASE,
)
DISALLOWED_MODULE_OR_FETCH_REGEX = re.compile(
    r"""type\s*=\s*["']module["']|\bfetch\s*\(""",
    re.IGNORECASE,
)
JS_MODULE_SYNTAX_REGEX = re.compile(
    r"""^\s*(?:export|import)\s+""",
    re.MULTILINE,
)

REQUIRED_SVG_VARS = (
    "--svg-surface",
    "--svg-panel",
    "--svg-border",
    "--svg-text",
    "--svg-muted",
    "--svg-accent",
    "--svg-accent-soft",
    "--svg-blue",
    "--svg-blue-soft",
    "--svg-warn",
    "--svg-warn-soft",
    "--svg-danger",
    "--svg-danger-soft",
)

EXPECTED_SCRIPT_ORDER = [
    "js/namespace.js",
    "js/highlighter.js",
    "js/diagrams.js",
    "data/syllabus.js",
] + [f"data/lecture{n}.js" for n in range(1, 10)] + [
    "js/app.js",
]


def extract_json_envelope(path):
    """Extract and parse strict JSON wrapped between /*JSON_START*/ and /*JSON_END*/."""
    file_path = Path(path)
    text = file_path.read_text(encoding="utf-8")
    start_idx = text.find(JSON_START_MARKER)
    if start_idx == -1:
        raise ValueError(f"Missing {JSON_START_MARKER} marker in {file_path}")
    end_idx = text.find(JSON_END_MARKER, start_idx + len(JSON_START_MARKER))
    if end_idx == -1:
        raise ValueError(f"Missing {JSON_END_MARKER} marker in {file_path}")
    raw_json = text[start_idx + len(JSON_START_MARKER) : end_idx].strip()
    return json.loads(raw_json)


def find_gpp():
    """Locate the g++ compiler executable, preferring MSYS2 UCRT64 over legacy MinGW."""
    candidates = [
        Path(sys.executable).parent / "g++.exe",
        Path.home() / "AppData" / "Local" / "Programs" / "msys64" / "ucrt64" / "bin" / "g++.exe",
    ]
    for candidate in candidates:
        if candidate.exists():
            return str(candidate)
    which_gpp = shutil.which("g++")
    if which_gpp:
        return which_gpp
    fallback = Path(r"C:\MinGW\bin\g++.exe")
    if fallback.exists():
        return str(fallback)
    return None


def simulate_format_inline(raw):
    """Python mirror of js/app.js formatInline() for inline-markdown regression checks."""
    escaped = (
        str("" if raw is None else raw)
        .replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace('"', "&quot;")
        .replace("'", "&#39;")
    )
    codes = []

    def stash_code(match):
        idx = len(codes)
        codes.append(f'<code class="inline-code">{match.group(1)}</code>')
        return f"\x01C{idx}\x01"

    s = re.sub(r"`([^`\n]+)`", stash_code, escaped)
    s = re.sub(r"\*\*\*((?:(?!\*\*\*).)+)\*\*\*", r"<strong><em>\1</em></strong>", s)
    s = re.sub(r"\*\*((?:(?!\*\*).)+)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"(^|[^*])\*([^\s*](?:[^*\n]*?[^\s*])?)\*(?!\*)", r"\1<em>\2</em>", s)
    return re.sub(r"\x01C(\d+)\x01", lambda m: codes[int(m.group(1))], s)


def load_syllabus():
    """Load and parse study-site/data/syllabus.js."""
    return extract_json_envelope(DATA_DIR / "syllabus.js")


class CoreTests(unittest.TestCase):
    """Core namespace bootstrap and syllabus registry checks."""

    def test_namespace_js_exists_and_exposes_api(self):
        ns_path = JS_DIR / "namespace.js"
        self.assertTrue(ns_path.is_file(), f"Missing {ns_path}")
        content = ns_path.read_text(encoding="utf-8")

        for symbol in (
            "window.CPP_GUIDE",
            "registerSyllabus",
            "registerLecture",
            "registerDiagrams",
            "getAllTopics",
            "getTopicById",
        ):
            self.assertIn(symbol, content, f"Missing '{symbol}' in namespace.js")

        self.assertIsNone(
            DISALLOWED_MODULE_OR_FETCH_REGEX.search(content),
            "namespace.js must not use type=\"module\" or fetch()",
        )
        self.assertIsNone(
            JS_MODULE_SYNTAX_REGEX.search(content),
            "namespace.js must not use ES module import/export syntax",
        )

    def test_syllabus_js_structure_and_manifest(self):
        syllabus_path = DATA_DIR / "syllabus.js"
        self.assertTrue(syllabus_path.is_file(), f"Missing {syllabus_path}")
        text = syllabus_path.read_text(encoding="utf-8")
        self.assertIn(
            "window.CPP_GUIDE.registerSyllabus(",
            text,
            "syllabus.js must call window.CPP_GUIDE.registerSyllabus(...)",
        )
        self.assertIsNone(
            SPOILER_REGEX.search(text),
            "syllabus.js contains a forbidden past-paper spoiler word",
        )

        data = extract_json_envelope(syllabus_path)
        self.assertEqual(data.get("courseCode"), "EEEE2065")
        self.assertEqual(
            data.get("courseName"),
            "Design and Implementation of Engineering Software (C++)",
        )
        self.assertEqual(data.get("institution"), "University of Nottingham Malaysia")
        self.assertEqual(data.get("academicYear"), "2026-2027")
        self.assertEqual(data.get("examWeight"), "50%")
        self.assertEqual(
            data.get("examStructure"),
            "4 equal exam questions (12.5% each) mapped to LO1, LO2, LO3, and LO5",
        )

        exam_los = data.get("examLOs")
        self.assertIsInstance(exam_los, list)
        self.assertEqual(len(exam_los), 4)
        self.assertEqual([lo.get("id") for lo in exam_los], ["LO1", "LO2", "LO3", "LO5"])
        for idx, lo in enumerate(exam_los, start=1):
            self.assertEqual(lo.get("weight"), "12.5%")
            self.assertEqual(lo.get("questionLabel"), f"Exam Q{idx}")
            for field in ("title", "description", "focusSummary"):
                self.assertTrue(
                    isinstance(lo.get(field), str) and lo[field].strip(),
                    f"examLOs[{idx - 1}].{field} must be a non-empty string",
                )

        lab_los = data.get("labOnlyLOs")
        self.assertIsInstance(lab_los, list)
        self.assertEqual([lo.get("id") for lo in lab_los], ["LO4", "LO6"])

        self.assertEqual(data.get("diagramIds"), EXPECTED_DIAGRAM_IDS)
        self.assertEqual(len(data.get("diagramIds", [])), 11)

        topics = data.get("expectedTopics")
        self.assertIsInstance(topics, list)
        self.assertEqual(len(topics), 41, "expectedTopics must contain exactly 41 entries")

        seen_ids = set()
        seen_lectures = set()
        for topic in topics:
            tid = topic.get("id")
            self.assertTrue(isinstance(tid, str) and tid, "Topic id must be non-empty")
            self.assertNotIn(tid, seen_ids, f"Duplicate topic id: {tid}")
            seen_ids.add(tid)

            lec_num = topic.get("lectureNumber")
            self.assertIsInstance(lec_num, int)
            self.assertIn(lec_num, range(1, 10))
            seen_lectures.add(lec_num)
            self.assertEqual(topic.get("lectureId"), f"l{lec_num}")

            self.assertTrue(
                isinstance(topic.get("code"), str) and topic["code"].strip(),
                f"Topic {tid} code must be non-empty",
            )
            self.assertTrue(
                isinstance(topic.get("title"), str) and topic["title"].strip(),
                f"Topic {tid} title must be non-empty",
            )

            exam_tags = topic.get("examLOs")
            lab_tags = topic.get("labLOs")
            self.assertIsInstance(exam_tags, list)
            self.assertIsInstance(lab_tags, list)
            for tag in exam_tags:
                self.assertIn(tag, VALID_EXAM_LOS, f"Invalid examLO {tag} on {tid}")
            for tag in lab_tags:
                self.assertIn(tag, VALID_LAB_LOS, f"Invalid labLO {tag} on {tid}")

        self.assertEqual(seen_lectures, set(range(1, 10)))


class HighlighterTests(unittest.TestCase):
    """Tests for offline single-pass C++ syntax highlighter in js/highlighter.js."""

    TOKEN_CLASSES = (
        "tok-comment",
        "tok-preproc",
        "tok-string",
        "tok-keyword",
        "tok-type",
        "tok-number",
        "tok-fn",
    )

    REQUIRED_KEYWORDS = (
        "alignas", "auto", "break", "case", "catch", "class", "const", "constexpr",
        "continue", "default", "delete", "do", "else", "enum", "explicit", "extern",
        "false", "for", "friend", "goto", "if", "inline", "mutable", "namespace",
        "new", "noexcept", "nullptr", "operator", "override", "private", "protected",
        "public", "return", "sizeof", "static", "static_cast", "dynamic_cast",
        "const_cast", "reinterpret_cast", "struct", "switch", "template", "this",
        "throw", "true", "try", "typedef", "typename", "union", "using", "virtual",
        "volatile", "while",
    )

    REQUIRED_TYPES = (
        "bool", "char", "double", "float", "int", "long", "short", "signed",
        "unsigned", "void", "wchar_t", "size_t", "string", "vector", "list",
        "array", "map", "unordered_map", "ifstream", "ofstream", "fstream",
        "istream", "ostream", "std", "ios", "ios_base", "cout", "cin", "cerr",
        "endl", "getline", "iterator", "pair",
    )

    def test_highlighter_js_exists_and_attaches_api(self):
        hl_path = JS_DIR / "highlighter.js"
        self.assertTrue(hl_path.is_file(), f"Missing {hl_path}")
        content = hl_path.read_text(encoding="utf-8")

        self.assertIn("window.CPP_GUIDE", content)
        self.assertRegex(
            content,
            r"\.highlightCpp\s*=",
            "highlighter.js must attach highlightCpp onto window.CPP_GUIDE",
        )
        self.assertRegex(
            content,
            r"\.renderCodeLines\s*=",
            "highlighter.js must attach renderCodeLines onto window.CPP_GUIDE",
        )

        self.assertIsNone(
            DISALLOWED_MODULE_OR_FETCH_REGEX.search(content),
            "highlighter.js must not use type=\"module\" or fetch()",
        )
        self.assertIsNone(
            JS_MODULE_SYNTAX_REGEX.search(content),
            "highlighter.js must not use ES module import/export syntax",
        )

    def test_token_classes_keywords_types_and_code_line(self):
        hl_path = JS_DIR / "highlighter.js"
        self.assertTrue(hl_path.is_file(), f"Missing {hl_path}")
        content = hl_path.read_text(encoding="utf-8")

        for tok_cls in self.TOKEN_CLASSES:
            self.assertIn(tok_cls, content, f"Missing token class '{tok_cls}' in highlighter.js")
        self.assertIn("code-line", content, "Missing 'code-line' wrapper class in highlighter.js")

        for kw in self.REQUIRED_KEYWORDS:
            self.assertRegex(
                content,
                rf"""["']{re.escape(kw)}["']""",
                f"Missing C++ keyword '{kw}' in highlighter.js",
            )
        for tp in self.REQUIRED_TYPES:
            self.assertRegex(
                content,
                rf"""["']{re.escape(tp)}["']""",
                f"Missing C++ type/STL symbol '{tp}' in highlighter.js",
            )

    def test_html_escaping_single_pass_scanner_and_multiline_lines(self):
        hl_path = JS_DIR / "highlighter.js"
        self.assertTrue(hl_path.is_file(), f"Missing {hl_path}")
        content = hl_path.read_text(encoding="utf-8")

        for entity in ("&amp;", "&lt;", "&gt;"):
            self.assertIn(entity, content, f"Missing HTML escape entity '{entity}' in highlighter.js")

        # Verify single-pass character/index scanner loop rather than chained regex replacements over HTML
        self.assertRegex(
            content,
            r"while\s*\(\s*[a-zA-Z_$][\w$]*\s*<\s*[a-zA-Z_$][\w$]*",
            "highlighter.js must use a single-pass index scanner loop",
        )
        self.assertNotRegex(
            content,
            r"<span[^>]*>.*\.replace\s*\(",
            "highlighter.js must not chain .replace() over already-wrapped <span> HTML",
        )

        # Verify newline normalization and per-line splitting for multi-line tokens (e.g. /* ... */)
        self.assertRegex(
            content,
            r"\\r\\n",
            "highlighter.js must normalize CRLF newlines",
        )
        self.assertRegex(
            content,
            r"""\.split\(\s*["']\\n["']\s*\)""",
            "renderCodeLines must split multi-line tokens/output across '\\n' to keep per-line spans balanced",
        )
        self.assertIn(
            '<span class="code-line">',
            content,
            "renderCodeLines must wrap each line in <span class=\"code-line\">...</span>",
        )


class DiagramsTests(unittest.TestCase):
    """Tests for inline SVG diagram library in js/diagrams.js."""

    def test_diagrams_js_constraints_and_registration(self):
        diag_path = JS_DIR / "diagrams.js"
        self.assertTrue(diag_path.is_file(), f"Missing {diag_path}")
        content = diag_path.read_text(encoding="utf-8")

        self.assertIn(
            "window.CPP_GUIDE.registerDiagrams(",
            content,
            "diagrams.js must call window.CPP_GUIDE.registerDiagrams(...)",
        )
        self.assertIsNone(
            DISALLOWED_MODULE_OR_FETCH_REGEX.search(content),
            "diagrams.js must not use type=\"module\" or fetch()",
        )
        self.assertIsNone(
            JS_MODULE_SYNTAX_REGEX.search(content),
            "diagrams.js must not use ES module import/export syntax",
        )

        spoiler_match = SPOILER_REGEX.search(content)
        self.assertIsNone(
            spoiler_match,
            f"Forbidden spoiler word '{spoiler_match.group(0) if spoiler_match else ''}' in diagrams.js",
        )

    def test_diagrams_manifest_and_svgs(self):
        diag_path = JS_DIR / "diagrams.js"
        self.assertTrue(diag_path.is_file(), f"Missing {diag_path}")

        syllabus = load_syllabus()
        expected_ids = syllabus["diagramIds"]
        data = extract_json_envelope(diag_path)
        self.assertIsInstance(data, dict, "diagrams.js JSON envelope must be an object")

        actual_keys = set(data.keys())
        expected_key_set = set(expected_ids)
        self.assertEqual(
            actual_keys,
            expected_key_set,
            f"diagrams.js keys mismatch: missing={sorted(expected_key_set - actual_keys)}, "
            f"extra={sorted(actual_keys - expected_key_set)}",
        )
        self.assertEqual(len(data), 11)

        global_ids = {}
        viewbox_re = re.compile(r"^\s*-?\d+(?:\.\d+)?\s+-?\d+(?:\.\d+)?\s+\d+(?:\.\d+)?\s+\d+(?:\.\d+)?\s*$")
        url_ref_re = re.compile(r"url\(\s*#([^)\s'\"]+)\s*\)")
        external_url_re = re.compile(r"https?://", re.IGNORECASE)

        for diagram_id in expected_ids:
            svg = data[diagram_id]
            self.assertTrue(
                isinstance(svg, str) and svg.strip(),
                f"Diagram '{diagram_id}' must be a non-empty SVG string",
            )
            try:
                root = ET.fromstring(svg)
            except ET.ParseError as exc:
                self.fail(f"Diagram '{diagram_id}' is not well-formed XML: {exc}")

            local_root_tag = root.tag.split("}")[-1]
            self.assertEqual(
                local_root_tag,
                "svg",
                f"Diagram '{diagram_id}' root tag must be 'svg', got '{root.tag}'",
            )

            view_box = root.attrib.get("viewBox", "")
            self.assertTrue(
                bool(viewbox_re.match(view_box)),
                f"Diagram '{diagram_id}' must have a valid viewBox, got '{view_box}'",
            )
            self.assertEqual(
                root.attrib.get("role"),
                "img",
                f"Diagram '{diagram_id}' must have role=\"img\"",
            )
            aria_label = root.attrib.get("aria-label", "")
            self.assertTrue(
                isinstance(aria_label, str) and aria_label.strip(),
                f"Diagram '{diagram_id}' must have a non-empty aria-label",
            )
            self.assertIn(
                "var(--svg-",
                svg,
                f"Diagram '{diagram_id}' must use CSS custom properties (--svg-*) for Light/Dark theming",
            )

            # Reject external references inside XML text/comments/attributes
            # (allow standard xmlns="http://www.w3.org/2000/svg" declaration on <svg>).
            local_ids = set()
            url_refs = []
            for elem in root.iter():
                tag_name = elem.tag.split("}")[-1].lower()
                self.assertNotEqual(
                    tag_name,
                    "script",
                    f"Diagram '{diagram_id}' must not contain <script> elements",
                )
                self.assertNotEqual(
                    tag_name,
                    "foreignobject",
                    f"Diagram '{diagram_id}' must not contain <foreignObject> elements",
                )
                for attr_name, attr_val in elem.attrib.items():
                    attr_local = attr_name.split("}")[-1].lower()
                    if attr_local == "id" and attr_val:
                        self.assertNotIn(
                            attr_val,
                            local_ids,
                            f"Duplicate id '{attr_val}' inside diagram '{diagram_id}'",
                        )
                        self.assertNotIn(
                            attr_val,
                            global_ids,
                            f"ID collision '{attr_val}' between '{global_ids.get(attr_val)}' and '{diagram_id}'",
                        )
                        local_ids.add(attr_val)
                        global_ids[attr_val] = diagram_id

                    # ElementTree already strips xmlns="..." from attrib; guard just in case.
                    if attr_local != "xmlns" and not attr_name.startswith("xmlns:"):
                        self.assertIsNone(
                            external_url_re.search(attr_val),
                            f"External URL '{attr_val}' forbidden in diagram '{diagram_id}' attribute '{attr_name}'",
                        )
                        for match in url_ref_re.finditer(attr_val):
                            url_refs.append(match.group(1))

                if elem.text:
                    self.assertIsNone(
                        external_url_re.search(elem.text),
                        f"External URL forbidden in diagram '{diagram_id}' element text",
                    )
                if elem.tail:
                    self.assertIsNone(
                        external_url_re.search(elem.tail),
                        f"External URL forbidden in diagram '{diagram_id}' element tail text",
                    )

            for ref_id in url_refs:
                self.assertIn(
                    ref_id,
                    local_ids,
                    f"Diagram '{diagram_id}' references missing local id '#{ref_id}'",
                )


class UiTests(unittest.TestCase):
    """Static contract tests for index.html, css/styles.css, js/app.js, and README.md."""

    def test_ui_files_exist(self):
        for rel in ("index.html", "css/styles.css", "js/app.js", "README.md"):
            fpath = SITE_ROOT / rel
            self.assertTrue(fpath.is_file(), f"Missing {fpath}")

    def test_index_html_shell_and_script_order(self):
        index_path = SITE_ROOT / "index.html"
        self.assertTrue(index_path.is_file(), f"Missing {index_path}")
        html = index_path.read_text(encoding="utf-8")

        self.assertIn("viewport-fit=cover", html, "index.html must include viewport-fit=cover")
        self.assertIn(
            'name="apple-mobile-web-app-capable"',
            html,
            "index.html must include apple-mobile-web-app-capable meta tag",
        )
        self.assertIn("EEEE2065 C++ Study Guide", html)
        self.assertIsNone(
            EXTERNAL_URL_ATTR_REGEX.search(html),
            "index.html must not reference external http(s) scripts or stylesheets",
        )
        self.assertIsNone(
            DISALLOWED_MODULE_OR_FETCH_REGEX.search(html),
            "index.html must not use type=\"module\" or fetch()",
        )
        self.assertIsNone(
            SPOILER_REGEX.search(html),
            "index.html contains a forbidden past-paper spoiler word",
        )

        # Required shell IDs
        for elem_id in (
            "menu-toggle",
            "search-input",
            "search-results",
            "theme-toggle",
            "sidebar",
            "sync-open-btn",
            "main-content",
            "sync-modal",
            "sync-status",
        ):
            self.assertRegex(
                html,
                rf"""id\s*=\s*["']{re.escape(elem_id)}["']""",
                f"index.html missing required id='{elem_id}'",
            )

        # Verify exact classic <script defer src="..."> loading order
        script_tags = re.findall(r"<script\b[^>]*>", html, re.IGNORECASE)
        self.assertEqual(
            len(script_tags),
            len(EXPECTED_SCRIPT_ORDER),
            f"Expected {len(EXPECTED_SCRIPT_ORDER)} script tags in index.html, found {len(script_tags)}",
        )
        loaded_srcs = []
        for tag in script_tags:
            self.assertRegex(
                tag,
                r"\bdefer\b",
                f"Script tag must use defer attribute: {tag}",
            )
            self.assertNotRegex(
                tag,
                r"""type\s*=\s*["']module["']""",
                f"Script tag must not be type=\"module\": {tag}",
            )
            src_match = re.search(r"""src\s*=\s*["']([^"']+)["']""", tag, re.IGNORECASE)
            self.assertIsNotNone(src_match, f"Script tag missing src attribute: {tag}")
            loaded_srcs.append(src_match.group(1))

        self.assertEqual(
            loaded_srcs,
            EXPECTED_SCRIPT_ORDER,
            "index.html <script defer> order does not match required dependency order",
        )

    def test_app_js_safety_and_routing_contracts(self):
        app_path = JS_DIR / "app.js"
        self.assertTrue(app_path.is_file(), f"Missing {app_path}")
        content = app_path.read_text(encoding="utf-8")

        self.assertIsNone(
            DISALLOWED_MODULE_OR_FETCH_REGEX.search(content),
            "app.js must not use type=\"module\" or fetch()",
        )
        self.assertIsNone(
            JS_MODULE_SYNTAX_REGEX.search(content),
            "app.js must not use ES module import/export syntax",
        )
        self.assertIsNone(
            SPOILER_REGEX.search(content),
            "app.js contains a forbidden past-paper spoiler word",
        )

        # localStorage access must always sit inside try { ... } catch
        self.assertIn("localStorage", content, "app.js should persist state via localStorage")
        ls_positions = [m.start() for m in re.finditer(r"\blocalStorage\.(?:getItem|setItem|removeItem)", content)]
        self.assertGreater(len(ls_positions), 0, "Expected localStorage getItem/setItem calls in app.js")
        for pos in ls_positions:
            preceding = content[max(0, pos - 300) : pos]
            following = content[pos : min(len(content), pos + 300)]
            self.assertRegex(
                preceding,
                r"\btry\s*\{",
                f"localStorage call near offset {pos} must be wrapped inside try {{ ... }} catch",
            )
            self.assertRegex(
                following,
                r"\}\s*catch\b",
                f"localStorage call near offset {pos} must have matching catch block",
            )

        # Sync Progress decode/parse wrapped in try/catch
        atob_match = re.search(r"\batob\s*\(", content)
        self.assertIsNotNone(atob_match, "app.js must decode Base64 sync codes via atob()")
        atob_pos = atob_match.start()
        self.assertRegex(
            content[max(0, atob_pos - 400) : atob_pos],
            r"\btry\s*\{",
            "Sync Progress atob() decode must be wrapped inside try { ... } catch",
        )
        self.assertRegex(
            content[atob_pos : min(len(content), atob_pos + 700)],
            r"JSON\.parse",
            "Sync Progress decode must validate parsed JSON",
        )
        self.assertRegex(
            content[atob_pos : min(len(content), atob_pos + 1400)],
            r"\}\s*catch\b",
            "Sync Progress decode/parse must have matching catch block",
        )
        self.assertIn("btoa(", content, "app.js must encode Base64 sync codes via btoa()")
        self.assertIn("execCommand", content, "app.js must include file:// copy fallback via execCommand")

        # Unknown hash fallback to home
        self.assertRegex(
            content,
            r"getTopicById\s*\(",
            "app.js must look up topics with CPP_GUIDE.getTopicById()",
        )
        self.assertRegex(
            content,
            r"renderHome\s*\(",
            "app.js must fall back to renderHome() for #home or unknown hashes",
        )
        self.assertIn("window.CPP_GUIDE", content)
        self.assertRegex(
            content,
            r"\.renderCodeLines\s*\(",
            "app.js must render code blocks via CPP_GUIDE.renderCodeLines()",
        )
        self.assertRegex(
            content,
            r"\.diagrams\b",
            "app.js must look up inline SVGs from CPP_GUIDE.diagrams",
        )
        self.assertIn("escapeHtml", content)

    def test_styles_css_responsive_theme_and_svg_vars(self):
        css_path = CSS_DIR / "styles.css"
        self.assertTrue(css_path.is_file(), f"Missing {css_path}")
        css = css_path.read_text(encoding="utf-8")

        self.assertIsNone(
            CSS_EXTERNAL_URL_REGEX.search(css),
            "styles.css must not contain external url(http...) or url(//...) references",
        )
        self.assertIsNone(
            CSS_IMPORT_REGEX.search(css),
            "styles.css must not contain @import rules",
        )
        self.assertIsNone(
            SPOILER_REGEX.search(css),
            "styles.css contains a forbidden past-paper spoiler word",
        )

        # Check responsive drawer breakpoint, overflow scroll, safe area, touch scrolling
        self.assertRegex(
            css,
            r"@media\s*\(\s*max-width\s*:\s*1023px\s*\)",
            "styles.css must define @media (max-width: 1023px) responsive drawer rules",
        )
        self.assertRegex(
            css,
            r"overflow-x\s*:\s*auto",
            "styles.css must include overflow-x: auto for code blocks and wide tables",
        )
        self.assertIn(
            "-webkit-overflow-scrolling: touch",
            css,
            "styles.css must enable smooth touch scrolling on overflow containers",
        )
        self.assertIn(
            "env(safe-area-inset-",
            css,
            "styles.css must account for iPad safe-area insets",
        )
        self.assertIn("[data-theme=\"dark\"]", css, "styles.css must define [data-theme=\"dark\"] styles")

        # Verify all 13 --svg-* vars in both :root and [data-theme="dark"] blocks
        root_block_match = re.search(r":root\s*\{([^}]+)\}", css)
        dark_block_match = re.search(r'\[data-theme="dark"\]\s*\{([^}]+)\}', css)
        self.assertIsNotNone(root_block_match, "styles.css missing :root variable block")
        self.assertIsNotNone(dark_block_match, "styles.css missing [data-theme=\"dark\"] variable block")

        for var_name in REQUIRED_SVG_VARS:
            self.assertIn(
                var_name + ":",
                root_block_match.group(1),
                f"styles.css missing light-mode variable '{var_name}' in :root",
            )
            self.assertIn(
                var_name + ":",
                dark_block_match.group(1),
                f"styles.css missing dark-mode variable '{var_name}' in [data-theme=\"dark\"]",
            )

        # Verify CSS line-counter numbering and all 7 highlighter token classes
        self.assertIn("counter-reset", css, "styles.css must use counter-reset for code line numbers")
        self.assertIn("counter-increment", css, "styles.css must use counter-increment for code line numbers")
        for tok_cls in HighlighterTests.TOKEN_CLASSES:
            self.assertIn(
                f".{tok_cls}",
                css,
                f"styles.css missing syntax highlight class '.{tok_cls}'",
            )

    def test_readme_exists_and_covers_usage(self):
        readme_path = SITE_ROOT / "README.md"
        self.assertTrue(readme_path.is_file(), f"Missing {readme_path}")
        content = readme_path.read_text(encoding="utf-8")
        self.assertIsNone(
            SPOILER_REGEX.search(content),
            "README.md contains a forbidden past-paper spoiler word",
        )
        for phrase in (
            "index.html",
            "GitHub Pages",
            "Netlify Drop",
            "Add to Home Screen",
            "Sync Progress",
        ):
            self.assertIn(phrase, content, f"README.md should explain '{phrase}'")


class AllSiteStaticTests(unittest.TestCase):
    """Global constraints check across all site files."""

    def test_no_external_cdns_modules_fetch_or_spoilers(self):
        for root, _, files in os.walk(SITE_ROOT):
            root_path = Path(root)
            for fname in files:
                fpath = root_path / fname
                if fpath.suffix.lower() not in {".html", ".js", ".css"}:
                    continue
                content = fpath.read_text(encoding="utf-8")
                rel = fpath.relative_to(SITE_ROOT)
                self.assertIsNone(
                    EXTERNAL_URL_ATTR_REGEX.search(content),
                    f"External CDN reference found in {rel}",
                )
                self.assertIsNone(
                    DISALLOWED_MODULE_OR_FETCH_REGEX.search(content),
                    f"Disallowed type=\"module\" or fetch() found in {rel}",
                )
                if fpath.suffix.lower() == ".js":
                    self.assertIsNone(
                        JS_MODULE_SYNTAX_REGEX.search(content),
                        f"Disallowed ES module import/export found in {rel}",
                    )
                if fpath.suffix.lower() == ".css":
                    self.assertIsNone(
                        CSS_EXTERNAL_URL_REGEX.search(content),
                        f"External CSS url() reference found in {rel}",
                    )
                    self.assertIsNone(
                        CSS_IMPORT_REGEX.search(content),
                        f"Disallowed CSS @import found in {rel}",
                    )
                spoiler_match = SPOILER_REGEX.search(content)
                self.assertIsNone(
                    spoiler_match,
                    f"Forbidden spoiler word '{spoiler_match.group(0) if spoiler_match else ''}' in {rel}",
                )

    def test_inline_formatting_and_bullets_title_rendering(self):
        app_js = (JS_DIR / "app.js").read_text(encoding="utf-8")
        styles_css = (CSS_DIR / "styles.css").read_text(encoding="utf-8")

        # Safari < 16.4 safety: no regex lookbehind in app.js
        self.assertIsNone(
            re.search(r"\(\?<[=!]", app_js),
            "app.js must not use regex lookbehind (Safari < 16.4 incompatibility)",
        )
        # Ensure bullets.title is rendered and styled
        self.assertIn("bullets-title", app_js, "app.js must render block.title for bullets blocks")
        self.assertIn("formatInline(block.title)", app_js, "app.js must format bullets.title with formatInline()")
        self.assertIn(".bullets-title", styles_css, "styles.css must style .bullets-title")

        # Unit checks on mirrored formatInline() behavior
        self.assertEqual(
            simulate_format_inline("**use `int* p` here**"),
            '<strong>use <code class="inline-code">int* p</code> here</strong>',
        )
        self.assertEqual(
            simulate_format_inline("***both*** and *italic*"),
            "<strong><em>both</em></strong> and <em>italic</em>",
        )
        self.assertEqual(
            simulate_format_inline("a * b and int* p; int* q;"),
            "a * b and int* p; int* q;",
        )

        # Scan all prose/title/header/caption/explanation/callout fields in lecture1..9.js
        code_tag_re = re.compile(r'<code class="inline-code">.*?</code>', re.DOTALL)
        tag_re = re.compile(r"<(/?)(strong|em)>")

        def check_field(loc, value):
            if not isinstance(value, str) or not value:
                return
            rendered = simulate_format_inline(value)
            without_code = code_tag_re.sub("", rendered)
            self.assertNotIn(
                "**",
                without_code,
                f"Leaked '**' after formatInline() at {loc}: {value!r} -> {without_code!r}",
            )
            stack = []
            for m in tag_re.finditer(without_code):
                closing, tag = m.group(1), m.group(2)
                if not closing:
                    stack.append(tag)
                else:
                    self.assertTrue(
                        stack and stack[-1] == tag,
                        f"Unbalanced <{tag}> tag at {loc}: {value!r} -> {without_code!r}",
                    )
                    stack.pop()
            self.assertEqual(
                stack,
                [],
                f"Unclosed formatting tags {stack} at {loc}: {value!r} -> {without_code!r}",
            )

        for lec_num in range(1, 10):
            data = extract_json_envelope(DATA_DIR / f"lecture{lec_num}.js")
            check_field(f"l{lec_num}.overview", data.get("overview"))
            for topic in data.get("topics", []):
                tid = topic.get("id", "?")
                check_field(f"{tid}.title", topic.get("title"))
                check_field(f"{tid}.whyItMatters", topic.get("whyItMatters"))
                for r_idx, rel in enumerate(topic.get("relatedTopics", [])):
                    if isinstance(rel, dict):
                        check_field(f"{tid}.related[{r_idx}].reason", rel.get("reason"))
                for s_idx, sub in enumerate(topic.get("subsections", [])):
                    check_field(f"{tid}.sub[{s_idx}].title", sub.get("title"))
                    for b_idx, blk in enumerate(sub.get("blocks", [])):
                        btype = blk.get("type")
                        loc = f"{tid}.sub[{s_idx}].blk[{b_idx}]({btype})"
                        if btype == "paragraph":
                            check_field(f"{loc}.text", blk.get("text"))
                        elif btype == "bullets":
                            if blk.get("title"):
                                check_field(f"{loc}.title", blk.get("title"))
                            for i_idx, item in enumerate(blk.get("items", [])):
                                check_field(f"{loc}.items[{i_idx}]", item)
                        elif btype == "table":
                            check_field(f"{loc}.title", blk.get("title"))
                            check_field(f"{loc}.caption", blk.get("caption"))
                            for h_idx, h in enumerate(blk.get("headers", [])):
                                check_field(f"{loc}.headers[{h_idx}]", h)
                            for r_idx, row in enumerate(blk.get("rows", [])):
                                if isinstance(row, list):
                                    for c_idx, cell in enumerate(row):
                                        check_field(f"{loc}.rows[{r_idx}][{c_idx}]", cell)
                        elif btype == "diagram":
                            check_field(f"{loc}.title", blk.get("title"))
                            check_field(f"{loc}.caption", blk.get("caption"))
                        elif btype == "code":
                            check_field(f"{loc}.title", blk.get("title"))
                            expl = blk.get("explanation")
                            if isinstance(expl, list):
                                for e_idx, line in enumerate(expl):
                                    check_field(f"{loc}.explanation[{e_idx}]", line)
                            elif isinstance(expl, str):
                                check_field(f"{loc}.explanation", expl)
                        elif btype == "callout":
                            check_field(f"{loc}.title", blk.get("title"))
                            check_field(f"{loc}.text", blk.get("text"))
                            for cb_idx, item in enumerate(blk.get("bullets", [])):
                                check_field(f"{loc}.bullets[{cb_idx}]", item)


def make_lecture_test_class(lecture_num):
    """Create a unittest.TestCase class validating data/lecture{N}.js."""

    class LectureValidationTest(unittest.TestCase):
        def test_lecture_structure_manifest_and_code_blocks(self):
            syllabus = load_syllabus()
            all_topic_ids = {t["id"] for t in syllabus["expectedTopics"]}
            expected_for_lecture = [
                t for t in syllabus["expectedTopics"] if t["lectureNumber"] == lecture_num
            ]
            allowed_diagram_ids = set(syllabus["diagramIds"])

            lecture_path = DATA_DIR / f"lecture{lecture_num}.js"
            self.assertTrue(lecture_path.is_file(), f"Missing {lecture_path}")
            raw_text = lecture_path.read_text(encoding="utf-8")

            spoiler_match = SPOILER_REGEX.search(raw_text)
            self.assertIsNone(
                spoiler_match,
                f"Forbidden spoiler word '{spoiler_match.group(0) if spoiler_match else ''}' in {lecture_path.name}",
            )

            data = extract_json_envelope(lecture_path)
            self.assertEqual(data.get("id"), f"l{lecture_num}")
            self.assertEqual(data.get("number"), lecture_num)
            for field in ("title", "sourceFile", "overview"):
                self.assertTrue(
                    isinstance(data.get(field), str) and data[field].strip(),
                    f"lecture{lecture_num}.js field '{field}' must be a non-empty string",
                )
            self.assertIsInstance(data.get("slideCount"), int)
            self.assertGreater(data["slideCount"], 0)
            self.assertIsInstance(data.get("officialLOs"), list)

            topics = data.get("topics")
            self.assertIsInstance(topics, list)
            self.assertTrue(len(topics) > 0, f"lecture{lecture_num}.js topics must be non-empty")

            actual_manifest = [
                (t.get("id"), t.get("code"), t.get("examLOs"), t.get("labLOs"))
                for t in topics
            ]
            expected_manifest = [
                (t["id"], t["code"], t["examLOs"], t["labLOs"])
                for t in expected_for_lecture
            ]
            self.assertEqual(
                actual_manifest,
                expected_manifest,
                f"lecture{lecture_num}.js topic manifest does not match syllabus.js",
            )

            gpp_exe = None
            for topic in topics:
                tid = topic["id"]
                self.assertTrue(
                    isinstance(topic.get("whyItMatters"), str) and topic["whyItMatters"].strip(),
                    f"Topic {tid} missing non-empty whyItMatters",
                )
                subsections = topic.get("subsections")
                self.assertIsInstance(subsections, list)
                self.assertTrue(len(subsections) > 0, f"Topic {tid} subsections must be non-empty")

                related = topic.get("relatedTopics")
                self.assertIsInstance(related, list, f"Topic {tid} must have relatedTopics list")
                for rel_item in related:
                    rel_id = rel_item["topicId"] if isinstance(rel_item, dict) else rel_item
                    self.assertIn(
                        rel_id,
                        all_topic_ids,
                        f"Topic {tid} links to unknown topicId '{rel_id}'",
                    )
                    self.assertNotEqual(rel_id, tid, f"Topic {tid} must not self-link")

                for sub_idx, sub in enumerate(subsections):
                    blocks = sub.get("blocks")
                    self.assertIsInstance(blocks, list)
                    self.assertTrue(
                        len(blocks) > 0,
                        f"Topic {tid} subsection {sub_idx} blocks must be non-empty",
                    )
                    for blk_idx, block in enumerate(blocks):
                        btype = block.get("type")
                        self.assertIn(
                            btype,
                            VALID_BLOCK_TYPES,
                            f"Topic {tid} subsection {sub_idx} block {blk_idx} invalid type '{btype}'",
                        )
                        if btype == "paragraph":
                            self.assertTrue(
                                isinstance(block.get("text"), str) and block["text"].strip(),
                                f"Paragraph block missing text in {tid}",
                            )
                        elif btype == "bullets":
                            items = block.get("items")
                            self.assertTrue(
                                isinstance(items, list) and len(items) > 0,
                                f"Bullets block missing items in {tid}",
                            )
                        elif btype == "table":
                            self.assertIsInstance(block.get("headers"), list)
                            self.assertIsInstance(block.get("rows"), list)
                        elif btype == "diagram":
                            self.assertIn(
                                block.get("diagramId"),
                                allowed_diagram_ids,
                                f"Unknown diagramId '{block.get('diagramId')}' in {tid}",
                            )
                        elif btype == "callout":
                            self.assertTrue(
                                isinstance(block.get("text"), str) and block["text"].strip(),
                                f"Callout block missing text in {tid}",
                            )
                        elif btype == "code":
                            code_src = block.get("code")
                            self.assertTrue(
                                isinstance(code_src, str) and code_src.strip(),
                                f"Code block missing code in {tid}",
                            )
                            expect_err = bool(block.get("expectCompileError"))
                            compilable = bool(block.get("compilable"))
                            if expect_err or compilable:
                                if gpp_exe is None:
                                    gpp_exe = find_gpp()
                                    self.assertIsNotNone(
                                        gpp_exe,
                                        "g++ compiler not found in PATH or C:\\MinGW\\bin\\g++.exe",
                                    )
                                self._verify_cpp_block(gpp_exe, tid, blk_idx, block)

        def _verify_cpp_block(self, gpp_exe, topic_id, block_idx, block):
            with tempfile.TemporaryDirectory() as tmpdir:
                tmp_path = Path(tmpdir)
                main_cpp = tmp_path / "main.cpp"
                main_cpp.write_text(block["code"], encoding="utf-8")

                setup_files = block.get("setupFiles") or {}
                self.assertIsInstance(setup_files, dict)
                for fname, content in setup_files.items():
                    target = (tmp_path / fname).resolve()
                    self.assertTrue(
                        str(target).startswith(str(tmp_path.resolve())),
                        f"Invalid setupFiles path '{fname}' in {topic_id}",
                    )
                    target.parent.mkdir(parents=True, exist_ok=True)
                    target.write_text(content, encoding="utf-8")

                exe_path = tmp_path / "prog.exe"
                compile_proc = subprocess.run(
                    [gpp_exe, "-std=c++17", "-O0", "main.cpp", "-o", str(exe_path)],
                    cwd=tmpdir,
                    capture_output=True,
                    text=True,
                    encoding="utf-8",
                    errors="replace",
                    timeout=15,
                )

                if block.get("expectCompileError"):
                    self.assertNotEqual(
                        compile_proc.returncode,
                        0,
                        f"Expected compile error in {topic_id} block {block_idx}, but g++ succeeded",
                    )
                    return

                self.assertEqual(
                    compile_proc.returncode,
                    0,
                    f"Compile failed in {topic_id} block {block_idx}:\n{compile_proc.stderr}",
                )

                args = [str(a) for a in (block.get("args") or [])]
                stdin_data = block.get("stdin")
                run_proc = subprocess.run(
                    [str(exe_path)] + args,
                    cwd=tmpdir,
                    input=stdin_data,
                    capture_output=True,
                    text=True,
                    encoding="utf-8",
                    errors="replace",
                    timeout=5,
                )

                expected_rc = block.get("expectedExitCode", 0)
                self.assertEqual(
                    run_proc.returncode,
                    expected_rc,
                    f"Unexpected exit code in {topic_id} block {block_idx}: "
                    f"got {run_proc.returncode}, expected {expected_rc}\nstderr: {run_proc.stderr}",
                )

                if block.get("expectedOutput") is not None:
                    actual_out = run_proc.stdout.replace("\r\n", "\n").strip()
                    expected_out = str(block["expectedOutput"]).replace("\r\n", "\n").strip()
                    self.assertEqual(
                        actual_out,
                        expected_out,
                        f"Output mismatch in {topic_id} block {block_idx}",
                    )

    LectureValidationTest.__name__ = f"Lecture{lecture_num}Tests"
    LectureValidationTest.__qualname__ = f"Lecture{lecture_num}Tests"
    return LectureValidationTest


def build_suite(phase, lecture_num):
    """Build the unittest.TestSuite for the requested CLI flags."""
    loader = unittest.TestLoader()
    suite = unittest.TestSuite()

    if lecture_num is not None:
        suite.addTests(loader.loadTestsFromTestCase(make_lecture_test_class(lecture_num)))
        if phase is None:
            return suite

    effective_phase = phase or "all"

    if effective_phase in ("core", "all"):
        suite.addTests(loader.loadTestsFromTestCase(CoreTests))
    if effective_phase in ("highlighter", "all"):
        suite.addTests(loader.loadTestsFromTestCase(HighlighterTests))
    if effective_phase in ("diagrams", "all"):
        suite.addTests(loader.loadTestsFromTestCase(DiagramsTests))
    if effective_phase in ("ui", "all"):
        suite.addTests(loader.loadTestsFromTestCase(UiTests))
    if effective_phase == "all":
        for num in range(1, 10):
            if lecture_num != num:
                suite.addTests(loader.loadTestsFromTestCase(make_lecture_test_class(num)))
        suite.addTests(loader.loadTestsFromTestCase(AllSiteStaticTests))

    return suite


def main():
    parser = argparse.ArgumentParser(description="Verify the EEEE2065 C++ study website.")
    parser.add_argument(
        "--phase",
        choices=["core", "highlighter", "diagrams", "ui", "all"],
        default=None,
        help="Verification phase to run (defaults to 'all' unless --lecture is passed).",
    )
    parser.add_argument(
        "--lecture",
        type=int,
        choices=range(1, 10),
        default=None,
        metavar="N",
        help="Run lecture validation for lecture N (1..9).",
    )
    args = parser.parse_args()

    suite = build_suite(args.phase, args.lecture)
    runner = unittest.TextTestRunner(verbosity=2)
    result = runner.run(suite)
    sys.exit(0 if result.wasSuccessful() else 1)


if __name__ == "__main__":
    main()
