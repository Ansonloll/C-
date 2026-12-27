window.CPP_GUIDE.registerLecture(/*JSON_START*/{
  "id": "l5",
  "number": 5,
  "title": "Introduction to Classes",
  "sourceFile": "Lecture5 Introduction to Classes.pdf",
  "slideCount": 51,
  "officialLOs": ["LO2", "LO6"],
  "excludedNote": null,
  "overview": "Bridges procedural programming (POP) and object-oriented programming (OOP). Covers variable scope, why global variables are risky (including formal-assessment mark deductions), scope masking/shadowing, string literal comparison pitfalls, and `copy()` versus `replace()`. Then introduces classes and objects, class composition, `private`/`protected`/`public` access specifiers (defaulting to `private` inside a `class`), accessors and mutators, defining member functions inside vs outside the class with `::`, constructors (including member initializer lists vs body assignment), destructors, multiple objects (folding Appendix A.1 from Slide 51 into 5.2.4.1), LIFO destruction order, pointers to classes (`->`), and the `this` pointer.",
  "topics": [
    {
      "id": "l5-5-1",
      "code": "5.1",
      "title": "Scope, Global Variables & String Pitfalls",
      "examLOs": ["LO1", "LO2"],
      "labLOs": [],
      "whyItMatters": "Exam Q1 (LO1, 12.5%) frequently tests output tracing with shadowed variables and string pitfalls, while Exam Q2 (LO2, 12.5%) penalises poor state management such as unnecessary global variables. Mastering scope rules, `std::string` comparisons, and `replace()` over `copy()` prevents silent logic bugs and unnecessary mark deductions.",
      "relatedTopics": [
        {
          "topicId": "l4-4-1b",
          "reason": "Reinforces passing data through function parameters and return values instead of global variables."
        },
        {
          "topicId": "l4-4-3",
          "reason": "Builds directly on Lecture 4's `find()`, `copy()`, and `replace()` `std::string` member functions."
        },
        {
          "topicId": "l5-5-2a",
          "reason": "Replaces fragile global data with encapsulated `private` data members inside a class."
        }
      ],
      "subsections": [
        {
          "id": "5-1-scope-and-globals",
          "code": "5.1",
          "title": "Global Variables & Variable Scope",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**Scope** defines *where* a variable can be accessed in a program. In C++, scope is delimited by curly braces **`{ ... }`** (Slide 4): a **local variable** only exists inside the braces where it is declared, whereas a **global variable** is declared at the top of the file outside all functions so every function below it can read and write it."
            },
            {
              "type": "table",
              "title": "Why Avoid Global Variables? (Slides 5–6)",
              "headers": ["Problem with Globals", "Why It Hurts Engineering Code", "Better POP Alternative"],
              "rows": [
                ["**Anyone can change them**", "Any function anywhere in the file can accidentally overwrite shared state", "Pass values **in** as function parameters"],
                ["**Hard to find bugs**", "When a global holds a wrong value, you must inspect every function to find who modified it", "Return results **out** via the return value"],
                ["**No protection / privacy**", "There is zero access control over who reads or mutates the variable", "Keep helper variables **local** (and later, `private` inside a class)"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Global vs Local Scope & Clean POP Inputs/Outputs (Slides 4 & 6)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint total = 10; // Global: visible to every function below (avoid in real code!)\n\nvoid show() {\n    int x = 5; // Local: exists ONLY inside show()\n    cout << \"total=\" << total << \", x=\" << x << endl;\n}\n\n// Preferred POP style: explicit input parameter, private local variable, return output\ndouble addTax(double price) {\n    double cost = price * 1.1;\n    return cost;\n}\n\nint main() {\n    show();\n    cout << \"With 10% tax: \" << addTax(50.0) << endl;\n    return 0;\n}",
              "expectedOutput": "total=10, x=5\nWith 10% tax: 55",
              "explanation": [
                "`total` is global so `show()` can read it, whereas `x` is local to `show()` — trying to print `x` inside `main()` would cause a compile error.",
                "In Slide 6, the illustrative `int addTax(int price) { int cost = price * 1.1; return cost; }` would silently **truncate** fractional decimals (for example, `15 * 1.1` = `16.5` becomes `16`). Using `double` preserves the exact value."
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Exam Watch-Out — Marks May Be Deducted for Global Variables (Slide 9)",
              "text": "Slide 9 explicitly warns that using **global variables** is discouraged in good programming practice: use them only for tiny quick tests, otherwise pass data via **parameters and return values** (POP) or encapsulate data inside **classes** (OOP). **In formal assessments, marks may be deducted for bad use of global variables.**"
            }
          ]
        },
        {
          "id": "5-1-1-scope-rules-masking",
          "code": "5.1.1",
          "title": "Scope Rules (Masking / Shadowing)",
          "collapsible": false,
          "blocks": [
            {
              "type": "bullets",
              "title": "Four Core Rules of Variable Masking (Slide 7)",
              "items": [
                "A variable is only accessible inside the braces **`{ ... }`** where it is declared.",
                "An inner scope is allowed to declare a **new variable with the exact same name** as an outer variable.",
                "While execution is inside the inner scope, the inner variable **hides (masks / shadows)** the outer variable — the outer variable is **NOT overwritten**.",
                "As soon as the inner closing brace **`}`** ends, the inner variable is destroyed and the **outer variable becomes visible again**."
              ]
            },
            {
              "type": "diagram",
              "diagramId": "scope-masking",
              "title": "Nested Scope & Name Masking (Shadowing) — Slide 8 Trace",
              "caption": "Each `{ ... }` block creates a distinct variable named `x`. Calling `printX()` sees global `x = 3` because `main()`'s local `x = 4` is out of scope inside `printX()`."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Full Scope-Masking Trace (Slide 8)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint x = 3; // Global variable\n\nvoid printX() {\n    cout << \"x=\" << x << endl; // reads global x (3)\n}\n\nint main() {\n    cout << \"x=\" << x << endl; // 1st print: global x (3)\n    int x = 4;                 // Local variable hides global x\n    cout << \"x=\" << x << endl; // 2nd print: main()'s local x (4)\n    printX();                  // 3rd print: global x (3), NOT main()'s x!\n    {                          // New nested block scope\n        int x = 6;             // Inner block hides main()'s local x (4)\n        cout << \"x=\" << x << endl; // 4th print: inner block x (6)\n    }\n    return 0;\n}",
              "expectedOutput": "x=3\nx=4\nx=3\nx=6",
              "explanation": [
                "Line 11 runs *before* `main()` declares its own `x`, so it prints the global `x` (`3`).",
                "Line 12 creates a separate local `x = 4` that masks global `x` for the rest of `main()`.",
                "Line 14 calls `printX()`, which has **no** local `x` and **cannot** see `main()`'s local variables — C++ uses **lexical (static) scope**, so `printX()` reads global `x = 3`!",
                "After the inner `}` closes on line 18, inner `x = 6` is destroyed and printing `x` again inside `main()` would display `4` (global `x` can also be reached explicitly with the unary scope resolution operator `::x`)."
              ]
            },
            {
              "type": "table",
              "title": "Line-by-Line Trace Table for Slide 8",
              "headers": ["Statement Executed", "Global `x`", "`main()` `x`", "Inner Block `x`", "Output"],
              "rows": [
                ["`cout << \"x=\" << x` (before local `x`)", "`3`", "*(not yet declared)*", "—", "`x=3`"],
                ["`int x = 4; cout << \"x=\" << x`", "`3`", "`4` *(active)*", "—", "`x=4`"],
                ["`printX();`", "`3` *(active)*", "`4` *(not visible)*", "—", "`x=3`"],
                ["`{ int x = 6; cout << \"x=\" << x; }`", "`3`", "`4` *(masked)*", "`6` *(active)*", "`x=6`"]
              ]
            }
          ]
        },
        {
          "id": "5-1-2-comparing-strings",
          "code": "5.1.2",
          "title": "Comparing Strings: The Problem & copy() vs replace()",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**Part (a) — Comparing Two String Literals (Slides 10–11):** Comparing numbers with `1 == 1` compares their numeric values and prints `1` (`true`). Comparing two **string literals** in double quotes (`\"cat\" == \"cat\"` or `\"cat\" < \"dog\"`) does **NOT** compare the letters — a string literal decays to a memory address (`const char*`), so C++ compares pointer addresses! The compiler emits a warning: `comparison with string literal results in unspecified behavior`."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Problematic Pattern — Comparing Raw String Literals (Slide 10)",
              "compilable": false,
              "code": "cout << \"1==1: \" << (1 == 1) << endl;       // 1 (true) — compares values\ncout << \"cat==cat: \" << (\"cat\" == \"cat\") << endl; // WARNING: compares addresses!\ncout << \"cat<dog: \" << (\"cat\" < \"dog\") << endl;   // WARNING: unspecified result!",
              "explanation": [
                "The program still compiles with a warning, so the bug is easy to miss if you ignore compiler warnings.",
                "Even if `\"cat\" == \"cat\"` happens to print `1` under string pooling on one compiler, another compiler or optimization level may store them at different addresses and print `0`."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Solution — Compare std::string Objects (Slide 11)",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string a = \"cat\"; // std::string object (NOT a raw literal)\n    string b = \"dog\";\n\n    cout << \"a == b: \" << (a == b) << endl; // 0 (false): compares characters\n    cout << \"a < b: \"  << (a < b)  << endl; // 1 (true): \"cat\" precedes \"dog\"\n    cout << \"a == \\\"cat\\\": \" << (a == \"cat\") << endl; // 1 (true): overloaded!\n    return 0;\n}",
              "expectedOutput": "a == b: 0\na < b: 1\na == \"cat\": 1",
              "explanation": [
                "`std::string` is a **class** that defines special functions called **operator overloading** (covered in Lecture 7) so `==`, `!=`, `<`, and `>` compare text character-by-character.",
                "Once at least one operand is a `std::string` object, comparing it against another `std::string` (or even a literal) performs reliable lexicographical comparison."
              ]
            },
            {
              "type": "paragraph",
              "text": "**Part (b) — Modifying Text with `copy()` vs `replace()` (Slides 12–15):** Both examples search for `\"cat\"` inside `\"The cat sat on the mat\"` using `find()`, verify **`pos != string::npos`** (`npos` means \"not found\"), and substitute `\"dog\"`."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Approach I — Using find() and copy() (Slides 12–13)",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string str1 = \"The cat sat on the mat\";\n    string str2 = \"dog\"; // Word to insert\n    string str3 = \"cat\"; // Word to replace\n\n    size_t pos = str1.find(str3); // Step 1: find start index of \"cat\" (4)\n    if (pos != string::npos) {    // Step 2: guard against \"not found\"\n        // copy(destCharPtr, count, sourceStartPos = 0)\n        str2.copy(&str1[pos], str2.length());\n    }\n    cout << str1 << endl;         // Step 3: print updated sentence\n    return 0;\n}",
              "expectedOutput": "The dog sat on the mat",
              "explanation": [
                "`&str1[pos]` passes the address of character index `4` in `str1` as the destination buffer where `copy()` starts overwriting bytes.",
                "*Clarification on Slide 12 comment:* Slide 12's short comment writes `// str2.copy(str1,len,pos);`, whereas the real C++ signature is `src.copy(destCharPtr, len, srcPos = 0)` — `destCharPtr` must be a `char*` such as `&str1[pos]`, and the optional third parameter is the starting offset inside `src` (`str2`), **not** `str1`."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Approach II — Using find() and replace() (Slide 14)",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string str1 = \"The cat sat on the mat\";\n    string str2 = \"dog\"; // Word to insert\n    string str3 = \"cat\"; // Word to replace\n\n    size_t pos = str1.find(str3);\n    if (pos != string::npos) {\n        str1.replace(pos, str3.length(), str2); // replace 3 chars at pos with \"dog\"\n    }\n    cout << str1 << endl;\n    return 0;\n}",
              "expectedOutput": "The dog sat on the mat",
              "explanation": [
                "`str1.replace(pos, count, newText)` removes `str3.length()` (`3`) characters starting at `pos` (`4`) and inserts `str2` (`\"dog\"`), automatically resizing `str1` if lengths differ.",
                "Always guard `find()` with `if (pos != string::npos)` before passing `pos` to `copy()` or `replace()` so a missing substring never triggers out-of-range errors."
              ]
            },
            {
              "type": "table",
              "title": "copy() vs replace() Comparison (Slide 15)",
              "headers": ["Criterion", "`copy()`", "`replace()`"],
              "rows": [
                ["**Different word length** (e.g., `\"cat\"` → `\"capybara\"`)", "**Not safe** — overwrites adjacent text or overflows memory", "**Works safely** — resizes `std::string` automatically"],
                ["**Easy to read & write**", "Harder (requires raw pointer `&str1[pos]`)", "Easier and self-documenting"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slide 15 Challenge — Replacing \"cat\" (3 chars) with \"capybara\" (8 chars)",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string sCopy = \"The cat sat on the mat\";\n    string sRepl = \"The cat sat on the mat\";\n    string target = \"cat\";\n    string longer = \"capybara\"; // 8 letters vs 3 letters!\n\n    size_t pos1 = sCopy.find(target);\n    if (pos1 != string::npos) {\n        // BUG: overwrites indices 4..11 (\"cat sat \"), corrupting the sentence!\n        longer.copy(&sCopy[pos1], longer.length());\n    }\n\n    size_t pos2 = sRepl.find(target);\n    if (pos2 != string::npos) {\n        // SAFE: removes 3 chars and inserts 8 chars, shifting \" sat on the mat\"\n        sRepl.replace(pos2, target.length(), longer);\n    }\n\n    cout << \"copy():    \" << sCopy << endl;\n    cout << \"replace(): \" << sRepl << endl;\n    return 0;\n}",
              "expectedOutput": "copy():    The capybaraon the mat\nreplace(): The capybara sat on the mat",
              "explanation": [
                "`copy()` blindly writes 8 characters at index `4..11`, erasing `\" sat \"` — and if `longer` extended past the end of `sCopy`, it would cause an out-of-bounds buffer overflow (undefined behavior)!",
                "`replace()` replaces exactly `target.length()` (`3`) characters with all `8` characters of `\"capybara\"` and shifts the rest of the string intact."
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "l5-5-2a",
      "code": "5.2A",
      "title": "Classes, Objects & Access Specifiers",
      "examLOs": ["LO2"],
      "labLOs": [],
      "whyItMatters": "Exam Q2 (LO2, 12.5%) expects you to design clean classes that enforce encapsulation. Knowing exact class syntax (including the trailing semicolon `;`), how composition models *has-a* relationships, why `class` members default to `private`, and which access specifier blocks which caller are core OOP building blocks.",
      "relatedTopics": [
        {
          "topicId": "l1-1-1",
          "reason": "Connects back to Lecture 1's first overview of OOP versus procedural programming."
        },
        {
          "topicId": "l2-2-3b",
          "reason": "Expands on Lecture 2's introduction to classes as user-defined types and OOP concepts."
        },
        {
          "topicId": "l5-5-2b",
          "reason": "Adds member functions (getters, setters, constructors, destructors) inside and outside the class."
        },
        {
          "topicId": "l6-6-1",
          "reason": "Deepens encapsulation and data-hiding design patterns in Lecture 6."
        },
        {
          "topicId": "l9-9-2",
          "reason": "Extends `protected` access to derived classes and inheritance visibility modes in Lecture 9."
        }
      ],
      "subsections": [
        {
          "id": "5-2-1-classes-and-objects",
          "code": "5.2.1",
          "title": "Classes, Objects & Class Composition",
          "collapsible": false,
          "blocks": [
            {
              "type": "table",
              "title": "Recall: POP versus OOP (Slide 16)",
              "headers": ["Aspect", "POP (Procedural-Oriented)", "OOP (Object-Oriented)"],
              "rows": [
                ["**Focus**", "Procedures (functions)", "Objects (made from classes)"],
                ["**Data**", "Passed in and out of functions", "Kept *inside* the object alongside its methods"],
                ["**Call Style**", "`Function(data);`", "`Object.method();`"]
              ]
            },
            {
              "type": "paragraph",
              "text": "A **class** is a user-defined blueprint (plan) declaring what **data members** (variables) and **member functions** (methods) belong together (Slide 17). An **object** is a concrete variable instantiated from that class blueprint — just like `int x;` creates a variable of type `int`, `Rectangle A;` creates an object of type `Rectangle` (Slide 18)."
            },
            {
              "type": "table",
              "title": "Built-In Variable vs Class Object (Slide 18)",
              "headers": ["Kind", "Type", "Variable / Object", "Declaration"],
              "rows": [
                ["Normal variable", "`int`", "`x`", "`int x;`"],
                ["Class instance", "`Rectangle`", "`A`", "`Rectangle A;`"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Anatomy of a Class Definition (Slides 17 & 19)",
              "compilable": false,
              "code": "class Rectangle {      // 1) 'class' + capitalized name (naming convention)\nprivate:               // 2) Only this class can access members below\n    int width;         // 3) Private data members\n    int length;\npublic:                // 4) Outside code (e.g., main) can call members below\n    int calcArea();    // 5) Public member function (can use width & length)\n};                     // MANDATORY trailing semicolon ';'\n\nRectangle A, B;        // 6) Two independent objects of type Rectangle",
              "explanation": [
                "By convention, class names start with a **capital letter** (`Rectangle`, `SensorReading`, `BatteryCell`).",
                "You can declare multiple access-specifier sections (`private:`, `protected:`, `public:`) in any order inside a class."
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Syntax Trap — Mandatory Trailing Semicolon `;` After Class Body",
              "text": "Unlike a function body, a **`class { ... };`** definition **MUST end with a semicolon `;`**. Forgetting it causes a misleading compiler error on the *next* line (often `expected ';' after class definition` or an error attached to `int main()`)."
            },
            {
              "type": "paragraph",
              "text": "**Class Composition (*has-a* relationship):** Classes can contain **objects of other classes** as `private` data members! For example, a `SensorLog` *has a* `Timestamp`. Composition lets you build complex engineering systems from small, reusable, well-tested classes without exposing the inner object's fields directly (contrast this with *inheritance*, an *is-a* relationship covered in Lecture 9)."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Class Composition Example — SensorLog Containing a Private Timestamp",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Timestamp {\nprivate:\n    int hour;\n    int minute;\npublic:\n    Timestamp(int h, int m) : hour(h), minute(m) {}\n    void print() const {\n        cout << (hour < 10 ? \"0\" : \"\") << hour << \":\"\n             << (minute < 10 ? \"0\" : \"\") << minute;\n    }\n};\n\nclass SensorLog {\nprivate:\n    string label;\n    double reading;\n    Timestamp time; // Composition: Timestamp object as a private data member\npublic:\n    SensorLog(string lbl, double val, int h, int m)\n        : label(lbl), reading(val), time(h, m) {}\n\n    void display() const {\n        cout << \"[\";\n        time.print(); // delegates to composed object's public interface\n        cout << \"] \" << label << \": \" << reading << \" C\" << endl;\n    }\n};\n\nint main() {\n    SensorLog entry(\"ReactorCore\", 42.5, 9, 5);\n    entry.display();\n    return 0;\n}",
              "expectedOutput": "[09:05] ReactorCore: 42.5 C",
              "explanation": [
                "`SensorLog` embeds a `Timestamp` member named `time`. Because `time` is `private`, outside code cannot modify `hour` or `minute` directly.",
                "`SensorLog`'s constructor initializes `time(h, m)` via the **member initializer list** (covered in detail in Section 5.2.3.4) and delegates formatting to `time.print()`."
              ]
            }
          ]
        },
        {
          "id": "5-2-2-access-specifiers",
          "code": "5.2.2",
          "title": "Access Specifiers & Default Private Access",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**Access specifiers** control *who* can directly access each data member or member function (Slides 20 & 24). Standard OOP practice keeps **data members `private`** and exposes **controlled `public` member functions** — hiding internal implementation while presenting a clean interface is called **encapsulation**."
            },
            {
              "type": "diagram",
              "diagramId": "access-specifiers",
              "title": "Class Access Specifiers: public, protected & private",
              "caption": "`private` is the default inside a `class`. `protected` unlocks access for derived (child) classes in Lecture 9 while still blocking unrelated external code like `main()`."
            },
            {
              "type": "table",
              "title": "Full Accessibility Summary (Slides 20 & 24)",
              "headers": ["Specifier", "Within Same Class", "In Derived (Child) Class", "Outside the Class (e.g., `main()`)"],
              "rows": [
                ["**`private`** *(default in `class`)*", "✓ Allowed", "✗ Blocked", "✗ Blocked"],
                ["**`protected`**", "✓ Allowed", "✓ Allowed", "✗ Blocked"],
                ["**`public`**", "✓ Allowed", "✓ Allowed", "✓ Allowed"]
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "LO2 Exam Concept — Why Does `class` Default to `private:`? (Slide 21)",
              "text": "If you declare members at the top of a **`class`** with **no** access specifier, C++ automatically makes them **`private:`**. This enforces **encapsulation** and the **principle of least privilege**: internal state stays hidden and safe from accidental external corruption unless the class designer *intentionally* exposes it under `public:` (by contrast, a C++ `struct` defaults to `public:` for C compatibility)."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Compile-Error Demo — Accessing a Default-Private Member from main()",
              "compilable": false,
              "expectCompileError": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass SensorReading {\n    double celsius = 22.5; // NO specifier written -> DEFAULT IS private!\npublic:\n    double getCelsius() const { return celsius; }\n};\n\nint main() {\n    SensorReading r;\n    cout << r.celsius << endl; // COMPILE ERROR: 'celsius' is private!\n    return 0;\n}",
              "explanation": [
                "Because `double celsius = 22.5;` appears before any access-specifier label inside `class SensorReading`, it is **implicitly `private:`**.",
                "`main()` must call the public getter `r.getCelsius()` instead of touching `r.celsius` directly."
              ]
            },
            {
              "type": "table",
              "title": "Rectangle Access Check Summary (Slides 22–23)",
              "headers": ["Line in `main()`", "Result", "Why"],
              "rows": [
                ["`cout << x.width;`", "**Compile error**", "`width` is `private` — cannot be read outside `Rectangle`"],
                ["`cout << x.calcArea();`", "**Prints `15`**", "`calcArea()` is `public`, and *inside* `calcArea()` it can read `private` `width` (`5`) and `length` (`3`)"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Working Rectangle Access-Specifier Demo (Slide 22 Fixed)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Rectangle {\nprivate:\n    int width = 5, length = 3; // Private: hidden from main()\npublic:\n    int area = 0;              // Public: accessible from main()\n    int calcArea() {\n        area = width * length; // OK: inside the class body\n        return area;\n    }\n};\n\nint main() {\n    Rectangle x;\n    cout << \"x.calcArea()=\" << x.calcArea() << endl;\n    return 0;\n}",
              "expectedOutput": "x.calcArea()=15",
              "explanation": [
                "Removing the invalid `x.width` access lets the program compile and print `15`.",
                "Notice `area` is `public` so `main()` could also read `x.area` — though keeping data members `private` is better encapsulation."
              ]
            },
            {
              "type": "paragraph",
              "text": "**All Three Specifiers Together (`BatteryCell`, illustrating the Slides 39–40 exercise):** The table and program below test `private`, `protected`, and `public` access from `main()` using a fresh `BatteryCell` class."
            },
            {
              "type": "table",
              "title": "Which Lines Cause a Compile Error in main()? (Slides 39–40 Pattern)",
              "headers": ["Expression in `main()`", "Compile Error?", "Why"],
              "rows": [
                ["`cell.getVoltage()`", "**No (works)**", "`getVoltage()` is `public` — accessible everywhere"],
                ["`cell.voltage`", "**Yes (error)**", "`voltage` is `private` — accessible only inside `BatteryCell`"],
                ["`cell.cellId`", "**Yes (error)**", "`cellId` is `protected` — accessible only inside `BatteryCell` and derived classes, **NOT** `main()`"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Valid Call — Reading Private Data via Public Getter (BatteryCell)",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass BatteryCell {\nprivate:\n    double voltage; // Hidden from main() AND derived classes\nprotected:\n    string cellId;  // Hidden from main(), visible to derived classes\npublic:\n    BatteryCell(double initialVoltage, string id) {\n        voltage = initialVoltage;\n        cellId = id;\n    }\n    double getVoltage() const {\n        return voltage;\n    }\n};\n\nint main() {\n    BatteryCell cell(3.7, \"CELL-01\");\n    cout << \"Voltage: \" << cell.getVoltage() << \" V\" << endl;\n    return 0;\n}",
              "expectedOutput": "Voltage: 3.7 V",
              "explanation": [
                "`main()` cannot read `cell.voltage` (`private`) or `cell.cellId` (`protected`) directly; only `cell.getVoltage()` (`public`) compiles from outside the class.",
                "In Lecture 9, a derived class such as `LithiumCell : public BatteryCell` *will* be able to access `cellId`, while `voltage` remains strictly restricted to `BatteryCell`."
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "l5-5-2b",
      "code": "5.2B",
      "title": "Member Functions, Constructors & Destructors",
      "examLOs": ["LO2"],
      "labLOs": [],
      "whyItMatters": "This is the **heaviest LO2 (Exam Q2, 12.5%) foundation** in Lecture 5. Exam questions routinely test getters/setters with `const`, splitting declarations from definitions using `::`, avoiding garbage values with constructors, choosing member initializer lists over body assignment, and writing `~ClassName()` destructors for cleanup.",
      "relatedTopics": [
        {
          "topicId": "l5-5-2a",
          "reason": "Requires understanding class syntax and `private`/`public` boundaries first."
        },
        {
          "topicId": "l5-5-2c",
          "reason": "Applies these member functions, constructors, and destructors to multiple objects, pointers, and `this`."
        },
        {
          "topicId": "l6-6-2",
          "reason": "Expands constructors into all four constructor types (default, parameterized, copy, and move/overloads) in Lecture 6."
        },
        {
          "topicId": "l9-9-3",
          "reason": "Shows how constructors and destructors fire in base-then-derived order across inheritance hierarchies."
        }
      ],
      "subsections": [
        {
          "id": "5-2-3-member-functions-accessors-mutators",
          "code": "5.2.3.1",
          "title": "Member Functions: Accessors & Mutators",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Because data members should stay `private`, external code interacts with them through **public member functions**. A public function defined inside `Circle` can read and update `private` `radius` freely (Slide 25)."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Circle Member Function Accessing Private Data (Slide 25)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Circle {\nprivate:\n    double radius;\npublic:\n    double calcArea(double r) {\n        radius = r; // OK: member function can modify private data\n        double area = 3.1415 * radius * radius;\n        cout << \"Radius is: \" << radius << \" and area is: \" << area << endl;\n        return area;\n    }\n};\n\nint main() {\n    Circle x;\n    x.calcArea(10);\n    return 0;\n}",
              "expectedOutput": "Radius is: 10 and area is: 314.15",
              "explanation": [
                "`calcArea` sets `radius` and computes `3.1415 * radius * radius` (`314.15`).",
                "In larger classes, it is cleaner to separate reading (**accessor**), writing (**mutator**), and calculation into distinct methods."
              ]
            },
            {
              "type": "table",
              "title": "Accessor (Getter) vs Mutator (Setter) (Slides 26–27)",
              "headers": ["Property", "Accessor (Getter)", "Mutator (Setter)"],
              "rows": [
                ["**Purpose**", "Reads / returns a private data member's value", "Changes / updates a private data member's value"],
                ["**Typical Signature**", "`double getRadius() const`", "`void setRadius(double r)`"],
                ["**`const` Qualifier?**", "**Yes (`const`)** — promises not to modify the object", "**No** — intentionally modifies object state"],
                ["**Validation Opportunity**", "Returns stored value safely (or a copy)", "Can **reject invalid inputs** (e.g., `r < 0`) before modifying state"]
              ]
            },
            {
              "type": "callout",
              "variant": "tip",
              "title": "How Getters & Setters Support Encapsulation",
              "text": "Keeping data `private` and routing reads/writes through **accessors (getters)** and **mutators (setters)** is the heart of **encapsulation**. Setters let you enforce invariants (validation rules) in one place, while **`const` getters** guarantee callers can inspect state without risking accidental modification — and allow `const` objects to call those getters!"
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Validated Setter & const Getter Demo (Slide 27 Extended)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Circle {\nprivate:\n    double radius = 1.0;\npublic:\n    double getRadius() const { // const: read-only, will NOT modify members\n        return radius;\n    }\n    void setRadius(double r) { // mutator with invariant validation\n        if (r > 0.0) {\n            radius = r;\n        } else {\n            cout << \"Ignored invalid radius: \" << r << endl;\n        }\n    }\n};\n\nint main() {\n    Circle c;\n    c.setRadius(5.5);\n    c.setRadius(-3.0); // rejected — valid state preserved!\n    cout << \"Current radius: \" << c.getRadius() << endl;\n    return 0;\n}",
              "expectedOutput": "Ignored invalid radius: -3\nCurrent radius: 5.5",
              "explanation": [
                "If `radius` had been `public`, `c.radius = -3.0;` would silently corrupt the object. The mutator blocks invalid values automatically.",
                "Putting `const` **after** the parameter list (`double getRadius() const`) tells both the compiler and readers that `getRadius()` only reads state."
              ]
            }
          ]
        },
        {
          "id": "5-2-3-2-defining-where",
          "code": "5.2.3.2–5.2.3.3",
          "title": "Defining Member Functions: Inside vs Outside (::)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "C++ gives two ways to implement member functions (Slide 28): write the full body **inside** the class definition (implicitly `inline`), or write only the **declaration (prototype)** inside the class and define the body **outside** using the **scope resolution operator `::`**:"
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Outside-Class Definition Syntax (Slide 28)",
              "compilable": false,
              "code": "ReturnType ClassName::FunctionName(ParameterList) {\n    // Function body — still has full access to private & protected members!\n}",
              "explanation": [
                "`ClassName::` links the function back to its class so the compiler knows it is a member function, not a free global function.",
                "If the declaration inside the class ends with `const`, the outside definition **must also include `const`** — omitting it causes a signature-mismatch compile error!"
              ]
            },
            {
              "type": "table",
              "title": "Where Should You Define Member Functions? (Slides 28 & 32)",
              "headers": ["Location", "How It Is Written", "When to Choose It", "Examples"],
              "rows": [
                ["**Inside the class**", "Full function body written inside `class { ... };`", "Very short functions (**1–2 lines**) — simple and concise", "One-line getters/setters like `return length;`"],
                ["**Outside the class** (using **`::`**)", "Prototype inside `class`, full definition below (or in `.cpp`)", "Longer multi-step functions — keeps the class definition **clean, readable, and maintainable**", "`calcArea()`, validation logic, loops, I/O"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Complete Rectangle Example — Mixing Inside & Outside Definitions (Slides 29–31)",
              "compilable": true,
              "stdin": "5\n3\n",
              "code": "#include <iostream>\nusing namespace std;\n\n// I) Class definition\nclass Rectangle {\nprivate:\n    double width;\n    double length;\npublic:\n    // Defined INSIDE the class (short 1-liners)\n    void setWidth(double w) { width = w; }\n    double getLength() const { return length; }\n\n    // Declared INSIDE, defined OUTSIDE with ::\n    void setLength(double len);\n    double getWidth() const;\n    double calcArea() const;\n};\n\n// II) Definitions OUTSIDE the class using scope resolution operator ::\nvoid Rectangle::setLength(double len) {\n    length = len;\n}\n\ndouble Rectangle::getWidth() const {\n    return width;\n}\n\ndouble Rectangle::calcArea() const {\n    return width * length;\n}\n\n// III) main() — sample stdin: 5 then 3\nint main() {\n    Rectangle obj;\n    double rectWidth;  // local variables, NOT class members\n    double rectLength;\n\n    cout << \"What is the rectangle width? \";\n    cin >> rectWidth;\n    cout << \"What is the rectangle length? \";\n    cin >> rectLength;\n\n    obj.setWidth(rectWidth);\n    obj.setLength(rectLength);\n\n    cout << \"Here is the rectangle's data:\\n\";\n    cout << \"Width: \" << obj.getWidth() << endl;\n    cout << \"Length: \" << obj.getLength() << endl;\n    cout << \"Area: \" << obj.calcArea() << endl;\n    return 0;\n}",
              "expectedOutput": "What is the rectangle width? What is the rectangle length? Here is the rectangle's data:\nWidth: 5\nLength: 3\nArea: 15",
              "explanation": [
                "`setWidth` and `getLength` live inside the class because they are single lines; `setLength`, `getWidth`, and `calcArea` are declared inside and defined outside with `Rectangle::`.",
                "`rectWidth` and `rectLength` in `main()` are ordinary local variables — NOT class members — used to carry user input into the setters.",
                "When run interactively in a terminal, pressing Enter puts each prompt on its own line; with piped input (`5\\n3\\n`), prompts print consecutively before the output lines."
              ]
            }
          ]
        },
        {
          "id": "5-2-3-4-constructors",
          "code": "5.2.3.4",
          "title": "Constructors & Methods to Set Starting Values",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "When an object is created without initializing its primitive data members, those members can hold **unpredictable garbage values** left in memory (Slide 33). Reading an uninitialized `int age;` is **undefined behavior**."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "The Problem — Uninitialized Data Member (Slide 33)",
              "compilable": false,
              "code": "class Person {\nprivate:\n    int age; // No starting value -> garbage!\npublic:\n    int getAge() const { return age; }\n};\n\nint main() {\n    Person p;\n    cout << p.getAge(); // UNDEFINED BEHAVIOR: prints random garbage!\n}",
              "explanation": [
                "Primitive members (`int`, `double`, pointers) are NOT automatically zero-initialized inside a stack object unless you explicitly initialize them."
              ]
            },
            {
              "type": "table",
              "title": "Three Methods to Set Starting Values (Slides 34–36)",
              "headers": ["Method", "Example", "Advantage", "Limitation"],
              "rows": [
                ["**1. In-class default value**", "`int age = 30;`", "Simple, never forgotten", "Same starting value for every object"],
                ["**2. Setter after creation**", "`p.setAge(30);`", "Different value per object", "**Easy to forget** to call after creating `p`"],
                ["**3. Constructor**", "`Person() { age = 30; }`", "**Runs automatically** when the object is created", "Must follow constructor syntax rules"]
              ]
            },
            {
              "type": "bullets",
              "title": "Key Constructor Rules (Slides 36–37)",
              "items": [
                "A constructor has the **exact same name** as the class (e.g., `Person()` inside `class Person`).",
                "It has **NO return type** — not even `void`!",
                "It executes **automatically** the moment an object is created (you do not call it with a dot `.`).",
                "It can take parameters (so different objects start with different values) and can be overloaded (covered in Lecture 6).",
                "If you write **no** constructors at all, C++ generates an implicit empty default constructor for you."
              ]
            },
            {
              "type": "paragraph",
              "text": "**Member Initializer List vs Conventional Body Assignment:** Inside a constructor, you can initialize data members directly **after a colon `:`** before the body `{}` runs (**member initializer list**), or assign them inside the braces (**body assignment**)."
            },
            {
              "type": "table",
              "title": "Member Initializer List vs Body Assignment",
              "headers": ["Aspect", "Member Initializer List", "Body Assignment"],
              "rows": [
                ["**Syntax**", "`Rect(int a, int b) : width(a), height(b) {}`", "`Rect(int a, int b) { width = a; height = b; }`"],
                ["**How It Works**", "**Direct initialization** — members are built with `a` and `b` immediately", "Members are default-initialized first, **then reassigned** inside `{}`"],
                ["**Required For**", "`const` members, reference (`&`) members, and composed objects without default constructors", "Cannot initialize `const` or reference members!"],
                ["**Performance / Style**", "Preferred idiomatic C++ (avoids extra default-construct + assign step)", "Clear for beginners; acceptable for simple primitives when validation is needed inside `{}`"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Comparing Member Initializer List vs Body Assignment",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass RectInitList {\nprivate:\n    int width;\n    int height;\npublic:\n    // Member initializer list: directly initializes width & height\n    RectInitList(int a, int b) : width(a), height(b) {}\n    int area() const { return width * height; }\n};\n\nclass RectBodyAssign {\nprivate:\n    int width;\n    int height;\npublic:\n    // Conventional body assignment: default-init then assign\n    RectBodyAssign(int a, int b) {\n        width = a;\n        height = b;\n    }\n    int area() const { return width * height; }\n};\n\nint main() {\n    RectInitList r1(4, 5);\n    RectBodyAssign r2(4, 5);\n    cout << \"Init list area: \" << r1.area() << endl;\n    cout << \"Body assign area: \" << r2.area() << endl;\n    return 0;\n}",
              "expectedOutput": "Init list area: 20\nBody assign area: 20",
              "explanation": [
                "Both produce area `20` for `int`, **but** the member initializer list `: width(a), height(b)` directly constructs members in one step — and is **mandatory** for `const` members, reference members, and composed objects (like `Timestamp time` in Section 5.2.1) that lack a default constructor.",
                "Caution: members are always initialized in the **order they are declared in the class**, not the order listed after `:`."
              ]
            }
          ]
        },
        {
          "id": "5-2-3-5-destructors",
          "code": "5.2.3.5",
          "title": "Destructors (~ClassName)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "A **destructor** is the companion special member function that runs **automatically** right before an object is destroyed — either when a stack object **leaves its `{ ... }` scope** or when a heap object is freed with **`delete`**. Its job is cleanup: freeing dynamically allocated memory (`delete` / `delete[]`), closing files, or releasing hardware/OS handles."
            },
            {
              "type": "bullets",
              "title": "Destructor Rules (Slide 37)",
              "items": [
                "Name is **`~`** (tilde) followed by the exact class name (e.g., **`~Person()`**, **`~Demo()`**).",
                "**NO parameters** — therefore a class can have **only ONE** destructor (it cannot be overloaded).",
                "**NO return type** — not even `void`.",
                "Only write a custom destructor when the class owns resources requiring cleanup; otherwise C++ generates an empty default destructor automatically."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Demo Constructor & Destructor Program (Slide 38)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Demo {\npublic:\n    Demo();  // Constructor declaration\n    ~Demo(); // Destructor declaration\n};\n\nDemo::Demo() {\n    cout << \"Welcome to the constructor!\\n\";\n}\n\nDemo::~Demo() {\n    cout << \"The destructor is now running.\\n\";\n}\n\nint main() {\n    Demo demoObject; // Constructor runs automatically here\n    cout << \"Inside main\\n\";\n    return 0;        // Destructor runs automatically as main() exits\n}",
              "expectedOutput": "Welcome to the constructor!\nInside main\nThe destructor is now running.",
              "explanation": [
                "You never call `demoObject.Demo()` or `demoObject.~Demo()` manually — C++ triggers both automatically at the start and end of the object's lifetime.",
                "Notice both constructor and destructor are defined outside the class using **`Demo::`**."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Practical Cleanup — Destructor Freeing Heap Memory (new[] / delete[])",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass SignalBuffer {\nprivate:\n    double* samples;\n    int size;\npublic:\n    SignalBuffer(int n) : samples(new double[n]), size(n) {\n        for (int i = 0; i < size; ++i) {\n            samples[i] = 0.0;\n        }\n        cout << \"Allocated \" << size << \" samples\\n\";\n    }\n    ~SignalBuffer() {\n        delete[] samples; // prevents memory leak when object leaves scope!\n        cout << \"Freed \" << size << \" samples\\n\";\n    }\n    void setSample(int idx, double val) {\n        if (idx >= 0 && idx < size) samples[idx] = val;\n    }\n    double getSample(int idx) const { return samples[idx]; }\n};\n\nint main() {\n    SignalBuffer buf(4);\n    buf.setSample(2, 3.3);\n    cout << \"Sample[2] = \" << buf.getSample(2) << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "Allocated 4 samples\nSample[2] = 3.3\nFreed 4 samples",
              "explanation": [
                "Connecting Lecture 4's dynamic memory rules to OOP: acquiring `new double[n]` in the constructor and pairing it with `delete[] samples;` in the destructor guarantees automatic cleanup when `buf` leaves scope."
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "l5-5-2c",
      "code": "5.2C",
      "title": "Multiple Objects, Class Pointers & this",
      "examLOs": ["LO2"],
      "labLOs": [],
      "whyItMatters": "Exam Q2 (LO2, 12.5%) loves testing object lifetime and pointers: LIFO destructor ordering across multiple stack objects, the trap that declaring `Class* p;` calls **ZERO** constructors, leaking heap objects by forgetting `delete p;`, and using `this->member` to resolve shadowed parameter names or enable chaining.",
      "relatedTopics": [
        {
          "topicId": "l4-4-2",
          "reason": "Connects heap-allocated objects (`new` / `delete`) and memory leaks directly to Lecture 4's memory segments."
        },
        {
          "topicId": "l5-5-2b",
          "reason": "Extends constructors, destructors, and member functions to multiple instances and pointer access."
        },
        {
          "topicId": "l6-6-4",
          "reason": "Scales multiple named objects up to arrays of objects in Lecture 6."
        },
        {
          "topicId": "l9-9-3",
          "reason": "Combines LIFO destruction order with base/derived inheritance hierarchies."
        }
      ],
      "subsections": [
        {
          "id": "5-2-4-1-multiple-objects",
          "code": "5.2.4–5.2.4.1",
          "title": "Multiple Objects & LIFO Destruction Order (incl. Appendix A.1)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "One class blueprint can instantiate **any number of independent objects** (`Person adam, badrul, carmen, dinesh;` — Slide 41). Every object owns its **own separate copy of the data members** in memory, while all objects share the same compiled member-function instructions."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Multiple Objects Example — Hardcoded Room Areas (Slides 42–43)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Rectangle {\nprivate:\n    double width;\n    double length;\npublic:\n    void setWidth(double w) { width = w; }\n    void setLength(double len) { length = len; }\n    double calcArea() const { return width * length; }\n};\n\nint main() {\n    Rectangle kitchen, bedroom, bathroom; // Three independent objects\n\n    kitchen.setLength(4);\n    kitchen.setWidth(3);\n    bedroom.setLength(5);\n    bedroom.setWidth(4);\n    bathroom.setLength(2);\n    bathroom.setWidth(2);\n\n    double totalArea = kitchen.calcArea() + bedroom.calcArea()\n                     + bathroom.calcArea();\n    cout << \"The total area of the three rooms is \" << totalArea << endl;\n    return 0;\n}",
              "expectedOutput": "The total area of the three rooms is 36",
              "explanation": [
                "`kitchen` stores `(4, 3)` → `12`, `bedroom` stores `(5, 4)` → `20`, and `bathroom` stores `(2, 2)` → `4`; total = `36`.",
                "Calling `bedroom.setWidth(4)` only alters `bedroom` — `kitchen` and `bathroom` remain completely unaffected."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "5.2.4.1 / Appendix A.1 — Full User-Input Version (Slide 51 Folded In)",
              "compilable": true,
              "stdin": "4\n3\n5\n4\n2\n2\n",
              "code": "#include <iostream>\nusing namespace std;\n\nclass Rectangle {\nprivate:\n    double width;\n    double length;\npublic:\n    void setWidth(double w) { width = w; }\n    void setLength(double len) { length = len; }\n    double calcArea() const { return width * length; }\n};\n\n// Slide 51 (A.1 Multiple Objects) folded cleanly into 5.2.4.1\nint main() {\n    double number;     // To hold a number\n    double totalArea;  // The total area\n    Rectangle kitchen;  // Kitchen dimensions\n    Rectangle bedroom;  // Bedroom dimensions\n    Rectangle bathroom; // Bathroom dimensions\n\n    // Get the kitchen dimensions\n    cout << \"What is the kitchen's length? \";\n    cin >> number;\n    kitchen.setLength(number);\n    cout << \"What is the kitchen's width? \";\n    cin >> number;\n    kitchen.setWidth(number);\n\n    // Get the bedroom dimensions\n    cout << \"What is the bedroom's length? \";\n    cin >> number;\n    bedroom.setLength(number);\n    cout << \"What is the bedroom's width? \";\n    cin >> number;\n    bedroom.setWidth(number);\n\n    // Get the bathroom dimensions\n    cout << \"What is the bathroom's length? \";\n    cin >> number;\n    bathroom.setLength(number);\n    cout << \"What is the bathroom's width? \";\n    cin >> number;\n    bathroom.setWidth(number);\n\n    // Calculate and display total area\n    totalArea = kitchen.calcArea() + bedroom.calcArea() + bathroom.calcArea();\n    cout << \"The total area of the three rooms is \" << totalArea << endl;\n    return 0;\n}",
              "expectedOutput": "What is the kitchen's length? What is the kitchen's width? What is the bedroom's length? What is the bedroom's width? What is the bathroom's length? What is the bathroom's width? The total area of the three rooms is 36",
              "explanation": [
                "This folds **Slide 51 (`A.1 Multiple Objects`)** directly into subsection `5.2.4.1`: a single reusable temporary variable `number` captures all six inputs from `cin` and stores each pair into its respective object via setters.",
                "With sample input `4, 3, 5, 4, 2, 2`, the program outputs `The total area of the three rooms is 36`."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Exam Pattern — LIFO Destructor Order for Multiple Stack Objects",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass SensorNode {\nprivate:\n    string name;\npublic:\n    SensorNode(string n) : name(n) {\n        cout << \"Constructed \" << name << \"\\n\";\n    }\n    ~SensorNode() {\n        cout << \"Destroyed \" << name << \"\\n\";\n    }\n};\n\nint main() {\n    SensorNode s1(\"S1\");\n    SensorNode s2(\"S2\");\n    {\n        SensorNode sInner(\"S_Inner\"); // constructed & destroyed inside inner block\n    }\n    SensorNode s3(\"S3\");\n    cout << \"End of main\\n\";\n    return 0;\n}",
              "expectedOutput": "Constructed S1\nConstructed S2\nConstructed S_Inner\nDestroyed S_Inner\nConstructed S3\nEnd of main\nDestroyed S3\nDestroyed S2\nDestroyed S1",
              "explanation": [
                "Stack objects are **constructed top-to-bottom** (`S1`, `S2`, `S3`) and **destroyed in strict reverse / LIFO order** (**Last In, First Out**: `S3`, then `S2`, then `S1`).",
                "`S_Inner` is destroyed immediately when its inner `}` closes — **before** `S3` is even constructed!"
              ]
            }
          ]
        },
        {
          "id": "5-2-5-pointers-to-classes",
          "code": "5.2.5–5.2.5.1",
          "title": "Pointers to Classes & Arrow Operator (->)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Just like pointers to `int`, `char`, or `double`, C++ lets you declare **pointers to class objects** (Slides 44–45). Use the **dot operator (`.`)** with an object variable (`a.area`), and the **arrow operator (`->`)** with a pointer to an object (`b->area`, shorthand for **`(*b).area`**)."
            },
            {
              "type": "table",
              "title": "Dot (.) vs Arrow (->) vs Dereference (*ptr).member",
              "headers": ["Syntax", "Valid?", "Meaning"],
              "rows": [
                ["`a.area`", "✓ Valid", "Member `area` of object `a`"],
                ["`b->area`", "✓ Valid (preferred)", "Member `area` of the object pointed to by `b`"],
                ["`(*b).area`", "✓ Valid (equivalent)", "Dereference `b` first, then access `area`"],
                ["`*b.area`", "**✗ Compile Error**", "`.` has higher precedence than `*`, so C++ parses it as `*(b.area)`!"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Pointers to Class Example (Slides 44–45)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Rectangle {\nprivate:\n    double width, length;\npublic:\n    double area = 10;\n};\n\nint main() {\n    Rectangle a;  // ONE Rectangle object\n    Rectangle* b; // pointer ONLY — NOT a second object (typically 8 bytes)\n    b = &a;       // b holds the memory address of a\n\n    cout << \"a.area = \" << a.area << endl;\n    cout << \"b->area = \" << b->area << endl;\n    cout << \"(*b).area = \" << (*b).area << endl;\n    return 0;\n}",
              "expectedOutput": "a.area = 10\nb->area = 10\n(*b).area = 10",
              "explanation": [
                "Key note from Slide 45: there is only **one** `Rectangle` object (`a`) in memory. `b` is merely a pointer storing `a`'s address (typically 8 bytes on a 64-bit system), **not** a second object."
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "CRITICAL Exam Watch-Out — Class Pointer ≠ Object! (Constructor / Destructor Trap)",
              "text": "Declaring a pointer **`Sensor* p;`** does **NOT** create a `Sensor` object and invokes **ZERO** constructors or destructors! Only **`new`** allocates an object on the heap and runs its constructor — and forgetting **`delete p;`** skips the destructor and causes a **memory leak**.",
              "bullets": [
                "`Sensor* p;` → **0** constructors, **0** destructors (uninitialized garbage pointer — do NOT dereference!).",
                "`Sensor* p = new Sensor;` → **1** constructor runs immediately on heap allocation.",
                "`delete p; p = nullptr;` → **1** destructor runs and heap memory is safely freed."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Pointer Declaration vs Heap Allocation (`new` / `delete`) Lifecycle",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Sensor {\nprivate:\n    string id;\npublic:\n    Sensor(string sensorId) : id(sensorId) {\n        cout << \"Ctor: \" << id << \"\\n\";\n    }\n    ~Sensor() {\n        cout << \"Dtor: \" << id << \"\\n\";\n    }\n    void report() const {\n        cout << \"Reading from \" << id << \"\\n\";\n    }\n};\n\nint main() {\n    cout << \"Step 1: declare pointer only\\n\";\n    Sensor* p = nullptr; // NO object created, ZERO ctor/dtor calls!\n\n    cout << \"Step 2: allocate with new\\n\";\n    p = new Sensor(\"TMP-101\"); // constructor runs now\n    p->report();\n\n    cout << \"Step 3: release with delete\\n\";\n    delete p; // destructor runs now (forgetting this leaks memory!)\n    p = nullptr;\n    return 0;\n}",
              "expectedOutput": "Step 1: declare pointer only\nStep 2: allocate with new\nCtor: TMP-101\nReading from TMP-101\nStep 3: release with delete\nDtor: TMP-101",
              "explanation": [
                "No constructor prints during Step 1 because `Sensor* p = nullptr;` only reserves pointer storage.",
                "Step 2 allocates the heap object and runs `Sensor(\"TMP-101\")`, and Step 3 invokes `~Sensor()` and returns memory to the heap."
              ]
            }
          ]
        },
        {
          "id": "5-2-5-2-this-pointer",
          "code": "5.2.5.2",
          "title": "The this Pointer",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Inside every non-static member function, C++ provides an implicit hidden pointer named **`this`** that stores the memory address of the **current invoking object** (the object on the left of the `.` or `->` — Slide 46). Because `this` is a pointer, access members through it using **`this->member`**."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Example 1 — Resolving Parameter Shadowing with this-> (Slide 46)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Car {\nprivate:\n    double price;\npublic:\n    void setPrice(double price) {\n        this->price = price; // left: member of THIS object; right: parameter\n    }\n    void printPrice() const {\n        cout << \"Price: \" << price << endl;\n    }\n};\n\nint main() {\n    Car x;\n    x.setPrice(50000);\n    x.printPrice();\n    return 0;\n}",
              "expectedOutput": "Price: 50000",
              "explanation": [
                "Because the parameter `price` shadows the data member `price`, writing `price = price;` would assign the parameter to itself and leave `this->price` unchanged (garbage!).",
                "`this->price = price;` removes ambiguity completely."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Example 2 — Comparing Current Object with Another Object (Slides 47–48)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Box {\nprivate:\n    double length, breadth, height;\npublic:\n    Box(double length, double breadth, double height) {\n        this->length = length;\n        this->breadth = breadth;\n        this->height = height;\n    }\n    double volume() const {\n        return length * breadth * height;\n    }\n    bool compare(Box other) const {\n        return (this->volume() > other.volume());\n    }\n};\n\nint main() {\n    Box box1(3.3, 1.2, 1.5); // volume = 5.94\n    Box box2(8.5, 6.0, 2.0); // volume = 102\n\n    if (box1.compare(box2))\n        cout << \"Box2 is smaller than Box1\" << endl;\n    else\n        cout << \"Box2 is equal to or larger than Box1\" << endl;\n    return 0;\n}",
              "expectedOutput": "Box2 is equal to or larger than Box1",
              "explanation": [
                "When `box1.compare(box2)` runs, **`this`** points to `box1` (`volume = 5.94`) while `other` is a copy of `box2` (`volume = 102`), so `5.94 > 102` evaluates to `false`.",
                "*Slide 48 note:* The screenshot on Slide 48 displays lowercase `box2 ... box1`, whereas the source code prints capitalized `\"Box2 is equal to or larger than Box1\"`."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Example 3 — Method Chaining by Returning *this",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass MotorDrive {\nprivate:\n    int rpm = 0;\n    double torque = 0.0;\npublic:\n    MotorDrive& setRpm(int rpm) {\n        this->rpm = rpm;\n        return *this; // returns reference to THIS same object\n    }\n    MotorDrive& setTorque(double torque) {\n        this->torque = torque;\n        return *this;\n    }\n    void print() const {\n        cout << \"MotorDrive: \" << rpm << \" rpm, \" << torque << \" Nm\" << endl;\n    }\n};\n\nint main() {\n    MotorDrive drive;\n    drive.setRpm(1200).setTorque(4.5).print(); // chained calls on same object\n    return 0;\n}",
              "expectedOutput": "MotorDrive: 1200 rpm, 4.5 Nm",
              "explanation": [
                "Returning **`*this` by reference (`MotorDrive&`)** lets you chain multiple mutator calls on the exact same object — returning by value (`MotorDrive`) would return a *copy*, breaking later chained mutations!"
              ]
            },
            {
              "type": "callout",
              "variant": "note",
              "title": "Lecture 5 Recap (Slide 49)",
              "text": "Quick checklist covering every topic in Lecture 5:",
              "bullets": [
                "Variable **scope** (`{ ... }`), **masking/shadowing**, and why we avoid **global variables** (marks may be deducted in formal assessments).",
                "Comparing **`std::string`** objects instead of raw string literals, and preferring **`replace()`** over **`copy()`**.",
                "Defining **classes** (ending with `;`), **objects**, **composition**, and **`private` / `protected` / `public`** (default = `private`).",
                "Writing **getters (`const`)**, **setters**, member functions inside vs outside with **`::`**, **constructors** (initializer list vs body assignment), and **`~ClassName()` destructors**.",
                "Managing **multiple objects** (including Appendix A.1 user input & **LIFO destruction order**), **pointers to classes (`->`)** (remember `Class* p;` calls 0 constructors!), and **`this`** (`this->member`, `return *this;`)."
              ]
            }
          ]
        }
      ]
    }
  ]
}/*JSON_END*/);
