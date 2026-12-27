window.CPP_GUIDE.registerLecture(/*JSON_START*/{
  "id": "l6",
  "number": 6,
  "title": "Encapsulation & Arrays of Objects",
  "sourceFile": "Lecture6 C++  Encapsulation and Arrays of Objects.pdf",
  "slideCount": 36,
  "officialLOs": ["LO2", "LO4", "LO6"],
  "excludedNote": "Section 6.3 (The Curses / PDCurses Library) and the Practical 6 lab prompt are intentionally omitted as non-examined material.",
  "overview": "Builds directly on Lecture 5's introduction to classes by formalizing **encapsulation**, **data hiding**, and **data abstraction** (distinguishing bundling data with methods from restricting direct field access via `private:` and validating invariants in setters). Covers **constructors and destructors** in full exam depth — presenting all **4 constructor types** (Default, Parameterized with body assignment vs member initializer lists, Copy including shallow-vs-deep copy hazards, and Dynamic constructors paired with `~ClassName()` destructors using `delete[]`). Finishes with **arrays of objects** versus arrays within an object, default-constructor requirements, brace-list initialization, passing object arrays to functions, and LIFO destruction order.",
  "topics": [
    {
      "id": "l6-6-1",
      "code": "6.1",
      "title": "Encapsulation & Data Hiding",
      "examLOs": ["LO2"],
      "labLOs": ["LO4"],
      "whyItMatters": "Encapsulation directly underpins **LO4 (Lab 2, 8%)** and **Exam Q2 (LO2, 12.5%)**. Markers look for more than just putting variables and functions inside a `class` — they check that state is kept `private` (data hiding), exposed only through a clean `public` interface (data abstraction), and guarded by validation logic inside mutators so invalid object states cannot slip in.",
      "relatedTopics": [
        {
          "topicId": "l2-2-3b",
          "reason": "Connects back to Lecture 2's first overview of classes and OOP design principles."
        },
        {
          "topicId": "l5-5-2a",
          "reason": "Revisits `private`, `protected`, and `public` access specifiers introduced in Lecture 5."
        },
        {
          "topicId": "l5-5-2b",
          "reason": "Builds on Lecture 5's getter (`const`) and setter member-function conventions."
        },
        {
          "topicId": "l6-6-2",
          "reason": "Ensures objects start in a valid encapsulated state immediately at construction time."
        }
      ],
      "subsections": [
        {
          "id": "6-1-encapsulation-overview",
          "code": "6.1",
          "title": "Encapsulation Overview (Slides 3–5)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "In **procedural programming (POP)**, input data sits in the calling environment, is passed into standalone functions (`Function(data);`), and modified data is returned back out — meaning the programmer must manually police which functions touch which variables (Slide 4). In **object-oriented programming (OOP)**, **encapsulation** bundles related **data** and **methods** together inside a `class` so each object acts as a **service provider**: callers invoke `Object.method();` through a `public` interface instead of manipulating raw fields directly (Slides 4–5)."
            },
            {
              "type": "table",
              "title": "Three Distinct OOP Pillars Shown in Slides 4–5",
              "headers": ["Concept", "Core Meaning", "How C++ Supports It", "Why It Matters for Engineering Code"],
              "rows": [
                ["**Encapsulation**", "Bundling **data** and the **functions** that operate on it inside one class unit", "Placing data members and member functions inside `class { ... };`", "**Maintainability & modular evolution:** internal storage can be changed without rewriting callers"],
                ["**Data Hiding**", "Making internal data **inaccessible** to calling code that should not touch it", "Declaring fields **`private:`** (the default inside a `class`)", "**Invariant protection & robustness:** prevents accidental corruption such as negative voltage or length"],
                ["**Data Abstraction**", "Exposing **only the interface** while hiding internal implementation details", "`public:` methods such as `setLength()`, `getArea()`, and validated mutators", "**Simplicity & code reuse:** callers use *what* an object does without knowing *how* it stores state"]
              ]
            },
            {
              "type": "table",
              "title": "POP vs OOP Data-Flow Summary (Slides 4–5 Visuals)",
              "headers": ["Flow Step", "POP Model (Slide 4)", "OOP Model (Slide 5)"],
              "rows": [
                ["**Where data lives**", "`in-data` exists openly in the calling environment", "`data` is enclosed inside the `Object` alongside `methods()`"],
                ["**How work runs**", "`Function(data);` receives data and returns `out-data`", "`Object.method();` asks the object to process its own data"],
                ["**Access control**", "Any code with the variable can overwrite it", "Only allowed `public` methods are exposed to the calling environment"]
              ]
            },
            {
              "type": "diagram",
              "diagramId": "access-specifiers",
              "title": "Access Specifiers Enforcing Data Hiding",
              "caption": "`private:` blocks external callers like `main()` from mutating fields directly; `public:` forms the controlled service-provider interface. Inside a `class`, members default to `private`."
            },
            {
              "type": "bullets",
              "title": "Engineering Benefits of Proper Encapsulation",
              "items": [
                "**Invariant protection:** Validation runs in one place (inside setters/constructors), guaranteeing fields stay within safe physical limits (e.g., `0%–100%` state of charge).",
                "**Maintainability:** You can rename a field or change its units (e.g., volts to millivolts) privately while keeping the `public` method signatures stable.",
                "**Robustness:** Bugs caused by stray assignments vanish because the compiler itself rejects unauthorized direct field writes.",
                "**Modular evolution:** Objects act as self-contained service providers that can be tested independently and reused across projects."
              ]
            }
          ]
        },
        {
          "id": "6-1-1-encapsulation-example",
          "code": "6.1.1",
          "title": "Encapsulation Example (Slide 6 & Validated Interface)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Slide 6 warns that **bundling alone is NOT data hiding**: a class whose data members sit under `public:` still satisfies *encapsulation* in the narrow grouping sense, yet leaves its fields wide open to external modification. Compare the Slide 6 `Rectangle` first, then see a properly validated engineering class (`BatteryPack`)."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slide 6 — Bundled in a Class, But Data Is Still Public (Not Hidden!)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Rectangle {\npublic:\n    // Variables required for area calculation (exposed publicly!)\n    int length;\n    int width;\n\n    // Constructor to initialize variables\n    Rectangle(int len, int wid) : length(len), width(wid) {}\n\n    // Function to calculate area\n    int getArea() {\n        return (length * width);\n    }\n};\n\nint main() {\n    Rectangle rect(8, 6); // Create object of Rectangle class\n    cout << \"Area = \" << rect.getArea() << endl;\n    return 0;\n}",
              "expectedOutput": "Area = 48",
              "explanation": [
                "`Rectangle` groups `length`, `width`, and `getArea()` together, so it demonstrates **encapsulation (bundling)**.",
                "However, because `length` and `width` are **`public:`**, calling code could write `rect.length = -10;` and silently break the geometry invariant — so the data is **not hidden**!"
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Full Engineering Encapsulation — Validated Setters & Const Getters (BatteryPack)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass BatteryPack {\nprivate:\n    double voltage = 0.0;   // Valid range: 0.0 V to 48.0 V\n    int chargePct = 0;      // Valid range: 0% to 100%\n\npublic:\n    bool setVoltage(double v) {\n        if (v < 0.0 || v > 48.0) {\n            cout << \"Rejected invalid voltage: \" << v << \" V\\n\";\n            return false;\n        }\n        voltage = v;\n        return true;\n    }\n\n    bool setChargePct(int pct) {\n        if (pct < 0 || pct > 100) {\n            cout << \"Rejected invalid charge: \" << pct << \"%\\n\";\n            return false;\n        }\n        chargePct = pct;\n        return true;\n    }\n\n    double getVoltage() const { return voltage; }\n    int getChargePct() const { return chargePct; }\n\n    bool isLowBattery() const { return chargePct < 20; }\n};\n\nint main() {\n    BatteryPack pack;\n    pack.setVoltage(36.5);\n    pack.setChargePct(82);\n    pack.setVoltage(60.0);    // blocked by validation!\n    pack.setChargePct(-15);   // blocked by validation!\n\n    cout << \"Voltage = \" << pack.getVoltage() << \" V\\n\";\n    cout << \"Charge  = \" << pack.getChargePct() << \"%\\n\";\n    cout << \"Low?    = \" << (pack.isLowBattery() ? \"Yes\" : \"No\") << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "Rejected invalid voltage: 60 V\nRejected invalid charge: -15%\nVoltage = 36.5 V\nCharge  = 82%\nLow?    = No",
              "explanation": [
                "As Slide 5 highlights, **\"Validation must be implemented in the functions.\"** Returning `bool` from a setter also lets callers detect rejected updates cleanly.",
                "Even after two invalid calls (`60.0` V and `-15%`), the `BatteryPack` invariant remains intact at `36.5 V` and `82%`.",
                "Marking getters and query helpers **`const`** guarantees they cannot accidentally modify the object's hidden state."
              ]
            }
          ]
        },
        {
          "id": "6-1-2-data-hiding-example",
          "code": "6.1.2",
          "title": "Data Hiding Example (Slides 7–8)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Slides 7–8 refactor `Rectangle` by moving `length` and `width` into **`private:`** and providing `public:` setter (`setLength`, `setWidth`) and getter (`getLength`, `getWidth`) methods alongside `getArea()`. Ordinary calling code can no longer read or write `length` or `width` directly — it must go through the public interface (data abstraction). Note Slide 7's caveat: its minimal setters *assume valid dimensions*; in assessments (LO2/LO4), always add range validation inside setters when invalid values are possible."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slide 7–8 — Data Hiding with Private Members, Setters & Getters",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Rectangle {\nprivate:\n    // Variables required for area calculation (hidden from callers)\n    int length = 0;\n    int width = 0;\n\npublic:\n    // Setter functions\n    void setLength(int len) { length = len; }\n    void setWidth(int wid) { width = wid; }\n\n    // Getter functions\n    int getLength() { return length; }\n    int getWidth() { return width; }\n\n    // Function to calculate area\n    int getArea() {\n        return (length * width);\n    }\n};\n\nint main() {\n    Rectangle rectangle1;\n    rectangle1.setLength(8);\n    rectangle1.setWidth(6);\n\n    cout << \"Length = \" << rectangle1.getLength() << endl;\n    cout << \"Width = \" << rectangle1.getWidth() << endl;\n    cout << \"Area = \" << rectangle1.getArea() << endl;\n    return 0;\n}",
              "expectedOutput": "Length = 8\nWidth = 6\nArea = 48",
              "explanation": [
                "`private:` locks `length` and `width` away from `main()`, so calling code can only interact through the `public:` methods.",
                "In-class member initializers (`= 0`) ensure `rectangle1` starts cleanly at `0 × 0` before any setter is called."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Compile-Error Proof — Direct Access to a Private Field Is Rejected",
              "compilable": false,
              "expectCompileError": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass BatteryPack {\nprivate:\n    double voltage = 12.0;\npublic:\n    double getVoltage() const { return voltage; }\n};\n\nint main() {\n    BatteryPack pack;\n    pack.voltage = 999.0; // ERROR: 'double BatteryPack::voltage' is private within this context\n    cout << pack.getVoltage() << endl;\n    return 0;\n}",
              "explanation": [
                "The compiler enforces data hiding at **compile time** — attempting `pack.voltage = 999.0;` fails to compile before the program can ever run.",
                "Notice the difference from **encapsulation** (Slide 6): if `voltage` were `public:`, the class would still encapsulate data and methods, yet `pack.voltage = 999.0;` would compile silently and violate the battery's safe operating range."
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "LO2 / LO4 Distinction — Encapsulation vs Data Hiding vs Abstraction",
              "text": "Do **not** treat all three terms as identical in written exam answers:",
              "bullets": [
                "**Encapsulation** = *bundling* data members and member functions inside one class.",
                "**Data hiding** = *restricting direct access* to internal fields (usually via `private:`).",
                "**Data abstraction** = *exposing only the public interface* while hiding internal representation and implementation details."
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "l6-6-2",
      "code": "6.2",
      "title": "The Four Constructor Types & Destructors",
      "examLOs": ["LO2"],
      "labLOs": [],
      "whyItMatters": "**Heavy Exam Q2 (LO2, 12.5%) priority!** Past papers repeatedly ask students to *name and describe all 4 types of constructors available in C++*, distinguish member initializer lists from body assignment, explain **shallow copy vs deep copy**, and match dynamic allocation (`new`/`new[]`) with cleanup in the destructor (`delete`/`delete[]`). Every detail below maps directly to full-mark exam answers.",
      "relatedTopics": [
        {
          "topicId": "l4-4-2",
          "reason": "Connects dynamic constructors and destructors directly to Lecture 4's stack vs heap (`new[]`/`delete[]`) rules."
        },
        {
          "topicId": "l5-5-2b",
          "reason": "Extends Lecture 5's first look at constructors, initializer lists, and destructor syntax."
        },
        {
          "topicId": "l6-6-4",
          "reason": "Arrays of uninitialized objects require an accessible default constructor."
        },
        {
          "topicId": "l9-9-3",
          "reason": "Builds into base-class and derived-class constructor/destructor call order in Lecture 9."
        }
      ],
      "subsections": [
        {
          "id": "6-2-four-constructor-types-overview",
          "code": "6.2",
          "title": "Master Comparison: The 4 Constructor Types & Destructors (Slide 9)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "A **constructor** runs automatically whenever an object is created: its name **matches the class name** and it has **no return type — not even `void`**. A **destructor** runs automatically whenever an object is destroyed (e.g., leaving scope or `delete`): its name is **`~ClassName()`**, it takes **no parameters**, has **no return type**, and cannot be overloaded. Its primary job is releasing owned resources such as heap memory."
            },
            {
              "type": "table",
              "title": "Master Table — All 4 Constructor Types Covered in EEEE2065 (Slide 9)",
              "headers": ["Constructor Type", "Parameters", "Purpose", "When Called", "Key Syntax"],
              "rows": [
                ["**1. Default Constructor**", "None (or all parameters have default values)", "Initializes an object with safe, sane default values", "`ClassName a;` or `ClassName arr[5];`", "`Rectangle() : length(0), width(0) {}`"],
                ["**2. Parameterized Constructor**", "One or more arguments", "Initializes members to caller-supplied values (via initializer list or body)", "`ClassName a(12, 7);` or `ClassName a{12, 7};`", "`Rectangle(double L, double W) : length(L), width(W) {}`"],
                ["**3. Copy Constructor**", "`const ClassName& other` (reference to same class)", "Constructs a brand-new object by copying (or transforming) an existing one", "`T b(a);`, `T b = a;`, pass-by-value, return-by-value", "`Rectangle(const Rectangle& x) : length(x.length), width(x.width) {}`"],
                ["**4. Dynamic Constructor**", "Usually size/init parameter(s) (or none)", "Allocates heap storage at runtime using `new` or `new[]` (paired with `~ClassName()`)", "Creating an object whose buffer size is chosen at runtime", "`p = new int[n];` ... `~T() { delete[] p; }`"]
              ]
            },
            {
              "type": "callout",
              "variant": "note",
              "title": "Precision Note from Slide 17 — \"Dynamic Constructor\"",
              "text": "In EEEE2065 exams, always list all **4 constructor categories** from Slide 9 above. Technically (as Slide 17 clarifies), a *dynamic constructor* is **not a separate C++ language overload category** — it is a default or parameterized constructor whose body allocates dynamic memory using **`new` or `new[]`** so the object can manage runtime-sized storage."
            }
          ]
        },
        {
          "id": "6-2-1-default-constructor",
          "code": "6.2.1",
          "title": "Default Constructor (Slide 10)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "A **default constructor** can be called with **no arguments** and puts a newly declared object into a known, safe starting state instead of leaving primitive fields full of garbage. Slide 10 also prints inside the destructor to show object lifetime from creation to end of `main()`."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slide 10 — Default Constructor & Destructor Lifecycle",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Rectangle {\nprivate:\n    double length = 0;\n    double width = 0;\npublic:\n    void setLength(double len) { length = len; }\n    void setWidth(double wid) { width = wid; }\n    double getLength() { return length; }\n    double getWidth() { return width; }\n\n    Rectangle() { cout << \"Constructor\\n\"; }   // Default constructor\n    ~Rectangle() { cout << \"Destructor\\n\"; }   // Destructor\n};\n\nint main() {\n    Rectangle r1; // calls Rectangle()\n    return 0;     // leaving main() calls ~Rectangle()\n}",
              "expectedOutput": "Constructor\nDestructor",
              "explanation": [
                "Creating `r1` invokes `Rectangle()` immediately; `length` and `width` start at `0` thanks to the in-class member initializers.",
                "When `main()` exits, `r1` goes out of scope and `~Rectangle()` runs automatically."
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Classic Exam Trap — Compiler Stops Auto-Generating a Default Constructor!",
              "text": "If a class defines **zero** constructors, C++ automatically synthesizes a hidden default constructor. **The instant you write ANY custom constructor** (such as a parameterized constructor), the compiler **suppresses** that auto-generated default constructor! Declaring `MyClass obj;` or `MyClass arr[5];` will then **fail to compile** unless you explicitly write `MyClass()` (or `MyClass() = default;`, or give every parameter a default value)."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Compile-Error Proof — Custom Parameterized Constructor Suppresses Default Constructor",
              "compilable": false,
              "expectCompileError": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass ResistorNode {\nprivate:\n    double ohms;\npublic:\n    // Defining a parameterized constructor suppresses the implicit default constructor!\n    ResistorNode(double r) : ohms(r) {}\n    double getOhms() const { return ohms; }\n};\n\nint main() {\n    ResistorNode r1; // ERROR: no matching function for call to 'ResistorNode::ResistorNode()'\n    cout << r1.getOhms() << endl;\n    return 0;\n}",
              "explanation": [
                "Fix options: add an explicit default constructor `ResistorNode() : ohms(0.0) {}`, write `ResistorNode() = default;` (with an in-class initializer `double ohms = 0.0;`), or declare `ResistorNode(double r = 0.0) : ohms(r) {}`.",
                "Beware the **\"most vexing parse\"**: writing `ResistorNode r1();` does *not* call the default constructor — C++ parses it as a **function declaration** returning `ResistorNode`! Always write `ResistorNode r1;` (or `ResistorNode r1{};`)."
              ]
            }
          ]
        },
        {
          "id": "6-2-2-parameterized-constructor",
          "code": "6.2.2",
          "title": "Parameterized Constructor & Member Initializer Lists (Slides 11–13)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "A **parameterized constructor** accepts one or more arguments so an object is born with meaningful values right at declaration (`Rectangle r1(12, 7);`). Slides 11–13 highlight **two ways** to populate data members: **body assignment** (`{ length = L; width = W; }`, or `{ this->length = length; }` when parameter names match) and a **member initializer list** (`: length(L), width(W) {}`), which executes **before** the constructor body begins."
            },
            {
              "type": "table",
              "title": "Member Initializer List vs Body Assignment (Slide 12)",
              "headers": ["Feature", "Member Initializer List `: a(x), b(y) {}`", "Constructor Body Assignment `{ this->a = x; this->b = y; }`"],
              "rows": [
                ["**When it runs**", "**Before** the constructor body starts (true initialization)", "**Inside** the body (default-constructs first, then reassigns)"],
                ["**Who can use it?**", "**Only constructors** (setters cannot have initializer lists!)", "Both constructors and ordinary setter functions"],
                ["**Required for?**", "`const` data members, reference (`&`) members, base classes, composed objects with no default ctor", "Validation logic, `if/else` guards, or dynamic allocation loops"],
                ["**Efficiency**", "Avoids wasted default-construction + overwrite for class members like `std::string`", "Extra assignment step for non-primitive members"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slide 13 — Parameterized Constructor with Member Initializer List",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Rectangle {\nprivate:\n    double length;\n    double width;\npublic:\n    void setLength(double len) { length = len; }\n    void setWidth(double wid) { width = wid; }\n    double getLength() { return length; }\n    double getWidth() { return width; }\n\n    // Member initializer list runs BEFORE the constructor body:\n    Rectangle(double L, double W) : length(L), width(W) {}\n    ~Rectangle() {}\n};\n\nint main() {\n    Rectangle r1(12, 7);\n    cout << \"Length=\" << r1.getLength() << \", Width=\" << r1.getWidth() << endl;\n    return 0;\n}",
              "expectedOutput": "Length=12, Width=7",
              "explanation": [
                "Slide 11's body-assignment version `Rectangle(double L, double W) { length = L; width = W; }` produces the exact same output `Length=12, Width=7` for primitive `double`s.",
                "Watch the **initialization order rule**: members are initialized in the order they are **declared inside the class**, *not* the order written after `:`, so keep both orders identical."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Combining Both — Initializer List vs Body Assignment with this-> (ResistorNode)",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass ResistorNode {\nprivate:\n    const string id;   // MUST use initializer list (const cannot be reassigned!)\n    double ohms;\n    double powerLimit;\npublic:\n    // Initializer list for const id + direct init of ohms & powerLimit\n    ResistorNode(string id, double ohms, double powerLimit)\n        : id(id), ohms(ohms), powerLimit(powerLimit) {}\n\n    // Overloaded body-assignment style (id still needs initializer list!)\n    ResistorNode(string nodeId, double ohms)\n        : id(nodeId) {\n        this->ohms = ohms;       // disambiguates member from parameter\n        this->powerLimit = 0.25; // quarter-watt default\n    }\n\n    void print() const {\n        cout << id << \": \" << ohms << \" ohm (max \" << powerLimit << \" W)\\n\";\n    }\n};\n\nint main() {\n    ResistorNode r1(\"R1\", 1000.0, 0.5);\n    ResistorNode r2(\"R2\", 470.0);\n    r1.print();\n    r2.print();\n    return 0;\n}",
              "expectedOutput": "R1: 1000 ohm (max 0.5 W)\nR2: 470 ohm (max 0.25 W)",
              "explanation": [
                "Because `id` is `const`, writing `this->id = id;` inside the constructor body would be a **compile error** — only the member initializer list `: id(id)` can initialize it.",
                "In the two-argument overload, `this->ohms = ohms;` shows body assignment resolving parameter-name shadowing."
              ]
            }
          ]
        },
        {
          "id": "6-2-3-copy-constructor",
          "code": "6.2.3",
          "title": "Copy Constructor & Shallow vs Deep Copy (Slides 14–16)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "A **copy constructor** initializes a **new** object from an **existing** object of the exact same class. It is invoked when you write **`Rectangle y(x);`** (direct initialization), **`Rectangle y = x;`** (copy-initialization — **NOT** the assignment operator because `y` is being created right here!), when an object is **passed by value** into a function, or when returned by value (when not elided). Always take the source parameter by **`const` reference**: **`ClassName(const ClassName& other)`** — `const` protects the source and allows binding to temporaries, while `&` prevents infinite recursion."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slides 15–16 — Custom User-Defined Copy Constructor (Length Doubled, Width Halved)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Rectangle {\nprivate:\n    double length;\n    double width;\npublic:\n    void setLength(double len) { length = len; }\n    void setWidth(double wid) { width = wid; }\n    double getLength() { return length; }\n    double getWidth() { return width; }\n\n    Rectangle(double L, double W) : length(L), width(W) {}\n\n    // Custom copy constructor: doubles length and halves width\n    // (A standard copy constructor simply copies x.length and x.width unchanged.)\n    Rectangle(const Rectangle& x) {\n        length = 2 * x.length;\n        width = 0.5 * x.width;\n    }\n    ~Rectangle() {}\n};\n\nint main() {\n    Rectangle r1(12, 7), r2(r1);\n    cout << \"r1.length=\" << r1.getLength() << \", r1.width=\" << r1.getWidth()\n         << \", r2.length=\" << r2.getLength() << \", r2.width=\" << r2.getWidth() << endl;\n    return 0;\n}",
              "expectedOutput": "r1.length=12, r1.width=7, r2.length=24, r2.width=3.5",
              "explanation": [
                "`r1(12, 7)` invokes the **parameterized constructor**; `r2(r1)` invokes the **copy constructor** (Slide 15).",
                "Notice `Rectangle(const Rectangle& x)` improves on Slide 14's non-const `Rectangle(Rectangle &x)` declaration because `const` prevents accidentally altering `r1` and allows copying `const` objects.",
                "If you omit the copy constructor on a simple class like `Rectangle`, the compiler auto-generates a **member-by-member copy constructor** that preserves `12` and `7` unchanged."
              ]
            },
            {
              "type": "table",
              "title": "Shallow Copy vs Deep Copy — Critical Exam Hazard for Pointer Members",
              "headers": ["Aspect", "Shallow Copy (Compiler Default)", "Deep Copy (User-Defined Copy Constructor)"],
              "rows": [
                ["**What gets copied?**", "Copies each member value bit-for-bit — for a pointer `int* p`, copies **only the memory address**!", "Allocates a **brand-new heap block** (`new[]`) and copies every pointed-to element into it"],
                ["**Heap ownership**", "**Both objects point to the exact same heap array** (aliased!)", "Each object owns its own **independent** heap array"],
                ["**Mutating copy `b`?**", "**Silently corrupts original `a`!**", "Original `a` remains completely untouched"],
                ["**When destructors run?**", "**DOUBLE-FREE CRASH (Undefined Behavior):** both `~T()` call `delete[]` on the same address!", "Safe — each destructor frees its own separate block once"]
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Why Slide 19 Warns \"Do not copy this object\" — Shallow-Copy Crash!",
              "text": "If a class allocates heap memory with `new[]` inside its constructor and frees it with `delete[]` inside its destructor, you **MUST NOT** rely on the compiler-generated shallow copy constructor! Either disable copying, or write a **deep-copy constructor** (and copy assignment operator `operator=`, covered with operator overloading in Lecture 7 — together called the **Rule of Three**)."
            }
          ]
        },
        {
          "id": "6-2-4-dynamic-constructor-destructor",
          "code": "6.2.4",
          "title": "Dynamic Constructor & Destructor (Slides 17–21)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "A **dynamic constructor** allocates heap storage at runtime using **`new`** (single object) or **`new[]`** (array) inside the constructor body. Because heap memory is **not** released automatically when a function returns, the class's **destructor `~ClassName()` MUST release it** with the matching **`delete`** or **`delete[]`** operator to prevent memory leaks."
            },
            {
              "type": "table",
              "title": "Automatic Local Array vs Dynamic Memory Allocation (Slides 17–18)",
              "headers": ["Property", "Automatic Local Array (`int x[5];`)", "Dynamic Memory Allocation (`int* y = new int[5];`)"],
              "rows": [
                ["**Lifetime**", "Exists only while the enclosing scope is alive", "Exists until explicitly released"],
                ["**Size decided**", "Must be known in advance (compile-time constant)", "Can be decided at **runtime** during execution"],
                ["**Memory region**", "Typically stored on the **stack**", "Dynamically allocated storage (**heap / free store**)"],
                ["**Release method**", "**Automatically released** at the end of scope", "**Manually released** using **`delete[] y;`** (usually in `~ClassName()`)"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slides 19–21 — Dynamic Constructor Example (primeNos)",
              "compilable": true,
              "code": "#include <cstdio>\nusing namespace std;\n\nclass primeNos {\nprivate:\n    int N;   // length of the prime number list\n    int* p;  // pointer to dynamically allocated array (do NOT shallow-copy!)\npublic:\n    primeNos(int n) { // Dynamic constructor (assumes n > 0)\n        printf(\"In dynamic constructor, allocating %d ints\\n\", n);\n        N = n;\n        p = new int[N];              // allocates heap array for N integers\n        for (int i = 0; i < N; i++)\n            p[i] = 0;                // initializes all elements to 0\n    }\n    ~primeNos() {\n        printf(\"In destructor\\n\");\n        delete[] p;                  // MUST match new[] with delete[]!\n    }\n    void print() {\n        for (int i = 0; i < N; i++)\n            printf(\"%3d %3d\\n\", i, p[i]);\n    }\n};\n\nint main() {\n    primeNos a(5);\n    a.print();\n    return 0; // leaving main() automatically runs ~primeNos()\n}",
              "expectedOutput": "In dynamic constructor, allocating 5 ints\n  0   0\n  1   0\n  2   0\n  3   0\n  4   0\nIn destructor",
              "explanation": [
                "`new int[N]` allocates space for `5` integers on the heap; the loop zeros them so `print()` does not display garbage.",
                "Leaving `main()` automatically invokes `~primeNos()`, which runs `delete[] p;` to return all `5` integers to the heap (matching `new[]` with `delete[]` — never plain `delete p;`!).",
                "Remember Slide 19's warning: `primeNos` has no user-defined copy constructor, so writing `primeNos b = a;` would shallow-copy `p` and crash on exit with a double free!"
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Safe Pairing — Dynamic Constructor + Deep-Copy Constructor + Destructor (SignalBuffer)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass SignalBuffer {\nprivate:\n    int size;\n    double* samples;\npublic:\n    // 1. Dynamic constructor: allocates heap array of n samples\n    SignalBuffer(int n, double initVal = 0.0) : size(n) {\n        samples = new double[size];\n        for (int i = 0; i < size; i++) samples[i] = initVal;\n    }\n\n    // 2. Deep-copy constructor: allocates a SEPARATE heap array and copies values\n    SignalBuffer(const SignalBuffer& other) : size(other.size) {\n        samples = new double[size];\n        for (int i = 0; i < size; i++) samples[i] = other.samples[i];\n    }\n\n    // 3. Destructor: releases this object's own heap array safely\n    ~SignalBuffer() {\n        delete[] samples;\n    }\n\n    void setSample(int idx, double val) {\n        if (idx >= 0 && idx < size) samples[idx] = val;\n    }\n\n    void print(const char* label) const {\n        cout << label << \": [\";\n        for (int i = 0; i < size; i++) {\n            cout << samples[i] << (i + 1 < size ? \", \" : \"\");\n        }\n        cout << \"]\\n\";\n    }\n};\n\nint main() {\n    SignalBuffer original(3, 1.5);\n    SignalBuffer copyBuf = original; // calls deep-copy constructor (NOT shallow!)\n\n    copyBuf.setSample(1, 9.9);       // modifies ONLY copyBuf's heap buffer\n\n    original.print(\"original\");\n    copyBuf.print(\"copyBuf \");\n    return 0; // both destructors free distinct buffers cleanly — NO double free!\n}",
              "expectedOutput": "original: [1.5, 1.5, 1.5]\ncopyBuf : [1.5, 9.9, 1.5]",
              "explanation": [
                "Because `SignalBuffer(const SignalBuffer& other)` allocates a brand-new `double[size]` array on the heap, editing `copyBuf[1]` to `9.9` leaves `original[1]` untouched at `1.5`.",
                "When `main()` returns, `~SignalBuffer()` runs in LIFO order (`copyBuf`, then `original`), safely freeing two completely separate heap allocations with zero memory leak and zero double-free crash.",
                "*(Production tip: also overload `operator=` to prevent shallow assignment on `copyBuf = original;` after construction, completing the Rule of Three — covered in Lecture 7.)*"
              ]
            },
            {
              "type": "callout",
              "variant": "note",
              "title": "Match Allocation & Deallocation Forms",
              "text": "Always pair **`new T(...)` → `delete ptr;`** for a single object, and **`new T[N]` → `delete[] ptr;`** for an array. Mixing them (`new[]` with `delete`) causes **undefined behavior** and may leak or corrupt heap metadata."
            }
          ]
        }
      ]
    },
    {
      "id": "l6-6-4",
      "code": "6.4",
      "title": "Arrays of Objects",
      "examLOs": ["LO2"],
      "labLOs": [],
      "whyItMatters": "Engineering programs routinely manage collections of sensors, calibration entries, or student records. **Exam Q2 (LO2, 12.5%)** expects you to distinguish an **array of objects** from an **array within an object**, know why uninitialized object arrays **require a default constructor**, pass object arrays to functions cleanly, and trace constructor/destructor call counts and **LIFO destruction order**.",
      "relatedTopics": [
        {
          "topicId": "l3-3-1",
          "reason": "Applies Lecture 3's array indexing and pointer-decay rules to user-defined class types."
        },
        {
          "topicId": "l5-5-2c",
          "reason": "Extends Lecture 5's multiple-objects LIFO destruction rules to contiguous object arrays."
        },
        {
          "topicId": "l6-6-2",
          "reason": "Uninitialized object arrays depend directly on having an accessible default constructor."
        },
        {
          "topicId": "l7-7-3",
          "reason": "Motivates `std::vector<T>`, which replaces fixed-size C-style object arrays with resizable storage."
        }
      ],
      "subsections": [
        {
          "id": "6-4-arrays-of-objects",
          "code": "6.4",
          "title": "Creating & Using Arrays of Objects (Slides 31–33)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Slide 31 highlights two ways to store a collection of records (such as 60 students): **(1) an array *within* an object** (one `StudentRecords` object holding parallel arrays like `sName[60]`, `sNum[60]`, `sMath[60]`), versus **(2) an array *of* objects** (`Student obj[60];`), where **each element is its own independent `Student` object** encapsulating one student's fields and methods. Option 2 is far more maintainable and object-oriented."
            },
            {
              "type": "table",
              "title": "Array Within an Object vs Array of Objects (Slide 31)",
              "headers": ["Criterion", "Array Within an Object (`StudentRecords`)", "Array of Objects (`Student obj[60];`)"],
              "rows": [
                ["**Structure**", "One object contains parallel arrays of raw fields (`sName[60]`, `sNum[60]`, ...)", "Each element `obj[i]` is a complete, independent `Student` object"],
                ["**Passing one record**", "Awkward — must pass the whole container plus an index `i`", "Trivial — pass `obj[i]` directly to a function"],
                ["**Encapsulation & safety**", "Easy for parallel arrays to fall out of sync when sorting/deleting", "Each object keeps its own fields bundled together and validated"],
                ["**Typical usage**", "Low-level fixed buffers or matrix storage inside a math class", "Modeling collections of real-world entities (students, sensors, samples)"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slides 32–33 — Student Array of Objects with Loop Input & Display",
              "compilable": true,
              "stdin": "2\nAlice Tan\n10421\n80\n90\n85\nBen Lim\n10422\n75\n80\n85\n",
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Student {\nprivate:\n    string sName;\n    int sNum = 0;\n    float sMath = 0, sPhysics = 0, sProgramming = 0, sAvg = 0;\npublic:\n    void setDetails(int i) {\n        cout << \"\\nEnter details of student \" << i << \": \\n\";\n        cout << \"Enter student name: \"; getline(cin >> ws, sName);\n        cout << \"Enter student number: \"; cin >> sNum;\n        cout << \"Enter the marks of Math: \"; cin >> sMath;\n        cout << \"Enter the marks of Physics: \"; cin >> sPhysics;\n        cout << \"Enter the marks of Programming:\"; cin >> sProgramming;\n        sAvg = (sMath + sPhysics + sProgramming) / 3;\n    }\n    void getDetails(int j) const {\n        cout << \"\\nStudent \" << j << \": \\n\";\n        cout << \"Name: \" << sName << \"\\t\\tStudent number: \" << sNum\n             << \"\\tAverage marks: \" << sAvg << endl;\n    }\n};\n\nint main() {\n    int sTotal, counter;\n    cout << \"Enter the total number of students:\";\n    cin >> sTotal;\n    Student obj[60]; // default-constructs all 60 Student objects!\n    for (counter = 0; counter < sTotal; counter++) {\n        obj[counter].setDetails(counter + 1);\n    }\n    cout << \"\\nAll student details:\";\n    for (counter = 0; counter < sTotal; counter++) {\n        obj[counter].getDetails(counter + 1);\n    }\n    return 0;\n}",
              "expectedOutput": "Enter the total number of students:\nEnter details of student 1: \nEnter student name: Enter student number: Enter the marks of Math: Enter the marks of Physics: Enter the marks of Programming:\nEnter details of student 2: \nEnter student name: Enter student number: Enter the marks of Math: Enter the marks of Physics: Enter the marks of Programming:\nAll student details:\nStudent 1: \nName: Alice Tan\t\tStudent number: 10421\tAverage marks: 85\n\nStudent 2: \nName: Ben Lim\t\tStudent number: 10422\tAverage marks: 80",
              "explanation": [
                "`Student` defines no custom constructor, so C++ auto-generates a default constructor allowing `Student obj[60];` to construct all 60 objects with numeric fields initialized to `0`.",
                "`getline(cin >> ws, sName);` discards the leftover newline after `cin >> sTotal;` (and after `cin >> sProgramming;`) so full names with spaces like `Alice Tan` are read cleanly.",
                "Non-interactive `stdin` does not echo typed input back to `stdout`, so the prompt strings appear side-by-side above; also notice Slide 33 assumes `1 <= sTotal <= 60` (always bounds-check in production code!)."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Compile-Error Proof — Object Array Fails Without a Default Constructor!",
              "compilable": false,
              "expectCompileError": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Sensor {\nprivate:\n    int channel;\npublic:\n    // Parameterized constructor ONLY -> no implicit default constructor!\n    Sensor(int ch) : channel(ch) {}\n    int getChannel() const { return channel; }\n};\n\nint main() {\n    Sensor arr[3]; // ERROR: no matching function for call to 'Sensor::Sensor()'\n    cout << arr[0].getChannel() << endl;\n    return 0;\n}",
              "explanation": [
                "Declaring an uninitialized array `Sensor arr[3];` tries to call **`Sensor()` three times** — one for each element `arr[0]`, `arr[1]`, and `arr[2]`.",
                "Because `Sensor(int ch)` suppressed the compiler-generated default constructor, this **fails to compile**! Either add a default constructor `Sensor() : channel(0) {}` or initialize every slot explicitly with a brace list `{ Sensor(1), Sensor(2), Sensor(3) }`."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Brace-List Initialization, Passing Object Arrays to Functions & LIFO Order",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass CalibrationEntry {\nprivate:\n    string tag;\n    double offset;\npublic:\n    CalibrationEntry() : tag(\"UNSET\"), offset(0.0) {\n        cout << \"Default Ctor: \" << tag << \"\\n\";\n    }\n    CalibrationEntry(string t, double o) : tag(t), offset(o) {\n        cout << \"Param Ctor:   \" << tag << \"\\n\";\n    }\n    ~CalibrationEntry() {\n        cout << \"Dtor:         \" << tag << \"\\n\";\n    }\n    void set(string t, double o) { tag = t; offset = o; }\n    void print() const {\n        cout << \"  \" << tag << \" -> offset \" << offset << \" mV\\n\";\n    }\n};\n\n// Passing an array of objects: decays to pointer, so always pass count!\nvoid displayTable(const CalibrationEntry items[], int count) {\n    cout << \"Calibration Table (\" << count << \" entries):\\n\";\n    for (int i = 0; i < count; i++) {\n        items[i].print();\n    }\n}\n\nint main() {\n    // Brace-list invokes parameterized constructor for each element [0], [1], [2]\n    CalibrationEntry entries[3] = {\n        CalibrationEntry(\"CH0\", 0.5),\n        CalibrationEntry(\"CH1\", -1.2),\n        CalibrationEntry(\"CH2\", 2.0)\n    };\n\n    displayTable(entries, 3);\n    return 0; // Destroys in strict LIFO order: CH2, CH1, CH0\n}",
              "expectedOutput": "Param Ctor:   CH0\nParam Ctor:   CH1\nParam Ctor:   CH2\nCalibration Table (3 entries):\n  CH0 -> offset 0.5 mV\n  CH1 -> offset -1.2 mV\n  CH2 -> offset 2 mV\nDtor:         CH2\nDtor:         CH1\nDtor:         CH0",
              "explanation": [
                "Brace-list initialization (`{ CalibrationEntry(...), ... }`) constructs each element in forward order (`CH0`, `CH1`, `CH2`) directly using the **parameterized constructor** — total **3 constructors**.",
                "Just like built-in arrays, passing `entries` to `displayTable(const CalibrationEntry items[], int count)` passes a **pointer to element 0** (no array copy is made!), so no copy constructors fire — and `const` prevents `displayTable` from accidentally mutating entries.",
                "Leaving `main()` calls **3 destructors** in strict reverse (**LIFO**) order: `CH2`, then `CH1`, then `CH0`! *(Note: if you declare an array of pointers `CalibrationEntry* ptrs[3];`, **0** constructors and **0** destructors run until you use `new` / `delete`.)*"
              ]
            },
            {
              "type": "callout",
              "variant": "note",
              "title": "Lecture 6 Recap (Slide 36 — Examinable Topics)",
              "text": "Quick checklist covering every examinable topic in Lecture 6:",
              "bullets": [
                "**Encapsulation** groups data and functions inside a class; **data hiding** locks fields with `private:`; **data abstraction** exposes only the public interface (with validation inside setters).",
                "**Constructors** initialize objects (no return type, not even `void`); **destructors (`~ClassName()`)** perform cleanup.",
                "Know all **4 constructor types**: **Default**, **Parameterized** (initializer list vs body assignment), **Copy** (`const T&`, shallow vs deep copy hazard), and **Dynamic** (`new`/`new[]` paired with `delete`/`delete[]` in `~ClassName()`).",
                "Distinguish an **array within an object** from an **array of objects** (`ClassName arr[N];`), supply a default constructor (or brace list), pass `(const T arr[], int count)` to functions, and trace **LIFO destruction order**."
              ]
            }
          ]
        }
      ]
    }
  ]
}/*JSON_END*/);
