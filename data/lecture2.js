window.CPP_GUIDE.registerLecture(/*JSON_START*/{
  "id": "l2",
  "number": 2,
  "title": "Tokens",
  "sourceFile": "Lecture2 Tokens.pdf",
  "slideCount": 61,
  "officialLOs": ["LO1", "LO6"],
  "excludedNote": null,
  "overview": "Breaks down C++ source code into its six token categories — keywords, identifiers, literals, operators, separators, and whitespace — alongside Hello World anatomy, primitive data types and sizes, function declarations vs definitions, type qualifiers, introductory OOP classes (encapsulation and data abstraction), console I/O formatting, string literals and null terminators, arithmetic/logical/bitwise/ternary operators, and classic LO1 exam traps.",
  "topics": [
    {
      "id": "l2-2-1",
      "code": "2.1–2.2",
      "title": "Hello World & Tokens",
      "examLOs": ["LO1"],
      "labLOs": [],
      "whyItMatters": "Every C++ compiler reads your file as a stream of **tokens** — keywords, identifiers, literals, operators, separators, and whitespace. Exam Q1 (LO1, 12.5%) expects you to recognize each part of a minimal C++ program (`#include <iostream>`, namespaces, `int main()`, `cout`, `return 0;`) and immediately diagnose missing-header or missing-namespace errors.",
      "relatedTopics": [
        {
          "topicId": "l1-1-2",
          "reason": "Expands the preprocessor, compiler, and linker stages illustrated on Lecture 2 Slide 5."
        },
        {
          "topicId": "l2-2-3a",
          "reason": "Dives into C++ keywords, primitive data types, variable declarations, and functions."
        },
        {
          "topicId": "l2-2-4",
          "reason": "Covers identifier naming rules, case sensitivity, `cout`, `cin`, and stream formatting."
        }
      ],
      "subsections": [
        {
          "id": "2-1-hello-world",
          "code": "2.1",
          "title": "C++ Hello World Program",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "The classic **Hello World** program demonstrates the bare minimum needed to produce a runnable C++ executable. It also reflects Lecture 2's three habits for **modularity, maintainability, and reusability**: always comment your code, place every non-trivial self-contained task into its own function with comments, and group related functions into their own source/header files."
            },
            {
              "type": "diagram",
              "diagramId": "build-pipeline",
              "title": "From Source Code to Running Executable (Lecture 2 Slide 5)",
              "caption": "Every C++ program moves from `.cpp`/`.h` source files through compilation into `.o`/`.obj` object code, then linking combines object code and standard libraries into an executable you run."
            },
            {
              "type": "table",
              "title": "Line-by-Line Anatomy of Hello World",
              "headers": ["Line / Element", "Role", "What Happens If Omitted or Wrong"],
              "rows": [
                ["`#include <iostream>`", "Preprocessor directive bringing in declarations for `std::cout`, `std::cin`, and stream operators", "Compiler error: `'cout' was not declared in this scope`"],
                ["`// Hello world...`", "Single-line comment ignored by the compiler; explains intent to humans", "Compiles, but loses clarity (penalized on larger programs)"],
                ["`std::cout`", "`cout` inside the standard (`std`) namespace; `::` is the **scope resolution operator**", "Without `std::` or `using namespace std;`, compiler cannot find `cout`"],
                ["`using namespace std;`", "Imports the `std` namespace into the current scope so `std::` may be omitted", "Must explicitly write `std::cout`, `std::cin`, `std::string`, etc."],
                ["`int main(int argc, char **argv)`", "Mandatory program entry point returning an `int` status (`argc`/`argv` carry optional CLI args; `int main()` is also valid)", "Linker error: undefined reference to `main`"],
                ["`return 0;`", "Reports **successful completion** to the operating system (non-zero indicates an error)", "In `main()` only, C++ implicitly returns `0`, but writing `return 0;` explicitly is good practice"]
              ]
            },
            {
              "type": "paragraph",
              "text": "**Namespaces and `::`:** C++ groups standard library names inside the **`std` namespace** so they do not collide with your own variables or functions — it is possible for another namespace to define its own `cout`. The **`::` scope resolution operator** tells the compiler which namespace to search (`std::cout` means \"the `cout` inside `std`\"). Lecture 2 recommends adding `using namespace std;` near the top of small programs to omit `std::`; in large multi-file headers, prefer explicit `std::` prefixes to avoid name clashes."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Hello World with Explicit std:: vs using namespace std;",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\n// Program entry point\nint main(int argc, char **argv) {\n    (void)argc; // Silence unused-parameter warnings\n    (void)argv;\n\n    std::cout << \"Explicit std::cout works!\\n\";\n    cout << \"Unqualified cout works with using namespace std;!\\n\";\n    return 0; // Signal success to the OS\n}",
              "expectedOutput": "Explicit std::cout works!\nUnqualified cout works with using namespace std;!",
              "explanation": [
                "Line 1 includes `<iostream>` so the compiler sees the declarations of `std::cout` and `<<`.",
                "Line 2 lets line 10 write `cout` without `std::`, while line 9 shows that explicit `std::cout` still works cleanly.",
                "Lines 5–7 accept optional command-line arguments (`argc`, `argv`, covered in detail in Lecture 3) and explicitly cast them to `void` because this program does not read them.",
                "Line 11 returns `0` to report successful execution to the calling shell or OS."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Missing Header / Namespace Error Demo",
              "expectCompileError": true,
              "code": "// Forgot #include <iostream> AND forgot std:: / using namespace std;\nint main() {\n    cout << \"Hello world!\\n\";\n    return 0;\n}",
              "errorMessage": "error: 'cout' was not declared in this scope",
              "explanation": [
                "Without `#include <iostream>`, the compiler has never seen the declaration of `std::cout`.",
                "Even *with* `#include <iostream>`, omitting both `std::` and `using namespace std;` still triggers `'cout' was not declared in this scope` because `cout` lives inside namespace `std`."
              ]
            }
          ]
        },
        {
          "id": "2-2-tokens",
          "code": "2.2",
          "title": "The Six Token Categories",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "A **token** in C or C++ is the **smallest meaningful unit** of program code recognized by the compiler. Before checking syntax or types, the compiler's lexer chops your source text into tokens belonging to **exactly six categories**."
            },
            {
              "type": "table",
              "title": "The 6 C++ Token Types (Lecture 2 Slide 8)",
              "headers": ["Token Type", "Definition", "Examples"],
              "rows": [
                ["**1. Keywords**", "Special reserved words built into C++ that cannot be used as variable or function names", "`int`, `double`, `char`, `for`, `auto`, `class`, `return`"],
                ["**2. Identifiers**", "User- or library-defined names for variables, functions, classes, and namespaces (not hardcoded language keywords)", "`cout`, `std`, `x`, `main`, `myFunction`, `voltage`"],
                ["**3. Literals**", "Fixed constant values written directly in source code", "`\"Hello World\"`, `24.3`, `0`, `'c'`, `true`"],
                ["**4. Operators**", "Symbols performing arithmetic, assignment, relational, logical, bitwise, or stream operations", "`+`, `-`, `*`, `/`, `++`, `&&`, `%`, `<<`, `>>`"],
                ["**5. Punctuation / Separators**", "Symbols defining program structure, grouping, statement endings, and lists", "`{ }`, `( )`, `[ ]`, `,`, `;`, `:`"],
                ["**6. White-space**", "Spaces, tabs, newlines, and comments — generally ignored by the compiler (used to separate adjacent tokens and aid humans)", "Spaces, `\\t`, newlines, `// ...`, `/* ... */`"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Tokenizing a Short C++ Snippet",
              "compilable": false,
              "code": "int count = 5 + 3; // total samples\n// Token breakdown:\n//   int           -> Keyword\n//   count         -> Identifier\n//   =             -> Operator (assignment)\n//   5             -> Literal (integer)\n//   +             -> Operator (addition)\n//   3             -> Literal (integer)\n//   ;             -> Separator (end of statement)\n//   spaces & //   -> White-space (ignored by compiler)",
              "explanation": [
                "Notice why `int count` requires at least one space: without whitespace, the compiler would see a single unknown identifier token `intcount`.",
                "Around punctuation and operators like `=`, `+`, and `;`, whitespace is optional for the compiler — `5+3;` produces the same tokens as `5 + 3;` — though spaces vastly improve readability."
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Exam Watch-Out — Is `cout` a Keyword or an Identifier?",
              "text": "**`cout`, `cin`, `endl`, `std`, and `string` are IDENTIFIERS, NOT keywords.** They are defined in standard library headers inside namespace `std`, whereas words like `int`, `return`, `class`, `for`, and `const` are built-in **keywords** baked into the compiler itself."
            }
          ]
        }
      ]
    },
    {
      "id": "l2-2-3a",
      "code": "2.3A",
      "title": "Keywords, Data Types, Declarations & Functions",
      "examLOs": ["LO1"],
      "labLOs": [],
      "whyItMatters": "C++ is a **statically typed** language: every variable and function must be declared with a known type before use. Understanding byte sizes, signed vs unsigned ranges, `float` vs `double` precision, and the distinction between **function declarations (prototypes)** and **function definitions** prevents overflow bugs, precision smudges, and compile/link errors in LO1.",
      "relatedTopics": [
        {
          "topicId": "l3-3-2",
          "reason": "Shows how type casting converts between `int`, `float`, `double`, and `char` values."
        },
        {
          "topicId": "l4-4-1a",
          "reason": "Expands function declarations, parameter passing, and multi-file modular prototypes."
        }
      ],
      "subsections": [
        {
          "id": "2-3-keywords-overview",
          "code": "2.3",
          "title": "Keywords Overview",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**Keywords** (also called **reserved words**) have fixed, built-in meanings known inherently to the C++ compiler. You **cannot** reuse a keyword as the name of a variable, function, or class (for example, `int double = 5;` or `int return = 0;` is a compile error)."
            },
            {
              "type": "bullets",
              "items": [
                "**Data-type keywords:** `char`, `short`, `int`, `long`, `float`, `double`, `bool`, `void`",
                "**Qualifier & storage keywords:** `signed`, `unsigned`, `const`, `volatile`, `static`, `auto`",
                "**Control-flow keywords:** `if`, `else`, `switch`, `case`, `default`, `for`, `while`, `do`, `break`, `continue`, `return`",
                "**OOP & namespace keywords:** `class`, `struct`, `private`, `protected`, `public`, `using`, `namespace`, `new`, `delete`"
              ]
            }
          ]
        },
        {
          "id": "2-3-1-data-types",
          "code": "2.3.1",
          "title": "Primitive Data Types, Sizes & Ranges",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Because C++ is a **typed language**, every variable must be declared with a known type so the compiler knows **how many bytes to allocate** and **how to interpret the stored bits**. In addition to the numeric primitives from Lecture 2 Slides 10–11, C++ provides `bool`, `void`, and the library type `std::string` (from `<string>`)."
            },
            {
              "type": "table",
              "title": "Common C++ Data Types, Sizes & Ranges",
              "headers": ["Data Type", "Typical Size", "Exact Value Range / Purpose", "Notes"],
              "rows": [
                ["`bool`", "1 byte", "`true` (`1`) or `false` (`0`)", "Used for conditions and logical results"],
                ["`signed char`", "1 byte", "`-128` to `+127`", "Single ASCII char or tiny signed integer (*note below on Slide 11 typo*)"],
                ["`unsigned char`", "1 byte", "`0` to `255`", "Raw byte / 8-bit sensor register value"],
                ["`signed short int`", "2 bytes", "`-32,768` to `+32,767`", "16-bit signed integer"],
                ["`unsigned short int`", "2 bytes", "`0` to `65,535`", "16-bit unsigned integer"],
                ["`signed int` (default `int`)", "4 bytes", "`-2,147,483,648` to `+2,147,483,647`", "Standard 32-bit integer (`-2^31` to `2^31 - 1`)"],
                ["`unsigned int`", "4 bytes", "`0` to `4,294,967,295`", "`0` to `2^32 - 1`"],
                ["`signed long int`", "**4 bytes (Win) / 8 bytes (Linux/macOS)**", "32-bit on Windows LLP64; `-2^63` to `2^63 - 1` on 64-bit Linux/macOS LP64", "Platform-dependent! Use `long long int` when you need 8 bytes everywhere"],
                ["`unsigned long int`", "**4 bytes (Win) / 8 bytes (Linux/macOS)**", "32-bit on Windows LLP64; `0` to `2^64 - 1` on 64-bit Linux/macOS LP64", "Matches `signed long int` platform width"],
                ["`long long int`", "8 bytes", "`-2^63` to `2^63 - 1`", "Guaranteed at least 64 bits on Windows, Linux, and macOS"],
                ["`float`", "4 bytes", "Positive approx. `1.17e-38` to `3.4e38`", "~6–7 significant decimal digits (single precision)"],
                ["`double`", "8 bytes", "Positive approx. `2.2e-308` to `1.8e308`", "~15–17 significant decimal digits (double precision)"],
                ["`void`", "No size", "Represents \"no value\" / no return type", "Used for function return types (`void print();`); cannot declare a `void` variable"],
                ["`std::string`", "Library object (`<string>`)", "Dynamic sequence of characters", "Not a built-in keyword — a standard class storing text safely"]
              ]
            },
            {
              "type": "callout",
              "variant": "note",
              "title": "Two Important Accuracy Notes on Lecture 2 Slide 11",
              "text": "Check these two details when revising Slide 11:",
              "bullets": [
                "**`signed char` range:** Slide 11 prints `-128 to 128`, which is a slight typo. An 8-bit two's-complement signed integer holds 256 values from **`-128` to `+127`** (zero takes one slot on the positive side).",
                "**`long int` portability:** Slide 11 lists 8 bytes for `long int`, which matches **64-bit Linux/macOS (LP64)**, whereas **64-bit Windows (LLP64)** gives `long int` only **4 bytes** (as proven on Slide 12!). Slide 13 switches to **`long long int`** to guarantee **8 bytes** on Windows too."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Checking Type Sizes with sizeof() & Well-Defined Unsigned Wraparound",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"sizeof(bool)          = \" << sizeof(bool) << \"\\n\";\n    cout << \"sizeof(char)          = \" << sizeof(char) << \"\\n\";\n    cout << \"sizeof(short int)     = \" << sizeof(short int) << \"\\n\";\n    cout << \"sizeof(int)           = \" << sizeof(int) << \"\\n\";\n    cout << \"sizeof(long int)      = \" << sizeof(long int) << \"\\n\";\n    cout << \"sizeof(long long int) = \" << sizeof(long long int) << \"\\n\";\n\n    // Well-defined modular wraparound on unsigned 16-bit integer\n    unsigned short int maxU16 = 65535;\n    unsigned short int wrapped = static_cast<unsigned short int>(maxU16 + 1);\n    cout << \"maxU16 = \" << maxU16 << \", wrapped = \" << wrapped << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "sizeof(bool)          = 1\nsizeof(char)          = 1\nsizeof(short int)     = 2\nsizeof(int)           = 4\nsizeof(long int)      = 4\nsizeof(long long int) = 8\nmaxU16 = 65535, wrapped = 0",
              "explanation": [
                "`sizeof(type)` is a compile-time operator returning the memory size in **bytes** on your current platform.",
                "On Windows (shown here via MSYS2 UCRT64 `g++`), `sizeof(long int)` prints `4`, whereas on Linux/macOS it prints `8` — confirming Lecture 2 Slide 12.",
                "Line 10 confirms that `long long int` is **8 bytes** even on Windows (Lecture 2 Slide 13).",
                "Lines 13–15 show **unsigned** wraparound (`65535 + 1` wraps modulo 65536 to `0`), which is **100% well-defined** in C++."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Lecture 2 Slide 12 Signed short int Overflow Demonstration",
              "compilable": false,
              "code": "short int x = 32767;\nshort int y = x + 1; // Signed overflow!\ncout << \"x = \" << x << \", y = \" << y << \"\\n\";\n// Typical two's-complement output on Slide 12: x = 32767, y = -32768",
              "explanation": [
                "Lecture 2 Slide 12 outputs `x = 32767, y = -32768` because 16-bit two's-complement wraps `0111 1111 1111 1111 + 1` to `1000 0000 0000 0000` (`-32768`).",
                "Watch out: in C++ standard rules, **signed integer overflow is technically Undefined Behavior** (optimizing compilers may assume it never happens). Always pick a wider type (such as `int` or `long long int`) when values can exceed `32,767`."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "float vs double Precision Difference (Lecture 2 Slide 14)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"sizeof(float)  = \" << sizeof(float) << \" bytes\\n\";\n    cout << \"sizeof(double) = \" << sizeof(double) << \" bytes\\n\";\n\n    // float (~7 digits) loses precision early; double (~15 digits) stays accurate\n    float f = 1.0f / 3.0f;\n    double d = 1.0 / 3.0;\n    cout.precision(10); // Show up to 10 significant digits\n    cout << \"float  value = \" << f << \"\\n\";\n    cout << \"double value = \" << d << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "sizeof(float)  = 4 bytes\nsizeof(double) = 8 bytes\nfloat  value = 0.3333333433\ndouble value = 0.3333333333",
              "explanation": [
                "Notice the `f` suffix on `1.0f / 3.0f`: without `f`, decimal literals in C++ default to `double`.",
                "`float` only has 4 bytes (~24 bits of mantissa, ~7 decimal digits), so by the 8th digit it \"smudges\" to `3433`.",
                "`double` uses 8 bytes (~53 bits of mantissa, ~15–17 decimal digits), so all 10 displayed digits stay accurate (`0.3333333333`). Prefer `double` for engineering math unless memory is severely constrained."
              ]
            }
          ]
        },
        {
          "id": "2-3-2-declarations",
          "code": "2.3.2",
          "title": "Variable Declarations vs Initialization",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Before using any variable `x`, you must **declare** it so the compiler knows its name and type (for example, `int x;`). At runtime, local variables are allocated on the **stack** (4 bytes for a typical `int`) and automatically freed when the variable goes **out of scope** (at the closing `}` of its enclosing function or block)."
            },
            {
              "type": "table",
              "title": "Declaration, Initialization & Multiple Declarations",
              "headers": ["Pattern", "Example", "Value Immediately After"],
              "rows": [
                ["**Declaration only**", "`int count;`", "**Uninitialized (garbage value!)** — reading it before assigning is Undefined Behavior"],
                ["**Declaration + copy initialization**", "`int count = 0;`", "`0` (safe and predictable)"],
                ["**Declaration + brace initialization**", "`int count{0};`", "`0` (modern C++ also prevents silent narrowing conversions)"],
                ["**Multiple declarations (same type)**", "`int x = 0, y = 0, z = 12;`", "All three declared and initialized cleanly (always initialize each variable!)"],
                ["**Partial-init trap**", "`int a, b = 5;`", "`b` is `5`, **but `a` is STILL uninitialized garbage!**"]
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Exam Watch-Out — Reading an Uninitialized Variable",
              "text": "C++ does **not** automatically zero local stack variables. Writing `int sum; sum = sum + 10;` produces unpredictable garbage instead of `10`. Always initialize variables at declaration (`int sum = 0;`)."
            }
          ]
        },
        {
          "id": "2-3-3-and-4-functions",
          "code": "2.3.3–2.3.4",
          "title": "Function Declarations (Prototypes) vs Function Definitions",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Just like variables, **functions must be declared before their first use**. C++ splits a function into two distinct parts — the **declaration (prototype)** that tells the compiler *how* to call it, and the **definition** that specifies *what* it actually does."
            },
            {
              "type": "table",
              "title": "Function Declaration vs Function Definition",
              "headers": ["Aspect", "Function Declaration (Prototype)", "Function Definition"],
              "rows": [
                ["Syntax", "`int mymax(int x, int y);` (ends with **semicolon `;`**)", "`int mymax(int x, int y) { ... }` (has **body `{ ... }`**)"],
                ["What it tells the compiler", "Function name, return type, and parameter types (**interface**)", "Actual step-by-step instructions (**implementation**)"],
                ["Where it lives", "Above `main()`, or inside a shared **`.h` header file** (e.g., `<cmath>` for `cos`)", "Same `.cpp` file, another `.cpp` file, or a compiled library (e.g., math library)"],
                ["Rule", "Must appear **before first call**; parameter & return types **must match** the definition", "May exist **only once** per non-inline function across the entire linked program"]
              ]
            },
            {
              "type": "paragraph",
              "text": "**How Compilation & Linking Cooperate (Lecture 2 Slide 19):** When you write `#include <cmath>` and call `double x = cos(5);`, `<cmath>` supplies the **declaration** of `cos` so the compiler can verify types and place an unresolved call **stub** in your `.o`/`.obj` file. Later, the **linker** resolves that stub to the compiled **definition** inside the math library (`g++` links it automatically for C++, while C builds with `gcc` pass `-lm`, e.g., `gcc -o hello hello.c -lm`)."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Function Prototype Above main() + Definition Below + <cmath>",
              "compilable": true,
              "code": "#include <iostream>\n#include <cmath> // Provides declaration of cos()\nusing namespace std;\n\n// Function declaration (prototype) — promises compiler how to call mymax\nint mymax(int x, int y);\n\nint main() {\n    int bigger = mymax(14, 29);\n    double c = cos(0.0); // Declaration from <cmath>; body linked from math library\n    cout << \"mymax(14, 29) = \" << bigger << \"\\n\";\n    cout << \"cos(0.0)      = \" << c << \"\\n\";\n    return 0;\n}\n\n// Function definition — supplies the actual implementation\nint mymax(int x, int y) {\n    int z = 0;\n    if (x > y) {\n        z = x;\n    } else {\n        z = y;\n    }\n    return z;\n}",
              "expectedOutput": "mymax(14, 29) = 29\ncos(0.0)      = 1",
              "explanation": [
                "Line 6 ends with `;` and contains no body — it is the **prototype** allowing `main()` on line 9 to call `mymax` before line 17.",
                "Line 10 relies on `<cmath>` for `cos()`'s declaration; the linker connects the call to the math library implementation.",
                "Lines 17–25 define `mymax` with a signature matching line 6 identically. If line 6 said `double mymax(...)` while line 17 said `int mymax(...)`, compilation or linking would fail."
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "l2-2-3b",
      "code": "2.3B",
      "title": "Qualifiers, Classes & OOP Concepts",
      "examLOs": ["LO1", "LO2"],
      "labLOs": [],
      "whyItMatters": "Lecture 2 introduces **qualifiers** (`signed`, `unsigned`, `short`, `long`, `const`, `volatile`) and your first real C++ **class** with `private`/`public` members. Exam Q1 (LO1) and Exam Q2 (LO2) directly test crisp, accurate definitions of **Encapsulation** vs **Data Abstraction** — and why keeping data `private` behind `public` getters/setters protects program invariants.",
      "relatedTopics": [
        {
          "topicId": "l1-1-1",
          "reason": "Recaps the POP vs OOP paradigm comparison recalled on Lecture 2 Slide 22."
        },
        {
          "topicId": "l5-5-2a",
          "reason": "Deep-dives into classes, objects, and `public`/`protected`/`private` access specifiers."
        },
        {
          "topicId": "l6-6-1",
          "reason": "Expands encapsulation, data hiding, and invariant-enforcing member functions (also Lab 2 / LO4)."
        }
      ],
      "subsections": [
        {
          "id": "2-3-5-qualifiers",
          "code": "2.3.5",
          "title": "Type Qualifiers (Sign, Size, Type & Storage)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**Qualifiers** modify a property of a declared data type — such as whether it holds negative values, how many bytes it occupies, or whether your code is allowed to modify it."
            },
            {
              "type": "table",
              "title": "C++ Qualifiers Summary (Lecture 2 Slide 20 + Bonus static)",
              "headers": ["Category", "Keywords", "Effect", "Example"],
              "rows": [
                ["**Sign qualifiers**", "`signed`, `unsigned`", "Controls whether the most-significant bit represents a sign (`-2^31` to `2^31 - 1`) or doubles the non-negative range (`0` to `2^32 - 1`)", "`unsigned int rpm = 3000;`"],
                ["**Size qualifiers**", "`short`, `long`, `long long`", "Adjusts storage width (e.g., `short int` 2 B, `int` 4 B, `long int` 4 B Win / 8 B Linux, `long long int` 8 B)", "`long long int ticks = 0;`"],
                ["**Type qualifiers**", "`const`", "Marks the variable **read-only** within its scope — any attempt to reassign it causes a compile error (must be initialized at declaration!)", "`const double PI = 3.14159;`"],
                ["**Type qualifiers**", "`volatile`", "Tells the compiler the value may **change outside the program's control** (e.g., hardware register, interrupt handler), preventing unsafe caching optimizations", "`volatile int sensorReg;`"],
                ["**Storage specifier (preview)**", "`static`", "Gives a local variable lifetime for the **entire program** (retaining its value between calls) or shares a class member across all objects (covered later)", "`static int callCount = 0;`"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Using const, unsigned, short & static Together",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint nextTicket() {\n    static int counter = 0; // Retains value across function calls\n    counter++;\n    return counter;\n}\n\nint main() {\n    const double V_REF = 3.3;     // Cannot be reassigned in main()\n    unsigned short int adc = 4095; // 12-bit max reading stored in 2 bytes\n    double volts = (adc / 4095.0) * V_REF;\n\n    cout << \"ADC=\" << adc << \" -> \" << volts << \" V\\n\";\n    cout << \"Tickets: \" << nextTicket() << \", \" << nextTicket() << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "ADC=4095 -> 3.3 V\nTickets: 1, 2",
              "explanation": [
                "`V_REF` is `const`, guaranteeing no line inside `main()` can accidentally overwrite the reference voltage.",
                "`unsigned short int adc` explicitly models a non-negative 16-bit hardware register value.",
                "`static int counter = 0;` is initialized **only once**; the second call to `nextTicket()` remembers `counter == 1` and returns `2`."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Reassigning a const Variable (Compile Error Demo)",
              "expectCompileError": true,
              "code": "int main() {\n    const double MAX_TEMP = 85.0;\n    MAX_TEMP = 90.0; // Illegal: cannot modify const object\n    return 0;\n}",
              "errorMessage": "error: assignment of read-only variable 'MAX_TEMP'",
              "explanation": [
                "Because `MAX_TEMP` carries the `const` qualifier, the compiler actively blocks any reassignment on line 3.",
                "Use `const` whenever a physical constant or safety limit must never change accidentally."
              ]
            }
          ]
        },
        {
          "id": "2-3-6-to-8-classes",
          "code": "2.3.6–2.3.8",
          "title": "Class Declaration, Class Variables & Class Functions",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Recalling Lecture 1's POP vs OOP comparison (revisited on Lecture 2 Slide 22), C++ extends C with the **`class`** keyword — a user-defined blueprint that bundles **data (member variables)** and **functions (member functions / methods)** together. Just like functions, classes must be declared before use (often placed in `.h` files for reuse), and remember the **mandatory semicolon `;`** after the closing brace `};`."
            },
            {
              "type": "diagram",
              "diagramId": "pop-vs-oop",
              "title": "Recap: Procedural (POP) vs Object-Oriented (OOP)",
              "caption": "Instead of passing loose external variables to standalone functions, an object bundles private state with public member functions inside a single class boundary."
            },
            {
              "type": "bullets",
              "items": [
                "**`private:` section:** Variables and helper functions accessible **only from inside** the class itself (e.g., `voltage_` or Slide 23's `Person::age`). Outside code attempting `obj.age = 100;` triggers a **compile error**.",
                "**`public:` section:** Variables and methods accessible **from anywhere** holding an object (e.g., Slide 24's `setAge()` / `getAge()` or public fields `height`, `alias`).",
                "**Instantiating an object:** Declaring a variable of the class type creates an instance — e.g., `SensorNode nodeA;` (mirroring `Person steveRogers;` on Slides 21–24)."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Direct Access to a private Member Variable (Compile Error Demo)",
              "expectCompileError": true,
              "code": "class SensorNode {\nprivate:\n    int sampleRateHz;\npublic:\n    int channel;\n};\n\nint main() {\n    SensorNode node;\n    node.channel = 2;       // Allowed: public\n    node.sampleRateHz = 50; // ERROR: private!\n    return 0;\n}",
              "errorMessage": "error: 'int SensorNode::sampleRateHz' is private within this context",
              "explanation": [
                "Line 10 succeeds because `channel` is declared under `public:`.",
                "Line 11 fails at compile time because `sampleRateHz` is declared under `private:` — mirroring `steveRogers.age = 100;` on Lecture 2 Slide 23."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Accessing private Data via public Getter & Setter Methods",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass SensorNode {\nprivate:\n    int sampleRateHz; // Hidden internal state (like Person::age on Slide 24)\n\npublic:\n    string label;     // Public member (accessible directly)\n\n    // Public setter with validation — protects internal invariant\n    void setSampleRate(int rate) {\n        if (rate > 0) {\n            sampleRateHz = rate;\n        } else {\n            sampleRateHz = 1; // Safe fallback\n        }\n    }\n\n    // Public getter — provides read access without exposing raw variable\n    int getSampleRate() const {\n        return sampleRateHz;\n    }\n};\n\nint main() {\n    SensorNode tempNode;\n    tempNode.label = \"Boiler-A\";\n    tempNode.setSampleRate(100);\n\n    cout << tempNode.label << \" sampling at \"\n         << tempNode.getSampleRate() << \" Hz\\n\";\n    return 0;\n}",
              "expectedOutput": "Boiler-A sampling at 100 Hz",
              "explanation": [
                "Lines 5–25 define the `SensorNode` class (note the trailing `;` on line 25!).",
                "`setSampleRate` and `getSampleRate` live inside the class, so they have full permission to read and modify the `private` member `sampleRateHz`.",
                "Marking `getSampleRate()` as `const` promises callers that reading the sample rate will never modify the object."
              ]
            }
          ]
        },
        {
          "id": "2-3-9-and-10-oop-concepts",
          "code": "2.3.9–2.3.10",
          "title": "OOP Concepts: Encapsulation vs Data Abstraction",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Students frequently blur **encapsulation** and **data abstraction** because both appear inside the same class example (`Person` on Lecture 2 Slides 25–26). Memorize the distinct focus of each definition:"
            },
            {
              "type": "table",
              "title": "Encapsulation vs Data Abstraction (Exam-Ready Definitions)",
              "headers": ["Concept", "Core Definition", "Key Question It Answers", "How It Looks in C++"],
              "rows": [
                ["**Encapsulation** *(Slide 25)*", "The **bundling together** of **data (member variables)** and the **functions (methods)** that operate on that data into a single unit — the **class** — typically restricting direct external access to internal state.", "*\"What lives together inside one protective wrapper?\"*", "Putting `private: int sampleRateHz;` alongside `public: setSampleRate()` and `getSampleRate()` inside `class SensorNode { ... };`"],
                ["**Data Abstraction** *(Slide 26)*", "Providing a **consistent, intuitive public interface** to interact with an object's data while **hiding (abstracting away) how** the data is stored, validated, or accessed internally.", "*\"How does a user cleanly interact with it without knowing internals?\"*", "Callers just invoke `node.setSampleRate(100)` and `node.getSampleRate()` — they neither know nor care if rates are stored in Hz, period-ms, or validated against limits"]
              ]
            },
            {
              "type": "callout",
              "variant": "tip",
              "title": "OOP Modularity Golden Rule (Lecture 2 Slide 26)",
              "text": "Make **all member variables `private`** (unless you have a strong reason not to) and expose **public member functions** that give callers a clean, validated, consistent interface. If you later switch internal storage from `int sampleRateHz` to `double periodMs`, every caller using `getSampleRate()` keeps working untouched!"
            }
          ]
        }
      ]
    },
    {
      "id": "l2-2-4",
      "code": "2.4",
      "title": "Identifiers & Console I/O",
      "examLOs": ["LO1"],
      "labLOs": [],
      "whyItMatters": "Four classic LO1 exam traps live right here: **(1)** case-sensitive identifier typos (`int I;` vs `i`), **(2)** reversing the stream arrow (`cout >>` instead of `cout <<`), **(3)** forgetting that `cin >>` stops at whitespace whereas `getline()` and `cin.get()` capture spaces, and **(4)** predicting exact `<iomanip>` formatted outputs (`setw`, `setprecision`, `setbase`, `fixed`, `scientific`, and binary conversion).",
      "relatedTopics": [
        {
          "topicId": "l3-3-5",
          "reason": "Continues stream I/O with file streams (`ifstream`/`ofstream`) and `cin`/`getline()` buffer pitfalls."
        },
        {
          "topicId": "l2-2-5",
          "reason": "Explains the string literals and escape sequences (`\\n`, `\\t`, `\\0`) printed through `cout`."
        }
      ],
      "subsections": [
        {
          "id": "2-4-identifiers",
          "code": "2.4",
          "title": "Identifiers & Case Sensitivity",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**Identifiers** are the names you give to variables, functions, classes, and namespaces. Unlike keywords, the compiler does not know them ahead of time — it learns each identifier when you **declare** it before first use."
            },
            {
              "type": "bullets",
              "items": [
                "**Allowed characters:** Uppercase letters (`A–Z`), lowercase letters (`a–z`), digits (`0–9`), and underscore (`_`). No spaces, hyphens, or symbols like `$` or `@`.",
                "**First character rule:** Must start with a **letter** or **underscore (`_`)** — **never a digit** (`2sensor` is invalid; `sensor2` is valid).",
                "**Case-sensitive:** `voltage`, `Voltage`, and `VOLTAGE` are three **completely different** identifiers! (Remember Slide 41's comment: `// use j, not I`.)",
                "**Uniqueness:** Identifiers must be unique within the same scope.",
                "**No keywords:** Reserved words (`int`, `while`, `class`, `return`, etc.) cannot be used as identifiers.",
                "**Length note (Slide 28):** Lecture 2 notes \"only the first 31 characters are used\" (a historic C89 rule); modern C++ compilers distinguish identifiers far beyond 31 characters, though concise descriptive names are still best."
              ]
            },
            {
              "type": "table",
              "title": "Valid vs Invalid C++ Identifiers",
              "headers": ["Valid Identifiers", "Invalid Identifiers", "Why Invalid"],
              "rows": [
                ["`motorSpeed`", "`2ndMotor`", "Starts with a digit"],
                ["`_adc_raw`", "`motor speed`", "Contains a space"],
                ["`tempC_1`", "`motor-speed`", "`-` is the subtraction operator"],
                ["`MAX_VOLTS`", "`class`", "Reserved C++ keyword"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Case-Sensitivity Bug: Declaring I, Using i (Compile Error Demo)",
              "expectCompileError": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int I = 10; // Capital 'I' declared here\n    cout << \"Value = \" << i << \"\\n\"; // Lowercase 'i' was NEVER declared!\n    return 0;\n}",
              "errorMessage": "error: 'i' was not declared in this scope",
              "explanation": [
                "Because C++ identifiers are **strictly case-sensitive**, `I` (ASCII 73) and `i` (ASCII 105) are unrelated names.",
                "Line 6 fails to compile with `'i' was not declared in this scope`. Always avoid single-letter uppercase `I` (it also looks like `1` and `l` in many fonts — use descriptive names like `index` or `idx`)."
              ]
            }
          ]
        },
        {
          "id": "2-4-1-cout",
          "code": "2.4.1",
          "title": "Output Stream: cout (ostream) & Insertion Operator <<",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**`cout`** is a predefined object of type **`ostream`** (output stream), declared in `<iostream>`. The **`<<` insertion operator** inserts the right-hand value into the left-hand stream — think of the arrows pointing **toward `cout`** (data flows *out* into the console)."
            },
            {
              "type": "bullets",
              "items": [
                "**Chaining works because `<<` returns `ostream&`:** Every `cout << expr` returns `cout` itself, letting you chain `cout << \"x=\" << x << \"\\n\";` left-to-right.",
                "**Type-aware formatting:** `<<` is overloaded to print `int`, `double`, `char`, `bool`, `const char*`, and `std::string` appropriately without C's `%d`/`%f` format specifiers.",
                "**`'\\n'` vs `endl` (Slide 41):** `endl` inserts a newline **and flushes** the output buffer immediately (slower inside tight loops); `'\\n'` inserts a newline while letting buffering stay fast."
              ]
            },
            {
              "type": "callout",
              "variant": "note",
              "title": "Minor Terminology Clarification (Slide 29 vs Slide 47)",
              "text": "Slide 29 states accurately that `cout` is an **`ostream`** and `cin` is an **`istream`** (defined in `<iostream>`). Slide 47 accidentally writes `ofstream` / `ifstream` — those are **file-stream** subclasses (in `<fstream>`, covered in Lecture 3) derived from `ostream` and `istream`."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Accidental cout >> Instead of cout << (Compile Error Demo)",
              "expectCompileError": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int reading = 42;\n    // Wrong operator! >> is extraction (for cin), NOT insertion (for cout)\n    cout >> reading >> \"\\n\";\n    return 0;\n}",
              "errorMessage": "error: no match for 'operator>>' (operand types are 'std::ostream' and 'int')",
              "explanation": [
                "`cout` is an output stream (`ostream`), which supports **`<<` (insertion)** — arrows point **into** `cout`.",
                "`>>` (extraction) belongs to input streams (`istream` such as `cin`) — arrows point **out of** `cin` into your variable. Reversing the arrows fails to compile immediately."
              ]
            }
          ]
        },
        {
          "id": "2-4-2-cin",
          "code": "2.4.2",
          "title": "Input Stream: cin >> vs getline() vs cin.get()",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**`cin`** is the predefined standard input stream (**`istream`**) declared in `<iostream>`. Choosing the right input method depends on whether your data contains **spaces**."
            },
            {
              "type": "table",
              "title": "Comparing the Three Console Input Methods",
              "headers": ["Method", "How It Reads", "Whitespace Behaviour", "On Failure / End"],
              "rows": [
                ["**`cin >> var`** *(extraction operator)*", "Extracts formatted token into `var`; returns `istream&` so chaining (`cin >> a >> b;`) works", "**Skips leading whitespace and STOPS at the first space, tab, or newline** (leaving the trailing `'\\n'` in the buffer!)", "Sets fail bit and stops extracting if input cannot convert (e.g., typing `\"abc\"` into an `int`)"],
                ["**`getline(cin, str, delim)`** *(Slide 32)*", "Reads characters into a `std::string` until `delim` (defaults to `'\\n'`) and discards `delim`", "**Reads spaces and tabs** inside a full line of text", "Returns `istream&` (evaluates `false` at EOF)"],
                ["**`cin.get(ch)`**", "Reads **one single raw character** at a time (including spaces, tabs, and `'\\n'`)", "**Does NOT skip whitespace** — reads spaces literally character-by-character", "Returns `false` / EOF when no more input remains"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "cin >> Stops at Whitespace vs getline() & cin.get() Reading Spaces",
              "compilable": true,
              "stdin": "Unit 7\n5V DC Rail\nA B\n",
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    // 1) cin >> stops at the first space!\n    string token;\n    cin >> token;\n    cout << \"cin >> token:    [\" << token << \"]\\n\";\n\n    // Discard the rest of line 1 (\" 7\\n\") left sitting in the input buffer\n    string leftover;\n    getline(cin, leftover);\n    cout << \"Left in buffer:  [\" << leftover << \"]\\n\";\n\n    // 2) getline() reads the full line including internal spaces\n    string fullLine;\n    getline(cin, fullLine);\n    cout << \"getline():       [\" << fullLine << \"]\\n\";\n\n    // 3) cin.get() reads every character including spaces, one by one\n    char ch;\n    cout << \"cin.get() chars: \";\n    while (cin.get(ch) && ch != '\\n') {\n        cout << \"'\" << ch << \"' \";\n    }\n    cout << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "cin >> token:    [Unit]\nLeft in buffer:  [ 7]\ngetline():       [5V DC Rail]\ncin.get() chars: 'A' ' ' 'B'",
              "explanation": [
                "Input line 1 is `\"Unit 7\\n\"`. Line 8's `cin >> token` grabs only **`\"Unit\"`** and stops right before the space, leaving `\" 7\\n\"` unread in the buffer!",
                "Line 13 clears that leftover text (in real programs you often use `cin.ignore(...)` before calling `getline()` after `cin >>` — covered further in Lecture 3).",
                "Line 18's `getline(cin, fullLine)` captures the entire second line `\"5V DC Rail\"`, spaces included.",
                "Lines 24–26 show `cin.get(ch)` reading `'A'`, **the space `' '`**, and `'B'` individually until `'\\n'`."
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Exam Watch-Out — Reading Full Sentences or Counting Spaces",
              "text": "If an exam question asks you to read a person's full name, a sentence, or count **spaces** inside user input, **`cin >>` is WRONG** because it silently drops everything from the first space onward (and skips spaces when reading into a `char`). Use **`getline(cin, str)`** for whole lines or **`cin.get(ch)`** to inspect characters one by one including whitespace."
            }
          ]
        },
        {
          "id": "2-4-3-formatting",
          "code": "2.4.3",
          "title": "Formatting Output in C++ (<iomanip> & <ios>)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Where C uses format strings with `printf()`, C++ inserts **stream manipulators** into `cout`. Notice which manipulators come from **`<iomanip>`** (parameterized manipulators) versus **`<ios>`** (automatically included via `<iostream>`)."
            },
            {
              "type": "table",
              "title": "C++ Output Manipulators (Lecture 2 Slide 33)",
              "headers": ["Manipulator", "Header", "Purpose", "Sticky?"],
              "rows": [
                ["`setw(val)`", "`<iomanip>`", "Sets minimum field width for the **next** printed item (right-aligned by default)", "**NO** — resets after 1 item!"],
                ["`setprecision(val)`", "`<iomanip>`", "Default mode: total **significant digits**. With `fixed`/`scientific`: digits **after decimal point**", "**YES** — stays until changed"],
                ["`setbase(val)`", "`<iomanip>`", "Sets integer base (`8`, `10`, or `16` ONLY; any other value resets to `10`)", "**YES**"],
                ["`setfill(ch)`", "`<iomanip>`", "Changes padding character used by `setw()` (default is space `' '`)", "**YES**"],
                ["`fixed`", "`<ios>`", "Prints floating-point numbers in fixed-decimal notation (e.g., `2006.00000`)", "**YES**"],
                ["`scientific`", "`<ios>`", "Prints floating-point numbers in scientific notation (e.g., `2.00600e+03`)", "**YES**"],
                ["`hex` / `oct` / `dec`", "`<ios>`", "Equivalent to `setbase(16)`, `setbase(8)`, `setbase(10)`", "**YES**"],
                ["`left` / `right`", "`<ios>`", "Aligns padded `setw()` output to the left or right edge", "**YES**"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "I) Field Width & Alignment: setw(), left/right, setfill() (Slide 34)",
              "compilable": true,
              "code": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    int num1 = 10, num2 = 20;\n    cout << \"Before setting the width:\\n\";\n    cout << num1 << \"\\n\" << num2 << \"\\n\";\n    cout << \"After setting the width:\\n\";\n    cout << setw(4) << num1 << \"\\n\" << setw(8) << num2 << \"\\n\";\n\n    // Extra demo: left alignment and custom fill character\n    cout << left << setfill('.') << setw(6) << num1 << \"OK\\n\";\n    return 0;\n}",
              "expectedOutput": "Before setting the width:\n10\n20\nAfter setting the width:\n  10\n      20\n10....OK",
              "explanation": [
                "`setw(4)` allocates 4 total columns for `10` (2 leading spaces + 2 digits), right-aligned by default.",
                "`setw(8)` allocates 8 total columns for `20` (6 leading spaces + 2 digits). Remember `setw` is **non-sticky** and must be re-applied for every field.",
                "`left` + `setfill('.')` + `setw(6)` pads `10` on the right with four dots (`10....`)."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "II) Significant Digits with setprecision() (Slide 35)",
              "compilable": true,
              "code": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    float num1 = 8, num2 = 3;\n    float num3 = num1 / num2;\n    cout << setprecision(1) << num3 << \"\\n\";\n    cout << setprecision(2) << num3 << \"\\n\";\n    cout << setprecision(3) << num3 << \"\\n\";\n    cout << setprecision(4) << num3 << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "3\n2.7\n2.67\n2.667",
              "explanation": [
                "Because `fixed` has **not** been set, `setprecision(n)` controls the total count of **significant digits**, rounding the last digit (`2.6666...` → `3`, `2.7`, `2.67`, `2.667`).",
                "Notice `num1` and `num2` are `float`, so `num1 / num2` performs floating-point division rather than integer division (`8 / 3 = 2`)."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "III) setbase() & Why Binary Needs bitset<N> (Slides 36–38)",
              "compilable": true,
              "code": "#include <iostream>\n#include <iomanip>\n#include <bitset> // Required for bitset<N>\nusing namespace std;\n\nint main() {\n    int num = 251;\n    cout << \"Base 16 (hex):\" << setbase(16) << num << \"\\n\";\n    cout << \"Base 10 (dec):\" << setbase(10) << num << \"\\n\";\n    cout << \"Base 8 (oct):\"  << setbase(8)  << num << \"\\n\";\n    // C++ iostream only supports bases 8, 10, 16 -> setbase(2) falls back to base 10!\n    cout << \"Base 2 (setbase):\" << setbase(2) << num << \"\\n\";\n\n    bitset<8> bits(num);\n    cout << \"Base 2 (bitset<8>):\" << bits << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "Base 16 (hex):fb\nBase 10 (dec):251\nBase 8 (oct):373\nBase 2 (setbase):251\nBase 2 (bitset<8>):11111011",
              "explanation": [
                "The C++ iostream standard supports **only bases 8, 10, and 16** — passing `setbase(2)` resets output back to **decimal (`251`)**!",
                "To print proper binary, either use **`std::bitset<8>(num)`** from `<bitset>` (yielding `11111011`), or write your own converter loop using `% 2` and `/ 2` (shown next).",
                "Quick base-N check for `251`: Hex `FB` = `15×16 + 11×1 = 251`; Octal `373` = `3×64 + 7×8 + 3×1 = 251`; Binary `11111011` = `128+64+32+16+8+0+2+1 = 251` (*Note: Slide 39's diagram mistakenly drew a `1` in the `4`s box while its formula right underneath correctly adds `0` for the `4`s bit!*)."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "IV) Manual 16-Bit Binary Converter (Lecture 2 Slides 40–42)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\n// Converts non-negative integer into 16 binary digits (index 0 = MSB, 15 = LSB)\nvoid convertToBinary(int input, int *output) {\n    for (int i = 15; i >= 0; i--) {\n        output[i] = input % 2; // Remainder modulo 2 gives current LSB\n        input = input / 2;     // Integer division shifts right by 1 bit\n    }\n}\n\n// Prints all 16 bits from MSB (index 0) to LSB (index 15)\nvoid printBinary(const int *input) {\n    for (int j = 0; j < 16; j++) {\n        cout << input[j]; // Careful: use lowercase j, never mistype uppercase I!\n    }\n    cout << \"\\n\";\n}\n\nint main() {\n    int arr[16];\n    int num = 251;\n    convertToBinary(num, arr);\n    printBinary(arr);\n    return 0;\n}",
              "expectedOutput": "0000000011111011",
              "explanation": [
                "`input % 2` extracts `1` if `input` is odd and `0` if even — the least-significant bit (LSB).",
                "Filling the array backwards (`i = 15` down to `0`) stores the MSB at `arr[0]` and LSB at `arr[15]` so `printBinary` can simply loop forward from `0` to `15`.",
                "Output `0000000011111011` matches Lecture 2 Slide 42 identically."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "V) fixed vs scientific Notation with setprecision(5) (Slide 43)",
              "compilable": true,
              "code": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    double a = 3.1415926534;\n    double b = 2006.0;\n    double c = 1.0e-10;\n\n    cout << setprecision(5);\n    cout << \"default:\\n\";\n    cout << a << \"\\n\" << b << \"\\n\" << c << \"\\n\\n\";\n\n    cout << \"fixed:\\n\" << fixed;\n    cout << a << \"\\n\" << b << \"\\n\" << c << \"\\n\\n\";\n\n    cout << \"scientific:\\n\" << scientific;\n    cout << a << \"\\n\" << b << \"\\n\" << c << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "default:\n3.1416\n2006\n1e-10\n\nfixed:\n3.14159\n2006.00000\n0.00000\n\nscientific:\n3.14159e+00\n2.00600e+03\n1.00000e-10",
              "explanation": [
                "In **default** mode, `setprecision(5)` means **5 total significant digits** (`3.1416`, `2006`, `1e-10`).",
                "Once **`fixed`** is active, `setprecision(5)` switches meaning to **exactly 5 digits after the decimal point** (`2006.00000`, `0.00000`).",
                "Once **`scientific`** is active, `setprecision(5)` prints **5 digits after the decimal point in the mantissa** plus the exponent (`e+00`, `e+03`, `e-10`)."
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "l2-2-5",
      "code": "2.5",
      "title": "Literals & String Literals",
      "examLOs": ["LO1"],
      "labLOs": [],
      "whyItMatters": "Literals are the raw constant values embedded directly in source code. For LO1, examiners regularly test whether you know the difference between **single-quoted character literals (`'A'`)** and **double-quoted C-string literals (`\"A\"`)** — and specifically the classic trap confusing the **null terminator `'\\0'` (ASCII `0`)** with the **digit character `'0'` (ASCII `48`)**.",
      "relatedTopics": [
        {
          "topicId": "l3-3-1",
          "reason": "Builds C-string char arrays and pointers directly on top of null-terminated string literals."
        },
        {
          "topicId": "l4-4-3",
          "reason": "Covers C++ `std::string` and C-string manipulation functions (`strlen`, `strcpy`, `strcmp`)."
        },
        {
          "topicId": "l5-5-1",
          "reason": "Highlights string pitfalls when mixing C-strings, `std::string`, and escape characters."
        }
      ],
      "subsections": [
        {
          "id": "2-5-literals",
          "code": "2.5",
          "title": "Literal Types & Escape Sequences",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**Literals** are fixed values written directly in source code (for example, `0` in `return 0;` signals successful completion to the caller). C++ deduces each literal's type from how it is written:"
            },
            {
              "type": "table",
              "title": "C++ Literal Categories",
              "headers": ["Literal Type", "Examples", "Default Type / Notes"],
              "rows": [
                ["**Integer**", "`42`, `0`, `0xFB` (hex), `0373` (octal), `0b11111011` (binary, C++14+)", "`int` (leading `0` means **octal**, NOT decimal!)"],
                ["**Floating-point**", "`3.14`, `1.0e-10`, `2.5f`", "`double` by default; suffix `f` forces `float`"],
                ["**Character**", "`'A'`, `'0'`, `'\\n'`, `'\\0'`", "`char` — **single quotes** hold **one** character (stored as its integer ASCII code)"],
                ["**Boolean**", "`true`, `false`", "`bool` — prints as `1` and `0` by default unless `boolalpha` is used"],
                ["**String literal**", "`\"Hello world!\\n\"`, `\"A\"`", "`const char[N+1]` — **double quotes** with an automatic hidden `'\\0'` terminator"]
              ]
            },
            {
              "type": "table",
              "title": "Escape Sequences (Lecture 2 Slide 45)",
              "headers": ["Escape Sequence", "Represented Character", "Notes"],
              "rows": [
                ["`\\a`", "Alert (system bell sound)", "Triggers terminal beep on supported consoles"],
                ["`\\b`", "Backspace", "Moves cursor one position left"],
                ["`\\f`", "Form feed (page break)", "Legacy printer page eject"],
                ["`\\r`", "Carriage return", "Moves cursor back to start of current line"],
                ["`\\n`", "Newline (line break)", "Advances to next line (preferred fast newline)"],
                ["`\\\\`", "Single backslash (`\\`)", "Required to print a literal backslash (e.g., Windows paths)"],
                ["`\\\"`", "Double quote (`\"`)", "Prints `\"` inside a double-quoted string literal"],
                ["`\\'`", "Single quote (`'`)", "Prints `'` inside a character literal `'\\''`"],
                ["`\\xhh` *(Slide 45: `\\x`)*", "Character with hex code `hh`", "E.g., `'\\x41'` is `'A'` (65 decimal = 0x41 hex)"],
                ["`\\0`", "Null character (ASCII **0**)", "Marks the end of every C-style string!"]
              ]
            }
          ]
        },
        {
          "id": "2-5-1-string-literals",
          "code": "2.5.1",
          "title": "String Literals, Null Terminator '\\0' vs Digit '0'",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Every **string literal** wrapped in **double quotes** (such as `\"OK\"`) is stored in memory as a contiguous array of `char` bytes **plus one invisible null terminator `'\\0'`** automatically appended at the end. That is why **`\"A\"`** (a 2-byte C-string: `'A'`, `'\\0'`) and **`'A'`** (a 1-byte single `char`) are fundamentally different types!"
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Exam Watch-Out — `'\\0'` (ASCII 0) vs `'0'` (ASCII 48)!",
              "text": "Do **NOT** confuse the **null terminator `'\\0'`** with the **printed digit character `'0'`**! In ASCII:",
              "bullets": [
                "**`'\\0'`** has integer value **`0`** (all bits zero: `00000000`). It is non-printable and tells C-string functions and loops **\"stop — end of string!\"**.",
                "**`'0'`** has integer value **`48`** (`00110000`, `0x30`). It is a normal printable digit character. Writing `while (str[i] != '0')` walks **right past the end of the string** into garbage memory (or stops prematurely at a real zero digit like `\"105\"`)!"
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "String Storage Size, Escape Sequences & '\\0' vs '0' ASCII Demo",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // Integer, floating-point, bool & escaped string literals\n    cout << \"Hex 0xFB = \" << 0xFB << \", float = \" << 2.5f\n         << \", bool = \" << true << \"\\n\";\n    cout << \"Path: C:\\\\Temp\\\\\\\"log.txt\\\"\\n\";\n\n    // C-string literal automatically appends '\\0'\n    const char msg[] = \"OK\";\n    cout << \"sizeof(\\\"OK\\\") = \" << sizeof(msg) << \" bytes\\n\";\n\n    // Walk until null terminator '\\0' (NOT '0'!)\n    int len = 0;\n    while (msg[len] != '\\0') {\n        len++;\n    }\n    cout << \"Visible characters = \" << len << \"\\n\";\n\n    // Crucial ASCII distinction\n    cout << \"ASCII of '\\\\0' (null)  = \" << static_cast<int>('\\0') << \"\\n\";\n    cout << \"ASCII of '0'  (digit)  = \" << static_cast<int>('0') << \"\\n\";\n    cout << \"ASCII of 'A'  (letter) = \" << static_cast<int>('A') << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "Hex 0xFB = 251, float = 2.5, bool = 1\nPath: C:\\Temp\\\"log.txt\"\nsizeof(\"OK\") = 3 bytes\nVisible characters = 2\nASCII of '\\0' (null)  = 0\nASCII of '0'  (digit)  = 48\nASCII of 'A'  (letter) = 65",
              "explanation": [
                "Line 8 shows escaped backslashes `\\\\` and escaped double quotes `\\\"` producing `C:\\Temp\\\"log.txt\"`.",
                "Line 12 proves `\"OK\"` occupies **3 bytes**: `'O'` (index 0), `'K'` (index 1), and the automatic `'\\0'` (index 2).",
                "Lines 16–18 count **2** visible characters by stopping at `'\\0'`.",
                "Lines 22–24 prove **`'\\0'` is `0`**, while printable digit **`'0'` is `48`** (and `'A'` is `65`)."
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "l2-2-6",
      "code": "2.6",
      "title": "Operators & Control Traps",
      "examLOs": ["LO1"],
      "labLOs": [],
      "whyItMatters": "This is the **single highest-yield LO1 topic** in Lecture 2. Exam Q1 routinely puts students through **exact trace tables** of pre- vs post-increment/decrement (`++x`, `x++`, `--y`, `y--`), traps readers with **`if (val = 0)` assignment-in-condition bugs**, tests **`while` vs `do...while` equivalence & missing-update infinite loops**, and checks binary **bitwise** results (`&`, `|`, `^`, `~`, `<<`, `>>`).",
      "relatedTopics": [
        {
          "topicId": "l3-3-2",
          "reason": "Connects integer division (`7 / 2 = 3`) to explicit type casting (`static_cast<double>(7) / 2`)."
        },
        {
          "topicId": "l4-4-1b",
          "reason": "Contrasts operator side effects with call-by-value vs call-by-reference function updates."
        },
        {
          "topicId": "l7-7-2",
          "reason": "Shows how C++ lets classes overload operators (`+`, `<<`, `==`, etc.) for custom types."
        }
      ],
      "subsections": [
        {
          "id": "2-6-1-operator-types",
          "code": "2.6.1",
          "title": "Operator Categories, Precedence & Associativity",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**Operators** act on operands (1, 2, or 3 variables/values). Importantly, an operator can **both modify** a variable (a side effect, like `x = 5` or `x++`) **and return a value** to the surrounding expression."
            },
            {
              "type": "table",
              "title": "Six Operator Types (Lecture 2 Slide 48)",
              "headers": ["Category", "Arity", "Description", "Examples"],
              "rows": [
                ["**Arithmetic**", "Unary (1) / Binary (2)", "Increments, decrements, signs, and math", "Unary: `x++`, `x--`, `-x` | Binary: `x + y`, `x / y`, `x % y`"],
                ["**Assignment**", "Binary (2)", "Stores right value into left variable & returns assigned value", "`x = 5`, `x += 2`, `x *= 3`"],
                ["**Relational**", "Binary (2)", "Compares values and returns `bool` (`true`/`1` or `false`/`0`)", "`x == y`, `x != y`, `x < y`, `x >= y`"],
                ["**Logical**", "Unary (1) / Binary (2)", "Combines or negates truth conditions; returns `bool`", "`x && y`, `x || y`, `!x` *(Slide 48 typo: `x!y`)*"],
                ["**Bitwise**", "Unary (1) / Binary (2)", "Acts bit-by-bit on integers; returns an **integer**, NOT `bool`", "`x & y`, `x | y`, `x ^ y`, `~x`, `x << 2`, `x >> 1`"],
                ["**Ternary (Conditional)**", "Ternary (3)", "Compact `if-else` returning `value1` if true, else `value2`", "`(x > y ? x : y)`"]
              ]
            },
            {
              "type": "table",
              "title": "Key Precedence & Associativity Cheat Sheet (Highest → Lowest)",
              "headers": ["Precedence", "Operators", "Associativity", "Exam Tip"],
              "rows": [
                ["1 (Highest)", "`()` (grouping), `[]`", "Left → Right", "When in doubt, **parenthesize**!"],
                ["2", "Postfix `x++`, `x--`", "Left → Right", "Uses old value, then updates `x`"],
                ["3", "Prefix `++x`, `--x`, `!`, `~`, unary `-`", "Right → Left", "Updates `x` first, then yields new value"],
                ["4", "`*`, `/`, `%`", "Left → Right", "Bind tighter than `+` and `-`"],
                ["5", "`+`, `-`", "Left → Right", "Standard addition / subtraction"],
                ["6", "`<<`, `>>`", "Left → Right", "Bit shifts (and overloaded stream I/O)"],
                ["7", "`<`, `<=`, `>`, `>=`", "Left → Right", "Checked before `==` / `!=`"],
                ["8", "`==`, `!=`", "Left → Right", "Checked before bitwise `&`, `^`, `|`!"],
                ["9", "`&`, then `^`, then `|`", "Left → Right", "Lower than `==` — always wrap `(flags & mask) == 0` in parentheses!"],
                ["10", "`&&`, then `||`", "Left → Right", "`&&` binds tighter than `||`"],
                ["11 (Lowest)", "`?:` (ternary), `=`, `+=`, `-=`, `*=`, `/=`, `%=`", "Right → Left", "Same lowest precedence tier — allows chained `x = y = z = 12;`"]
              ]
            }
          ]
        },
        {
          "id": "2-6-2-assignment-arithmetic",
          "code": "2.6.2",
          "title": "Assignment & Arithmetic Operators (Pre vs Post ++/-- Deep Dive)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**Heavy LO1 Exam Focus:** Assignment (`=`), compound assignment (`+=`, `-=`, `*=`, `/=`), modulus (`%`), and **increment/decrement (`++`, `--`)** all return a value *while* updating variables. Know the exact difference between **prefix** and **postfix**:"
            },
            {
              "type": "table",
              "title": "Assignment & Arithmetic Operators (Lecture 2 Slide 49)",
              "headers": ["Operator", "Action", "Example", "Value Returned to Expression"],
              "rows": [
                ["`=`", "Assigns RHS to variable", "`x = 12;`", "The assigned value (`12`) — enables `x = y = z = 12;`"],
                ["`x++` *(post-inc)*", "Increments `x` by 1", "`x++;`", "**OLD value (`x`)** before incrementing"],
                ["`++x` *(pre-inc)*", "Increments `x` by 1", "`++x;`", "**NEW value (`x + 1`)** after incrementing"],
                ["`x--` *(post-dec)*", "Decrements `x` by 1", "`x--;`", "**OLD value (`x`)** before decrementing"],
                ["`--x` *(pre-dec)*", "Decrements `x` by 1", "`--x;`", "**NEW value (`x - 1`)** after decrementing"],
                ["`+=`, `-=`, `*=`, `/=`", "Updates `x` in place (`x = x op k`)", "`x *= 2;`", "The **final updated value** of `x`"],
                ["`+`, `-`, `*`", "Standard binary math", "`x + y`", "Result of math (does not modify operands)"],
                ["`/`", "Division — **truncates toward 0 if BOTH operands are integers!**", "`7 / 2` vs `7.0 / 2`", "`3` (int) vs `3.5` (double)"],
                ["`%` *(modulus)*", "Integer remainder (integers only!)", "`num % 5 == 0`", "Remainder (`0` means evenly divisible by `5`)"]
              ]
            },
            {
              "type": "table",
              "title": "Step-by-Step Trace: res1 = (a++ * --b) + (++c)  [Start: a=4, b=5, c=2]",
              "headers": ["Step", "Sub-expression", "Value Yielded", "a", "b", "c", "Running Note"],
              "rows": [
                ["0", "Initial state", "—", "`4`", "`5`", "`2`", "Three **distinct** variables (well-defined!)"],
                ["1", "`a++` *(post-inc)*", "**`4`** *(old `a`)*", "`5`", "`5`", "`2`", "Yields `4`, **then** `a` becomes `5`"],
                ["2", "`--b` *(pre-dec)*", "**`4`** *(new `b`)*", "`5`", "`4`", "`2`", "Decrements `b` to `4` **first**, yields `4`"],
                ["3", "`a++ * --b`", "**`16`** (`4 * 4`)", "`5`", "`4`", "`2`", "Uses yielded values from Steps 1 & 2"],
                ["4", "`++c` *(pre-inc)*", "**`3`** *(new `c`)*", "`5`", "`4`", "`3`", "Increments `c` to `3` **first**, yields `3`"],
                ["5", "`16 + 3` → `res1`", "**`19`**", "**`5`**", "**`4`**", "**`3`**", "Final values after statement completes"]
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Exam Watch-Out — Never Modify the SAME Variable Twice in One Expression!",
              "text": "Tracing `(a++ * --b) + (++c)` is **100% well-defined** because `a`, `b`, and `c` are **different** variables. In contrast, writing `x++ + ++x` or `arr[i] = i++;` modifies and reads the **same** variable without sequencing — that is **Undefined Behavior (UB)** in C++ (different compilers give different answers!). Keep at most one `++`/`--` per variable per statement."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Compound Pre/Post ++/-- Trace (Matches Value Table Above)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 4, b = 5, c = 2;\n    int res1 = (a++ * --b) + (++c);\n    cout << \"After res1: res1=\" << res1\n         << \", a=\" << a << \", b=\" << b << \", c=\" << c << \"\\n\";\n\n    // Second trace starting from a=5, b=4, c=3\n    int res2 = (b-- + a) * (c++ - 1);\n    // b-- yields 4 (b->3), a is 5 -> (4+5)=9\n    // c++ yields 3 (c->4)       -> (3-1)=2\n    // res2 = 9 * 2 = 18\n    cout << \"After res2: res2=\" << res2\n         << \", a=\" << a << \", b=\" << b << \", c=\" << c << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "After res1: res1=19, a=5, b=4, c=3\nAfter res2: res2=18, a=5, b=3, c=4",
              "explanation": [
                "Line 6 executes Steps 1–5 of the trace table above: `(4 * 4) + 3 = 19`, leaving `a=5, b=4, c=3`.",
                "Line 11 evaluates `(4 + 5) * (3 - 1) = 9 * 2 = 18`, leaving `a=5, b=3, c=4`.",
                "Golden tracing rule: write **two separate columns** on exam scratch paper — *value yielded into the formula* vs *new value stored in memory*."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Chained Assignment, Compound Ops, Integer Division & Modulus (Slide 50)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int x = 0, y = 0, z = 0;\n    x = y = z = 12; // Right-to-left: z=12 returns 12 -> y=12 -> x=12\n\n    cout << \"(x++)=\" << (x++) << \".(++y)=\" << (++y) << \"\\n\";\n    cout << \"x=\" << x << \",y=\" << y << \". Binary operator x+y=\" << (x + y) << \"\\n\";\n    cout << \"(x*=2)=\" << (x *= 2) << \",(y/=2)=\" << (y /= 2) << \"\\n\";\n    cout << \"x+y=\" << (x + y) << \", x%y=\" << (x % y) << \"\\n\";\n\n    // Integer vs floating-point division + divisibility check with %\n    cout << \"7 / 2   = \" << (7 / 2) << \", 7.0 / 2 = \" << (7.0 / 2) << \"\\n\";\n    int num = 35;\n    cout << num << \" divisible by 5? \" << (num % 5 == 0) << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "(x++)=12.(++y)=13\nx=13,y=13. Binary operator x+y=26\n(x*=2)=26,(y/=2)=6\nx+y=32, x%y=2\n7 / 2   = 3, 7.0 / 2 = 3.5\n35 divisible by 5? 1",
              "explanation": [
                "Lines 8–11 reproduce Lecture 2 Slide 50's exact output (`y/=2` computes `13 / 2 = 6` because both operands are `int`; `x % y` computes `26 % 6 = 2`).",
                "In C++17, chained `<<` guarantees left-to-right evaluation, and `x` and `y` are distinct variables.",
                "Line 14 highlights the integer-division trap (`7 / 2` truncates `.5` to `3`), and line 16 shows the standard divisibility check `num % 5 == 0` (`1` = true)."
              ]
            }
          ]
        },
        {
          "id": "2-6-3-relational-logical-loops",
          "code": "2.6.3",
          "title": "Relational/Logical Operators, = vs == Trap & Control Loop Traps",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**Relational and logical operators always return a `bool`** (`true`/`false`, printed as `1`/`0` by default). In C++, any **non-zero** number converts to `true`, and **`0`** converts to `false` — which is exactly why confusing `=` with `==` compiles silently and wreaks havoc!"
            },
            {
              "type": "table",
              "title": "Relational & Logical Operators (Lecture 2 Slide 51)",
              "headers": ["Operator", "Name", "Result", "Example (a=5, b=0)"],
              "rows": [
                ["`==`", "Equal to", "`1` if equal, else `0`", "`a == 5` → `1`"],
                ["`!=`", "Not equal to", "`1` if different, else `0`", "`a != b` → `1`"],
                ["`<`, `<=`", "Less than / or equal", "`1` if true, else `0`", "`a <= 5` → `1`"],
                ["`>`, `>=`", "Greater than / or equal", "`1` if true, else `0`", "`b > a` → `0`"],
                ["`&&`", "Logical AND", "`1` only if **both** true (short-circuits if LHS is `false`!)", "`a && b` → `0`"],
                ["`||`", "Logical OR", "`1` if **either** true (short-circuits if LHS is `true`!)", "`a || b` → `1`"],
                ["`!`", "Logical NOT", "Flips truth value (`!true` → `0`, `!false` → `1`)", "`!b` → `1`"]
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Exam Watch-Out — `if (val = 0)` vs `if (val == 0)`!",
              "text": "**Single `=` is ASSIGNMENT; double `==` is COMPARISON.** Because assignment returns the assigned value, `if (val = 0)` is valid C++ syntax that produces **two bugs at once**:",
              "bullets": [
                "**Bug 1 (Side effect):** It **overwrites `val` with `0`** — destroying whatever value `val` previously held!",
                "**Bug 2 (Condition value):** The expression `(val = 0)` returns **`0`**, which C++ treats as **`false`**, so the `if` body is **skipped** and the `else` branch runs!",
                "**Even sneakier:** `if (val = 7)` assigns `7` (non-zero → **`true`**), so the `if` branch **always runs** regardless of what `val` used to be! Turn on **`-Wall`** in `g++` so the compiler warns about parentheses-free assignments in conditions."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Proof: if (val = 0) Assigns 0 AND Evaluates false",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int val = 5;\n    cout << \"Before check: val = \" << val << \"\\n\";\n\n    // BUG: single '=' assigns 0 to val and returns 0 (false)!\n    if (val = 0) {\n        cout << \"if(val = 0) branch taken\\n\";\n    } else {\n        cout << \"if(val = 0) was FALSE -> else taken!\\n\";\n    }\n    cout << \"After if(val = 0): val = \" << val << \" (OVERWRITTEN!)\\n\";\n\n    // Compare with if(val = 7): assigns 7 (non-zero -> true)!\n    if (val = 7) {\n        cout << \"if(val = 7) was TRUE -> val is now \" << val << \"\\n\";\n    }\n\n    // Correct equality test uses '=='\n    cout << \"Is val == 7? \" << (val == 7) << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "Before check: val = 5\nif(val = 0) was FALSE -> else taken!\nAfter if(val = 0): val = 0 (OVERWRITTEN!)\nif(val = 7) was TRUE -> val is now 7\nIs val == 7? 1",
              "explanation": [
                "Even though `val` started at `5`, `if (val = 0)` overwrites `val` to `0` and evaluates `0` as **`false`**, taking the `else` branch.",
                "Line 14 proves the silent damage: `val` is no longer `5` — it is **`0`**!",
                "Lines 17–19 show the reverse surprise: `if (val = 7)` assigns `7` (non-zero = **`true`**), so it always enters the `if` body."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Relational, Logical & Short-Circuit Guard Example",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int denom = 0;\n    int target = 10;\n\n    // Short-circuit &&: because (denom != 0) is false, RHS division NEVER executes!\n    bool safe = (denom != 0) && (target / denom > 2);\n    cout << \"safe (no div-by-zero!) = \" << safe << \"\\n\";\n\n    int p = 2, q = 0;\n    cout << \"(p == p) = \" << (p == p) << \", (p == q) = \" << (p == q) << \"\\n\";\n    cout << \"(p && q) = \" << (p && q) << \", (p || q) = \" << (p || q) << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "safe (no div-by-zero!) = 0\n(p == p) = 1, (p == q) = 0\n(p && q) = 0, (p || q) = 1",
              "explanation": [
                "Line 9 demonstrates **short-circuit evaluation**: when the left side of `&&` is `false`, C++ stops immediately and **never divides by zero**. (Likewise, `||` skips its RHS when its LHS is `true`.)",
                "Lines 13–14 reproduce the relational/logical portion of Lecture 2 Slide 53 using `p = 2, q = 0`."
              ]
            },
            {
              "type": "table",
              "title": "Control Loop Traps: while vs do...while Equivalence",
              "headers": ["Loop Form", "When Condition Is Checked", "Executions When Initially FALSE", "Exact Equivalent Rewrite"],
              "rows": [
                ["**`while (cond) { body; }`** *(entry-controlled)*", "**Before** the first iteration", "**0 times**", "Runs `body` only while `cond` stays `true`"],
                ["**`do { body; } while (cond);`** *(exit-controlled — note the `;`!)*", "**After** each iteration", "**1 time** (always runs at least once!)", "**`body; while (cond) { body; }`**"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "while vs do...while Equivalence Demo (Initially True & False)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // Case 1: Condition starts FALSE (limit = 0)\n    int w = 0;\n    while (w < 0) {\n        cout << \"while ran\\n\";\n        w++;\n    }\n    cout << \"while final w = \" << w << \" (ran 0 times)\\n\";\n\n    int d = 0;\n    do {\n        cout << \"do-while ran once (d=\" << d << \")\\n\";\n        d++;\n    } while (d < 0); // Note mandatory trailing semicolon!\n    cout << \"do-while final d = \" << d << \"\\n\";\n\n    // Case 2: Exact equivalence rewrite of do-while when starting at 0 with < 3\n    int e = 0;\n    cout << \"Rewrite: \";\n    // Equivalent to: do { cout << e << ' '; e++; } while (e < 3);\n    cout << e << ' '; e++;\n    while (e < 3) {\n        cout << e << ' '; e++;\n    }\n    cout << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "while final w = 0 (ran 0 times)\ndo-while ran once (d=0)\ndo-while final d = 1\nRewrite: 0 1 2",
              "explanation": [
                "Lines 6–10 show an entry-controlled `while` loop skipping its body completely when `w < 0` starts `false`.",
                "Lines 13–17 show an exit-controlled `do...while` running **once** (`d` increments to `1`) *before* discovering `d < 0` is `false`! Do not forget the **semicolon** after `while (cond);`.",
                "Lines 24–27 illustrate the exact mechanical equivalence: **`do { B } while (C);`** behaves identically to **`B; while (C) { B; }`** (assuming no `continue` statement jumps directly to `C`)."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Infinite-Loop Pitfall: Forgetting the Loop Update (ch++)",
              "compilable": false,
              "code": "// BUGGY: infinite loop if 'a' is not 'q'!\nchar ch = 'a';\nwhile (ch != 'q') {\n    cout << ch;\n    // FORGOT: ch++; (or cin >> ch;) -> ch stays 'a' FOREVER!\n}\n\n// FIXED: always update the loop-control variable inside the loop body\nchar c = 'a';\nwhile (c <= 'd') {\n    cout << c;\n    c++; // Guarantees termination!\n}",
              "explanation": [
                "In any `while` or `do...while` loop, check that **every path** through the body moves the loop-control variable closer to making the condition `false`.",
                "Forgetting `ch++` (or forgetting to re-read `cin.get(ch)` at the bottom of the loop) leaves `ch` frozen at `'a'`, printing `aaaa...` forever until the process is killed."
              ]
            }
          ]
        },
        {
          "id": "2-6-4-bitwise",
          "code": "2.6.4",
          "title": "Bitwise Operators (Binary Truth Tables & Shifts)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**Bitwise operators** manipulate the individual binary bits (`0` and `1`) of integer types — essential in embedded engineering, register masks, and flags. Unlike logical operators (`&&`, `||`, `!`), **bitwise operators ALWAYS return an integer type, NOT `bool`!**"
            },
            {
              "type": "table",
              "title": "Single-Bit Truth Table for &, |, ^, and ~",
              "headers": ["Bit A", "Bit B", "`A & B` (AND)", "`A | B` (OR)", "`A ^ B` (XOR)", "`~A` (NOT)"],
              "rows": [
                ["`0`", "`0`", "`0`", "`0`", "`0`", "`1`"],
                ["`0`", "`1`", "`0`", "`1`", "`1`", "`1`"],
                ["`1`", "`0`", "`0`", "`1`", "`1`", "`0`"],
                ["`1`", "`1`", "`1`", "`1`", "`0`", "`0`"]
              ]
            },
            {
              "type": "table",
              "title": "Bitwise Operators on Lecture 2 Slides 52–54 (x = 2 = 00000010, y = 0 = 00000000)",
              "headers": ["Expression", "Operation", "8-Bit Result", "Decimal"],
              "rows": [
                ["`x & y`", "`1` only where **both** bits are `1`", "`00000000`", "`0`"],
                ["`x | y` *(Slide 54 label typo says `x&y`)*", "`1` where **either** bit is `1`", "`00000010`", "`2`"],
                ["`x ^ y`", "`1` where bits **differ** (not both `1`)", "`00000010`", "`2`"],
                ["`~x`", "Inverts every bit (`0→1`, `1→0`)", "`11111101` *(8-bit unsigned: 253)*", "`253` (unsigned char) / `-3` (signed 32-bit int)"],
                ["`x << 2`", "Shift left by 2, discard left overflow, fill `0`s on right (**× 2² = × 4**)", "`00001000`", "`8`"],
                ["`x >> 1`", "Shift right by 1, discard right bit, fill `0`s on left for unsigned (**÷ 2¹ = ÷ 2**)", "`00000001`", "`1`"]
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Exam Watch-Out — Do NOT Mix Up `&` vs `&&` or `|` vs `||`!",
              "text": "**`2 & 1` is `0` (`0010 & 0001 = 0000`), whereas `2 && 1` is `1` (`true && true = true`)!** Bitwise operators compare **bit-by-bit** and do **not** short-circuit; logical operators treat any non-zero integer as `true`, short-circuit, and return `bool`."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Bitwise Operators & bitset<8> Visualization (Slides 53–54 + XOR/NOT)",
              "compilable": true,
              "code": "#include <iostream>\n#include <bitset>\nusing namespace std;\n\nint main() {\n    // Exact Slide 53 values: x=2, y=0\n    int x = 2, y = 0;\n    cout << \"(x&y)=\" << (x & y) << \", (x|y)=\" << (x | y)\n         << \", (x<<2)=\" << (x << 2) << \", (x>>1)=\" << (x >> 1) << \"\\n\";\n\n    // Full 8-bit unsigned demonstration with &, |, ^, ~\n    unsigned char a = 0b1010; // 10\n    unsigned char b = 0b1100; // 12\n    cout << \"a   = \" << bitset<8>(a) << \" (\" << static_cast<int>(a) << \")\\n\";\n    cout << \"b   = \" << bitset<8>(b) << \" (\" << static_cast<int>(b) << \")\\n\";\n    cout << \"a&b = \" << bitset<8>(a & b) << \" (\" << (a & b) << \")\\n\";\n    cout << \"a|b = \" << bitset<8>(a | b) << \" (\" << (a | b) << \")\\n\";\n    cout << \"a^b = \" << bitset<8>(a ^ b) << \" (\" << (a ^ b) << \")\\n\";\n    unsigned char notA = static_cast<unsigned char>(~a);\n    cout << \"~a  = \" << bitset<8>(notA) << \" (\" << static_cast<int>(notA) << \")\\n\";\n\n    // Watch the classic & vs && distinction!\n    cout << \"2 & 1 = \" << (2 & 1) << \", 2 && 1 = \" << (2 && 1) << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "(x&y)=0, (x|y)=2, (x<<2)=8, (x>>1)=1\na   = 00001010 (10)\nb   = 00001100 (12)\na&b = 00001000 (8)\na|b = 00001110 (14)\na^b = 00000110 (6)\n~a  = 11110101 (245)\n2 & 1 = 0, 2 && 1 = 1",
              "explanation": [
                "Line 8 matches Lecture 2 Slide 53's bitwise output: `0, 2, 8, 1`.",
                "Lines 12–20 display each 8-bit pattern clearly: `&` keeps only bit 3 (`8`), `|` keeps bits 1, 2, 3 (`14`), `^` keeps differing bits 1 and 2 (`6`), and `~a` flips all 8 bits of `unsigned char` (`245`).",
                "Line 23 proves why confusing `&` with `&&` yields completely different answers (`0` vs `1`). Note also: for **unsigned** integers, `>>` always fills zeros on the left; for negative **signed** integers, right shift is implementation-defined."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Ternary (Conditional) Operator Example (Lecture 2 Slide 55)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int x = 3, y = 4;\n    // Syntax: (condition ? value_if_true : value_if_false)\n    cout << \"(x>y?x:y) = \" << (x > y ? x : y) << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "(x>y?x:y) = 4",
              "explanation": [
                "Because `x > y` (`3 > 4`) is `false`, the ternary operator evaluates and returns the expression after `:` (`y`, which is `4`).",
                "Always wrap a ternary inside `(...)` when printing with `cout <<` because `<<` has **higher precedence** than `?:`!"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "l2-2-7",
      "code": "2.7–2.8",
      "title": "Separators & White-space",
      "examLOs": [],
      "labLOs": [],
      "whyItMatters": "While separators rarely stand alone as an exam essay, missing a single `;` or `}` causes cascading compiler errors — and Lecture 2 Slide 59 explicitly warns that **markers penalize unreadable, cramped code lacking proper whitespace and comments**.",
      "relatedTopics": [
        {
          "topicId": "l1-1-5",
          "reason": "Pairs clean whitespace and indentation with Lecture 1's commenting best practices."
        },
        {
          "topicId": "l2-2-1",
          "reason": "Completes the six token categories introduced at the start of Lecture 2."
        }
      ],
      "subsections": [
        {
          "id": "2-7-separators",
          "code": "2.7",
          "title": "Separators (Punctuation Tokens)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**Separators** (punctuation tokens) define the **grammatical structure** of a C++ program — marking where statements end, where arguments separate, and where blocks begin and end."
            },
            {
              "type": "table",
              "title": "Essential C++ Separators",
              "headers": ["Separator", "Role", "Example"],
              "rows": [
                ["`;` *(semicolon)*", "Terminates a logical statement (which may span **multiple physical lines**). Required after `class { ... };` and `do { ... } while (...);`", "`int total = a + b;`"],
                ["`,` *(comma)*", "Separates items in variable declarations, function parameter lists, and function call arguments", "`int x = 0, y = 1;` / `max(x, y)`"],
                ["`()` *(parentheses)*", "Encloses function parameters/arguments, `if`/`while`/`for` conditions, and overrides operator precedence", "`if ((a + b) > 5)`"],
                ["`{}` *(braces)*", "Groups statements into compound blocks, function bodies, class bodies, and initializer lists", "`int main() { return 0; }`"],
                ["`[]` *(square brackets)*", "Declares array sizes and accesses array elements by zero-based index", "`int arr[16]; arr[0] = 1;`"],
                ["`:` *(colon)*", "Marks access specifiers (`public:`, `private:`), `case` labels, ternary branches (`?:`), and constructor initializer lists", "`private: int age;`"]
              ]
            }
          ]
        },
        {
          "id": "2-8-whitespace",
          "code": "2.8",
          "title": "White-space, Readability & Good Formatting Habits",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**White-space** covers spaces, tabs (`\\t`), blank lines, newlines, and comments. Aside from separating adjacent word tokens (such as `int x;`), the compiler **ignores** whitespace — it exists **for human engineers** who debug, review, and maintain the code."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Cramped Code (Compiles, But Penalized — Lecture 2 Slide 59)",
              "compilable": false,
              "code": "#include<iostream>\nusing namespace std; int main(int argc, char **argv){\ncout << \"Hello world!\\n\"; return 0; }",
              "explanation": [
                "The compiler produces the **exact same executable** as the nicely formatted version below, because whitespace and newlines carry no runtime meaning (except inside string literals or preprocessor directives).",
                "However, Lecture 2 Slide 59 warns explicitly: **you will be penalized for submitting unreadable cramped code like this** — indentation bugs hide easily and teamwork grinds to a halt."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Clean Formatted Code Using All Six Separators",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\n// Prints elements of an integer array separated by commas.\n// Inputs:  values - array of integers, size - number of elements\n// Output:  Writes formatted list to stdout\nvoid printValues(const int values[], int size) {\n    for (int i = 0; i < size; i++) {\n        cout << values[i] << (i < size - 1 ? \", \" : \"\\n\");\n    }\n}\n\nint main() {\n    int readings[3] = {10, 20, 30};\n    printValues(readings, 3);\n    return 0;\n}",
              "expectedOutput": "10, 20, 30",
              "explanation": [
                "Consistent 4-space indentation, blank lines between functions, and a concise purpose/inputs/outputs doc comment (Lecture 2 Slide 60) make structure immediately scannable.",
                "Every separator has a clear job: `[]` declares/indexes `readings`, `{}` encloses bodies and the initializer list, `()` wraps parameters/conditions/ternary precedence, `,` separates items, `:` splits the ternary, and `;` ends statements."
              ]
            },
            {
              "type": "callout",
              "variant": "tip",
              "title": "Lecture 2 Slide 60 Good-Practice Checklist",
              "text": "Apply these three habits in every lab and exam script:",
              "bullets": [
                "**Document every function:** State (1) what it does, (2) each input, and (3) each output modified or returned.",
                "**Never cut-and-paste repeated logic:** Extract repeated blocks into a well-named function with parameters and call it instead.",
                "**Indent consistently:** Match every `{` with an indented body and an aligned closing `}` — debugging becomes effortless."
              ]
            }
          ]
        }
      ]
    }
  ]
}/*JSON_END*/);
