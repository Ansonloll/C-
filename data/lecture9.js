window.CPP_GUIDE.registerLecture(/*JSON_START*/{
  "id": "l9",
  "number": 9,
  "title": "C++ Inheritance",
  "sourceFile": "Lecture9 C++  Inheritance.pdf",
  "slideCount": 43,
  "officialLOs": ["LO2", "LO3", "LO6"],
  "excludedNote": null,
  "overview": "Covers the entire **12.5% Exam Q3 (`LO3: Implement the concept of inheritance in the C++ language`)** — a guaranteed centerpiece on every EEEE2065 past paper: base/derived class terminology and **\"is-a\"** reuse (`Base*` vs invalid `Derived*` pointer compatibility), the **3×3 inheritance visibility matrix** (plus default `private` inheritance and why base `private` members are never directly accessible in derived classes), **constructor & destructor execution order** (base-first construction, LIFO destruction, multiple-inheritance left-to-right order, parameterized base initializer lists, 3-level chaining, and the critical **stack object vs raw pointer vs heap `new` without `delete` leak** comparison), and all **five types of inheritance** (**Single**, **Multiple**, **Hierarchical**, **Multilevel**, and **Hybrid / Diamond** with both scope disambiguation and `virtual` base inheritance).",
  "topics": [
    {
      "id": "l9-9-1",
      "code": "9.1",
      "title": "Introduction to Inheritance",
      "examLOs": ["LO3"],
      "labLOs": [],
      "whyItMatters": "**Guaranteed Exam Q3 / LO3 Foundation (12.5% of the module grade):** Inheritance lets you model **\"is-a\"** relationships, reuse tested code, and build extensible class hierarchies without duplicating logic. Make sure you know the exact base/derived terminology, what is NOT inherited (**constructors and destructors**), the declaration syntax (`class Derived : access Base`), and the classic `Base*` vs `Derived*` **pointer-compatibility trap**.",
      "relatedTopics": [
        {
          "topicId": "l5-5-2a",
          "reason": "Introduces C++ classes, objects, and the `public`/`protected`/`private` access specifiers inherited hierarchies build on."
        },
        {
          "topicId": "l7-7-2",
          "reason": "Shows how derived classes override base-class functions and enable polymorphic dispatch through `Base*` pointers."
        },
        {
          "topicId": "l9-9-2",
          "reason": "Explains exactly how `public`, `protected`, and `private` inheritance modes control member visibility."
        },
        {
          "topicId": "l9-9-4",
          "reason": "Expands single inheritance into all five C++ inheritance structures tested on Exam Q3."
        }
      ],
      "subsections": [
        {
          "id": "9-1-inheritance-definition",
          "code": "9.1",
          "title": "Inheritance Definition & Terminology (Slides 4–5)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**Inheritance** is the C++ OOP mechanism that allows a programmer to **reuse or inherit properties (member variables) and behaviors (member functions) of one class to create another class**. It models an **\"is-a\"** relationship — for example, a `Student` **is a** `Person`, a `Resistor` **is a** `Component`, and an `ElectricCar` **is a** `Vehicle`."
            },
            {
              "type": "table",
              "title": "Core Inheritance Terminology (Slides 4–5)",
              "headers": ["Term", "Synonyms", "Role in Hierarchy", "Example (Slide 5 / Engineering)"],
              "rows": [
                ["**Base class**", "Parent class, Superclass", "The existing class being inherited **from**; holds shared generic traits and behaviors", "`Person` / `Component` / `Vehicle`"],
                ["**Derived class**", "Child class, Subclass", "The new class that inherits **from** the base class and adds specialized traits or overrides behaviors", "`Student`, `Customer`, `Passenger` / `Resistor` / `ElectricCar`"],
                ["**\"is-a\" relationship**", "Generalization / Specialization", "Every derived object automatically counts as a base object — the reverse is **NOT** true", "Every `Student` is a `Person`, but not every `Person` is a `Student`"]
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Slide 4 Golden Fact: What Is NOT Inherited?",
              "text": "The derived class inherits **all** member functions and variables of the base class **EXCEPT constructors and destructors** (and, in full C++ rules, `operator=` assignment operators and `friend` declarations).",
              "bullets": [
                "Constructors and destructors are **NOT inherited** — they are still **invoked automatically** to build and tear down the base subobject inside every derived instance (Section 9.3).",
                "`private` data members of the base class **do still exist inside the derived object's memory** — they are simply hidden from direct access by name in the derived class (Section 9.2)."
              ]
            }
          ]
        },
        {
          "id": "9-1-1-why-inheritance",
          "code": "9.1.1",
          "title": "Why Inheritance? (Slide 6)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Instead of copy-pasting common variables and functions into `Student`, `Customer`, and `Passenger`, you place the shared traits **once** inside a `Person` base class and let each derived class inherit them automatically:"
            },
            {
              "type": "bullets",
              "items": [
                "**Code reusability:** Generic attributes (`name`, `dateOfBirth`, `id`, `height`, `weight`) and functions (`printDetails()`, `setDetails()`, `calculateAge()`) are written and tested once in the base class.",
                "**Extensibility without rewriting from scratch:** Each derived class simply adds what makes it specialized — `Student` adds `grades`, `Customer` adds `boughtItems`, and `Passenger` adds `travelFrom` and `travelTo`.",
                "**Logical hierarchy:** Expresses real-world engineering taxonomies cleanly (e.g. `Component` → `Resistor`, `Capacitor`, `Inductor`).",
                "**Maintainability & robustness (LO2):** Fixing a bug or updating validation in the base class automatically benefits every derived class."
              ]
            }
          ]
        },
        {
          "id": "9-1-2-implementation-and-examples",
          "code": "9.1.2",
          "title": "Inheritance Implementation & Examples (Slides 7–12)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "To derive a new class from an existing base class, follow the derived class name with a **single colon `:`**, an **access specifier (visibility mode)**, and the **base class name** (remember the closing semicolon **`;`** after the class body):"
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slide 7 — Exact Inheritance Declaration Syntax",
              "compilable": false,
              "code": "class derived_class_name : access_specifier base_class_name {\n    // Body of derived class (new members + overridden methods)\n};",
              "explanation": [
                "`access_specifier` is `public`, `protected`, or `private` (covered completely in Section 9.2).",
                "For a `class`, if you **omit** `access_specifier`, C++ defaults to **`private` inheritance** — always write `: public Base` explicitly when modeling an \"is-a\" relationship!"
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slides 8–12 — Person & Student Inheritance Example",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Person {\n    string name;   // private by default\n    int ID;\npublic:\n    void printNameID() { cout << \"Name:\" << name << \", ID:\" << ID << endl; }\n    string getName() { return name; }\n    int getID() { return ID; }\n    void setName(string n) { name = n; }\n    void setID(int id) { ID = id; }\n};\n\nclass Student : public Person {\n    int grade;\npublic:\n    void printGrade() { cout << getName() << \" is student, grade:\" << grade << endl; }\n    void setGrade(int gr) { grade = gr; }\n};\n\nint main() {\n    Person a;\n    a.setName(\"Adam\");\n    a.setID(55);\n    a.printNameID();\n\n    Student b;\n    b.setName(\"Bob\");       // inherited public method from Person\n    b.setID(60);          // inherited public method from Person\n    b.printNameID();      // inherited public method from Person\n    b.setGrade(10);       // Student-specific method\n    b.printGrade();       // calls inherited getName() inside Student\n    return 0;\n}",
              "expectedOutput": "Name:Adam, ID:55\nName:Bob, ID:60\nBob is student, grade:10",
              "explanation": [
                "`Student : public Person` preserves all `public` getters/setters of `Person` as `public` members of `Student`.",
                "Notice `printGrade()` calls **`getName()`**, NOT `name` directly — because `name` is `private` in `Person`, even `Student` cannot touch it directly!"
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Engineering Example — Component & Resistor",
              "compilable": true,
              "code": "#include <cmath>\n#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Component {\n    string refDes;\n    double powerRatingW;\npublic:\n    void setComponent(const string& ref, double watts) {\n        refDes = ref;\n        powerRatingW = watts;\n    }\n    string getRefDes() const { return refDes; }\n    double getPowerRating() const { return powerRatingW; }\n    void printSummary() const {\n        cout << refDes << \" (rated \" << powerRatingW << \" W)\" << endl;\n    }\n};\n\nclass Resistor : public Component {\n    double resistanceOhms;\npublic:\n    void setResistance(double ohms) { resistanceOhms = ohms; }\n    double maxSafeVoltage() const {\n        return sqrt(getPowerRating() * resistanceOhms);\n    }\n    void printResistor() const {\n        cout << getRefDes() << \": \" << resistanceOhms\n             << \" ohms, Vmax = \" << maxSafeVoltage() << \" V\" << endl;\n    }\n};\n\nint main() {\n    Resistor r1;\n    r1.setComponent(\"R1\", 0.25); // inherited from Component\n    r1.setResistance(100.0);     // Resistor-specific\n    r1.printSummary();           // inherited from Component\n    r1.printResistor();\n    return 0;\n}",
              "expectedOutput": "R1 (rated 0.25 W)\nR1: 100 ohms, Vmax = 5 V",
              "explanation": [
                "`Resistor` reuses `refDes`, `powerRatingW`, `setComponent()`, and `printSummary()` without duplicating a single line of `Component`.",
                "Because `maxSafeVoltage()` uses the public getter `getPowerRating()`, `Component` keeps full encapsulation over its `private` data."
              ]
            }
          ]
        },
        {
          "id": "9-1-pointer-compatibility-watchout",
          "code": "Watch-Out",
          "title": "CRITICAL Exam Watch-Out: `Base*` vs. `Derived*` Pointer Compatibility",
          "collapsible": false,
          "blocks": [
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Exam Trap: Upcasting Is VALID — Implicit Downcasting Is a COMPILE ERROR!",
              "text": "One of the most common Exam Q3 true/false or \"does this compile?\" questions tests pointer direction in an inheritance hierarchy (`class Derived : public Base`):",
              "bullets": [
                "`Base* p = new Derived;` → **VALID (implicit upcast).** Every `Derived` object **is-a** `Base` object, so a base pointer can safely point to it. Always give `Base` a **`virtual ~Base()`** destructor before calling `delete p;` so `~Derived()` runs too!",
                "`Derived* q = new Base;` → **COMPILE ERROR (invalid implicit downcast).** A plain `Base` object does **NOT** contain the extra members of `Derived`, so treating it as a `Derived*` is unsafe and rejected by the compiler.",
                "**Object note:** With `Base* p = new Derived;`, calling a **non-virtual** method calls `Base`'s version; calling a **`virtual`** method dispatches dynamically to `Derived`'s override (see Topic 7.2)."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Valid Upcast — Base* p = new Derived; (With virtual ~Base())",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Vehicle {\npublic:\n    virtual ~Vehicle() { cout << \"~Vehicle\\n\"; }\n    void identify() const { cout << \"Vehicle interface\\n\"; }\n};\n\nclass ElectricCar : public Vehicle {\n    int batteryKWh = 75;\npublic:\n    ~ElectricCar() override { cout << \"~ElectricCar\\n\"; }\n    int getBattery() const { return batteryKWh; }\n};\n\nint main() {\n    Vehicle* p = new ElectricCar; // VALID: ElectricCar IS-A Vehicle\n    p->identify();\n    delete p; // Because ~Vehicle() is virtual, ~ElectricCar() runs first!\n    return 0;\n}",
              "expectedOutput": "Vehicle interface\n~ElectricCar\n~Vehicle",
              "explanation": [
                "`Vehicle* p = new ElectricCar;` compiles cleanly because every `ElectricCar` contains a complete `Vehicle` subobject.",
                "Because `~Vehicle()` is marked `virtual`, `delete p;` runs **`~ElectricCar()` first, then `~Vehicle()`** — preventing partial cleanup of derived resources! (Note: `p->getBattery()` would NOT compile because `p`'s static type is `Vehicle*`.)"
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Compile Error Proof — Derived* q = new Base;",
              "expectCompileError": true,
              "errorMessage": "error: invalid conversion from 'Vehicle*' to 'ElectricCar*' [-fpermissive]",
              "code": "class Vehicle {\npublic:\n    int wheels = 4;\n};\n\nclass ElectricCar : public Vehicle {\npublic:\n    int batteryKWh = 75;\n};\n\nint main() {\n    ElectricCar* q = new Vehicle; // COMPILE ERROR: Vehicle is NOT an ElectricCar!\n    return 0;\n}",
              "explanation": [
                "A `Vehicle` allocated with `new Vehicle` has **no `batteryKWh` member** in memory. Allowing `ElectricCar* q` to point to it would read garbage memory if `q->batteryKWh` were accessed, so C++ forbids this conversion at compile time."
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "l9-9-2",
      "code": "9.2",
      "title": "Visibility Modes & Member Access",
      "examLOs": ["LO3"],
      "labLOs": [],
      "whyItMatters": "**Heavy Exam Q3 / LO3 Topic:** Almost every past paper tests the **3×3 inheritance visibility matrix** — asking which base members remain accessible inside a derived class, inside a grandchild class, and inside `main()`. Master the **Golden Rule**, remember that **`private` base members are NEVER directly accessible in a derived class**, and remember that omitting the specifier on a `class` defaults to **`private` inheritance**!",
      "relatedTopics": [
        {
          "topicId": "l5-5-2a",
          "reason": "Reviews single-class `public`, `protected`, and `private` access rules from Lecture 5."
        },
        {
          "topicId": "l6-6-1",
          "reason": "Connects `private` data hiding with getters/setters that derived classes must call to read base state."
        },
        {
          "topicId": "l9-9-1",
          "reason": "Introduces the `: access_specifier Base` syntax controlled by these rules."
        },
        {
          "topicId": "l9-9-3",
          "reason": "Shows how derived constructors initialize inaccessible `private` base members via `: Base(args)`."
        }
      ],
      "subsections": [
        {
          "id": "9-2-1-visibility-modes",
          "code": "9.2.1",
          "title": "Visibility Modes in Derived Classes (Slides 13–15)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "First recall from **Lecture 5** (Slides 13–14) how a single class's three access specifiers behave before inheritance mode narrowing is applied:"
            },
            {
              "type": "table",
              "title": "Single-Class Access Specifiers Recap (Slides 13–14)",
              "headers": ["Specifier", "Within the Base Class", "In a Derived Class", "Outside the Class (e.g. `main()`)"],
              "rows": [
                ["`private`", "✓ Accessible", "✗ **Not accessible**", "✗ Not accessible"],
                ["`protected`", "✓ Accessible", "✓ Accessible", "✗ Not accessible"],
                ["`public`", "✓ Accessible", "✓ Accessible", "✓ Accessible"]
              ]
            },
            {
              "type": "diagram",
              "diagramId": "inheritance-visibility",
              "title": "3×3 Inheritance Visibility Matrix (Slide 15)",
              "caption": "Every inherited member takes the MORE restrictive of its access in Base and the inheritance visibility mode — except Base's private members, which are ALWAYS Not Directly Accessible inside Derived regardless of inheritance mode."
            },
            {
              "type": "table",
              "title": "Complete 3×3 Visibility Matrix: Resulting Access in Derived Class (Slide 15)",
              "headers": ["Member Access in `Base`", "`: public Base`", "`: protected Base`", "`: private Base` (default for `class`)"],
              "rows": [
                ["**`public`**", "`public` (unchanged — visible in Derived, subclasses & `main()`)", "`protected` (visible in Derived & subclasses; **hidden from `main()`**)", "`private` (visible inside Derived **only**; hidden from subclasses & `main()`)"],
                ["**`protected`**", "`protected` (unchanged — visible in Derived & subclasses)", "`protected` (unchanged — visible in Derived & subclasses)", "`private` (visible inside Derived **only**; hidden from subclasses & `main()`)"],
                ["**`private`**", "**Inaccessible directly** (use Base's `public`/`protected` methods)", "**Inaccessible directly** (use Base's `public`/`protected` methods)", "**Inaccessible directly** (use Base's `public`/`protected` methods)"]
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "The Golden Rule & Two Most-Missed Exam Traps",
              "text": "**Golden Rule (Slide 15):** Inherited members take the **more restrictive** of `(original access in Base, inheritance visibility mode)`, where `public` < `protected` < `private` in strictness — **EXCEPT** that `private` members of `Base` are **never directly accessible** inside `Derived`.",
              "bullets": [
                "**Trap 1 — Omitted specifier defaults to `private`:** Writing `class Derived : Base` (no keyword) means **`class Derived : private Base`**! (By contrast, `struct Derived : Base` defaults to `public` inheritance.) In exams, watch closely for a missing keyword after `:`!",
                "**Trap 2 — `private` base members still exist in memory:** Derived cannot read `basePrivateVar` directly by name, **even with `: public Base`**. It can only interact with them indirectly via `Base`'s `public`/`protected` constructors, getters, and setters.",
                "**Trap 3 — Slide 18/19 wording precision:** Under `: private Base`, `Base`'s `public` and `protected` members become **`private` inside `Derived`** — meaning `Derived`'s **own** member functions CAN still use them (like `printC()` on Slide 20!), while code **outside** `Derived` (`main()`) AND any **further subclass** of `Derived` cannot access them directly."
              ]
            }
          ]
        },
        {
          "id": "9-2-2-visibility-examples",
          "code": "9.2.2",
          "title": "Visibility Modes Examples & Accessibility Traces (Slides 16–20)",
          "collapsible": false,
          "blocks": [
            {
              "type": "code",
              "language": "C++",
              "title": "Slides 16–20 — public, protected, and private Inheritance Compared",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Base {\nprivate:\n    int z = 3;\nprotected:\n    int y = 2;\npublic:\n    int x = 1;\n    void printBase() {\n        cout << \"=================\\nx in Base: \" << x;\n        cout << \"\\ny in Base: \" << y;\n        cout << \"\\nz in Base: \" << z << endl;\n    }\n};\n\nclass DerivedA : public Base {\npublic:\n    void printA() {\n        cout << \"=================\\nx in DerivedA: \" << x;\n        cout << \"\\ny in DerivedA: \" << y << endl;\n        // z is NOT directly accessible here!\n    }\n};\n\nclass DerivedB : protected Base {\npublic:\n    void printB() {\n        cout << \"=================\\nx in DerivedB: \" << x;\n        cout << \"\\ny in DerivedB: \" << y << endl;\n    }\n};\n\nclass DerivedC : private Base {\npublic:\n    void printC() {\n        cout << \"=================\\nx in DerivedC: \" << x;\n        cout << \"\\ny in DerivedC: \" << y << endl;\n    }\n};\n\nint main() {\n    DerivedA objA;\n    objA.printBase(); // OK: public in Base + public inheritance -> public\n    cout << \"DerivedA is public. x in objA: \" << objA.x << endl;\n    objA.printA();\n\n    DerivedB objB;\n    // objB.printBase(); // COMPILE ERROR: became protected\n    // cout << objB.x;   // COMPILE ERROR: became protected\n    objB.printB();       // OK: DerivedB's own public wrapper\n\n    DerivedC objC;\n    // objC.printBase(); // COMPILE ERROR: became private\n    // cout << objC.x;   // COMPILE ERROR: became private\n    objC.printC();       // OK: DerivedC's own public wrapper\n    return 0;\n}",
              "expectedOutput": "=================\nx in Base: 1\ny in Base: 2\nz in Base: 3\nDerivedA is public. x in objA: 1\n=================\nx in DerivedA: 1\ny in DerivedA: 2\n=================\nx in DerivedB: 1\ny in DerivedB: 2\n=================\nx in DerivedC: 1\ny in DerivedC: 2",
              "explanation": [
                "`DerivedA` (`: public Base`): `x` and `printBase()` stay `public`, so `main()` can call `objA.printBase()` and read `objA.x`. `y` stays `protected`, and `z` stays inaccessible.",
                "`DerivedB` (`: protected Base`): `x` and `printBase()` are **downgraded to `protected`** — usable inside `DerivedB` (and any child of `DerivedB`), NOT in `main()`.",
                "`DerivedC` (`: private Base`): `x`, `y`, and `printBase()` are **downgraded to `private`** — still usable inside `DerivedC`'s own `printC()`, NOT in `main()`, and NOT in any child of `DerivedC`!"
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Engineering Example — Multi-Base Accessibility Trace (PowerBus + SignalBus -> ControlUnit)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass PowerBus {\nprivate:\n    int fuseCode = 901;       // private in PowerBus\nprotected:\n    double maxAmps = 5.0;     // protected in PowerBus\npublic:\n    double railVolts = 12.0;  // public in PowerBus\n    int getFuseCode() const { return fuseCode; }\n};\n\nclass SignalBus {\nprivate:\n    int secretKey = 77;       // private in SignalBus\nprotected:\n    int baudRate = 9600;      // protected in SignalBus\npublic:\n    int channel = 3;          // public in SignalBus\n};\n\n// public PowerBus, protected SignalBus (two different modes!)\nclass ControlUnit : public PowerBus, protected SignalBus {\npublic:\n    void report() const {\n        cout << \"V=\" << railVolts\n             << \", Imax=\" << maxAmps\n             << \", fuse=\" << getFuseCode()\n             << \", ch=\" << channel\n             << \", baud=\" << baudRate << endl;\n        // fuseCode and secretKey are NOT directly accessible here!\n    }\n};\n\nclass FieldController : ControlUnit { // OMITTED mode -> defaults to PRIVATE inheritance!\npublic:\n    void dump() const {\n        cout << \"Field V=\" << railVolts\n             << \", Imax=\" << maxAmps\n             << \", ch=\" << channel\n             << \", baud=\" << baudRate << endl;\n    }\n};\n\nint main() {\n    ControlUnit cu;\n    cout << \"main() reads cu.railVolts: \" << cu.railVolts << endl;\n    // cu.channel -> COMPILE ERROR (protected via SignalBus)\n    cu.report();\n\n    FieldController fc;\n    // fc.railVolts -> COMPILE ERROR (default private inheritance!)\n    // fc.report()  -> COMPILE ERROR (default private inheritance!)\n    fc.dump();\n    return 0;\n}",
              "expectedOutput": "main() reads cu.railVolts: 12\nV=12, Imax=5, fuse=901, ch=3, baud=9600\nField V=12, Imax=5, ch=3, baud=9600",
              "explanation": [
                "Each base class in a multiple-inheritance list has its **own** visibility mode (`public PowerBus` vs `protected SignalBus`).",
                "`FieldController : ControlUnit` omits the specifier, so it uses **`private` inheritance**: inside `FieldController` itself, `railVolts`, `maxAmps`, `channel`, and `baudRate` are still reachable, yet in `main()` **nothing** inherited from `ControlUnit` is public — and any child of `FieldController` would be completely blocked from them!"
              ]
            },
            {
              "type": "table",
              "title": "Member-by-Member Accessibility Trace for ControlUnit & FieldController",
              "headers": ["Member", "In Base", "In `ControlUnit` (`public PowerBus, protected SignalBus`)", "In `main()` via `cu`", "In `FieldController` (`private` default)", "In subclass of `FieldController`"],
              "rows": [
                ["`PowerBus::railVolts`", "`public`", "`public` ✓", "✓ Accessible", "`private` ✓ (inside `FieldController` member functions)", "✗ Blocked"],
                ["`PowerBus::maxAmps`", "`protected`", "`protected` ✓", "✗ Blocked", "`private` ✓ (inside `FieldController` member functions)", "✗ Blocked"],
                ["`PowerBus::fuseCode`", "`private`", "✗ **Blocked** (use `getFuseCode()`)", "✗ Blocked", "✗ Blocked", "✗ Blocked"],
                ["`SignalBus::channel`", "`public`", "`protected` ✓", "✗ Blocked", "`private` ✓ (inside `FieldController` member functions)", "✗ Blocked"],
                ["`SignalBus::baudRate`", "`protected`", "`protected` ✓", "✗ Blocked", "`private` ✓ (inside `FieldController` member functions)", "✗ Blocked"],
                ["`SignalBus::secretKey`", "`private`", "✗ **Blocked**", "✗ Blocked", "✗ Blocked", "✗ Blocked"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Compile Error Proof — Derived Cannot Directly Read Base's Default-private Fields",
              "expectCompileError": true,
              "errorMessage": "error: 'int NodeFrame::x' is private within this context\nerror: 'int NodeFrame::y' is private within this context",
              "code": "#include <iostream>\nusing namespace std;\n\nclass NodeFrame {\n    int x, y; // NO specifier -> PRIVATE by default inside a class!\npublic:\n    NodeFrame(int a, int b) : x(a), y(b) {}\n};\n\nclass OffsetFrame : public NodeFrame {\npublic:\n    OffsetFrame() : NodeFrame(0, 0) {} // OK: invokes Base's public constructor\n    void print() {\n        cout << x << \", \" << y << endl; // COMPILE ERROR: x and y are private in NodeFrame!\n    }\n};\n\nint main() {\n    OffsetFrame f;\n    f.print();\n    return 0;\n}",
              "explanation": [
                "Even though `OffsetFrame` inherits **`: public NodeFrame`** and successfully calls **`NodeFrame(0, 0)`**, it **still cannot read `x` or `y` directly** because members declared before any access specifier inside a `class` are `private`!",
                "To fix this in an exam, either change `x, y` to **`protected:`** in `NodeFrame`, or keep them `private:` and call **`public`/`protected` getters** (`getX()`, `getY()`) inside `OffsetFrame::print()`."
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "l9-9-3",
      "code": "9.3",
      "title": "Constructors & Destructors in Inheritance",
      "examLOs": ["LO3"],
      "labLOs": [],
      "whyItMatters": "**Top-Scoring Exam Q3 / LO3 Skill (appears on nearly EVERY past paper!):** Tracing exact **constructor & destructor stdout line by line** — including **multiple stack objects (LIFO)**, **multiple inheritance (left-to-right base order)**, **parameterized base initializer lists**, **3-level chaining**, and **stack object** vs **raw pointer** `Base* p;` vs **heap `new` without `delete`** — accounts for huge marks on Exam Q3!",
      "relatedTopics": [
        {
          "topicId": "l4-4-2",
          "reason": "Covers stack vs heap allocation and why `new` without `delete` causes a memory leak."
        },
        {
          "topicId": "l5-5-2b",
          "reason": "Introduces constructor and destructor syntax inside a single class."
        },
        {
          "topicId": "l5-5-2c",
          "reason": "Covers object pointers and `->` member access."
        },
        {
          "topicId": "l6-6-2",
          "reason": "Reviews default, parameterized, and copy constructors plus destructor cleanup rules."
        },
        {
          "topicId": "l9-9-4",
          "reason": "Applies these exact ordering rules to Single, Multiple, Hierarchical, Multilevel, and Hybrid diamond hierarchies."
        }
      ],
      "subsections": [
        {
          "id": "9-3-1-execution-order",
          "code": "9.3.1",
          "title": "Execution Order: Base-First Construction & LIFO Destruction (Slides 21–23)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Although **constructors and destructors are NOT inherited** (Slide 21), C++ automatically calls them to build and tear down every subobject in strict **foundation-first, teardown-last (LIFO)** order:"
            },
            {
              "type": "bullets",
              "items": [
                "**Construction order:** **Base class constructor(s) FIRST → Derived class constructor LAST.** A `Derived` object **is** a `Base` object plus extra fields, so its `Base` foundation must exist before `Derived`'s constructor body runs.",
                "**Destruction order (exact reverse — LIFO):** **Derived class destructor FIRST → Base class destructor LAST** when the object leaves scope (or is deleted).",
                "**Multiple stack objects:** Objects constructed later are destroyed **earlier** (Last In, First Out!). Creating `ModuleB x;` then `ModuleC y;` destroys **`y` completely before `x`**.",
                "**Multiple inheritance:** `class HybridUnit : public UnitA, public UnitB` constructs bases in **exact left-to-right declaration order** (`UnitA` → `UnitB` → `HybridUnit`) and destroys in reverse (`~HybridUnit` → `~UnitB` → `~UnitA`) — even if you write the initializer list in a different order!"
              ]
            },
            {
              "type": "diagram",
              "diagramId": "ctor-dtor-order",
              "title": "Constructor & Destructor Execution Order: Stack vs Raw Pointer vs Heap Leak",
              "caption": "Three exam-favorite scenarios for `class Derived : public Base`: (1) stack object runs `Base` -> `Derived` -> `~Derived` -> `~Base` automatically; (2) raw pointer `Base* p;` creates NO object at all; (3) heap `new Derived` without `delete` skips BOTH destructors and leaks memory."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slides 22–23 — Basic Base/Derived Constructor & Destructor Trace",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Base {\npublic:\n    Base() { cout << \"Base class constructor.\\n\"; }\n    ~Base() { cout << \"Base class destructor.\\n\"; }\n};\n\nclass Derived : public Base {\npublic:\n    Derived() { cout << \"Derived class constructor.\\n\"; }\n    ~Derived() { cout << \"Derived class destructor.\\n\"; }\n};\n\nint main() {\n    Derived obj;\n    return 0;\n}",
              "expectedOutput": "Base class constructor.\nDerived class constructor.\nDerived class destructor.\nBase class destructor.",
              "explanation": [
                "Even though `Derived()` writes no explicit call to `Base()`, C++ implicitly calls `Base()` before entering `Derived()`'s body, and implicitly calls `~Base()` right after `~Derived()` finishes."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Exam Trace — Multiple Stack Objects & LIFO Destruction (ModuleB x; ModuleC y;)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass ModuleA {\npublic:\n    ModuleA() { cout << \"A()\\n\"; }\n    ~ModuleA() { cout << \"~A()\\n\"; }\n};\n\nclass ModuleB : public ModuleA {\npublic:\n    ModuleB() { cout << \"B()\\n\"; }\n    ~ModuleB() { cout << \"~B()\\n\"; }\n};\n\nclass ModuleC : public ModuleA {\npublic:\n    ModuleC() { cout << \"C()\\n\"; }\n    ~ModuleC() { cout << \"~C()\\n\"; }\n};\n\nint main() {\n    ModuleB x; // builds A(), then B()\n    ModuleC y; // builds A(), then C()\n    return 0;  // destroys y (~C(), ~A()), THEN x (~B(), ~A())!\n}",
              "expectedOutput": "A()\nB()\nA()\nC()\n~C()\n~A()\n~B()\n~A()",
              "explanation": [
                "Many students mistakenly guess `~B(), ~A(), ~C(), ~A()` — **WRONG!** Stack objects obey **LIFO (Last In, First Out)**: `y` was constructed second, so `y` is destroyed **first** (`~C()`, `~A()`), followed by `x` (`~B()`, `~A()`)."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Exam Trace — Multiple Inheritance Left-to-Right Base Order",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass UnitA {\npublic:\n    UnitA() { cout << \"UnitA()\\n\"; }\n    ~UnitA() { cout << \"~UnitA()\\n\"; }\n};\n\nclass UnitB {\npublic:\n    UnitB() { cout << \"UnitB()\\n\"; }\n    ~UnitB() { cout << \"~UnitB()\\n\"; }\n};\n\n// Declaration order is UnitA FIRST, UnitB SECOND:\nclass HybridUnit : public UnitA, public UnitB {\npublic:\n    // Even though UnitB() is written first below, C++ ignores that order!\n    HybridUnit() : UnitB(), UnitA() { cout << \"HybridUnit()\\n\"; }\n    ~HybridUnit() { cout << \"~HybridUnit()\\n\"; }\n};\n\nint main() {\n    HybridUnit h;\n    return 0;\n}",
              "expectedOutput": "UnitA()\nUnitB()\nHybridUnit()\n~HybridUnit()\n~UnitB()\n~UnitA()",
              "explanation": [
                "Base constructors ALWAYS execute in **class header declaration order** (`public UnitA, public UnitB`), **NOT** the order written in the member initializer list!",
                "Destructors unwind in exact reverse: `~HybridUnit()` → `~UnitB()` → `~UnitA()`."
              ]
            }
          ]
        },
        {
          "id": "9-3-2-parameterized-base-ctors",
          "code": "9.3.2",
          "title": "Parameterized Base Constructors & 3-Level Chaining (Slides 24–30)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "When a base class has a **parameterized constructor** (or multiple overloaded constructors), the derived class constructor forwards arguments to it using a **member initializer list** right after the constructor parameter list: `Derived(args) : Base(baseArgs) { ... }`. Remember Slide 30: constructors are not inherited, so you **must explicitly invoke** the parameterized base constructor if you do not want the default constructor called!"
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slides 25–30 — Circle & Cylinder Parameterized Base Constructor",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Circle {\nprivate:\n    float radius;\npublic:\n    Circle() {\n        cout << \"Default Circle constructor\\n\";\n        radius = 0.0f;\n    }\n    Circle(float r) {\n        cout << \"Parametrized Circle constructor\\n\";\n        radius = r;\n    }\n    float getArea() const {\n        return 3.141593f * radius * radius;\n    }\n};\n\nclass Cylinder : public Circle {\nprivate:\n    float height;\npublic:\n    Cylinder() {\n        cout << \"Default Cylinder constructor\\n\";\n        height = 0.0f;\n    }\n    Cylinder(float r, float h) : Circle(r) {\n        cout << \"Parametrized Cylinder constructor\\n\";\n        height = h;\n    }\n    float getVolume() const {\n        return height * getArea();\n    }\n};\n\nint main() {\n    Cylinder obj(10, 100);\n    cout << \"Circle area: \" << obj.getArea() << endl;\n    cout << \"Cylinder volume: \" << obj.getVolume() << endl;\n    return 0;\n}",
              "expectedOutput": "Parametrized Circle constructor\nParametrized Cylinder constructor\nCircle area: 314.159\nCylinder volume: 31415.9",
              "explanation": [
                "`Cylinder(10, 100)` forwards `10` to **`Circle(r)`** via `: Circle(r)` **before** executing the body of `Cylinder`.",
                "Because `radius` is `private` in `Circle`, `Cylinder::getVolume()` computes `height * getArea()` using the inherited `public` method — and note `Cylinder(10, 100)` never invokes `Circle()` default ctor."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "3-Level Multilevel Constructor Chaining (SignalStage -> AmplifierStage -> FilteredStage)",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass SignalStage {\nprivate:\n    int stageId;\n    string label;\npublic:\n    SignalStage(int id, string name) : stageId(id), label(name) {\n        cout << \"SignalStage(\" << stageId << \", \" << label << \")\\n\";\n    }\n    ~SignalStage() { cout << \"~SignalStage()\\n\"; }\n    void info() const { cout << \"Stage \" << stageId << \": \" << label << endl; }\n};\n\nclass AmplifierStage : public SignalStage {\npublic:\n    AmplifierStage(int id) : SignalStage(id, \"PreAmp\") {\n        cout << \"AmplifierStage(\" << id << \")\\n\";\n    }\n    ~AmplifierStage() { cout << \"~AmplifierStage()\\n\"; }\n};\n\nclass FilteredStage : public AmplifierStage {\npublic:\n    FilteredStage() : AmplifierStage(14) {\n        cout << \"FilteredStage()\\n\";\n    }\n    ~FilteredStage() { cout << \"~FilteredStage()\\n\"; }\n};\n\nint main() {\n    FilteredStage fs;\n    fs.info();\n    return 0;\n}",
              "expectedOutput": "SignalStage(14, PreAmp)\nAmplifierStage(14)\nFilteredStage()\nStage 14: PreAmp\n~FilteredStage()\n~AmplifierStage()\n~SignalStage()",
              "explanation": [
                "Each level passes arguments **one step upward** (`FilteredStage()` → `: AmplifierStage(14)` → `: SignalStage(14, \"PreAmp\")`), and C++ executes bodies **top-down** (`SignalStage` → `AmplifierStage` → `FilteredStage`) and destructors **bottom-up**."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Compile Error Proof — Missing : Base(args) When Base Has No Default Constructor",
              "expectCompileError": true,
              "errorMessage": "error: no matching function for call to 'PowerSource::PowerSource()'",
              "code": "class PowerSource {\n    int volts;\npublic:\n    PowerSource(int v) : volts(v) {} // ONLY parameterized ctor (no default ctor generated!)\n};\n\nclass BatteryPack : public PowerSource {\n    int mAh;\npublic:\n    BatteryPack(int c) { mAh = c; } // COMPILE ERROR: tries to call missing PowerSource()!\n};\n\nint main() {\n    BatteryPack b(5000);\n    return 0;\n}",
              "explanation": [
                "Once a base class declares **any** parameterized constructor, C++ stops auto-generating a default `Base()` constructor.",
                "If `Derived` omits `: Base(args)` in its member initializer list, the compiler tries to call the non-existent `Base()` and fails! **Fix:** `BatteryPack(int v, int c) : PowerSource(v), mAh(c) {}`."
              ]
            }
          ]
        },
        {
          "id": "9-3-stack-vs-pointer-vs-heap",
          "code": "Watch-Out",
          "title": "CRITICAL Exam Watch-Out: Stack Object vs. Raw Pointer vs. Heap new Without delete",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Exam Q3 frequently gives a snippet containing a mix of stack objects, uninitialized raw pointers, and `new` expressions **without `delete`**, and asks you to predict the exact console output. **Do NOT assume every line mentioning a class name runs a constructor or destructor!**"
            },
            {
              "type": "table",
              "title": "Lifetime & Console Output Comparison (class Derived : public Base)",
              "headers": ["Statement inside `main()`", "Constructor(s) Called", "Destructor(s) Called at End of `main()`", "Memory Safety"],
              "rows": [
                ["`Base a;`", "`Base()`", "`~Base()`", "Safe (stack auto-freed)"],
                ["`Base* p;`", "**NONE! (0 output)**", "**NONE! (0 output)**", "Raw pointer variable only — NO object exists!"],
                ["`Derived a;`", "`Base()`, `Derived()`", "`~Derived()`, `~Base()`", "Safe (stack auto-freed, LIFO)"],
                ["`Derived* p = new Derived;` (no `delete`)", "`Base()`, `Derived()`", "**NONE! NEVER called!**", "**MEMORY LEAK!** Heap object is orphaned"],
                ["`Derived* p = new Derived; delete p;`", "`Base()`, `Derived()`", "`~Derived()`, `~Base()`", "Safe (manual heap cleanup)"],
                ["`Base* p = new Derived; delete p;`", "`Base()`, `Derived()`", "`~Derived()`, `~Base()` **ONLY if `virtual ~Base()`**!", "Safe with `virtual ~Base()`; **UB / leak if non-virtual!**"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Live Proof — Stack vs Raw Pointer vs Heap Leak vs Proper delete",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Base {\npublic:\n    Base() { cout << \"Base()\\n\"; }\n    virtual ~Base() { cout << \"~Base()\\n\"; }\n};\n\nclass Derived : public Base {\npublic:\n    Derived() { cout << \"Derived()\\n\"; }\n    ~Derived() override { cout << \"~Derived()\\n\"; }\n};\n\nint main() {\n    cout << \"--- 1. Base a; ---\\n\";\n    {\n        Base a;\n    }\n    cout << \"--- 2. Base* p; ---\\n\";\n    {\n        Base* p;\n        (void)p; // silence unused warning: still NO ctor/dtor!\n    }\n    cout << \"--- 3. Derived* leak = new Derived; (no delete) ---\\n\";\n    {\n        Derived* leak = new Derived;\n        (void)leak;\n        // Missing: delete leak; -> destructors SKIPPED!\n    }\n    cout << \"--- 4. Derived* clean = new Derived; delete clean; ---\\n\";\n    {\n        Derived* clean = new Derived;\n        delete clean;\n    }\n    cout << \"--- End ---\\n\";\n    return 0;\n}",
              "expectedOutput": "--- 1. Base a; ---\nBase()\n~Base()\n--- 2. Base* p; ---\n--- 3. Derived* leak = new Derived; (no delete) ---\nBase()\nDerived()\n--- 4. Derived* clean = new Derived; delete clean; ---\nBase()\nDerived()\n~Derived()\n~Base()\n--- End ---",
              "explanation": [
                "Look at block 2 (`Base* p;`): **literally ZERO lines printed** — declaring a pointer reserves only a pointer slot, not a `Base` object.",
                "Look at block 3 (`new Derived` without `delete`): `Base()` and `Derived()` run when `new` executes, but when `leak` leaves scope at `}`, **neither `~Derived()` nor `~Base()` runs** — that heap block is **leaked** until the OS reclaims process memory at exit!",
                "Look at block 4: calling `delete clean;` immediately triggers `~Derived()` then `~Base()` — and because `~Base()` is marked `virtual`, even `Base* b = new Derived; delete b;` cleans up both layers safely."
              ]
            },
            {
              "type": "callout",
              "variant": "tip",
              "title": "Quick Exam-Tracing Habit",
              "text": "When tracing `main()`, keep a **stack box** (write objects top-to-bottom as created; pop bottom-to-top when `}` arrives) and a separate **heap box** (objects created by `new` leave **only** when you see an explicit `delete`). Never pop a heap object on `}`!"
            }
          ]
        }
      ]
    },
    {
      "id": "l9-9-4",
      "code": "9.4",
      "title": "The Five Types of Inheritance",
      "examLOs": ["LO3"],
      "labLOs": [],
      "whyItMatters": "**High-Mark Exam Q3 / LO3 Question:** Past papers award **up to 10 marks** just for **naming and sketching clean flow diagrams of all 5 inheritance types**, plus implementing them in C++ and tracing their constructors/ambiguities (especially **Multiple** and **Hybrid Diamond**!). Memorize the diagram, pattern, syntax skeleton, and one crisp engineering analogy for each of the five types.",
      "relatedTopics": [
        {
          "topicId": "l9-9-1",
          "reason": "Defines base/derived class terminology and `: access Base` syntax used across all 5 types."
        },
        {
          "topicId": "l9-9-2",
          "reason": "Controls member visibility through each link of multilevel, multiple, and hybrid hierarchies."
        },
        {
          "topicId": "l9-9-3",
          "reason": "Explains constructor/destructor order across sibling objects, multiple bases, and multilevel chains."
        },
        {
          "topicId": "l7-7-2",
          "reason": "Connects multilevel/hierarchical inheritance with method overriding and run-time polymorphism."
        }
      ],
      "subsections": [
        {
          "id": "9-4-overview-and-diagram",
          "code": "9.4",
          "title": "Overview & Master Comparison of All Five Inheritance Types (Slide 31)",
          "collapsible": false,
          "blocks": [
            {
              "type": "diagram",
              "diagramId": "inheritance-5-types",
              "title": "The 5 Types of Inheritance in C++ (Slide 31)",
              "caption": "Arrow Key: Base -> Derived means Derived inherits from Base. Memorize all 5 patterns — Exam Q3 frequently asks you to name, draw, and explain every one of them."
            },
            {
              "type": "table",
              "title": "Master Comparison Table — Five Types of C++ Inheritance",
              "headers": ["Type", "Relationship Pattern", "C++ Syntax Skeleton", "Engineering Analogy", "Key Exam Watch-Out"],
              "rows": [
                ["**1. Single**", "1 Base → 1 Derived (`A → B`)", "`class B : public A {};`", "`Vehicle` → `ElectricCar`", "Simplest form; watch visibility mode (default `private`!)"],
                ["**2. Multiple**", "2+ Bases → 1 Derived (`A, B → C`)", "`class C : public A, public B {};`", "`PowerSource` + `CommLink` → `TelemetryNode`", "Ctors run **left-to-right** (`A`, `B`, `C`); resolve name clashes via `A::f()`"],
                ["**3. Hierarchical**", "1 Base → 2+ sibling Derived (`A → B`, `A → C`)", "`class B : public A {}; class C : public A {};`", "`SensorModule` → `TempSensor`, `PressureSensor`", "Each sibling object gets its **own independent copy** of `A`'s data"],
                ["**4. Multilevel**", "Grandparent → Parent → Child chain (`A → B → C`)", "`class B : public A {}; class C : public B {};`", "`Component` → `SensorModule` → `SmartSensor`", "Each link's visibility narrows access further down the chain"],
                ["**5. Hybrid**", "Combines 2+ types (e.g. Diamond: `A → B, C → D`)", "`class B : virtual public A {}; class C : virtual public A {}; class D : public B, public C {};`", "`NodeBase` → `AnalogPath` + `DigitalPath` → `SmartLogger`", "Without `virtual`, `D` holds **TWO copies of `A`** (Diamond Problem — requires `B::x`!)"]
              ]
            }
          ]
        },
        {
          "id": "9-4-1-single",
          "code": "9.4.1",
          "title": "Single Inheritance (Slide 32)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**Single inheritance** connects exactly **one base class** to **one derived class** (`Class A → Class B`). The derived class inherits all accessible members of its single parent and specializes them."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slide 32 — Single Inheritance (Parent -> Child with protected var)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Parent {\nprotected:\n    int var = 10;\n};\n\nclass Child : private Parent {\npublic:\n    void print() {\n        cout << \"var = \" << var << endl;\n    }\n};\n\nint main() {\n    Child obj;\n    obj.print();\n    return 0;\n}",
              "expectedOutput": "var = 10",
              "explanation": [
                "Because `var` is `protected` in `Parent`, `Child::print()` can read it directly even under `: private Parent` inheritance — it simply becomes `private` inside `Child`."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Engineering Example — Vehicle -> ElectricCar",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Vehicle {\nprotected:\n    double speedKph = 0.0;\npublic:\n    void accelerate(double delta) { speedKph += delta; }\n};\n\nclass ElectricCar : public Vehicle {\n    double batteryPct = 100.0;\npublic:\n    void drive(double km) {\n        accelerate(40.0);\n        batteryPct -= km * 0.5;\n        cout << \"Speed: \" << speedKph << \" km/h, Battery: \" << batteryPct << \"%\\n\";\n    }\n};\n\nint main() {\n    ElectricCar ev;\n    ev.drive(20.0);\n    return 0;\n}",
              "expectedOutput": "Speed: 40 km/h, Battery: 90%",
              "explanation": [
                "`ElectricCar` inherits `speedKph` and `accelerate()` from `Vehicle` via `public` inheritance, modeling a textbook \"is-a\" single inheritance link."
              ]
            }
          ]
        },
        {
          "id": "9-4-2-multiple",
          "code": "9.4.2",
          "title": "Multiple Inheritance & Ambiguity Resolution (Slides 33–34)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**Multiple inheritance** lets **one derived class** inherit from **two or more independent base classes** separated by commas (`class C : public A, public B`). Remember: base constructors run in **left-to-right declaration order**, and if two bases share an identical member name, you resolve the ambiguity using the scope-resolution operator **`BaseName::member`**!"
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slides 33–34 — Multiple Inheritance (Parent1 + Parent2 -> Child)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Parent1 {\nprotected:\n    int var1 = 10;\npublic:\n    Parent1() { cout << \"Parent1 constructor\\n\"; }\n};\n\nclass Parent2 {\nprotected:\n    int var2 = 20;\npublic:\n    Parent2() { cout << \"Parent2 constructor\\n\"; }\n};\n\nclass Child : private Parent1, private Parent2 {\npublic:\n    void print() {\n        cout << \"var1 = \" << var1 << \", var2 = \" << var2 << endl;\n    }\n    Child() { cout << \"Child constructor\\n\"; }\n};\n\nint main() {\n    Child obj;\n    obj.print();\n    return 0;\n}",
              "expectedOutput": "Parent1 constructor\nParent2 constructor\nChild constructor\nvar1 = 10, var2 = 20",
              "explanation": [
                "Constructors print **`Parent1` → `Parent2` → `Child`** because `Parent1` is listed before `Parent2` in `class Child : private Parent1, private Parent2`."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Engineering Example — PowerSource + CommLink -> TelemetryNode (Resolving Method Ambiguity)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass PowerSource {\npublic:\n    void status() const { cout << \"Power: 3.3V OK\\n\"; }\n};\n\nclass CommLink {\npublic:\n    void status() const { cout << \"Radio: LoRa connected\\n\"; }\n};\n\nclass TelemetryNode : public PowerSource, public CommLink {\npublic:\n    void fullCheck() const {\n        PowerSource::status(); // Disambiguate using scope resolution ::\n        CommLink::status();    // Calling bare status() would be AMBIGUOUS!\n    }\n};\n\nint main() {\n    TelemetryNode node;\n    node.fullCheck();\n    node.PowerSource::status(); // Also valid from outside with public inheritance\n    return 0;\n}",
              "expectedOutput": "Power: 3.3V OK\nRadio: LoRa connected\nPower: 3.3V OK",
              "explanation": [
                "Both `PowerSource` and `CommLink` define `status()`. Writing `node.status();` alone would fail with `request for member 'status' is ambiguous` — prefixing `PowerSource::` or `CommLink::` tells the compiler exactly which base method to invoke."
              ]
            }
          ]
        },
        {
          "id": "9-4-3-hierarchical",
          "code": "9.4.3",
          "title": "Hierarchical Inheritance (Slides 35–36)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**Hierarchical inheritance** derives **two or more sibling classes** from **one shared base class** (`Class A → Class B` and `Class A → Class C`, just like `Person → Student, Customer, Passenger` on Slide 5). Each sibling object owns its **own independent copy** of the base class data members."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slides 35–36 — Hierarchical Inheritance (Parent -> Child1, Child2)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Parent {\nprotected:\n    int var = 10;\n};\n\nclass Child1 : private Parent {\npublic:\n    int get() { return var; }\n};\n\nclass Child2 : private Parent {\npublic:\n    int get() { return 2 * var; }\n};\n\nint main() {\n    Child1 obj1;\n    Child2 obj2;\n    cout << \"obj1.get():\" << obj1.get() << \", obj2.get():\" << obj2.get() << endl;\n    return 0;\n}",
              "expectedOutput": "obj1.get():10, obj2.get():20",
              "explanation": [
                "Both `Child1` and `Child2` inherit `var = 10` independently and define their own `get()` method returning `var` (`10`) and `2 * var` (`20`) respectively."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Engineering Example — SensorModule -> TempSensor & PressureSensor (With Ctor/Dtor Trace)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass SensorModule {\nprotected:\n    int busAddr;\npublic:\n    SensorModule(int addr) : busAddr(addr) { cout << \"SensorModule(\" << busAddr << \")\\n\"; }\n    ~SensorModule() { cout << \"~SensorModule(\" << busAddr << \")\\n\"; }\n};\n\nclass TempSensor : public SensorModule {\npublic:\n    TempSensor(int addr) : SensorModule(addr) { cout << \"TempSensor()\\n\"; }\n    ~TempSensor() { cout << \"~TempSensor()\\n\"; }\n    void read() const { cout << \"Temp @ 0x\" << hex << busAddr << \": 24.5 C\\n\" << dec; }\n};\n\nclass PressureSensor : public SensorModule {\npublic:\n    PressureSensor(int addr) : SensorModule(addr) { cout << \"PressureSensor()\\n\"; }\n    ~PressureSensor() { cout << \"~PressureSensor()\\n\"; }\n    void read() const { cout << \"Pressure @ 0x\" << hex << busAddr << \": 101.3 kPa\\n\" << dec; }\n};\n\nint main() {\n    TempSensor t(0x48);\n    PressureSensor p(0x76);\n    t.read();\n    p.read();\n    return 0;\n}",
              "expectedOutput": "SensorModule(72)\nTempSensor()\nSensorModule(118)\nPressureSensor()\nTemp @ 0x48: 24.5 C\nPressure @ 0x76: 101.3 kPa\n~PressureSensor()\n~SensorModule(118)\n~TempSensor()\n~SensorModule(72)",
              "explanation": [
                "Notice each sibling constructs its own `SensorModule` subobject (`0x48` = 72 decimal, `0x76` = 118 decimal), and destructors unwind in **LIFO order**: `p` is completely destroyed before `t`!"
              ]
            }
          ]
        },
        {
          "id": "9-4-4-multilevel",
          "code": "9.4.4",
          "title": "Multilevel Inheritance (Slides 37–38)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**Multilevel inheritance** forms a **vertical chain** of three or more classes (`Grandparent → Parent → Child`), where `Child` derives from `Parent`, and `Parent` itself derives from `Grandparent`. (Note: the yellow callout box on Slide 37 mistakenly says \"Multiple Inheritance\", whereas the diagram, class definitions, and output on Slides 37–38 are **Multilevel Inheritance** — inheriting in a single chain!)"
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slides 37–38 — Multilevel Inheritance (Parent1 -> Parent2 -> Child)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Parent1 {\nprotected:\n    int var1 = 10;\npublic:\n    Parent1() { cout << \"Parent1 constructor\\n\"; }\n};\n\nclass Parent2 : protected Parent1 {\nprotected:\n    int var2 = 20;\npublic:\n    Parent2() { cout << \"Parent2 constructor\\n\"; }\n};\n\nclass Child : private Parent2 {\npublic:\n    void print() {\n        cout << \"var1 = \" << var1 << \", var2 = \" << var2 << endl;\n    }\n    Child() { cout << \"Child constructor\\n\"; }\n};\n\nint main() {\n    Child obj;\n    obj.print();\n    return 0;\n}",
              "expectedOutput": "Parent1 constructor\nParent2 constructor\nChild constructor\nvar1 = 10, var2 = 20",
              "explanation": [
                "Because `Parent2` inherits `: protected Parent1`, `var1` stays `protected` in `Parent2`, so `Child` can still read **both `var1` and `var2`**! (If `Parent2` had used `: private Parent1`, `var1` would have become `private` in `Parent2` and **inaccessible** to `Child`!)"
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Engineering Example — Component -> SensorModule -> SmartSensor (Chaining + Overriding)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Component {\nprotected:\n    int id;\npublic:\n    Component(int i) : id(i) { cout << \"Component ctor\\n\"; }\n    virtual ~Component() { cout << \"~Component dtor\\n\"; }\n    virtual void report() const { cout << \"Component #\" << id << endl; }\n};\n\nclass SensorModule : public Component {\nprotected:\n    double sampleHz;\npublic:\n    SensorModule(int i, double hz) : Component(i), sampleHz(hz) {\n        cout << \"SensorModule ctor\\n\";\n    }\n    ~SensorModule() override { cout << \"~SensorModule dtor\\n\"; }\n    void report() const override {\n        cout << \"Sensor #\" << id << \" @ \" << sampleHz << \" Hz\" << endl;\n    }\n};\n\nclass SmartSensor : public SensorModule {\n    bool calibrated;\npublic:\n    SmartSensor(int i, double hz, bool cal) : SensorModule(i, hz), calibrated(cal) {\n        cout << \"SmartSensor ctor\\n\";\n    }\n    ~SmartSensor() override { cout << \"~SmartSensor dtor\\n\"; }\n    void report() const override {\n        SensorModule::report(); // reuse parent behavior\n        cout << \"Calibrated: \" << (calibrated ? \"yes\" : \"no\") << endl;\n    }\n};\n\nint main() {\n    SmartSensor s(7, 250.0, true);\n    s.report();\n    return 0;\n}",
              "expectedOutput": "Component ctor\nSensorModule ctor\nSmartSensor ctor\nSensor #7 @ 250 Hz\nCalibrated: yes\n~SmartSensor dtor\n~SensorModule dtor\n~Component dtor",
              "explanation": [
                "Constructors fire strictly top-down (`Component` → `SensorModule` → `SmartSensor`), destructors unwind bottom-up, and `SmartSensor::report()` extends `SensorModule::report()` cleanly using `SensorModule::report()`."
              ]
            }
          ]
        },
        {
          "id": "9-4-5-hybrid",
          "code": "9.4.5",
          "title": "Hybrid Inheritance & The Diamond Problem (Slides 39–42)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**Hybrid inheritance** combines **two or more** inheritance types — most famously **Hierarchical + Multiple** forming the **Diamond Problem** (`A → B`, `A → C`, and `B, C → D`). Without special care, class `D` inherits **TWO separate copies of `A`** (one through `B`, one through `C`), so `A`'s constructor runs **TWICE** and accessing `var` directly inside `D` is ambiguous!"
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slides 39–42 — Diamond Hybrid Inheritance (Two Parent Copies + Child1::var Fix)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Parent {\nprotected:\n    int var = 10;\npublic:\n    Parent() { cout << \"Parent constructor\\n\"; }\n};\n\nclass Child1 : protected Parent {\nprotected:\n    int var1 = 1;\npublic:\n    Child1() { cout << \"Child1 constructor\\n\"; }\n};\n\nclass Child2 : protected Parent {\nprotected:\n    int var2 = 2;\npublic:\n    Child2() { cout << \"Child2 constructor\\n\"; }\n};\n\nclass Child12 : private Child1, private Child2 {\npublic:\n    void print() {\n        // Bare 'var' is AMBIGUOUS! Must qualify Child1::var or Child2::var:\n        cout << \"The sum is \" << var1 + var2 + Child1::var << endl;\n    }\n    Child12() { cout << \"Child12 constructor\\n\"; }\n};\n\nint main() {\n    Child12 obj;\n    obj.print();\n    return 0;\n}",
              "expectedOutput": "Parent constructor\nChild1 constructor\nParent constructor\nChild2 constructor\nChild12 constructor\nThe sum is 13",
              "explanation": [
                "Look closely at the output on Slide 42: **`Parent constructor` prints TWICE** — first to build `Child1`'s `Parent` subobject, and again to build `Child2`'s separate `Parent` subobject!",
                "Writing `var1 + var2 + var` alone fails to compile due to ambiguity between `Child1::var` and `Child2::var`. Slide 41 uses **`Child1::var`** to pick one path (`1 + 2 + 10 = 13`)."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Modern C++ Fix — virtual Inheritance Eliminates Duplicate Base Subobjects!",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass NodeBase {\nprotected:\n    int nodeId = 10;\npublic:\n    NodeBase() { cout << \"NodeBase constructor (ONCE!)\\n\"; }\n};\n\n// Adding 'virtual' shares ONE common NodeBase subobject across the diamond!\nclass AnalogPath : virtual protected NodeBase {\nprotected:\n    int gain = 1;\npublic:\n    AnalogPath() { cout << \"AnalogPath constructor\\n\"; }\n};\n\nclass DigitalPath : virtual protected NodeBase {\nprotected:\n    int bits = 2;\npublic:\n    DigitalPath() { cout << \"DigitalPath constructor\\n\"; }\n};\n\nclass HybridLogger : public AnalogPath, public DigitalPath {\npublic:\n    HybridLogger() { cout << \"HybridLogger constructor\\n\"; }\n    void print() const {\n        // NO ambiguity! Only ONE nodeId exists inside HybridLogger:\n        cout << \"The sum is \" << gain + bits + nodeId << endl;\n    }\n};\n\nint main() {\n    HybridLogger log;\n    log.print();\n    return 0;\n}",
              "expectedOutput": "NodeBase constructor (ONCE!)\nAnalogPath constructor\nDigitalPath constructor\nHybridLogger constructor\nThe sum is 13",
              "explanation": [
                "Declaring the intermediate links **`virtual`** (`virtual protected NodeBase`) tells C++ to construct **only ONE shared `NodeBase` subobject** — `NodeBase()` executes **once**, before `AnalogPath()` and `DigitalPath()`!",
                "Because there is now only a single `nodeId` in memory, `HybridLogger::print()` accesses `nodeId` directly with zero ambiguity and no duplicate `NodeBase` subobject."
              ]
            },
            {
              "type": "callout",
              "variant": "note",
              "title": "Lecture 9 Complete Recap (Slide 43 — Exam Q3 / LO3 Checklist)",
              "text": "Every single checkpoint from Slide 43 plus the highest-yield Exam Q3 traps:",
              "bullets": [
                "**Inheritance basics (9.1):** Reuses base attributes/behaviors for \"is-a\" specialization (`class Derived : access Base`). Constructors & destructors are **NOT inherited**. `Base* p = new Derived;` is **valid**; `Derived* q = new Base;` is a **compile error**.",
                "**Visibility modes (9.2):** `public` keeps `public`/`protected`; `protected` caps `public` → `protected`; `private` (default for `class`!) caps `public` & `protected` → `private`. **`private` base members are NEVER directly accessible inside `Derived`.**",
                "**Constructors & destructors (9.3):** Base ctor runs **before** Derived ctor; Derived dtor runs **before** Base dtor (**LIFO** for multiple stack objects; **left-to-right declaration order** for multiple inheritance). Pass args via **`: Base(args)`** initializer list. `Base* p;` prints **nothing**; **`new Derived`** without **`delete`** **skips destructors (memory leak!)**.",
                "**Five inheritance types (9.4):** **Single** (`A → B`), **Multiple** (`A, B → C`, resolve clashes with `A::f()`), **Hierarchical** (`A → B, C`), **Multilevel** (`A → B → C`), and **Hybrid / Diamond** (`A → B, C → D`, duplicate `A` solved via `B::x` or **`virtual` base inheritance**)."
              ]
            }
          ]
        }
      ]
    }
  ]
}/*JSON_END*/);
