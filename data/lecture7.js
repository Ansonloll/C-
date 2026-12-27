window.CPP_GUIDE.registerLecture(/*JSON_START*/{
  "id": "l7",
  "number": 7,
  "title": "C++ Polymorphism",
  "sourceFile": "Lecture7C++ Polymorphism.pdf",
  "slideCount": 30,
  "officialLOs": ["LO2", "LO5", "LO6"],
  "excludedNote": "Slide 29's external web links are omitted so this study guide stays 100% offline with zero external URLs.",
  "overview": "Covers the entire **Exam Q4 (LO5, 12.5%)** core of EEEE2065: **polymorphism** (*poly* = many, *morph* = forms), contrasting **compile-time (static) polymorphism** (**function overloading** and **operator overloading**) against **run-time (dynamic) polymorphism** (**function overriding** with `virtual` dispatch via base-class pointers/references). Walks through every operator-overloading rule and slide example (`++` prefix/postfix, `+=`, `+`), extends them to custom binary operators (`-`, `%`) on a fresh `Vector2D` class, highlights the **non-overloadable operators** (`::`, `.`, `.*`, `sizeof`, `?:`) and the **`int + std::string` type-mismatch compile error**, and finishes with **STL vectors and iterators** (`LO2`) including safe `at()` bounds checking and the one-past-the-end `end()` rule.",
  "topics": [
    {
      "id": "l7-7-1",
      "code": "7.1",
      "title": "Introduction to Polymorphism",
      "examLOs": ["LO5"],
      "labLOs": [],
      "whyItMatters": "**HIGHEST EXAM PRIORITY — Exam Q4 (LO5 = 12.5% of the entire module grade)!** Written exam questions on LO5 almost always open by asking you to define **polymorphism** (including its Greek origin), name the two C++ forms (**compile-time / static** vs **run-time / dynamic**), and map **function overloading**, **operator overloading**, and **function overriding** to the right category with clean examples.",
      "relatedTopics": [
        {
          "topicId": "l7-7-2",
          "reason": "Expands each branch of the polymorphism map into full rules, syntax, pitfalls, and runnable examples."
        },
        {
          "topicId": "l9-9-1",
          "reason": "Introduces the base/derived class inheritance relationship required for run-time function overriding."
        },
        {
          "topicId": "l5-5-2b",
          "reason": "Connects back to overloaded constructors and member functions introduced in Lecture 5."
        }
      ],
      "subsections": [
        {
          "id": "7-1-definition-and-etymology",
          "code": "7.1",
          "title": "Definition, Greek Etymology & Two Key Areas (Slides 4–5)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "The word **Polymorphism** comes from the Greek language: **poly** = *many* (multiple) and **morph** (or *morphic*, as written on Slide 4) = *forms* — literally meaning **\"many forms.\"** In C++ and object-oriented programming, polymorphism is the ability of a **single function, operator, or method interface to behave differently depending on the context** — either the **argument types/counts** supplied at compile time, or the **actual object/class type** at run time."
            },
            {
              "type": "table",
              "title": "Greek Etymology of Polymorphism (Slide 4)",
              "headers": ["Greek Root", "Literal Meaning", "Meaning in C++ / OOP"],
              "rows": [
                ["**Poly**", "Many / multiple", "Multiple distinct implementations or behaviors"],
                ["**Morph / Morphic**", "Forms", "Sharing **one name, operator symbol, or interface** across contexts"]
              ]
            },
            {
              "type": "paragraph",
              "text": "Slide 4 groups introductory polymorphism into two everyday areas — **(a) Functions** and **(b) Operators** — and Slide 5 compares how the same name or symbol adapts to its inputs:"
            },
            {
              "type": "table",
              "title": "Polymorphism Applications: Functions vs Operators (Slide 5)",
              "headers": ["Area", "How \"Many Forms\" Appears", "Slide 5 Examples", "What Selects the Behavior"],
              "rows": [
                ["**(a) Functions**", "Multiple function definitions share the **same name** but have **different parameter lists**", "`void setX(){}` vs `void setX(int x){}` — called via `setX()` or `setX(5)`", "**Number and/or types of arguments** passed at the call site"],
                ["**(b) Operators**", "The **same operator symbol** performs type-appropriate work on different operand types", "`A + B` for `int`, `float`, `double`, or complex numbers; `A * B` for real numbers or matrices", "**Operand types** (built-in rules or user-defined `operator` overloads)"]
              ]
            },
            {
              "type": "callout",
              "variant": "tip",
              "title": "Exam Q4 Opening Definition Template (LO5)",
              "text": "When asked *\"What is polymorphism in C++?\"*, earn full marks in three crisp sentences:",
              "bullets": [
                "**1. Etymology:** Derived from Greek *poly* (**many**) and *morph / morphic* (**forms**).",
                "**2. OOP Definition:** The ability of a single function name, operator, or base-class interface to exhibit **different behaviors depending on context** (input parameter list or actual object type).",
                "**3. Two C++ Categories:** **Compile-time (static) polymorphism** via *function overloading* and *operator overloading*, and **run-time (dynamic) polymorphism** via *function overriding* (`virtual` functions through a base pointer or reference)."
              ]
            }
          ]
        },
        {
          "id": "7-1-intro-example-circle",
          "code": "7.1",
          "title": "Introductory Example: Constructor Function Overloading (Slide 6)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Slide 6 illustrates polymorphism with something you have already written in Lectures 5 and 6: **overloaded constructors**. Both constructors in `Circle` share the exact same name (`Circle`), yet C++ invokes the right one depending on whether you pass an argument."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slide 6 — Overloaded Constructors in class Circle",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Circle {\nprivate:\n    float radius;\npublic:\n    Circle() {           // Default constructor (0 parameters)\n        radius = 0.0;\n    }\n    Circle(float r) {    // Parameterized constructor (1 float parameter)\n        radius = r;\n    }\n    float getArea() const {\n        return (3.141593 * radius * radius);\n    }\n};\n\nint main() {\n    Circle a;            // Calls Circle()\n    Circle b(10);        // Calls Circle(float r)\n\n    // Added output lines so you can see both computed areas:\n    cout << \"a area = \" << a.getArea() << endl;\n    cout << \"b area = \" << b.getArea() << endl;\n    return 0;\n}",
              "expectedOutput": "a area = 0\nb area = 314.159",
              "explanation": [
                "`Circle()` and `Circle(float r)` have the **same name** (`Circle`) but **different parameter lists** (0 parameters vs 1 `float` parameter) — classic **function overloading**.",
                "At **compile time**, `Circle a;` binds to the default constructor (`radius = 0.0`), while `Circle b(10);` converts `10` to `float` and binds to `Circle(float r)`.",
                "*(The Slide 6 listing omits the two `cout` lines; they are added here to verify the computed areas `0` and `314.159`.)*"
              ]
            }
          ]
        },
        {
          "id": "7-1-compile-vs-runtime-overview",
          "code": "7.1",
          "title": "Compile-Time vs Run-Time Polymorphism Overview (Slide 7)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Slide 7 classifies all C++ polymorphism covered in EEEE2065 into two branches based on **when** the program decides which implementation to execute:"
            },
            {
              "type": "diagram",
              "diagramId": "polymorphism-map",
              "title": "C++ Polymorphism Map (Slide 7)",
              "caption": "Compile-time (static / early) binding resolves function and operator overloads during compilation. Run-time (dynamic / late) binding resolves overridden virtual functions while the program executes."
            },
            {
              "type": "table",
              "title": "Compile-Time (Static) vs Run-Time (Dynamic) Polymorphism",
              "headers": ["Dimension", "Compile-Time Polymorphism", "Run-Time Polymorphism"],
              "rows": [
                ["**Alternative Names**", "**Static** polymorphism / **early binding**", "**Dynamic** polymorphism / **late binding**"],
                ["**When Resolved**", "**Compile time** (before the executable runs)", "**Run time** (while the executable is running)"],
                ["**Main C++ Examples**", "**Function overloading** and **operator overloading**", "**Function overriding** (`virtual` functions called via base pointer/reference)"],
                ["**How the Decision Is Made**", "Compiler checks the **number and/or types of arguments** passed at the call site", "Program checks the **actual derived object type** pointed to or referenced at run time"],
                ["**Inheritance Required?**", "**No** — works in standalone functions or inside a single class", "**Yes** — requires a **base class** and one or more **derived classes**"],
                ["**Runtime Overhead**", "Zero extra dispatch overhead (fixed direct call)", "Small indirection overhead (virtual-table lookup on `virtual` calls)"]
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "LO5 Classic Trap — Don't Misclassify Operator Overloading!",
              "text": "Students frequently guess that operator overloading is \"run-time\" because custom class types are involved. **Wrong!** **Operator overloading is compile-time (static) polymorphism** — the compiler picks which `operator` function to call purely from the **static types of the operands** before the program ever runs."
            }
          ]
        }
      ]
    },
    {
      "id": "l7-7-2",
      "code": "7.2",
      "title": "Overloading, Operator Overloading & Overriding",
      "examLOs": ["LO5"],
      "labLOs": [],
      "whyItMatters": "**CORE OF EXAM Q4 (LO5 = 12.5%)!** Expect to: (1) compare **overloading vs overriding** accurately, (2) trace or write **function overloads** and understand why return-type-only changes fail, (3) implement **member operator overloads** (`++` prefix/postfix, `+=`, `+`, and custom binary operators like `-` or `%` returning a class object or scalar), (4) name the **non-overloadable operators** (`::`, `.`, `.*`, `sizeof`, `?:`), (5) spot the **`int + std::string` compile error**, and (6) trace **function overriding with `virtual` dynamic dispatch**.",
      "relatedTopics": [
        {
          "topicId": "l7-7-1",
          "reason": "Provides the Greek etymology and compile-time vs run-time polymorphism map."
        },
        {
          "topicId": "l2-2-6",
          "reason": "Revisits built-in C++ operators, precedence, and prefix vs postfix `++` behavior from Lecture 2."
        },
        {
          "topicId": "l9-9-1",
          "reason": "Details the inheritance syntax (`class Derived : public Base`) used in function overriding."
        },
        {
          "topicId": "l9-9-4",
          "reason": "Shows larger inheritance hierarchies where polymorphic base pointers unify derived types."
        }
      ],
      "subsections": [
        {
          "id": "7-2-overloading-vs-overriding",
          "code": "7.2",
          "title": "Overloading vs Overriding Master Comparison (Slide 8)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Slide 8 puts **Overloading** and **Overriding** side by side because they sound similar yet solve completely different problems. Memorize every row of this table for Exam Q4:"
            },
            {
              "type": "table",
              "title": "Master Comparison: Overloading vs Overriding (Slide 8)",
              "headers": ["Criterion", "Overloading", "Overriding"],
              "rows": [
                ["**Core Idea**", "Give one entity (function or operator) **multiple definitions** for different inputs", "Give a **new definition** in a derived class to replace a base-class function's behavior"],
                ["**Where It Happens**", "**Same scope / same class** (or free functions in the same namespace)", "**Base class & Derived class** (inheritance hierarchy)"],
                ["**Function Name**", "Must be **identical**", "Must be **identical**"],
                ["**Parameter Signature**", "**MUST differ** (different parameter count and/or types)", "**MUST be identical** (matching parameter types and member qualifiers like `const`)"],
                ["**Return Type**", "May differ, **but cannot differ by return type alone**", "Must match (or be covariant pointer/reference for the same hierarchy)"],
                ["**Keyword Needed**", "None (use `operator` keyword for operator overloading)", "**`virtual`** on the base-class function; recommended **`override`** on the derived function"],
                ["**Resolution Time**", "**Compile time** (static / early binding)", "**Run time** (dynamic / late binding) when called via base pointer/reference"],
                ["**Polymorphism Type**", "Compile-time polymorphism (function & operator overloading)", "Run-time polymorphism (function overriding)"]
              ]
            }
          ]
        },
        {
          "id": "7-2-1-function-overloading",
          "code": "7.2.1",
          "title": "Function Overloading (Slides 9–10)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**Function overloading** lets you define multiple functions (or member functions, including constructors) with the **same name** inside the same scope, provided their **parameter lists differ in count and/or parameter types**. The compiler matches each call to the exact overload during compilation (zero runtime cost)."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slides 9–10 — FunctionOverloading with Three func() Versions",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass FunctionOverloading {\npublic:\n    // Version 1: 1 int parameter\n    void func(int x) {\n        cout << \"Int version: x is \" << x << endl;\n    }\n    // Version 2: same name, 1 double parameter\n    void func(double x) {\n        cout << \"Double version: x is \" << x << endl;\n    }\n    // Version 3: same name, 2 int parameters\n    void func(int x, int y) {\n        cout << \"2 input version: x and y are \" << x << \", \" << y << endl;\n    }\n};\n\nint main() {\n    FunctionOverloading a;\n    a.func(12);      // int literal -> Version 1\n    a.func(12.0);    // double literal -> Version 2\n    a.func(3, 4);    // two ints -> Version 3\n    return 0;\n}",
              "expectedOutput": "Int version: x is 12\nDouble version: x is 12\n2 input version: x and y are 3, 4",
              "explanation": [
                "`12` has type `int` → selects `func(int)`.",
                "`12.0` has type `double` (floating-point literals default to `double` in C++) → selects `func(double)`. Notice `cout` prints `12` without `.0` by default.",
                "`(3, 4)` passes two arguments → selects `func(int, int)`.",
                "All three selections happen completely at **compile time** based on argument count and types."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Compile-Error Proof — Differing ONLY by Return Type Is Illegal!",
              "compilable": false,
              "expectCompileError": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass AudioGain {\npublic:\n    int scale(int level) { return level * 2; }\n    double scale(int level) { return level * 2.5; } // ERROR: differs only by return type!\n};\n\nint main() {\n    AudioGain g;\n    cout << g.scale(4) << endl; // Compiler cannot tell which scale(int) you want!\n    return 0;\n}",
              "explanation": [
                "In C++, the **return type is NOT part of a function's overload signature**. Because callers are allowed to ignore return values (e.g., `g.scale(4);`), the compiler would have no way to disambiguate two functions with identical parameter lists `(int)`.",
                "**Fix:** Vary the **parameter types** (e.g., `scale(int)` vs `scale(double)`), vary the **parameter count**, or use distinct names (`scaleInt` vs `scaleDouble`)."
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Watch Out for Ambiguous Calls & Parameter-Order Overloads",
              "text": "Keep these three overload-resolution traps in mind when tracing or writing Exam Q4 code:",
              "bullets": [
                "**Return type alone** never distinguishes overloads (proven above).",
                "**Parameter order counts as different types:** `void log(int, double)` and `void log(double, int)` are valid distinct overloads — *but* calling `log(1, 2)` becomes **ambiguous** because both need one `int`-to-`double` conversion!",
                "**Default arguments can cause ambiguity:** defining `void f(int x)` alongside `void f(int x, int y = 0)` makes `f(5)` ambiguous at compile time."
              ]
            }
          ]
        },
        {
          "id": "7-2-2-operator-overloading-basics",
          "code": "7.2.2",
          "title": "Operator Overloading Foundations, Rules & Type-Mismatch Trap (Slides 11–13)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**Operator overloading** defines how standard C++ operator symbols (such as `+`, `-`, `++`, `+=`, `==`, `<<`, `%`) behave for **user-defined class types**. **Operator overloading enables compile-time (static) polymorphism!** Even before you write a custom class, C++ uses the same `+` symbol differently depending on operand types (Slide 11):"
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slide 11 — Built-in + for int, char Numeric Addition & Overloaded string +",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    int x1 = 10, y1 = 20;\n    string x2 = \"10\", y2 = \"20\";\n    char c1 = 'A', c2 = 'B'; // ASCII 65 and 66\n\n    cout << \"x1+y1=\" << x1 + y1 << endl;   // arithmetic int addition\n    cout << \"x2+y2=\" << x2 + y2 << endl;   // std::string overloaded operator+\n    cout << \"c1+c2=\" << c1 + c2 << endl;   // numeric addition, NOT concatenation!\n    return 0;\n}",
              "expectedOutput": "x1+y1=30\nx2+y2=1020\nc1+c2=131",
              "explanation": [
                "`int + int` performs integer arithmetic (`10 + 20 = 30`).",
                "`std::string + std::string` invokes the STL's **overloaded `operator+`** to concatenate text (`\"10\" + \"20\" = \"1020\"`).",
                "**Slide 11 rule:** for `char`s, `+` performs **numeric (ASCII) addition**, NOT string concatenation (`'A' + 'B'` promotes to `65 + 66 = 131`)."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "CRITICAL LO5 COMPILE-ERROR PROOF — int + std::string Is Illegal!",
              "compilable": false,
              "expectCompileError": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    int count = 5;\n    string label = \"sensors\";\n    string msg = count + label; // ERROR: no match for 'operator+' (operand types are 'int' and 'std::string')\n    cout << msg << endl;\n    return 0;\n}",
              "explanation": [
                "`int + int` works (arithmetic) and `string + string` works (STL concatenation), **but `int + std::string` is a compile error!**",
                "Why? The C++ standard library does **NOT** overload `operator+(int, const std::string&)`, and C++ does **NOT** implicitly convert an `int` to a `std::string`."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Two Clean Fixes for Combining int and std::string",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    int count = 5;\n    string label = \"sensors\";\n\n    // Fix 1: Separate << stream insertions (no + operator between int and string)\n    cout << \"Fix 1: \" << count << \" \" << label << endl;\n\n    // Fix 2: Convert int to string first with std::to_string(), then concatenate\n    string msg = to_string(count) + \" \" + label;\n    cout << \"Fix 2: \" << msg << endl;\n    return 0;\n}",
              "expectedOutput": "Fix 1: 5 sensors\nFix 2: 5 sensors",
              "explanation": [
                "**Fix 1 (`<<` chaining):** `cout << count` uses `ostream::operator<<(int)`, and the next `<< label` uses `operator<<(ostream&, const string&)` — each matches its exact type.",
                "**Fix 2 (`std::to_string`):** converts `5` into `std::string(\"5\")`, turning the expression into `string + string` which invokes `std::string`'s overloaded `operator+`."
              ]
            },
            {
              "type": "table",
              "title": "Inline Member Operator Overloading Syntax Patterns (Slides 12–13)",
              "headers": ["Operator Kind", "Exact Member Syntax", "Called Expression", "Role of `*this` & Parameter"],
              "rows": [
                ["**General Pattern**", "`ReturnType operator@(args) { ... }`", "Depends on unary vs binary", "`@` is the operator symbol (e.g., `+`, `-`, `%`, `++`, `+=`)"],
                ["**Unary Prefix**", "`ReturnType operator@()` *(e.g. `operator++()`)*", "`++obj`", "`*this` is the single operand; **0 parameters**"],
                ["**Unary Postfix**", "`ReturnType operator@(int)` *(e.g. `operator++(int)`)*", "`obj++`", "`*this` is the operand; **`int` is a dummy parameter** solely to distinguish postfix from prefix"],
                ["**Binary (recommended)**", "`ReturnType operator@(const ClassName& rhs)`", "`lhs @ rhs`", "`*this` is the **left** operand (`lhs`); `rhs` is the **right** operand (`const&` avoids copying and prevents mutating `rhs`)"],
                ["**Non-member / `friend`**", "`ReturnType operator@(LeftType lhs, RightType rhs)` *(e.g. `double`, `ostream&`, or `const ClassName&`)*", "`lhs @ rhs`", "Needed when the **left operand is NOT your class** (e.g., `2.0 * vec` takes `double, const Vector2D&`; `cout << vec` takes `ostream&, const Vector2D&`)"]
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Slide 13 Warning — Why Binary + Should NOT Return void or Mutate Left Operand!",
              "text": "Slide 13 intentionally shows an early sketch `void operator+(OperatorOverloading a) { x = x + a.x; y = y + a.y; }` and flags a key design flaw: **that `+` mutates the left operand and returns `void`**. Callers expect `z = x + y;` to leave both `x` and `y` **unchanged** and return a **new** result object (as corrected in Slide 18 / 7.2.2.3). Use `+=` when you want in-place mutation, and `+` when you want a fresh result."
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "CRITICAL LO5 WATCH-OUT — Operators You CANNOT Overload in C++!",
              "text": "You **cannot** overload every operator in C++. The compiler strictly forbids overloading these **5 core non-overloadable operators** (C++ also forbids `typeid`, `alignof`, and `noexcept`):"
            },
            {
              "type": "table",
              "title": "The 5 Core Non-Overloadable C++ Operators (Memorize for Exam Q4!)",
              "headers": ["Operator", "Name", "Why C++ Forbids Overloading It"],
              "rows": [
                ["**`::`**", "Scope resolution", "Resolves namespaces, class names, and static members purely at compile time; fixed grammar rule"],
                ["**`.`**", "Member access (dot)", "Directly accesses fields and methods of an object; redefining it would break calling methods themselves"],
                ["**`.*`**", "Pointer-to-member access", "Fundamental built-in syntax for binding a member pointer to an object; fixed compiler behavior"],
                ["**`sizeof`**", "Size query operator", "Compile-time query returning an object/type's byte size; must stay exact and trustworthy for memory layout"],
                ["**`?:`**", "Ternary conditional", "Short-circuit control-flow operator (only evaluates the chosen branch); regular functions always evaluate all arguments"]
              ]
            },
            {
              "type": "bullets",
              "title": "Four Extra Operator-Overloading Rules to Remember",
              "items": [
                "**Cannot invent new symbols:** you can only overload existing C++ operator tokens (no `**` power operator).",
                "**Cannot change precedence, associativity, or arity:** `+` stays binary with lower precedence than `*`.",
                "**At least one operand must be a user-defined type:** you cannot redefine `int + int`.",
                "**Keep meaning intuitive:** make `+` perform addition-like work, not surprising subtraction or file deletion."
              ]
            }
          ]
        },
        {
          "id": "7-2-2-1-plusplus",
          "code": "7.2.2.1",
          "title": "Example 1: Unary Operator Overloading, ++ (Slides 14–15)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Slides 14–15 overload both forms of the unary increment operator `++`: **prefix** `++obj` takes **no parameters**, while **postfix** `obj++` adds a **dummy `int` parameter** purely so the compiler can tell the two definitions apart. You never pass an integer manually — writing `x++;` tells the compiler to supply a dummy `0` behind the scenes."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slides 14–15 — Overloading Prefix ++ and Postfix ++(int)",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass OperatorOverloading {\nprivate:\n    int x, y;\npublic:\n    // Constructors\n    OperatorOverloading() : x(0), y(0) {}\n    OperatorOverloading(int a, int b) : x(a), y(b) {}\n\n    // Overloading unary ++ operator (prefix: ++obj)\n    void operator ++ () { ++x; ++y; }\n\n    // Overloading unary ++ operator (postfix: obj++) — dummy int differentiates!\n    void operator ++ (int) { x++; y++; }\n\n    void print(string name) {\n        cout << name << \"=(\" << x << \",\" << y << \")\" << endl;\n    }\n};\n\nint main() {\n    OperatorOverloading x, y(-2, 3);\n    x.print(\"x\"); x++;\n    y.print(\"y\"); ++y;\n    x.print(\"x\");\n    y.print(\"y\");\n    return 0;\n}",
              "expectedOutput": "x=(0,0)\ny=(-2,3)\nx=(1,1)\ny=(-1,4)",
              "explanation": [
                "`x` uses the default constructor `(0, 0)`; `y(-2, 3)` uses the parameterized constructor `(-2, 3)`.",
                "`x++;` invokes `operator++(int)` (postfix) and increments both components to `(1, 1)`.",
                "`++y;` invokes `operator++()` (prefix) and increments both components to `(-1, 4)`.",
                "**Idiomatic C++ upgrade:** returning `void` only works for standalone statements (`x++;`). If callers need `z = x++;` (old value) or `z = ++y;` (updated value), prefix returns `ClassName&` (`return *this;`) and postfix saves `ClassName temp = *this;`, increments, then returns `temp` by value — shown in our `Vector2D` example below!"
              ]
            }
          ]
        },
        {
          "id": "7-2-2-2-pluseq",
          "code": "7.2.2.2",
          "title": "Example 2: Compound Assignment Operator Overloading, += (Slides 16–17)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Slides 16–17 overload the binary compound assignment operator **`+=`**, which adds the components of the right-hand operand (`a`) directly into the current object (`*this`). Notice the Slide 16 callout on **return type**!"
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slides 16–17 — Overloading += (void Return Type)",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass OperatorOverloading {\nprivate:\n    int x, y;\npublic:\n    // Constructors\n    OperatorOverloading() : x(0), y(0) {}\n    OperatorOverloading(int a, int b) : x(a), y(b) {}\n\n    // Overloading the binary += operator\n    void operator += (OperatorOverloading a) {\n        x += a.x;\n        y += a.y;\n    }\n\n    void print(string name) {\n        cout << name << \"=(\" << x << \",\" << y << \")\" << endl;\n    }\n};\n\nint main() {\n    OperatorOverloading x(2, 3), y(1, 5);\n    x.print(\"x\");\n    y.print(\"y\");\n    x += y; // Adds y's components to x: x becomes (3,8)\n    x.print(\"x\");\n    return 0;\n}",
              "expectedOutput": "x=(2,3)\ny=(1,5)\nx=(3,8)",
              "explanation": [
                "`x += y;` translates to the member call `x.operator+=(y);`, so `x` is `*this` and `y` is parameter `a`.",
                "`y` stays unchanged at `(1, 5)`, while `x` becomes `(2+1, 3+5) = (3, 8)`.",
                "**Slide 16 return-type rule:** because `operator+=` returns **`void`**, **nothing is returned to the caller**, so writing `z = (x += y);` will **fail to compile**! To allow assignment/chaining (`z = (x += y);`), change the return type from `void` to `OperatorOverloading` (or better yet, `OperatorOverloading&`) and `return *this;` at the end."
              ]
            }
          ]
        },
        {
          "id": "7-2-2-3-plus-and-vector2d",
          "code": "7.2.2.3",
          "title": "Example 3: Binary +, -, % & Idiomatic Vector2D Design (Slides 18–20 + Extension)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Slides 18–20 implement binary **`+`** properly: instead of mutating the left operand (Slide 13's flaw), it creates a local `output` object, stores the sum of `*this` and `a`, and **returns `output`** — leaving both `x` and `y` untouched so callers can write `z = x + y;`."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slides 18–20 — Overloading Binary + Returning a New Object",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass OperatorOverloading {\nprivate:\n    int x, y;\npublic:\n    // Constructors\n    OperatorOverloading() : x(0), y(0) {}\n    OperatorOverloading(int a, int b) : x(a), y(b) {}\n\n    // Overloading unary ++ operator prefix\n    void operator ++ () { ++x; ++y; }\n\n    // Overloading binary + operator (does NOT modify either operand)\n    OperatorOverloading operator + (OperatorOverloading a) {\n        OperatorOverloading output;\n        output.x = x + a.x;\n        output.y = y + a.y;\n        return (output); // return output to calling environment\n    }\n\n    void print(string name) {\n        cout << name << \"=(\" << x << \",\" << y << \")\" << endl;\n    }\n};\n\nint main() {\n    OperatorOverloading x(2, 2), y(-2, 3), z;\n    z = x + y; // Calls x.operator+(y)\n    z.print(\"z\");\n    return 0;\n}",
              "expectedOutput": "z=(0,5)",
              "explanation": [
                "`z = x + y;` calls `x.operator+(y)`. The first operand (`x`) is `*this`, and the second operand (`y`) is `a`.",
                "A local object `output` holds `(2 + (-2), 2 + 3) = (0, 5)` and is returned by value into `z`.",
                "Both `x` `(2, 2)` and `y` `(-2, 3)` remain **completely unchanged**."
              ]
            },
            {
              "type": "paragraph",
              "text": "**Engineering Extension (`Vector2D`) — Returning Either a Class Object OR a Scalar:** Exam problems frequently ask you to overload **custom binary operators** (such as `-` returning a new object, or `%` returning a scalar `double` like Euclidean distance) using clean modern signatures (`const ClassName& rhs` and trailing `const`). Study every operator in `Vector2D` below:"
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Fresh Engineering Example — Vector2D (+, -, % Distance, ++ Prefix/Postfix, +=)",
              "compilable": true,
              "code": "#include <iostream>\n#include <cmath>\nusing namespace std;\n\nclass Vector2D {\nprivate:\n    double x, y;\npublic:\n    Vector2D(double xVal = 0.0, double yVal = 0.0) : x(xVal), y(yVal) {}\n\n    // Binary + : returns a NEW Vector2D (neither operand modified)\n    Vector2D operator+(const Vector2D& rhs) const {\n        return Vector2D(x + rhs.x, y + rhs.y);\n    }\n\n    // Binary - : returns a NEW Vector2D (displacement / difference)\n    Vector2D operator-(const Vector2D& rhs) const {\n        return Vector2D(x - rhs.x, y - rhs.y);\n    }\n\n    // Custom binary % : returns a SCALAR double (Euclidean distance between two vectors)\n    double operator%(const Vector2D& rhs) const {\n        double dx = rhs.x - x;\n        double dy = rhs.y - y;\n        return sqrt(dx * dx + dy * dy);\n    }\n\n    // Compound += : modifies *this and returns reference so chaining works!\n    Vector2D& operator+=(const Vector2D& rhs) {\n        x += rhs.x;\n        y += rhs.y;\n        return *this;\n    }\n\n    // Prefix ++ : increments first, returns updated *this by reference\n    Vector2D& operator++() {\n        ++x;\n        ++y;\n        return *this;\n    }\n\n    // Postfix ++(int) : saves old copy, increments *this, returns OLD copy\n    Vector2D operator++(int) {\n        Vector2D old = *this;\n        ++x;\n        ++y;\n        return old;\n    }\n\n    void print(const char* name) const {\n        cout << name << \" = (\" << x << \", \" << y << \")\" << endl;\n    }\n};\n\nint main() {\n    Vector2D u(3.0, 4.0), v(6.0, 8.0);\n\n    Vector2D sum = u + v;   // calls u.operator+(v)\n    Vector2D diff = v - u;  // calls v.operator-(u)\n    double dist = u % v;    // calls u.operator%(v) -> scalar double!\n\n    sum.print(\"u + v\");\n    diff.print(\"v - u\");\n    cout << \"distance (u % v) = \" << dist << endl;\n\n    Vector2D w = u;\n    Vector2D before = w++;  // returns OLD (3, 4); w becomes (4, 5)\n    Vector2D after = ++w;   // w becomes (5, 6); returns NEW (5, 6)\n    before.print(\"before (w++)\");\n    after.print(\"after (++w)\");\n\n    Vector2D total = (w += u); // chaining works because operator+= returns Vector2D&!\n    total.print(\"total = (w += u)\");\n    return 0;\n}",
              "expectedOutput": "u + v = (9, 12)\nv - u = (3, 4)\ndistance (u % v) = 5\nbefore (w++) = (3, 4)\nafter (++w) = (5, 6)\ntotal = (w += u) = (8, 10)",
              "explanation": [
                "**Notice return types match semantics:** `+` and `-` return a new `Vector2D` by value; `%` returns a scalar **`double`** (`sqrt(3^2 + 4^2) = 5`); `+=` and prefix `++` return **`Vector2D&`** (`return *this;`) to allow expressions like `total = (w += u);`; postfix `++(int)` returns the saved copy **`old`** by value.",
                "**Notice `const` correctness:** marking `rhs` as `const Vector2D&` avoids unnecessary copying and promises not to mutate `rhs`; marking the member function itself `const` lets you add two `const Vector2D` objects together!",
                "**Operator symmetry note:** member `operator+` handles `vec + obj`, while a non-member (often `friend`) overload is used if the left operand is not your class — such as a built-in type (`2.0 * vec`) or a standard-library class like `std::ostream` (`cout << vec`)."
              ]
            },
            {
              "type": "table",
              "title": "Quick Decision Guide — Return Types for Custom Member Operators",
              "headers": ["Operator", "Mutates `*this`?", "Recommended Signature", "Why"],
              "rows": [
                ["**`+`, `-`, `*`, `/`**", "No", "`T operator+(const T& rhs) const`", "Leaves both operands unchanged; returns a new `T` object"],
                ["**Custom metric (e.g. `%` distance)**", "No", "`double operator%(const T& rhs) const`", "Operators can return **any type** — not just the class itself"],
                ["**`+=`, `-=`**", "Yes", "`T& operator+=(const T& rhs)`", "Updates `*this` and returns `*this` to allow `z = (x += y);`"],
                ["**Prefix `++obj`**", "Yes", "`T& operator++()`", "Increments first, then returns updated `*this` with zero copy"],
                ["**Postfix `obj++`**", "Yes", "`T operator++(int)`", "Saves old value, increments `*this`, returns the old copy by value"]
              ]
            }
          ]
        },
        {
          "id": "7-2-3-function-overriding",
          "code": "7.2.3",
          "title": "Function Overriding & Virtual Run-Time Dispatch (Slide 21)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**Function overriding** achieves **run-time (dynamic) polymorphism**: a derived (child) class provides a **new definition** for a **`virtual`** function declared in its base (parent) class, keeping the **exact same function name, parameter types, return type, and qualifiers** (such as `const`). Adding the C++11 **`override`** keyword tells the compiler to verify you actually matched a base-class `virtual` signature instead of accidentally declaring a brand-new function."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slide 21 — Parent & Child Function Overriding via Base Reference",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass Parent {\npublic:\n    virtual void print() { cout << \"Parent class\" << endl; }\n};\n\nclass Child : public Parent {\npublic:\n    void print() override { cout << \"Child class\" << endl; }\n};\n\nint main() {\n    Parent a;\n    Child b;\n    a.print();                // Direct call on Parent object -> Parent::print()\n    Parent& ref = b;          // Base reference bound to a Child object\n    ref.print();              // Dynamic dispatch -> Child::print()!\n    return 0;\n}",
              "expectedOutput": "Parent class\nChild class",
              "explanation": [
                "`Parent::print()` is declared **`virtual`**, enabling run-time (dynamic) dispatch.",
                "`Child::print()` uses **`override`** with the identical signature `void print()`.",
                "Even though `ref` has **static type `Parent&`**, it actually refers to the `Child` object `b` — so at **run time**, `ref.print()` invokes **`Child::print()`**!"
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Direct Calls, Base Pointer (virtual vs non-virtual) — SignalMeter Trace",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nclass SignalMeter {\nprotected:\n    double levelDb;\npublic:\n    SignalMeter(double db) : levelDb(db) {}\n    virtual ~SignalMeter() = default; // Good practice for polymorphic base classes\n\n    // virtual -> RUN-TIME dispatch based on actual object type\n    virtual void display() const {\n        cout << \"SignalMeter: raw = \" << levelDb << \" dB\" << endl;\n    }\n\n    // NOT virtual -> COMPILE-TIME (static) binding based on pointer/ref type!\n    void label() const {\n        cout << \"Label: Base SignalMeter\" << endl;\n    }\n};\n\nclass PeakMeter : public SignalMeter {\npublic:\n    PeakMeter(double db) : SignalMeter(db) {}\n\n    void display() const override {\n        cout << \"PeakMeter: peak = \" << levelDb << \" dB\" << endl;\n    }\n\n    // Hides Base::label() — does NOT dynamically override it!\n    void label() const {\n        cout << \"Label: Derived PeakMeter\" << endl;\n    }\n};\n\nint main() {\n    SignalMeter base(12.5);\n    PeakMeter peak(18.0);\n\n    // 1) Direct object calls: always call that object's own class version\n    base.display();\n    peak.display();\n\n    // 2) Through a Base pointer pointing to a Derived object:\n    SignalMeter* ptr = &peak;\n    ptr->display(); // virtual -> RUN-TIME dispatch calls PeakMeter::display()!\n    ptr->label();   // non-virtual -> STATIC binding calls SignalMeter::label()!\n    return 0;\n}",
              "expectedOutput": "SignalMeter: raw = 12.5 dB\nPeakMeter: peak = 18 dB\nPeakMeter: peak = 18 dB\nLabel: Base SignalMeter",
              "explanation": [
                "**Direct calls (`base.display()`, `peak.display()`):** each object calls its own class's definition directly.",
                "**Base pointer with `virtual` (`ptr->display()`):** `ptr` has static type `SignalMeter*` but points to a **`PeakMeter`** object, so run-time dispatch follows the **actual object type** and prints `PeakMeter: peak = 18 dB`.",
                "**Base pointer WITHOUT `virtual` (`ptr->label()`):** without `virtual`, C++ uses **static binding** based only on the pointer's declared type (`SignalMeter*`), printing `Label: Base SignalMeter` instead of `PeakMeter`'s version!",
                "**Safety habit:** always give a polymorphic base class a **`virtual` destructor** (`virtual ~SignalMeter() = default;`) so `delete ptr;` cleans up derived resources properly."
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "LO5 Signature-Mismatch Trap with Overriding",
              "text": "If `Base` declares `virtual void display() const;` and `Derived` accidentally writes `void display()` (missing `const`) or `void display(int x)`: **without `override`**, C++ silently treats it as a **different function** (hiding/overloading) rather than overriding — breaking run-time polymorphism! Adding **`override`** turns that silent bug into an immediate compile error."
            }
          ]
        }
      ]
    },
    {
      "id": "l7-7-3",
      "code": "7.3",
      "title": "Introduction to Vectors & Iterators",
      "examLOs": ["LO2"],
      "labLOs": [],
      "whyItMatters": "Part of **Exam Q2 (LO2, 12.5%)** and the bridge into Lecture 8's full STL coverage. Expect questions on initializing `std::vector<T>`, safe **`at()` bounds checking vs unchecked `[]`**, dynamic resizing (`push_back` / `pop_back`), and looping with **`vector<T>::iterator`** — especially knowing that **`end()` points one past the last element**.",
      "relatedTopics": [
        {
          "topicId": "l6-6-4",
          "reason": "Shows why `std::vector<T>` improves on fixed-size C-style arrays of objects from Lecture 6."
        },
        {
          "topicId": "l8-8-1",
          "reason": "Places `std::vector` inside the broader STL container taxonomy in Lecture 8."
        },
        {
          "topicId": "l8-8-2",
          "reason": "Expands Lecture 7's vector basics with capacity, insert/erase, and algorithms."
        }
      ],
      "subsections": [
        {
          "id": "7-3-1-vectors-init",
          "code": "7.3.1",
          "title": "What Is a Vector & Vector Initialization (Slides 22–23)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "A **`std::vector<T>`** (part of the **C++ Standard Template Library, STL**, requiring **`#include <vector>`**) works like a contiguous array storing elements of **the same type `T`**, except it is a class that **automatically reallocates memory dynamically** as elements are added or removed — you never call `new[]` or `delete[]` manually (Slide 22)."
            },
            {
              "type": "table",
              "title": "Vector Initialization Forms (Slides 22–23)",
              "headers": ["Syntax", "Resulting Contents", "Length (`size()`)"],
              "rows": [
                ["`vector<int> v;`", "Empty vector (ready for `push_back`)", "`0`"],
                ["`vector<int> x = {1, 2, 3, 4, 5};`", "`1, 2, 3, 4, 5` (copy-list initialization — Slide 23 Method 1)", "`5`"],
                ["`vector<int> y{1, 2, 3, 4, 5};`", "`1, 2, 3, 4, 5` (direct-list / brace initialization — Slide 23 Method 1)", "`5`"],
                ["`vector<int> z(5, 8);`", "`8, 8, 8, 8, 8` (length `5`, fill value `8` — Slide 23 Method 2)", "`5`"]
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Parentheses `()` vs Braces `{}` Trap!",
              "text": "**`vector<int> z(5, 8);`** creates **5 elements, each equal to `8`** (`{8, 8, 8, 8, 8}`). By contrast, **`vector<int> w{5, 8};`** uses an initializer list and creates only **2 elements**: `{5, 8}`! Always check brackets carefully when tracing vector code."
            }
          ]
        },
        {
          "id": "7-3-2-basic-ops",
          "code": "7.3.2",
          "title": "Basic Vector Operations (Slide 24)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Slide 24 summarizes the everyday member functions available on every `std::vector<T>` (plus **`empty()`**, the standard companion to `size()`):"
            },
            {
              "type": "table",
              "title": "Core std::vector<T> Member Functions (Slide 24)",
              "headers": ["Member Function", "What It Does", "Safety / Precondition"],
              "rows": [
                ["`push_back(val)`", "Appends `val` to the end of the vector (resizes automatically)", "Safe; increases `size()` by 1"],
                ["`pop_back()`", "Removes the last element (returns `void`, NOT the removed value)", "**Requires non-empty vector** (UB if empty!)"],
                ["`at(i)`", "Reads **or modifies** element at index `i`", "**Bounds-checked!** Throws `std::out_of_range` if `i >= size()`"],
                ["`v[i]`", "Reads **or modifies** element at index `i` (C-array syntax)", "**NO bounds check!** Invalid index = undefined behavior"],
                ["`size()`", "Returns the current number of elements (`size_t`)", "Always safe"],
                ["`empty()`", "Returns `true` if `size() == 0`, otherwise `false`", "Always safe — prefer over `size() == 0` before `front()`/`back()`/`pop_back()`"],
                ["`front()`", "Returns reference to the **first** element", "**Requires non-empty vector**"],
                ["`back()`", "Returns reference to the **last** element", "**Requires non-empty vector**"],
                ["`clear()`", "Removes **all** elements (`size()` becomes `0`)", "Always safe"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Demo — size(), empty(), front(), back(), [] & Range-Based for",
              "compilable": true,
              "code": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> x = {1, 2, 3, 4, 5};\n    vector<int> z(5, 8);\n\n    cout << \"x[2] = \" << x[2] << \", z[4] = \" << z[4] << endl;\n    cout << \"size = \" << x.size() << \", empty? \" << (x.empty() ? \"yes\" : \"no\") << endl;\n    cout << \"front = \" << x.front() << \", back = \" << x.back() << endl;\n\n    cout << \"range-for: \";\n    for (int val : x) {\n        cout << val << \" \";\n    }\n    cout << endl;\n\n    x.clear();\n    cout << \"after clear: size = \" << x.size() << \", empty? \" << (x.empty() ? \"yes\" : \"no\") << endl;\n    return 0;\n}",
              "expectedOutput": "x[2] = 3, z[4] = 8\nsize = 5, empty? no\nfront = 1, back = 5\nrange-for: 1 2 3 4 5 \nafter clear: size = 0, empty? yes",
              "explanation": [
                "Like arrays, vectors are **0-indexed**: `x[2]` is the 3rd element (`3`), and `z[4]` is the 5th element (`8`).",
                "Guard `front()`, `back()`, and `pop_back()` with `if (!v.empty())` whenever a vector might be empty."
              ]
            }
          ]
        },
        {
          "id": "7-3-3-push-pop-back",
          "code": "7.3.3",
          "title": "push_back() and pop_back() (Slide 25)",
          "collapsible": false,
          "blocks": [
            {
              "type": "code",
              "language": "C++",
              "title": "Slide 25 — Removing & Re-appending the Last Element",
              "compilable": true,
              "code": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> prime = {2, 3, 5, 7}; // Vector of first 4 primes\n\n    // Print out the vector\n    for (size_t i = 0; i < prime.size(); i++)\n        cout << prime[i] << \" \";\n    cout << endl;\n\n    prime.pop_back(); // Pop off the last element (7)\n    for (size_t i = 0; i < prime.size(); i++)\n        cout << prime[i] << \" \";\n    cout << endl;\n\n    prime.push_back(7); // Push 7 back onto the end\n    for (size_t i = 0; i < prime.size(); i++)\n        cout << prime[i] << \" \";\n    cout << endl;\n\n    return 0;\n}",
              "expectedOutput": "2 3 5 7 \n2 3 5 \n2 3 5 7",
              "explanation": [
                "`pop_back()` shrinks `prime.size()` from `4` to `3` by discarding `7` (it does **not** return `7` — read `prime.back()` first if you need the value!).",
                "`push_back(7)` grows the vector back to `{2, 3, 5, 7}` automatically without manual memory allocation.",
                "Using `size_t i` matches `prime.size()`'s unsigned return type and avoids signed/unsigned comparison warnings."
              ]
            }
          ]
        },
        {
          "id": "7-3-4-at-bounds-checking",
          "code": "7.3.4",
          "title": "Accessing & Modifying Elements Safely with at() (Slide 26)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Both `v[i]` and `v.at(i)` return a **reference** to element `i`, so you can read **and modify** elements with either. The critical difference (Slide 24): **`at()` performs runtime bounds checking and throws `std::out_of_range` on an invalid index**, whereas `[]` performs **NO bounds check** and triggers **undefined behavior** (silent corruption or crash)."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slide 26 — Reading & Modifying with at() (+ Safe Exception Catching)",
              "compilable": true,
              "code": "#include <iostream>\n#include <vector>\n#include <stdexcept>\nusing namespace std;\n\nint main() {\n    vector<int> prime = {2, 3, 5, 7}; // Valid indices: 0, 1, 2, 3\n\n    // Print using at()\n    for (size_t i = 0; i < prime.size(); i++)\n        cout << prime.at(i) << \" \";\n    cout << endl;\n\n    prime.at(3) = 11; // Modify the 4th element (index 3) to 11\n    for (size_t i = 0; i < prime.size(); i++)\n        cout << prime.at(i) << \" \";\n    cout << endl;\n\n    // Out-of-bounds proof: at(10) throws std::out_of_range safely!\n    try {\n        cout << prime.at(10) << endl;\n    } catch (const out_of_range&) {\n        cout << \"Caught std::out_of_range for index 10\" << endl;\n    }\n    return 0;\n}",
              "expectedOutput": "2 3 5 7 \n2 3 5 11 \nCaught std::out_of_range for index 10",
              "explanation": [
                "`prime.at(3) = 11;` overwrites the 4th element (`7` → `11`).",
                "`prime.at(10)` detects `10 >= 4` and throws `std::out_of_range` (from `<stdexcept>`), which the `catch` block handles cleanly — whereas `prime[10]` would read garbage memory with **undefined behavior**!"
              ]
            }
          ]
        },
        {
          "id": "7-3-5-and-7-3-6-iterators",
          "code": "7.3.5–7.3.6",
          "title": "Vector Iterators & Loop Traversal (Slides 27–28)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "A **vector iterator** behaves like a **pointer** that tracks the memory position of an element inside a `std::vector<T>`. Declare one with **`vector<T>::iterator iterName;`** (Slide 27). Two key functions anchor every iterator loop:"
            },
            {
              "type": "bullets",
              "title": "Core Iterator Rules (Slides 27–28)",
              "items": [
                "**`v.begin()`** returns an iterator pointing to the **first element** (index `0`).",
                "**`v.end()`** returns an iterator pointing **ONE PAST the last element** — it is a sentinel marker, **NOT a real element!** **Never dereference `*v.end()`** (undefined behavior).",
                "**`*iter` (dereference)** reads or modifies the value at the iterator's current element.",
                "**`++iter` / `iter++`** advances the iterator to the next element; stop the loop with **`iter != v.end()`**.",
                "**Last real element:** `v.end() - 1` points to the final element (only valid when `v` is **non-empty**!)."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slides 27–28 — begin(), end()-1, Dereferencing & Squaring Every Element",
              "compilable": true,
              "code": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Slide 27: accessing first and last elements via iterators (non-empty vector)\n    vector<int> prime = {2, 3, 5, 7, 11};\n    vector<int>::iterator iter;\n\n    iter = prime.begin();      // points to 2\n    cout << \"first = \" << *iter << endl;\n    iter = prime.end() - 1;    // end() is one-past-end, so end()-1 points to 11\n    cout << \"last  = \" << *iter << endl;\n\n    // Slide 28: iterating to print, square in-place, and print again\n    vector<int> x = {1, 2, 3, 4, 5};\n    for (iter = x.begin(); iter != x.end(); iter++)\n        cout << *iter << \" \";\n    cout << endl;\n\n    for (iter = x.begin(); iter != x.end(); iter++)\n        *iter = (*iter) * (*iter); // dereference to modify element in place!\n\n    for (iter = x.begin(); iter != x.end(); iter++)\n        cout << *iter << \" \";\n    cout << endl;\n\n    return 0;\n}",
              "expectedOutput": "first = 2\nlast  = 11\n1 2 3 4 5 \n1 4 9 16 25",
              "explanation": [
                "Because `end()` sits **one slot past the last element**, subtracting `1` (`prime.end() - 1`) steps back onto `11` (valid only when the vector is **non-empty**).",
                "Using `iter != x.end()` as the loop condition visits indices `0, 1, 2, 3, 4` and stops the moment `iter` reaches the one-past-the-end sentinel — **never dereferencing `end()`**.",
                "`*iter = (*iter) * (*iter);` modifies each element directly inside `x` through the iterator."
              ]
            },
            {
              "type": "callout",
              "variant": "note",
              "title": "Lecture 7 Complete Recap (Slide 30)",
              "text": "Confirm every one of these checkpoints before moving to Lecture 8:",
              "bullets": [
                "**Polymorphism** (*poly* = many, *morph* = forms): functions, operators, or interfaces behave differently based on context.",
                "**Function Overloading (compile-time):** same name, different parameter count/types (return type alone cannot overload).",
                "**Operator Overloading (compile-time):** `++` (prefix & dummy-`int` postfix), `+=` (in-place update; return `T&` for chaining), `+` / `-` / `%` (non-mutating binary returning a new object or scalar). Never forget the **5 non-overloadable operators** (`::`, `.`, `.*`, `sizeof`, `?:`) and why **`int + std::string` fails to compile**!",
                "**Function Overriding (run-time):** derived class redefines a `virtual` base-class function with a matching signature (`override`), dispatched dynamically via base pointer/reference.",
                "**Vectors & Iterators (`LO2`):** dynamic STL arrays (`#include <vector>`), `at()` bounds checking vs unchecked `[]`, `push_back`/`pop_back`, and `begin()`/`end()` (one-past-the-end) iterator loops."
              ]
            }
          ]
        }
      ]
    }
  ]
}/*JSON_END*/);
