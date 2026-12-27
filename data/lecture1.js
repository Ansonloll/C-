window.CPP_GUIDE.registerLecture(/*JSON_START*/{
  "id": "l1",
  "number": 1,
  "title": "Operating System (OS) & IDE",
  "sourceFile": "Lecture1 OS and IDE.pdf",
  "slideCount": 47,
  "officialLOs": ["LO1"],
  "excludedNote": null,
  "overview": "Introduces C and C++ history, compiled versus interpreted languages, the full C++ build pipeline from source code to executable, Code::Blocks single-file and multi-file projects, modular programming (monolithic vs modular), and clean commenting practices.",
  "topics": [
    {
      "id": "l1-1-1",
      "code": "1.1",
      "title": "Introduction to C++",
      "examLOs": ["LO1"],
      "labLOs": [],
      "whyItMatters": "Exam Q1 (LO1, 12.5%) tests your grasp of why C and C++ exist, how compiled low/mid-level languages differ from interpreted high-level tools like MATLAB or Python, and how Object-Oriented Programming (OOP) differs from Procedural Programming (POP). Knowing these trade-offs underpins every design choice later in EEEE2065.",
      "relatedTopics": [
        {
          "topicId": "l2-2-3b",
          "reason": "Expands OOP concepts, classes, and C++ type qualifiers introduced in Lecture 1."
        },
        {
          "topicId": "l5-5-2a",
          "reason": "Builds full C++ classes, objects, and access specifiers from the POP vs OOP model."
        },
        {
          "topicId": "l6-6-1",
          "reason": "Shows how OOP encapsulation protects internal data in real C++ classes."
        }
      ],
      "subsections": [
        {
          "id": "1-1-1",
          "code": "1.1.1",
          "title": "C Programming",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "C++ grew directly out of the **C programming language**, developed by **Dennis Ritchie** and colleagues at **Bell Labs** in the early 1970s. C was created to write the **UNIX operating system**, which demanded direct control over hardware with minimal runtime overhead."
            },
            {
              "type": "bullets",
              "items": [
                "**Compiled language:** Human-readable source code such as `printf(\"hello\");` is translated ahead of time into **object code** (machine instructions) that the CPU can execute directly.",
                "**Low-level language:** Instructions map closely to hardware capabilities such as CPU registers and raw memory addresses.",
                "**Procedural language:** Work is organized into **procedures, subroutines, or functions**. This is a core tool for achieving **modularity** and **code reusability**."
              ]
            },
            {
              "type": "table",
              "title": "C vs C++ Quick Comparison (Lecture 1 Recap)",
              "headers": ["Aspect", "C", "C++"],
              "rows": [
                ["Origin", "Early 1970s, Dennis Ritchie (Bell Labs)", "1979–1985, Bjarne Stroustrup (\"C with classes\")"],
                ["File extension", "`.c`", "`.cpp`"],
                ["GNU Compiler", "`gcc`", "`g++`"],
                ["Programming style", "Procedural (POP)", "Object-oriented (OOP) & Procedural (POP)"]
              ]
            }
          ]
        },
        {
          "id": "1-1-2",
          "code": "1.1.2",
          "title": "Program Lifecycle: Compiled vs Interpreted & Language Levels",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Think of building a **Mario Kart LEGO set**: the **instruction booklet** is your **source code** (human-readable instructions), the **LEGO builder** is the **compiler** (translating step by step into a finished build), and the **completed model** is the **executable** you can run immediately without re-reading the booklet."
            },
            {
              "type": "paragraph",
              "text": "In a **compiled language** such as C or C++, you write `.cpp` and `.h` source files. The compiler translates them into **object code** (`.o` on Unix/Linux/macOS, `.obj` on Windows), which is then linked into an **executable** (`.exe` on Windows, `a.out` on Unix-like systems) before you run it. In an **interpreted language** such as MATLAB or Python, an **interpreter** reads commands line by line and executes them at **run-time** with no standalone executable step."
            },
            {
              "type": "table",
              "title": "Compiled vs Interpreted Languages",
              "headers": ["Feature", "Compiled (e.g., C, C++)", "Interpreted (e.g., MATLAB, Python)"],
              "rows": [
                ["Translation timing", "Entire program translated **before** execution (compile-time)", "Reads and executes **line by line** during execution (run-time)"],
                ["Intermediate / output files", "Object files (`.o` / `.obj`) and executable (`.exe` / `a.out`)", "Typically runs straight from source script (no native `.exe` needed)"],
                ["Execution speed", "Faster — CPU executes native machine code directly", "Slower — interpreter parses/dispatches instructions at run-time"],
                ["Error detection", "Syntax and type errors caught before running", "Errors in rarely reached branches may only appear at run-time"]
              ]
            },
            {
              "type": "table",
              "title": "Low/Mid-Level vs High-Level Languages",
              "headers": ["Dimension", "Low-Level / Mid-Level (C, C++)", "High-Level (MATLAB, Python)"],
              "rows": [
                ["Variable declarations (`z = x + y;`)", "`x`, `y`, and `z` **must be declared and typed** before use", "`x`, `y`, and `z` do **not** need to be pre-declared or explicitly typed"],
                ["Memory management", "Controlled/allocated by the **programmer**", "Managed/allocated automatically by the **interpreter**"],
                ["Abstraction focus", "Closer to the **hardware** (CPU and memory)", "Closer to the **programmer** (human convenience)"],
                ["Performance", "**Runs faster** with predictable resource usage", "**Runs slower** due to runtime overhead"],
                ["Ease of coding", "**Harder** to write safely (more boilerplate and memory responsibility)", "**Easier** and quicker to prototype"]
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Exam Watch-Out — Compiled/Interpreted Trade-Offs",
              "text": "When asked to contrast C/C++ with MATLAB or Python, always hit **all three** dimensions: (1) translation model (ahead-of-time compilation to object code/executable vs line-by-line runtime interpretation), (2) variable typing and memory control (explicit types + user-managed memory vs dynamic typing + interpreter-managed memory), and (3) the speed-vs-productivity trade-off."
            }
          ]
        },
        {
          "id": "1-1-3",
          "code": "1.1.3",
          "title": "C++ Programming: POP vs OOP",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**C++** is an object-oriented extension of C — originally nicknamed **\"C with classes\"** — developed by **Bjarne Stroustrup** from **1979 to 1985**. Because C++ is a multi-paradigm language, it supports both **Procedural-Oriented Programming (POP)** and **Object-Oriented Programming (OOP)**."
            },
            {
              "type": "paragraph",
              "text": "A **class** is a user-defined type that **encapsulates** (bundles together) **data** and the **functions** that operate on it (called **methods** or member functions). An **object** is a concrete instance of a class. Instead of passing raw external data from function to function, calling code interacts with an object via `object.method()`."
            },
            {
              "type": "diagram",
              "diagramId": "pop-vs-oop",
              "title": "Procedural (POP) vs Object-Oriented (OOP) Organization",
              "caption": "POP keeps shared or external data outside standalone functions; OOP bundles private data and public methods inside each object so only allowed operations touch internal state."
            },
            {
              "type": "table",
              "title": "POP vs OOP Comparison",
              "headers": ["Feature", "Procedural (POP)", "Object-Oriented (OOP)"],
              "rows": [
                ["Core building block", "Functions / procedures (`Function(data);`)", "Classes and objects (`Object.method();`)"],
                ["Where data lives", "External to functions (in calling scope or globals)", "Encapsulated **inside** the object alongside its methods"],
                ["Access control", "Weak — any function with access to shared data can alter it", "Strong — only **allowed** data and methods are exposed"],
                ["Typical data flow", "`in-data` → `Function(data)` → `out-data`", "Caller requests an operation on the object itself"],
                ["Best suited for", "Small scripts, step-by-step math utilities", "Large, evolving engineering systems with state and invariants"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "POP Function vs OOP Object (Temperature Sensor Example)",
              "compilable": true,
              "code": "#include <iostream>\n\n// POP style: data lives outside; caller passes it into a function\ndouble celsiusToFahrenheit(double celsius) {\n    return (celsius * 9.0 / 5.0) + 32.0;\n}\n\n// OOP style: data and methods live together inside a class\nclass TemperatureSensor {\nprivate:\n    double readingC;\npublic:\n    TemperatureSensor(double initialC) : readingC(initialC) {}\n\n    double toFahrenheit() const {\n        return (readingC * 9.0 / 5.0) + 32.0;\n    }\n};\n\nint main() {\n    // POP call: external variable passed to a standalone function\n    double ambientC = 25.0;\n    std::cout << \"POP (25 C): \" << celsiusToFahrenheit(ambientC) << \" F\\n\";\n\n    // OOP call: ask the sensor object to convert its own hidden state\n    TemperatureSensor boilerSensor(100.0);\n    std::cout << \"OOP (100 C): \" << boilerSensor.toFahrenheit() << \" F\\n\";\n    return 0;\n}",
              "expectedOutput": "POP (25 C): 77 F\nOOP (100 C): 212 F",
              "explanation": [
                "Lines 4–6 define a procedural helper `celsiusToFahrenheit`. It owns no data; it simply receives `celsius`, computes the conversion, and returns the result.",
                "Lines 9–18 define a `TemperatureSensor` class. The temperature `readingC` is `private`, so outside code cannot accidentally corrupt it.",
                "Line 23 passes external data (`ambientC`) into the function (`in-data` → `Function(data)` → `out-data`).",
                "Lines 26–27 create a `TemperatureSensor` object holding `100.0` and call `boilerSensor.toFahrenheit()` — the object controls access to its own data."
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "l1-1-2",
      "code": "1.2",
      "title": "OS, IDE & Compiler",
      "examLOs": ["LO1"],
      "labLOs": [],
      "whyItMatters": "Understanding the OS–IDE–Compiler stack and every stage of the C++ build pipeline is a frequent LO1 exam favorite: examiners regularly test source vs object code, what the linker takes in and outputs, what header files contain, compiler vs linker errors, and the `#include \"helper.cpp\"` anti-pattern.",
      "relatedTopics": [
        {
          "topicId": "l1-1-4",
          "reason": "Modular programming separates `.h` declarations from `.cpp` implementations across this pipeline."
        },
        {
          "topicId": "l3-3-4",
          "reason": "Deep-dives into the preprocessor stage (`#include`, `#define`, macros, and include guards)."
        },
        {
          "topicId": "l4-4-1a",
          "reason": "Shows how function prototypes/declarations keep multi-file builds compiling cleanly."
        }
      ],
      "subsections": [
        {
          "id": "1-2-1",
          "code": "1.2.1",
          "title": "The Development Triad & Integrated Development Environment (IDE)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "To write, build, and run a C or C++ program, you need **three** distinct pieces of software working together. Beginners often confuse the editor window with the compiler — remember they are separate tools."
            },
            {
              "type": "table",
              "title": "The EEEE2065 Development Stack",
              "headers": ["Component", "Role", "Course Standard"],
              "rows": [
                ["**Operating System (OS)**", "Manages CPU, memory, files, and executes compiled binaries", "Windows / macOS / Linux"],
                ["**IDE**", "Combines code editor, project manager, build buttons, and debugger UI", "**Code::Blocks** (free, open-source, cross-platform)"],
                ["**Compiler Toolchain**", "Translates C/C++ text into machine code and links executables", "**`gcc` / `g++` / MinGW**"]
              ]
            },
            {
              "type": "paragraph",
              "text": "**Code::Blocks** itself is **not** a compiler — it is a free, open-source, cross-platform **IDE** with binaries for Windows, macOS, and Linux. It sits on top of interchangeable compiler back-ends including **GCC**, **MinGW**, and **Microsoft Visual C++**, sending your files to the chosen compiler behind the scenes when you click Build."
            }
          ]
        },
        {
          "id": "1-2-2",
          "code": "1.2.2",
          "title": "Compiler (`gcc` / `g++` / MinGW) & The C++ Build Process",
          "collapsible": false,
          "blocks": [
            {
              "type": "bullets",
              "items": [
                "**`gcc`:** The standard **GNU C Compiler**, first released in **1987** by **Richard Stallman** for GNU/Linux systems. Use `gcc` for C (`.c`) source files.",
                "**`g++`:** The front-end for the **GNU C++ Compiler**. It compiles `.cpp` files and automatically links the C++ standard library (such as `iostream` / `std::cout`).",
                "**MinGW:** **Minimalist GNU for Windows** — ports GNU tools including `gcc`, `g++`, and the GNU debugger (`gdb`) to Windows. On Windows, install **Code::Blocks with MinGW** so the compiler is bundled right away."
              ]
            },
            {
              "type": "diagram",
              "diagramId": "build-pipeline",
              "title": "The Complete C++ Build Pipeline",
              "caption": "Every C++ program moves left-to-right from human-readable `.cpp`/`.h` source files to a runnable executable. Notice the distinct error stage when a header is missing, syntax is broken, or an object/library is not linked."
            },
            {
              "type": "table",
              "title": "Build Pipeline Stages: Inputs, Actions & Outputs",
              "headers": ["Stage", "Inputs", "What Happens", "Outputs"],
              "rows": [
                ["**1. Source Code**", "Written by programmer", "Human-readable C++ text with logic, types, and declarations", "`.cpp` and `.h` files"],
                ["**2. Preprocessor**", "`.cpp` & `.h` files", "Text substitution only: expands `#include`, `#define`, and conditional directives; strips comments", "Expanded translation unit (pure C++ text)"],
                ["**3. Compiler**", "Expanded translation unit", "Checks syntax and types, translates each `.cpp` **independently** into machine code (unlinked)", "**Object code:** `.o` (Linux/macOS) or `.obj` (Windows)"],
                ["**4. Linker** (occurs last)", "**All `.o`/`.obj` object files + standard/external libraries**", "Resolves function calls across files, connects library implementations, verifies a single `main()` exists", "**Executable:** `.exe` (Windows) or `a.out` (Linux/macOS)"]
              ]
            },
            {
              "type": "paragraph",
              "text": "**Source Code vs Object Code:** Source code is plain text meant for **humans** (portable across platforms, edited in an IDE, cannot be executed directly by the CPU). **Object code** (`.o` / `.obj`) is **binary machine code** generated from a single `.cpp` file for a specific OS/CPU architecture, meant for the **linker and CPU** — it is **not yet runnable** because external function calls (like `std::cout` or functions in other `.cpp` files) still have unresolved addresses until the **linking stage** combines everything into the final executable."
            },
            {
              "type": "paragraph",
              "text": "**What Header Files (`.h` / `.hpp`) Contain & Why They Matter:** A header file holds **declarations (promises)** — **not** full heavy implementations. Typical contents are **function prototypes** (e.g., `double calcPower(double v, double i);`), **class declarations**, **constants** (`const`/`constexpr`), **type aliases** (`using`/`typedef`), and **preprocessor macros** (`#define`). Including the header gives the compiler the exact name, parameter types, and return type of every symbol so it can **type-check** calls during Stage 3 without needing the entire `.cpp` body."
            },
            {
              "type": "table",
              "title": "Diagnostic Comparison: Which Stage Fails?",
              "headers": ["Mistake", "Failing Stage", "Typical Error Message", "Fix"],
              "rows": [
                ["`#include \"missing.h\"` (file not found)", "**Preprocessor**", "`missing.h: No such file or directory`", "Fix spelling, path, or include directory setting"],
                ["Forgot `#include \"sensor.h\"` (no prototype visible)", "**Compiler**", "`'readTemp' was not declared in this scope`", "Include the header (or add a forward declaration)"],
                ["Syntax mistake or type mismatch", "**Compiler**", "`expected ';' before 'return'`", "Fix the C++ syntax or argument types"],
                ["Header included, but forgot to compile/link `sensor.cpp` (or library)", "**Linker**", "`undefined reference to 'readTemp()'`", "Add `sensor.cpp` to the project / `g++` command, or link the library"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Missing Declaration (Compiler Error Demo)",
              "expectCompileError": true,
              "code": "#include <iostream>\n\nint main() {\n    // Compiler has never seen calcWattage() — no header or prototype above main()\n    double watts = calcWattage(12.0, 0.5);\n    std::cout << \"Power: \" << watts << \" W\\n\";\n    return 0;\n}\n\ndouble calcWattage(double volts, double amps) {\n    return volts * amps;\n}",
              "errorMessage": "error: 'calcWattage' was not declared in this scope",
              "explanation": [
                "C++ reads a file **top-to-bottom**. On line 5, `main()` calls `calcWattage(12.0, 0.5)`, but the definition is down on line 10.",
                "Because no header file or forward declaration (`double calcWattage(double, double);`) appeared above `main()`, the **compiler** stops with `'calcWattage' was not declared in this scope`.",
                "Notice: if a prototype **were** present above `main()` but the body on line 10 lived in an unlinked `.cpp` file, compilation would pass and the **linker** would fail with `undefined reference to 'calcWattage(double, double)'`."
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Exam Watch-Out — The `#include \"myHelper.cpp\"` Trap",
              "text": "**Does `#include \"myHelper.cpp\"` compile?** **YES** — because `#include` is purely a preprocessor text paste! It literally copies the `.cpp` file into `main.cpp` before compiling. **Is it advisable?** **NO — it is bad engineering practice** for three key reasons:",
              "bullets": [
                "**Full recompilation overhead:** Editing a single line in `myHelper.cpp` forces every file that `#include`s it to recompile **everything from scratch**, destroying incremental build speed as projects grow.",
                "**Multiple-definition linker errors:** If **two** `.cpp` files both `#include \"myHelper.cpp\"` and are compiled into the same project, the linker sees **duplicate definitions** of the same functions and fails.",
                "**Poor scalability & encapsulation:** It leaks private helper details into every consumer instead of separating the clean `.h` interface from the `.cpp` implementation."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Paired Helper File: unit_helper.cpp (Read With Next Demo)",
              "compilable": false,
              "code": "// unit_helper.cpp — implementation file (should be compiled separately, NOT #included!)\ndouble milliToBase(double milliValue) {\n    return milliValue / 1000.0;\n}",
              "explanation": [
                "This file holds the full **definition** of `milliToBase`. In proper C++ projects, you put only its prototype in `unit_helper.h` and compile `unit_helper.cpp` separately into its own object file (`.o` / `.obj`)."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Anti-Pattern Demo: #include \"unit_helper.cpp\" (Compiles, But Do NOT Do This)",
              "compilable": true,
              "setupFiles": {
                "unit_helper.cpp": "double milliToBase(double milliValue) {\n    return milliValue / 1000.0;\n}\n"
              },
              "code": "#include <iostream>\n#include \"unit_helper.cpp\"  // ANTI-PATTERN: pastes full .cpp body into main.cpp!\n\nint main() {\n    double railMv = 3300.0;\n    std::cout << \"Rail voltage: \" << milliToBase(railMv) << \" V\\n\";\n    return 0;\n}",
              "expectedOutput": "Rail voltage: 3.3 V",
              "explanation": [
                "Line 2 works **only** because the preprocessor performs blind copy-paste: it replaces `#include \"unit_helper.cpp\"` with the contents of `unit_helper.cpp` before the compiler runs.",
                "Because the function body is now directly inside `main.cpp`, the single-file build compiles and prints `Rail voltage: 3.3 V`.",
                "However, in any multi-file project, if another `.cpp` file also includes `unit_helper.cpp`, linking fails with a **multiple definition** error — and every change triggers full recompilation. Always `#include \"unit_helper.h\"` instead and link `unit_helper.cpp`."
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "l1-1-3",
      "code": "1.3",
      "title": "Code::Blocks & Multi-File Projects",
      "examLOs": [],
      "labLOs": [],
      "whyItMatters": "Even though IDE click-by-click setup is practical lab knowledge rather than a direct exam question, **1.3.5** introduces multi-file compilation (`.h` + multiple `.cpp` files → separate `.o`/`.obj` → linked executable) and **Debug vs Release** builds — concepts that directly reinforce LO1's modular software workflow.",
      "relatedTopics": [
        {
          "topicId": "l1-1-2",
          "reason": "Connects Code::Blocks `obj\\` and `bin\\` folders straight to the C++ build pipeline."
        },
        {
          "topicId": "l1-1-4",
          "reason": "Multi-file projects are how you physically organize modular C++ programs."
        },
        {
          "topicId": "l4-4-1a",
          "reason": "Uses function prototypes (forward declarations) to call functions across source files."
        }
      ],
      "subsections": [
        {
          "id": "1-3-1-to-4",
          "code": "1.3.1–1.3.4",
          "title": "Code::Blocks Setup & Single-File Workflow (Condensed Reference)",
          "collapsible": true,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Quick reference for setting up Code::Blocks 25.03 and running a standalone single-file `.cpp` exercise without creating a project."
            },
            {
              "type": "bullets",
              "items": [
                "**1.3.1 Installing Code::Blocks:** From the official Code::Blocks downloads page (`codeblocks.org`, Binaries section), choose **`codeblocks-25.03mingw-setup.exe`** on Windows (includes the MinGW `gcc`/`g++` compiler suite), `CodeBlocks-25.03-macOS-11.7_x64-wx3.2.6.dmg` on macOS, or `sudo apt-get install codeblocks` on Linux. On Windows, ensure **MinGW** is ticked during setup and add `C:\\Program Files\\CodeBlocks\\MinGW\\bin` to the System **`Path`** environment variable.",
                "**1.3.2 First-Run Setup & IDE Panes:** On first launch, Code::Blocks auto-detects **GNU GCC Compiler** (set it as default and optionally associate `.c`/`.cpp` files). Key panes: **Management** (left — project tree/files), **Editor** (center — source code), and **Logs & others** (bottom — build log, errors, search results). If the compiler is not found, open **Settings → Compiler → Toolchain executables** and point the installation directory to `C:\\Program Files\\CodeBlocks\\MinGW` (hosts `gcc.exe`, `g++.exe`, `ar.exe`, `GDB/CDB`, `windres.exe`, `mingw32-make.exe`).",
                "**1.3.3 Single-File Program (No Project):** Use **File → New → Empty File** (`Ctrl-Shift-N`), write a small self-contained program (e.g., printing `\"Hello, welcome to EEEE2065!\"`), and save it with a `.cpp` extension (e.g., `hello.cpp`).",
                "**1.3.4 Build & Execute Shortcuts:** Under the **Build** menu: **Build** (`Ctrl-F9`), **Compile current file** (`Ctrl-Shift-F9`), **Run** (`Ctrl-F10`), **Build and run** (`F9`), and **Rebuild** (`Ctrl-F11`). A successful run opens a terminal window ending with `Process returned 0 (0x0)`."
              ]
            },
            {
              "type": "callout",
              "variant": "note",
              "title": "Minor Shortcut Note in Lecture 1 Slides",
              "text": "Slide 32's text box briefly lists `Ctrl-Shift-F9` for Run, whereas the actual **Build** menu shown on Slide 25 binds **`Ctrl-Shift-F9`** to **Compile current file** and **`Ctrl-F10`** to **Run**. Always trust `F9` (Build and run) and `Ctrl-F10` (Run)."
            }
          ]
        },
        {
          "id": "1-3-5",
          "code": "1.3.5",
          "title": "Multi-File Projects & Debug vs. Release Builds",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "A standalone `.cpp` file works for tiny exercises, but real engineering software spans **many source files**. In Code::Blocks, choose **File → New → Project → Console application → C++** to create a project tracked in a **`.cbp`** (Code::Blocks Project) configuration file. The `.cbp` file records which `.cpp` and `.h` files belong together, which compiler to use, and which build targets exist."
            },
            {
              "type": "paragraph",
              "text": "**How Multi-File Compilation Works Under the Hood:** When you add a second file (e.g., `signal_report.cpp`) to the project via **Empty file → Yes (add to active project)**, **Code::Blocks keeps both `main.cpp` and `signal_report.cpp` under `Sources`**. At build time, `g++` compiles **each `.cpp` file separately** into its own object file (`obj\\Debug\\main.o` and `obj\\Debug\\signal_report.o`), then invokes the **linker** to combine those object files and standard libraries into one executable (`bin\\Debug\\MyProject.exe`)."
            },
            {
              "type": "bullets",
              "items": [
                "**Why forward declarations or `.h` files are required:** When compiling `main.cpp`, the compiler cannot peek inside `signal_report.cpp`. You must declare the function prototype (e.g., `void printSamples(int count);`) either near the top of `main.cpp` or — better yet — inside a shared header `#include \"signal_report.h\"`.",
                "**Incremental rebuild advantage:** If you edit only `signal_report.cpp` and press `F9`, the build tool recompiles **only** `signal_report.o` and re-links — `main.o` stays untouched, saving huge amounts of time in large codebases.",
                "**Watch which target is ticked:** When adding a new `.cpp` file in Code::Blocks, tick **both `Debug` and `Release`**. If you leave a target unchecked, switching to that target triggers a linker `undefined reference` error because that file is skipped!"
              ]
            },
            {
              "type": "table",
              "title": "Debug vs Release Build Targets",
              "headers": ["Aspect", "Debug Target", "Release Target"],
              "rows": [
                ["Debug symbols", "**Included** (maps machine instructions back to source lines & variable names)", "**Stripped / excluded** (smaller binary, harder to inspect)"],
                ["Compiler optimization", "Minimal / off — code runs in exact source order for stepping through", "**Enabled / aggressive** — compiler optimizes speed & memory layout"],
                ["Execution speed & file size", "Slower, larger executable", "**Faster, smaller** executable"],
                ["Code::Blocks folders", "`obj\\Debug\\` (object files), `bin\\Debug\\` (executable)", "`obj\\Release\\` (object files), `bin\\Release\\` (executable)"],
                ["When to use", "Active development, setting breakpoints, hunting bugs with GDB", "Final benchmarking, deployment, and shipping to users"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Multi-File Project Layout (Header + Implementation + main)",
              "compilable": false,
              "code": "// --- signal_report.h --- (shared declarations)\n#ifndef SIGNAL_REPORT_H\n#define SIGNAL_REPORT_H\nvoid printSamples(int count);\n#endif\n\n// --- signal_report.cpp --- (compiled independently -> signal_report.o)\n#include <iostream>\n#include \"signal_report.h\"\n\nvoid printSamples(int count) {\n    for (int i = 0; i < count; i++) {\n        std::cout << \"Sample \" << i << \"\\n\";\n    }\n}\n\n// --- main.cpp --- (compiled independently -> main.o)\n#include <iostream>\n#include \"signal_report.h\"\n\nint main() {\n    std::cout << \"Logger ready\\n\";\n    printSamples(5);\n    return 0;\n}\n\n// Command-line equivalent of Code::Blocks multi-file Build:\n//   g++ -std=c++17 -c signal_report.cpp -o signal_report.o\n//   g++ -std=c++17 -c main.cpp -o main.o\n//   g++ signal_report.o main.o -o logger.exe",
              "explanation": [
                "`signal_report.h` announces the prototype `void printSamples(int count);` so `main.cpp` can type-check the call without reading `signal_report.cpp`.",
                "The `#ifndef / #define / #endif` wrapper is an **include guard** — it prevents double-declaration if the same header is included indirectly multiple times.",
                "Notice the **two `-c` compile commands** produce two separate `.o` files; only the **final `g++` command** links them into `logger.exe`.",
                "In Lecture 1's Code::Blocks walkthrough (Slides 36–38), `main.cpp` declares `void printList(int N);` directly above `main()` and links against `printData.cpp` (note: Slide 38 has a minor typo writing `printData.c` instead of `printData.cpp`)."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Single-File Equivalent Using a Forward Declaration (Runnable Demo)",
              "compilable": true,
              "code": "#include <iostream>\n\n// Forward declaration (matches Lecture 1 Slide 37 pattern)\nvoid printSamples(int count);\n\nint main() {\n    std::cout << \"Logger ready\\n\";\n    printSamples(5);\n    return 0;\n}\n\n// Definition placed after main() (or in a separate .cpp file in a project)\nvoid printSamples(int count) {\n    for (int i = 0; i < count; i++) {\n        std::cout << \"Sample \" << i << \"\\n\";\n    }\n}",
              "expectedOutput": "Logger ready\nSample 0\nSample 1\nSample 2\nSample 3\nSample 4",
              "explanation": [
                "Line 4 tells the compiler that `printSamples` takes one `int` and returns `void`, so the call on line 8 compiles cleanly.",
                "Moving lines 13–17 into a second `.cpp` file inside a Code::Blocks project (and keeping the prototype in a `.h` file) produces the exact same output after linking."
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "l1-1-4",
      "code": "1.4",
      "title": "Modular Programming",
      "examLOs": ["LO1"],
      "labLOs": [],
      "whyItMatters": "LO1 literally states: \"Demonstrate critical judgment in decomposing large tasks into collections of small objects and functions.\" Expect Exam Q1 (12.5%) to ask you to evaluate **Monolithic vs Modular** programming specifically on **maintainability, scalability, and reusability** — and to decompose a problem into clean functions/files.",
      "relatedTopics": [
        {
          "topicId": "l1-1-2",
          "reason": "Modular `.h` + `.cpp` separation exploits separate compilation and linking."
        },
        {
          "topicId": "l4-4-1a",
          "reason": "Covers function declarations, parameter lists, and clean modular calling patterns."
        },
        {
          "topicId": "l5-5-2a",
          "reason": "Takes modularity one step further by encapsulating related data and methods in classes."
        }
      ],
      "subsections": [
        {
          "id": "1-4-concepts",
          "code": "1.4.1",
          "title": "Monolithic vs Modular Programming",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**Monolithic programming** puts an entire program inside **one giant block** (usually everything stuffed into `main()`). It may work for a 20-line lab test, but as requirements expand it quickly becomes tangled, repetitive, and fragile. **Modular programming** breaks a large engineering problem into **small, focused, self-contained subparts** — functions (and in OOP, classes/objects) grouped logically across header (`.h`) and implementation (`.cpp`) files."
            },
            {
              "type": "table",
              "title": "Monolithic vs Modular: The Three Exam Criteria",
              "headers": ["Criterion", "Monolithic Programming", "Modular Programming"],
              "rows": [
                ["**Maintainability**", "**Poor.** A bug or formula change means hunting through one huge `main()` and editing every duplicated copy; changing one line risks breaking unrelated logic.", "**High.** Each task lives in one well-named function/file. Fix a formula or add validation in **one place**, and read/test each piece independently."],
                ["**Scalability**", "**Poor.** Adding features bloats `main()` into hundreds/thousands of lines; multiple engineers cannot safely edit the same single file at once, and builds recompile everything.", "**High.** New features are added as new functions, modules, or classes with clear interfaces (`.h`). Teams work on separate `.cpp` files in parallel, and only edited files recompile."],
                ["**Reusability**", "**Poor.** Logic is tightly glued to local variable names and surrounding code inside `main()`, so reusing it requires error-prone copy-paste.", "**High.** Cleanly parameterized, documented functions/modules (clear inputs and return values) can be called repeatedly or dropped straight into **other projects**."]
              ]
            },
            {
              "type": "callout",
              "variant": "tip",
              "title": "How to Decompose a Large Task (Design Checklist)",
              "text": "When asked to modularize an engineering program in an exam or lab, follow four quick steps:",
              "bullets": [
                "**Spot repeated or distinct sub-tasks:** Calculations, input validation, data processing, and formatted reporting should each become separate functions.",
                "**Give every module one clear job (single responsibility):** Avoid mixing user I/O (`cout`/`cin`) inside pure math functions so the math stays reusable.",
                "**Define clean interfaces:** Declare prototypes with descriptive names and parameter types in `.h`; hide implementation details inside `.cpp`.",
                "**Document purpose, inputs, and outputs:** A reusable function only gets reused if teammates know what units it expects and what it returns."
              ]
            }
          ]
        },
        {
          "id": "1-4-examples",
          "code": "1.4.2",
          "title": "Side-by-Side Refactor: Resistor Power Dissipation Checker",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Compare the **monolithic** and **modular** versions below. Both evaluate two resistors (`R1 = 200 Ω` at `5.0 V`, `R2 = 100 Ω` at `6.0 V`, both rated `0.25 W`) using Ohm's law (`I = V / R`) and power (`P = V × I`), and print **identical output**. Look at what happens if you now need to check 50 resistors or switch the safety rule to an 80% derating margin."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Before — Monolithic C++ Example (Everything Duplicated in main)",
              "compilable": true,
              "code": "#include <iostream>\n#include <iomanip>\n\nint main() {\n    // Resistor 1 calculation + check + output all glued together\n    double v1 = 5.0, r1 = 200.0, rating1 = 0.25;\n    double i1 = v1 / r1;\n    double p1 = v1 * i1;\n    std::cout << std::fixed << std::setprecision(4);\n    std::cout << \"R1 (\" << r1 << \" ohm): I=\" << i1 << \" A, P=\" << p1 << \" W -> \";\n    if (p1 <= rating1) {\n        std::cout << \"SAFE\\n\";\n    } else {\n        std::cout << \"OVER-RATED\\n\";\n    }\n\n    // Resistor 2: exact same logic copy-pasted with renamed variables!\n    double v2 = 6.0, r2 = 100.0, rating2 = 0.25;\n    double i2 = v2 / r2;\n    double p2 = v2 * i2;\n    std::cout << \"R2 (\" << r2 << \" ohm): I=\" << i2 << \" A, P=\" << p2 << \" W -> \";\n    if (p2 <= rating2) {\n        std::cout << \"SAFE\\n\";\n    } else {\n        std::cout << \"OVER-RATED\\n\";\n    }\n    return 0;\n}",
              "expectedOutput": "R1 (200.0000 ohm): I=0.0250 A, P=0.1250 W -> SAFE\nR2 (100.0000 ohm): I=0.0600 A, P=0.3600 W -> OVER-RATED",
              "explanation": [
                "Lines 6–15 and 18–26 duplicate the Ohm's law formula, power calculation, safety threshold check, and print formatting.",
                "To apply an 80% derating rule (`p <= 0.8 * rating`), you must hunt down and modify **every copy** — miss one and the program silently gives wrong safety verdicts.",
                "None of the logic can be called from another file or tested in isolation."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "After — Refactored Modular C++ Example (Single-Responsibility Functions)",
              "compilable": true,
              "code": "#include <iostream>\n#include <iomanip>\n#include <string>\n\n// --- Interface (belongs in resistor_calc.h in a multi-file project) ---\ndouble calcCurrent(double voltage, double resistance);\ndouble calcPower(double voltage, double current);\nbool isSafeRating(double powerW, double maxRatingW);\nvoid printResistorReport(const std::string& label, double voltage,\n                         double resistance, double maxRatingW);\n\nint main() {\n    // main() now reads like a concise high-level summary\n    printResistorReport(\"R1\", 5.0, 200.0, 0.25);\n    printResistorReport(\"R2\", 6.0, 100.0, 0.25);\n    return 0;\n}\n\n// --- Implementation (belongs in resistor_calc.cpp in a multi-file project) ---\ndouble calcCurrent(double voltage, double resistance) {\n    return voltage / resistance;\n}\n\ndouble calcPower(double voltage, double current) {\n    return voltage * current;\n}\n\nbool isSafeRating(double powerW, double maxRatingW) {\n    return powerW <= maxRatingW;\n}\n\nvoid printResistorReport(const std::string& label, double voltage,\n                         double resistance, double maxRatingW) {\n    double current = calcCurrent(voltage, resistance);\n    double power = calcPower(voltage, current);\n    std::cout << std::fixed << std::setprecision(4);\n    std::cout << label << \" (\" << resistance << \" ohm): I=\" << current\n              << \" A, P=\" << power << \" W -> \"\n              << (isSafeRating(power, maxRatingW) ? \"SAFE\" : \"OVER-RATED\")\n              << \"\\n\";\n}",
              "expectedOutput": "R1 (200.0000 ohm): I=0.0250 A, P=0.1250 W -> SAFE\nR2 (100.0000 ohm): I=0.0600 A, P=0.3600 W -> OVER-RATED",
              "explanation": [
                "Lines 6–10 act as the **interface** — clean function prototypes declaring inputs and return types (identical to what goes in a `.h` header).",
                "`calcCurrent`, `calcPower`, and `isSafeRating` contain **zero `cout` statements**, making them pure, reusable engineering utilities you can unit-test or drop into another circuit tool.",
                "**Maintainability:** Adding an 80% derating rule means editing **one line** inside `isSafeRating()` — both `R1` and `R2` (or 500 resistors) automatically update.",
                "**Scalability:** Checking a 3rd resistor is a single call in `main()`, and moving the definitions into `resistor_calc.cpp` lets teammates extend formulas in parallel."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Separating Interface (.h) from Implementation (.cpp) Across Files",
              "compilable": false,
              "code": "// File 1: resistor_calc.h (interface only + include guard)\n#ifndef RESISTOR_CALC_H\n#define RESISTOR_CALC_H\ndouble calcCurrent(double voltage, double resistance);\ndouble calcPower(double voltage, double current);\nbool isSafeRating(double powerW, double maxRatingW);\n#endif\n\n// File 2: resistor_calc.cpp (implementation)\n#include \"resistor_calc.h\"\ndouble calcCurrent(double voltage, double resistance) { return voltage / resistance; }\ndouble calcPower(double voltage, double current) { return voltage * current; }\nbool isSafeRating(double powerW, double maxRatingW) { return powerW <= maxRatingW; }\n\n// Build steps (compile separately, link once):\n//   g++ -std=c++17 -c resistor_calc.cpp -o resistor_calc.o\n//   g++ -std=c++17 -c main.cpp -o main.o\n//   g++ resistor_calc.o main.o -o power_check.exe",
              "explanation": [
                "Any `.cpp` file needing Ohm's law helpers simply adds `#include \"resistor_calc.h\"` instead of `#include \"resistor_calc.cpp\"`.",
                "Because `resistor_calc.cpp` is compiled into `resistor_calc.o` once, changing `main.cpp` only recompiles `main.o` and re-links."
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Exam Watch-Out — Justifying Modularity for Full Marks",
              "text": "Do not simply write \"modular code is cleaner.\" Explicitly name and explain **maintainability** (localized bug fixes & updates in one function), **scalability** (easy expansion, parallel teamwork, incremental `.o` compilation), and **reusability** (parameterized functions/classes usable across projects without copy-paste)."
            }
          ]
        }
      ]
    },
    {
      "id": "l1-1-5",
      "code": "1.5",
      "title": "Commenting Code",
      "examLOs": ["LO1", "LO2"],
      "labLOs": [],
      "whyItMatters": "Readable code is written for the **next human reader — usually yourself two weeks later**. In EEEE2065 assessments and **Exam Q2 (LO2, 12.5%)**, markers explicitly award marks for **clear code structure and meaningful comments** alongside working OOP design.",
      "relatedTopics": [
        {
          "topicId": "l2-2-1",
          "reason": "Shows how the compiler/lexer ignores comments and whitespace when parsing C++ tokens."
        },
        {
          "topicId": "l1-1-4",
          "reason": "Well-documented purpose, inputs, and outputs are what make modular functions actually reusable."
        }
      ],
      "subsections": [
        {
          "id": "1-5-1",
          "code": "1.5.1",
          "title": "Implementing Comments (`//` vs `/* ... */`)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Comments are ignored completely by the compiler (stripped during preprocessing), so they add **zero runtime cost** while dramatically improving human comprehension. Modern C++ compilers support **both** comment styles."
            },
            {
              "type": "table",
              "title": "C vs C++ Comment Syntax",
              "headers": ["Style", "Origin", "Syntax", "Best Used For"],
              "rows": [
                ["**Single-line**", "C++ (supported in modern C too)", "`// comment text` (runs to end of line)", "Short inline explanations, brief notes explaining **why**, single-line headers"],
                ["**Multi-line (block)**", "C (supported in C++)", "`/* ... spanning lines ... */`", "File headers, module/function doc blocks, section banners"]
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Exam Watch-Out — No Nested Block Comments & No Dead Code",
              "text": "Watch out for two classic traps when using comments:",
              "bullets": [
                "**`/* ... */` does NOT nest:** Putting `/* inner */` inside an outer `/* ... */` closes the outer comment early at the first `*/`, leaving trailing text as a compile error. Prefer `//` when temporarily toggling lines during debugging.",
                "**Remove dead commented-out code before submitting:** You may temporarily comment out lines to isolate a bug, but leaving chunks of disabled code in a final program or exam script is considered **sloppy programming**."
              ]
            }
          ]
        },
        {
          "id": "1-5-2",
          "code": "1.5.2",
          "title": "Use-Case Examples in C++",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Lecture 1 emphasizes documenting **every function's purpose, inputs, and outputs** — including `main(int argc, char** argv)` (where `argc` is the count of command-line arguments, `argv` is the array of argument strings, and the `int` return value reports success `0` or failure non-zero). The runnable example below demonstrates all four legitimate comment use cases: a **file header**, a **function doc block**, a **non-obvious \"why\" note**, and **clean section delimiters**."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Well-Commented Motor PWM Duty-Cycle Utility",
              "compilable": true,
              "code": "/*\n * File:    pwm_duty.cpp\n * Purpose: Compute PWM duty cycle percentage for a DC motor controller.\n */\n#include <iostream>\n\n/////////////////////////////////////////////////////////////////////\n// Function: computeDutyPercent\n// Purpose:  Converts pulse high-time into a percentage of one PWM period.\n// Inputs:   onTimeMs - active high duration per cycle (milliseconds)\n//           periodMs - total cycle period (milliseconds, must be > 0)\n// Output:   Duty cycle as a percentage in the range [0.0, 100.0],\n//           or -1.0 if periodMs is invalid.\n/////////////////////////////////////////////////////////////////////\ndouble computeDutyPercent(double onTimeMs, double periodMs) {\n    // Guard against division by zero before computing ratio\n    if (periodMs <= 0.0) {\n        return -1.0;\n    }\n    // Clamp high-time to period because hardware timers saturate at 100%\n    if (onTimeMs > periodMs) {\n        onTimeMs = periodMs;\n    }\n    return (onTimeMs / periodMs) * 100.0;\n}\n\n/////////////////////////////////////////////////////////////////////\n// Function: main\n// Purpose:  Program entry point demonstrating PWM duty calculation.\n// Inputs:   argc - number of command-line arguments (unused here)\n//           argv - array of argument C-strings (unused here)\n// Output:   Returns 0 to indicate successful execution.\n/////////////////////////////////////////////////////////////////////\nint main(int argc, char** argv) {\n    (void)argc; // Explicitly mark unused parameters to keep builds clean\n    (void)argv;\n\n    double duty = computeDutyPercent(15.0, 20.0);\n    std::cout << \"Motor PWM duty cycle: \" << duty << \"%\\n\";\n    return 0;\n}",
              "expectedOutput": "Motor PWM duty cycle: 75%",
              "explanation": [
                "Lines 1–4 use a `/* ... */` **file header** summarizing the module at a glance.",
                "Lines 7–14 use `//` banners to delimit `computeDutyPercent` and document its **purpose, inputs (with physical units), and return value** (including the `-1.0` error sentinel).",
                "Lines 16 and 20 explain **why** those guards exist (division-by-zero protection and hardware timer saturation), rather than restating obvious syntax like `// if onTimeMs > periodMs`.",
                "Lines 27–33 follow Lecture 1 Slide 45's convention for documenting `main(int argc, char** argv)` and its exit code."
              ]
            }
          ]
        },
        {
          "id": "1-5-3",
          "code": "1.5.3",
          "title": "Best C++ Commenting Practices",
          "collapsible": false,
          "blocks": [
            {
              "type": "bullets",
              "items": [
                "**Explain why, not redundant what:** Skip noise like `count++; // increment count`. Instead explain intent, engineering assumptions, units (`ms`, `V`, `ohm`), or edge cases (`// Prevent division by zero when sensor disconnects`).",
                "**Document every function contract:** Always state the **purpose**, **inputs** (meaning + units/constraints), and **outputs** (return value + error codes) for every function and class method.",
                "**Delimit major sections clearly:** Use concise header banners to separate interfaces, helper functions, classes, and `main()` so readers can scan a file effortlessly.",
                "**Keep comments synchronized with code:** Outdated comments that contradict the code are worse than no comments — update comments whenever you modify logic.",
                "**Keep them concise and purposeful:** Avoid walls of prose or mysterious code that works for unknown reasons — as Lecture 1's classic comic warns, \"I have no idea, but it does not work without them\" is a maintenance disaster."
              ]
            },
            {
              "type": "table",
              "title": "Weak vs Effective Comments",
              "headers": ["Weak Comment (Redundant \"What\")", "Effective Comment (Clear \"Why\" / Contract)"],
              "rows": [
                ["`int temp; // declare integer temp`", "`int tempC; // Core temperature in degrees Celsius (rounded)`"],
                ["`x = y; // assign y to x`", "`tmp = a; a = b; b = tmp; // Swap endpoints so low <= high`"],
                ["`// old broken formula left commented out`", "(Deleted cleanly before final submission)"],
                ["`double calc(double a, double b); // calculates`", "`// Returns RMS voltage (V) from peak voltage and waveform factor`"]
              ]
            },
            {
              "type": "callout",
              "variant": "tip",
              "title": "Direct Exam Payoff (Exam Q2 / LO2)",
              "text": "OOP design questions in EEEE2065 explicitly award marks for **clean structure and meaningful comments** — not just compilable syntax. Habitually adding a 3-line purpose/inputs/outputs comment above each class and method earns easy reliability marks and makes your own exam debugging dramatically faster."
            }
          ]
        }
      ]
    }
  ]
}/*JSON_END*/);
