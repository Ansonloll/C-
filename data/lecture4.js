window.CPP_GUIDE.registerLecture(/*JSON_START*/{
  "id": "l4",
  "number": 4,
  "title": "Functions, Memory and Strings",
  "sourceFile": "Lecture4 Functions, Memory and Strings.pdf",
  "slideCount": 67,
  "officialLOs": ["LO1", "LO2", "LO6"],
  "excludedNote": "Appendix A (Slides 62–67: Extra — Random Numbers) is intentionally omitted as non-examined extra material.",
  "overview": "Covers modular C++ functions (declarations, header guards, definitions, six-step call execution, early termination with `exit(0)`, and the prime-number refactoring example), call-by-value versus call-by-reference using both pointers and references (including the four pointer-safety scenarios, pre-increment tracing, and recursion), static stack versus dynamic heap memory management (`new`/`delete`, `new[]`/`delete[]`, dangling pointers, and memory leaks), and all nine core `std::string` functions (`length()`, `copy()`, `insert()`, `swap()`, `stoi()`, `append()`, `substr()`, `find()`, `replace()`) plus assignment, lexicographical comparison, and manual character counting.",
  "topics": [
    {
      "id": "l4-4-1a",
      "code": "4.1A",
      "title": "Function Declarations, Calls & Examples",
      "examLOs": ["LO1"],
      "labLOs": [],
      "whyItMatters": "Exam Q1 (LO1, 12.5%) expects you to read, debug, and structure modular C++ programs cleanly. Distinguishing declarations from definitions, protecting headers with include guards, knowing how calls jump and return on the stack, and catching `exit(0)` stopping execution early are essential fundamentals.",
      "relatedTopics": [
        {
          "topicId": "l1-1-4",
          "reason": "Connects header files (`.h`) and multi-file projects from Lecture 1 to function prototypes."
        },
        {
          "topicId": "l2-2-3a",
          "reason": "Reviews the primitive return and parameter types (`int`, `float`, `char`, `void`, `bool`) used in signatures."
        },
        {
          "topicId": "l4-4-1b",
          "reason": "Continues directly into call-by-value, call-by-reference, pointer safety scenarios, and recursion."
        }
      ],
      "subsections": [
        {
          "id": "4-1-1-declarations-definitions",
          "code": "4.1.1",
          "title": "Function Declarations & Definitions",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Functions are the heart of **procedural-oriented programming (POP)**: whenever a piece of code performs **one self-contained job** and can be reused, wrap it in a function. Putting logic inside well-named functions gives three immediate benefits (Slide 4): **write once, use many times**, **easier to read and fix**, and **easier to test**."
            },
            {
              "type": "table",
              "title": "Three Main Parts of a C++ Program Using Functions (Slide 5)",
              "headers": ["Part", "Purpose", "Where It Lives"],
              "rows": [
                ["**1. Function declaration** *(prototype)*", "Tells the compiler the function's name, return type, and parameter types so it knows how to call it", "At the top of the source `.cpp` file **or** inside a header (`.h`) file"],
                ["**2. Main body** (`main()`)", "Program entry point that coordinates work and calls your functions", "In the main `.cpp` source file"],
                ["**3. Function definition**", "Contains the actual implementation body `{ ... }` that executes when called", "At the end of the source file **or** in its own `.cpp` file"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Example 1 — Prototype at Top of Source File (Slide 6)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\n// 1. Function declaration (prototype)\nint printAndAdd(int x, int y);\n\n// 2. Main body\nint main() {\n    int result;\n    result = printAndAdd(3, 6); // function call (3 & 6 are arguments)\n    cout << \"Result in main: \" << result << endl;\n    return 0;\n}\n\n// 3. Function definition\nint printAndAdd(int x, int y) { // x & y are parameters\n    int z = x + y;\n    cout << \"In function printAndAdd: x + y = \" << z << endl;\n    return z;\n}",
              "expectedOutput": "In function printAndAdd: x + y = 9\nResult in main: 9",
              "explanation": [
                "Because the compiler reads top-to-bottom, line 5 declares `printAndAdd` *before* `main()` calls it on line 10 (notice the trailing semicolon `;` on a prototype).",
                "`3` and `6` at the call site are **arguments**; `x` and `y` in the function header are **parameters** that receive those values."
              ]
            },
            {
              "type": "paragraph",
              "text": "**Example 2 — Prototype in a Header File (Slides 7–8):** Larger multi-file programs place function declarations inside a `.h` header file protected by **include guards** (also called **header guards**), which prevent the same declaration from being pasted twice if multiple files `#include` the header."
            },
            {
              "type": "table",
              "title": "How Include Guards / Header Guards Work (Slide 7)",
              "headers": ["Directive", "Meaning"],
              "rows": [
                ["**`#ifndef PRINTANDADD_H`**", "\"If `PRINTANDADD_H` is **not** defined yet, keep reading the header...\""],
                ["**`#define PRINTANDADD_H`**", "\"...define `PRINTANDADD_H` now so future includes skip this block.\""],
                ["**`#endif`**", "\"End of the conditional header-guard block.\""]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Example 2 (Part I) — Header File: printAndAdd.h (Slide 7)",
              "compilable": false,
              "code": "#ifndef PRINTANDADD_H\n#define PRINTANDADD_H\n\n// 1. Function declaration\nint printAndAdd(int x, int y);\n\n#endif",
              "explanation": [
                "Save this file as `printAndAdd.h` in the same folder as `main.cpp`.",
                "Use **double quotes** (`#include \"printAndAdd.h\"`) for your own project headers, and **angle brackets** (`#include <iostream>`) for standard library headers."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Example 2 (Part II) — Source File: main.cpp (Slide 8)",
              "compilable": true,
              "setupFiles": {
                "printAndAdd.h": "#ifndef PRINTANDADD_H\n#define PRINTANDADD_H\nint printAndAdd(int x, int y);\n#endif\n"
              },
              "code": "#include <iostream>\n#include \"printAndAdd.h\" // Include the header file\nusing namespace std;\n\n// 2. Main body\nint main() {\n    int result;\n    result = printAndAdd(3, 6); // function call\n    cout << \"Result in main: \" << result << endl;\n    return 0;\n}\n\n// 3. Function definition\nint printAndAdd(int x, int y) {\n    int z = x + y;\n    cout << \"In function printAndAdd: x + y = \" << z << endl;\n    return z;\n}",
              "expectedOutput": "In function printAndAdd: x + y = 9\nResult in main: 9",
              "explanation": [
                "The preprocessor pastes the contents of `printAndAdd.h` at line 2, supplying the prototype before `main()` runs.",
                "The output is identical to Example 1 — only the location of the declaration changed."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Example 3 — Combined Declaration & Definition Above main() (Slide 9)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint printAndAdd(int x, int y) { // combined declaration & definition\n    int z = x + y;\n    cout << \"In function printAndAdd: x + y = \" << z << endl;\n    return z;\n}\n\nint main() {\n    int result;\n    result = printAndAdd(3, 6); // function call\n    cout << \"Result in main: \" << result << endl;\n    return 0;\n}",
              "expectedOutput": "In function printAndAdd: x + y = 9\nResult in main: 9",
              "explanation": [
                "Writing the complete function definition above `main()` acts as both declaration and definition, so no separate prototype is required.",
                "This is convenient for short single-file scripts, though multi-file engineering projects prefer header files (Example 2)."
              ]
            },
            {
              "type": "table",
              "title": "Anatomy of Function Declarations (Slides 10–12)",
              "headers": ["Prototype Example", "Return Type", "Function Name", "Parameters"],
              "rows": [
                ["`void printFloat(float x);`", "**`void`** — returns nothing to the caller", "`printFloat`", "`float x` — takes one `float` value"],
                ["`char *strcpy(char *dest, const char *src);`", "**`char *`** — returns a pointer to `char`", "`strcpy`", "`char *dest`, `const char *src` — destination pointer and read-only source pointer"]
              ]
            },
            {
              "type": "callout",
              "variant": "tip",
              "title": "Library Function Declarations",
              "text": "You write prototypes for **your own** functions. For standard library functions (such as `sqrt()` in `<cmath>` or `strcpy()` in `<cstring>`), the declarations are already provided inside the corresponding header file — you only need to `#include` it."
            }
          ]
        },
        {
          "id": "4-1-2-function-calls",
          "code": "4.1.2",
          "title": "Function Calls & the exit(0) Trap",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Whenever `main()` (or any other function) calls a helper function such as `printAndAdd(3, 6)`, the CPU pauses the caller, executes the callee on a new **call-stack frame**, and then resumes right where it left off. Slide 13 breaks this into **six steps**:"
            },
            {
              "type": "table",
              "title": "Six Steps During a Function Call (Slide 13)",
              "headers": ["Step", "Action", "Example: `main()` calls `printAndAdd(3, 6)`"],
              "rows": [
                ["**1**", "**Function call**", "`main()` invokes `printAndAdd(3, 6)`"],
                ["**2**", "**Save return address**", "CPU records the exact instruction in `main()` where execution must resume"],
                ["**3**", "**Copy arguments to stack**", "Values `3` and `6` are pushed into the callee's parameter slots (`x`, `y`)"],
                ["**4**", "**Jump to function code**", "Program counter jumps to the first statement of `printAndAdd`"],
                ["**5**", "**Run the function**", "Body executes (`int z = x + y;`, prints, prepares `z`)"],
                ["**6**", "**Resume at saved address**", "Return value `9` is sent back, stack frame is popped, and `main()` continues"]
              ]
            },
            {
              "type": "bullets",
              "items": [
                "**Arguments vs. parameters:** **Arguments** are the concrete expressions passed at the call site (`3, 6`); **parameters** are the variable names declared in the function signature (`int x, int y`).",
                "**Return values vs. `void`:** Non-`void` functions must send back a compatible value via `return expr;`. A **`void`** function returns no value — it may end naturally at `}` or exit *the current function only* early with `return;`."
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Exam Watch-Out — `exit(0)` Immediately Terminates the ENTIRE Program!",
              "text": "Do **not** confuse `return;` with **`exit(0);`** (from **`<cstdlib>`**). A `return` statement simply hands control back to the caller so the remaining lines in `main()` still run. By contrast, **`exit(0);` immediately terminates the whole program right there** — **any statements, `cout` lines, or function calls written after `exit(0)` NEVER execute**, even back in `main()`! (Also note: `exit(0)` skips running destructors for local stack objects in active functions.)"
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Tracing return vs. exit(0) — Code After exit(0) Never Runs",
              "compilable": true,
              "code": "#include <iostream>\n#include <cstdlib> // Required for exit()\nusing namespace std;\n\nvoid shutdownIfOverheat(int tempC) {\n    if (tempC >= 100) {\n        cout << \"CRITICAL \" << tempC << \"C — halting program!\\n\";\n        exit(0); // Immediately terminates ENTIRE process\n    }\n    cout << \"Temp OK: \" << tempC << \"C\\n\";\n}\n\nvoid logSummary() {\n    cout << \"Summary written.\\n\"; // NEVER reached after exit(0)\n}\n\nint main() {\n    shutdownIfOverheat(72);\n    shutdownIfOverheat(105);\n    logSummary();                          // SKIPPED!\n    cout << \"Back in main (unreachable)\\n\"; // SKIPPED!\n    return 0;\n}",
              "expectedOutput": "Temp OK: 72C\nCRITICAL 105C — halting program!",
              "explanation": [
                "On the first call (`72`), the `if` condition is false, so `shutdownIfOverheat` prints `Temp OK: 72C` and returns normally to `main()`.",
                "On the second call (`105`), `exit(0);` ends the entire program immediately — neither `logSummary()` nor `cout << \"Back in main...\"` ever executes."
              ]
            }
          ]
        },
        {
          "id": "4-1-3-prime-number",
          "code": "4.1.3",
          "title": "Function Example: Prime Number Generator",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**Task (Slide 14):** Find the first `N = 10` prime numbers (`2, 3, 5, 7, 11, 13, 17, 19, 23, 29`). **Key idea:** to test whether candidate `k` is prime, divide `k` only by the primes already discovered (`primes[0..count-1]`). If any divides `k` evenly (`k % primes[j] == 0`), `k` is **not** prime."
            },
            {
              "type": "table",
              "title": "Monolithic vs. Modular Prime Finder (Slide 14)",
              "headers": ["Approach", "Structure", "Readability & Reuse"],
              "rows": [
                ["**Without function call** *(Slide 15)*", "Nested `for` divisibility test sits directly inside `main()`", "Longer `main()`, harder to reuse the primality test elsewhere"],
                ["**With function call `isPrime()`** *(Slide 16)*", "`main()` delegates the divisibility test to `bool isPrime(int k, int primes[], int count)`", "Short, self-documenting loop; returns `false` early on first divisor"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Without Function Call — Monolithic Version (Slide 15)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    const int N = 10;          // how many primes we want\n    int primes[N];             // array to store the primes\n    int count = 0;             // how many primes we found\n\n    for (int k = 2; count < N; k++) { // stop when we have N primes\n        bool isPrime = true;\n        for (int j = 0; j < count; j++) {\n            if (k % primes[j] == 0) { // checking divisibility\n                isPrime = false;\n                break;                // stop: not prime\n            }\n        }\n        if (isPrime) {\n            cout << count << \" \" << k << endl; // print index and prime\n            primes[count] = k;                 // store the prime\n            count++;                           // move to next index\n        }\n    }\n    return 0;\n}",
              "expectedOutput": "0 2\n1 3\n2 5\n3 7\n4 11\n5 13\n6 17\n7 19\n8 23\n9 29",
              "explanation": [
                "When `k = 2`, `count` is `0`, so the inner loop executes zero times, `isPrime` stays `true`, and `2` is stored at `primes[0]`.",
                "For every later `k`, `break` exits the inner loop as soon as a prime divisor is found."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "With Function Call — Modular isPrime() Version (Slide 16)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\n// Function to check if a number is prime\nbool isPrime(int k, int primes[], int count) {\n    for (int j = 0; j < count; j++) {\n        if (k % primes[j] == 0) {\n            return false; // divisible: not prime\n        }\n    }\n    return true; // no divisors found: prime\n}\n\nint main() {\n    const int N = 10; // Number of primes to generate\n    int primes[N];    // Array to store prime numbers\n    int count = 0;    // Index for storing primes\n\n    for (int k = 2; count < N; k++) { // start from 2\n        if (isPrime(k, primes, count)) { // function call\n            cout << count << \" \" << k << endl;\n            primes[count] = k;\n            count++;\n        }\n    }\n    return 0;\n}",
              "expectedOutput": "0 2\n1 3\n2 5\n3 7\n4 11\n5 13\n6 17\n7 19\n8 23\n9 29",
              "explanation": [
                "`return false;` replaces both the flag variable `isPrime = false;` and `break;` — it exits `isPrime()` immediately when a divisor is found.",
                "`main()` now reads like plain English: *if `k` is prime, print and store it*."
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "l4-4-1b",
      "code": "4.1B",
      "title": "Call-by-Value, Call-by-Reference & Recursion",
      "examLOs": ["LO1"],
      "labLOs": [],
      "whyItMatters": "This is one of the highest-yield Exam Q1 (LO1, 12.5%) sections in the entire course. Expect code-tracing questions combining CBV vs CBR, pre-increment arguments like `func(++i)`, pointer-safety scenarios, `exit(0)` inside calls, and recursive factorial unwinding.",
      "relatedTopics": [
        {
          "topicId": "l2-2-6",
          "reason": "Connects pre-increment `++i` vs post-increment `i++` directly to CBV call-site tracing."
        },
        {
          "topicId": "l4-4-1a",
          "reason": "Builds on function prototypes, stack frames, and early `exit(0)` execution rules."
        },
        {
          "topicId": "l4-4-2",
          "reason": "Extends pointer fundamentals into heap allocation (`new[]`/`delete[]`) and memory leaks."
        },
        {
          "topicId": "l5-5-1",
          "reason": "Expands how function calls resolve variable scope, overloading, and reference parameters."
        }
      ],
      "subsections": [
        {
          "id": "4-1-4-cbv-vs-cbr",
          "code": "4.1.4",
          "title": "Call-by-Value (CBV) vs. Call-by-Reference (CBR)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "When passing variables into a function, **Call-by-Value (CBV)** sends an isolated **copy** of the value, so modifying the parameter inside the function never touches the caller's variable. **Call-by-Reference (CBR)** gives the function access to the caller's **original memory location** — either by passing a **pointer** (`&a` → `int *x`, Slides 18–24) or via a **C++ reference parameter** (`int &x`, Slides 25–26)."
            },
            {
              "type": "diagram",
              "diagramId": "cbv-vs-cbr",
              "title": "Stack Frame Comparison: Call-by-Value vs. Reference (&) vs. Pointer (*)",
              "caption": "CBV allocates a separate copy at a new address; C++ references create an alias to the caller's address; pointer parameters store `&x` and modify the caller through `*p`."
            },
            {
              "type": "bullets",
              "items": [
                "**CBV with literals (Slide 17):** Calling `printAndAdd(3, 6)` works because `3` and `6` are copied directly into local variables `x` and `y`.",
                "**Pointer CBR needs variables (Slide 18):** A literal like `3` has **no addressable variable slot**, so you cannot write `printAndAdd(&3, &6)`. You must declare variables first (`int a = 3, b = 6;`) and pass their addresses (`&a, &b`).",
                "**Inside the function (Slide 19):** With CBV, use `x` and `y` directly. With pointer CBR, **dereference** with `*x` and `*y` to read or write the caller's values."
              ]
            },
            {
              "type": "table",
              "title": "Sample I (CBV) vs. Sample II (Pointer CBR) (Slide 21)",
              "headers": ["Aspect", "Sample I: CBV", "Sample II: CBR (Pointer)"],
              "rows": [
                ["**Parameters**", "`int x, int y`", "`int *x, int *y`"],
                ["**Call in `main()`**", "`printAndAdd(a, b)`", "`printAndAdd(&a, &b)`"],
                ["**Use the values**", "`x + y`", "`*x + *y` *(dereference)*"],
                ["**Original changes?**", "**No** — only local copies change", "**Yes** — writes directly to `a` and `b`"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Sample I vs. Sample II Side-by-Side Definitions (Slides 19–20)",
              "compilable": false,
              "code": "// Sample I: CBV — x and y hold isolated copies\nint printAndAdd(int x, int y) {\n    int z = x + y;\n    cout << \"Inside function: x =\" << x << \", y =\" << y << \", z =\" << z << endl;\n    return z;\n}\n\n// Sample II: CBR (pointer) — x and y hold addresses\nint printAndAdd(int *x, int *y) {\n    int z = *x + *y; // dereferencing to get the caller's values\n    cout << \"Inside function: x =\" << *x << \", y =\" << *y << \", z =\" << z << endl;\n    return z;\n}",
              "explanation": [
                "Notice the only difference in arithmetic is `x + y` (direct copy) versus `*x + *y` (follow the pointer address to the original integer)."
              ]
            }
          ]
        },
        {
          "id": "4-1-5-example-cbv",
          "code": "4.1.5",
          "title": "Example: Call-by-Value (CBV) & Pre-Increment Tracing",
          "collapsible": false,
          "blocks": [
            {
              "type": "code",
              "language": "C++",
              "title": "CBV Example I — Overwriting Parameters Leaves Caller Unchanged (Slide 22)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\n// function definition (before main, so no separate declaration needed)\nint printAndAdd(int x, int y) {\n    int z = x + y;\n    cout << \"In function printAndAdd: x + y = \" << z << endl;\n    // Change x and y: does it change a and b in main()?\n    x = 100;\n    y = 100;\n    cout << \"In printAndAdd, after changing: x =\" << x << \", y =\" << y << endl;\n    return z;\n}\n\nint main() {\n    int a = 3, b = 6, z;\n    z = printAndAdd(a, b); // copies of a and b are sent\n    cout << \"Inside main function: a =\" << a << \", b =\" << b << \", z =\" << z << endl;\n    return 0;\n}",
              "expectedOutput": "In function printAndAdd: x + y = 9\nIn printAndAdd, after changing: x =100, y =100\nInside main function: a =3, b =6, z =9",
              "explanation": [
                "Inside `printAndAdd`, `x` and `y` are overwritten to `100`, yet back in `main()`, `a` is still **`3`** and `b` is still **`6`**.",
                "Only the returned value `z = 9` escapes back to `main()`."
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Exam Watch-Out — Tracing `func(i);` Followed by `func(++i);`!",
              "text": "Even when `func(int x)` is **Call-by-Value**, calling **`func(++i);`** evaluates **`++i` inside the CALLER's stack frame FIRST**! So the caller's `i` **IS incremented by 1 before** its new value is copied into `x`. Any modifications to `x` *inside* `func` still stay local and never change `i`. (Contrast with post-increment `func(i++);`, which passes the *old* value of `i` by copy and increments the caller's `i` right after reading it.)"
            },
            {
              "type": "code",
              "language": "C++",
              "title": "LO1 Trace Trap — func(i) Followed by func(++i) with CBV",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nvoid adjustReading(int val) {\n    val += 10; // modifies ONLY local copy 'val'\n    cout << \"inside adjustReading: val=\" << val << \"\\n\";\n}\n\nint main() {\n    int i = 5;\n    adjustReading(i);   // passes copy of 5; caller i stays 5\n    cout << \"after adjustReading(i):   i=\" << i << \"\\n\";\n\n    adjustReading(++i); // ++i updates caller i to 6 FIRST, then copies 6!\n    cout << \"after adjustReading(++i): i=\" << i << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "inside adjustReading: val=15\nafter adjustReading(i):   i=5\ninside adjustReading: val=16\nafter adjustReading(++i): i=6",
              "explanation": [
                "First call: `i` (`5`) is copied into `val`; `val += 10` prints `15`, while `main()`'s `i` remains `5`.",
                "Second call: **`++i` increments `main()`'s `i` from `5` to `6` BEFORE calling `adjustReading`**. `val` receives `6`, adds `10` → prints `16`, and `main()`'s `i` is now **`6`** (not `16`, and not `5`!)."
              ]
            }
          ]
        },
        {
          "id": "4-1-6-example-cbr",
          "code": "4.1.6",
          "title": "Example: Call-by-Reference (CBR) — Pointers & References",
          "collapsible": false,
          "blocks": [
            {
              "type": "code",
              "language": "C++",
              "title": "Example A — Changing Caller Variables via Pointers (Slide 23)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint printAndAdd(int *x, int *y) {\n    int z = *x + *y;\n    cout << \"In function printAndAdd: x + y = \" << z << endl;\n    // Change the values at the addresses: updates a and b in main()!\n    *x = 100;\n    *y = 100;\n    cout << \"In printAndAdd, after changing: x =\" << *x << \", y =\" << *y << endl;\n    return z;\n}\n\nint main() {\n    int a = 3, b = 6, z;\n    z = printAndAdd(&a, &b); // addresses of a and b are sent\n    cout << \"Inside main function: a =\" << a << \", b =\" << b << \", z =\" << z << endl;\n    return 0;\n}",
              "expectedOutput": "In function printAndAdd: x + y = 9\nIn printAndAdd, after changing: x =100, y =100\nInside main function: a =100, b =100, z =9",
              "explanation": [
                "Because `x` stores `&a` and `y` stores `&b`, assigning `*x = 100;` and `*y = 100;` permanently overwrites `a` and `b` inside `main()`.",
                "Notice `z` is still `9` because it was computed *before* `*x` and `*y` were overwritten."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Example B — Incrementing an Array in Place (Slide 24)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nvoid printArray(int *a, int N) {\n    for (int i = 0; i < N; i++) {\n        cout << i << \" \" << a[i] << endl;\n    }\n}\n\nvoid incrementArray(int *a, int N) {\n    for (int i = 0; i < N; i++) {\n        a[i]++; // modifies the original array elements in main()\n    }\n}\n\nint main() {\n    const int N = 6;\n    int arr[N] = {20, 15, 18, 33, 25, 13};\n    cout << \"Before increment\" << endl;\n    printArray(arr, N);\n    incrementArray(arr, N);\n    cout << \"After increment\" << endl;\n    printArray(arr, N);\n    return 0;\n}",
              "expectedOutput": "Before increment\n0 20\n1 15\n2 18\n3 33\n4 25\n5 13\nAfter increment\n0 21\n1 16\n2 19\n3 34\n4 26\n5 14",
              "explanation": [
                "Passing `arr` automatically passes `&arr[0]` (no `&` needed for array names!), so `incrementArray` mutates the original elements directly.",
                "Always pass the length `N` separately because the pointer `int *a` does not carry array size."
              ]
            },
            {
              "type": "paragraph",
              "text": "**Optional Third Way — C++ Reference Parameters (`int &x`, Slides 25–26):** Instead of passing pointers with `&` and dereferencing with `*`, C++ lets a parameter become an **alias** (another name) for the caller's variable. Converting Example A from pointers to references changes **exactly 3 places**:"
            },
            {
              "type": "table",
              "title": "Converting Pointer CBR to Reference CBR (Slide 25)",
              "headers": ["Location", "Pointer Version (Slide 23)", "Reference Version (Slides 25–26)"],
              "rows": [
                ["**1. Parameters**", "`int *x, int *y`", "`int &x, int &y`"],
                ["**2. Call in `main()`**", "`printAndAdd(&a, &b)`", "`printAndAdd(a, b)` *(remove `&`)*"],
                ["**3. Function body**", "`*x`, `*y`", "`x`, `y` *(remove every `*`)*"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "CBR Using C++ References (&) — Clean Modern Style (Slide 26)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint printAndAdd(int &x, int &y) { // CBR (& means reference alias)\n    int z = x + y;                // no * needed\n    cout << \"In function printAndAdd: x + y = \" << z << endl;\n    x = 100;                      // directly modifies a in main()\n    y = 100;                      // directly modifies b in main()\n    cout << \"In printAndAdd, after changing: x = \" << x << \", y = \" << y << endl;\n    return z;\n}\n\nint main() {\n    int a = 3, b = 6, z;\n    z = printAndAdd(a, b);        // no & in the call\n    cout << \"Inside main: a = \" << a << \", b = \" << b << \", z = \" << z << endl;\n    return 0;\n}",
              "expectedOutput": "In function printAndAdd: x + y = 9\nIn printAndAdd, after changing: x = 100, y = 100\nInside main: a = 100, b = 100, z = 9",
              "explanation": [
                "Matches the terminal output shown on Slide 26 exactly (note Slide 26 omits the source-code box on the slide; this listing reconstructs it directly from Slide 25's 3-step conversion task).",
                "References cannot be null or accidentally left uninitialized, making them safer than raw pointers for standard CBR parameters."
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Exam Trace Alert — CBR Combined with `exit(0)`",
              "text": "When tracing a CBR function that also calls `exit(0);` inside a branch, carefully check **which line runs first**: any reference/pointer mutations *before* `exit(0)` still update the caller's variable in memory, **but** any `cout` or subsequent calls back in `main()` after that call **never print** because the process terminates immediately!"
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Tracing CBR Mutation Followed by exit(0)",
              "compilable": true,
              "code": "#include <iostream>\n#include <cstdlib>\nusing namespace std;\n\nvoid clampAndCheck(int &voltage) {\n    voltage = 0; // modifies caller's variable BEFORE exit(0)\n    cout << \"Tripped! voltage set to \" << voltage << \"\\n\";\n    exit(0);     // stops entire program right here\n}\n\nint main() {\n    int railV = 24;\n    clampAndCheck(railV);\n    cout << \"After call: railV=\" << railV << \"\\n\"; // NEVER executes!\n    return 0;\n}",
              "expectedOutput": "Tripped! voltage set to 0",
              "explanation": [
                "Only the line inside `clampAndCheck` prints; `After call: railV=0` is never reached because `exit(0)` ends the entire program before returning to `main()`."
              ]
            }
          ]
        },
        {
          "id": "4-1-7-limitations-scenarios",
          "code": "4.1.7",
          "title": "Limitations of CBV & the Four Pointer Scenarios",
          "collapsible": false,
          "blocks": [
            {
              "type": "bullets",
              "items": [
                "**Limitation 1 — CBV cannot copy a whole array (Slide 27):** CBV only copies single values (`int`, `float`, `char`). An array name decays to the **address of its first element**, so passing an array always behaves like CBR (`void incrementArray(int *a, int N);`).",
                "**Limitation 2 — A function can `return` only a single value (Slide 28):** To send **multiple outputs** back to the caller, pass output variables by reference/pointer so the function writes directly into caller memory."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Returning Multiple Values via Pointer CBR (Slide 28)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nvoid sumAndProduct(int x, int y, int *sum, int *product) {\n    *sum = x + y;     // write result into s in main()\n    *product = x * y; // write result into p in main()\n}\n\nint main() {\n    int s, p;\n    sumAndProduct(3, 6, &s, &p); // 3 & 6: copies; &s & &p: addresses\n    cout << \"Sum = \" << s << \", product = \" << p << endl;\n    return 0;\n}",
              "expectedOutput": "Sum = 9, product = 18",
              "explanation": [
                "`x` and `y` are read-only inputs passed by **CBV**; `sum` and `product` are output addresses passed by **CBR**.",
                "Notice Slide 28's source code had `\"Sum =\"` while its output screenshot displays `Sum = 9, product = 18` — shown here cleanly matching the screenshot."
              ]
            },
            {
              "type": "table",
              "title": "Complete Summary: CBV vs. CBR (Slide 29)",
              "headers": ["Aspect", "Call-by-Value (CBV)", "Call-by-Reference (CBR)"],
              "rows": [
                ["**What is sent**", "A **copy** of the value", "The **address** (or alias)"],
                ["**Modify the original?**", "**No** — only the local copy changes", "**Yes** — original variable changes"],
                ["**Arrays**", "Whole array is **not** copied", "Passes the address of element `[0]`"],
                ["**Return > 1 value**", "Not possible directly", "**Yes**, via output variable addresses/references"],
                ["**Syntax**", "`int a`", "`int *a` *(pointer)* or `int &a` *(reference)*"],
                ["**Memory usage**", "**Higher** (copies consume extra memory)", "**Lower** (no copy, just address/alias passed)"]
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "When Can We Pass a Pointer to a CBR Function? (Slide 30)",
              "text": "Before passing *any* pointer into a CBR function, ask **both** questions: **(1)** Is the pointer pointing to a variable or array that **exists (memory allocated)**? **(2)** Is that variable or array **initialized (given a valid value)**? Dereferencing a pointer to nowhere causes **undefined behavior (UB)** — wrong answers or sudden crashes."
            },
            {
              "type": "table",
              "title": "The Four Pointer Scenarios (Slides 31–32)",
              "headers": ["Scenario", "Code Pattern", "Memory Allocated?", "Initialized?", "Verdict & Slide 32 Output"],
              "rows": [
                ["**1**", "`int p = 3, q = 6;` → `printAndAdd(&p, &q);`", "Yes (`p`, `q`)", "Yes (`3`, `6`)", "**SAFE** — prints `x = 3, y = 6, z = 9` → `r1 = 9`"],
                ["**2**", "`int arr[5];` → `printAndAdd(arr, &arr[1]);`", "Yes (`arr[5]`)", "**No** (indeterminate)", "**UNSAFE** — may not crash, but result can be **garbage** *(happened to print `0` on Slide 32, NOT guaranteed!)*"],
                ["**3**", "`int c[3] = {1, 2, 3};` → `printAndAdd(c, &c[1]);`", "Yes (`c[3]`)", "Yes (`1, 2, 3`)", "**SAFE** — prints `x = 1, y = 2, z = 3` → `r3 = 3`"],
                ["**4**", "`int *e, *f;` → `printAndAdd(e, f);`", "**No** (wild pointers)", "**No**", "**DANGEROUS (UB)** — random addresses! **Crashed silently after `r3 = 3` on Slide 32** before printing `r4`"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "All Four Scenarios from Slide 31 (Reference Only — Do NOT Run Scenarios 2 & 4!)",
              "compilable": false,
              "code": "int printAndAdd(int *x, int *y); // CBR declaration\nint main() {\n    // Scenario 1: Both variables exist and have values -> SAFE\n    int p = 3, q = 6, r1 = printAndAdd(&p, &q);\n\n    // Scenario 2: Array allocated, values NOT initialized -> UNSAFE (garbage)\n    int arr[5], r2 = printAndAdd(arr, &arr[1]);\n\n    // Scenario 3: Array exists & values are initialized -> SAFE\n    int c[3] = {1, 2, 3}, r3 = printAndAdd(c, &c[1]);\n\n    // Scenario 4: Pointers NOT initialized -> DANGEROUS (UB / crash)\n    int *e, *f, r4 = printAndAdd(e, f);\n    return 0;\n}",
              "explanation": [
                "On Slide 32's screenshot, Scenario 1 printed `r1 = 9`, Scenario 2 printed `r2 = 0` (pure luck — uninitialized stack values are indeterminate!), Scenario 3 printed `r3 = 3`, and **Scenario 4 crashed the process immediately before `Result r4 =` ever printed**."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Safe Runnable Proof — Fixing Scenarios 2 & 4 Properly",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint printAndAdd(int *x, int *y) {\n    int z = *x + *y;\n    cout << \"Inside function: x = \" << *x << \", y = \" << *y << \", z = \" << z << endl;\n    return z;\n}\n\nint main() {\n    // Scenario 1 (SAFE): initialized variables\n    int p = 3, q = 6, r1 = printAndAdd(&p, &q);\n    cout << \"Result r1 = \" << r1 << endl;\n\n    // Scenario 2 FIXED: zero-initialize array with {} before passing!\n    int arr[5] = {}, r2 = printAndAdd(arr, &arr[1]);\n    cout << \"Result r2 (fixed) = \" << r2 << endl;\n\n    // Scenario 3 (SAFE): initialized array\n    int c[3] = {1, 2, 3}, r3 = printAndAdd(c, &c[1]);\n    cout << \"Result r3 = \" << r3 << endl;\n\n    // Scenario 4 FIXED: point e and f at real, initialized variables\n    int *e = &p, *f = &c[2], r4 = printAndAdd(e, f);\n    cout << \"Result r4 (fixed) = \" << r4 << endl;\n    return 0;\n}",
              "expectedOutput": "Inside function: x = 3, y = 6, z = 9\nResult r1 = 9\nInside function: x = 0, y = 0, z = 0\nResult r2 (fixed) = 0\nInside function: x = 1, y = 2, z = 3\nResult r3 = 3\nInside function: x = 3, y = 3, z = 6\nResult r4 (fixed) = 6",
              "explanation": [
                "Adding `= {}` fixes Scenario 2 deterministically (guaranteed zeros instead of accidental stack memory).",
                "Binding `int *e = &p, *f = &c[2];` guarantees both pointers hold valid, initialized addresses before dereferencing."
              ]
            }
          ]
        },
        {
          "id": "4-1-8-recursive-functions",
          "code": "4.1.8",
          "title": "Recursive Functions",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "A **recursive function** is a function that **calls itself** to solve a large problem by breaking it into smaller versions of the same problem. Every valid recursive function needs **two parts** (Slide 33): a **base case** (stopping rule) and a **recursive case** (self-call moving strictly closer to the base case)."
            },
            {
              "type": "table",
              "title": "Factorial Recurrence Structure (Slide 33)",
              "headers": ["Part", "Formula", "Rule"],
              "rows": [
                ["**Base case** *(stop)*", "`0! = 1`", "When `n == 0`, stop recursing and return `1` directly"],
                ["**Recursive case** *(repeat)*", "`n! = n × (n − 1)!`", "For `n >= 1`, multiply `n` by `factorial(n - 1)`"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Recursive Factorial Example (Slide 34)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\n// unsigned long long: stores very large non-negative integers\nunsigned long long int factorial(unsigned long long int n) {\n    if (n == 0)                       // base case: stop\n        return 1;                     // 0! = 1\n    else\n        return n * factorial(n - 1);  // recursive case: call itself\n}\n\nint main() {\n    // Print factorials of 0 to 9\n    for (int i = 0; i < 10; i++) {\n        cout << i << \"! = \" << factorial(i) << endl;\n    }\n    return 0;\n}",
              "expectedOutput": "0! = 1\n1! = 1\n2! = 2\n3! = 6\n4! = 24\n5! = 120\n6! = 720\n7! = 5040\n8! = 40320\n9! = 362880",
              "explanation": [
                "Each recursive call pauses on its own call-stack frame waiting for `factorial(n - 1)` to return before multiplying by `n`.",
                "`unsigned long long int` prevents overflow for larger factorials (note even 64-bit unsigned overflows above `20!`)."
              ]
            },
            {
              "type": "table",
              "title": "Call-Stack Unwinding Trace for factorial(4)",
              "headers": ["Phase", "Active Call", "Action / Returned Value"],
              "rows": [
                ["**Winding (push)**", "`factorial(4)`", "Needs `4 * factorial(3)` — pushed onto stack"],
                ["**Winding (push)**", "`factorial(3)`", "Needs `3 * factorial(2)` — pushed onto stack"],
                ["**Winding (push)**", "`factorial(2)`", "Needs `2 * factorial(1)` — pushed onto stack"],
                ["**Winding (push)**", "`factorial(1)`", "Needs `1 * factorial(0)` — pushed onto stack"],
                ["**Base case**", "`factorial(0)`", "**Returns `1`** — starts unwinding!"],
                ["**Unwinding (pop)**", "`factorial(1)` → `2` → `3` → `4`", "`1*1 = 1` → `2*1 = 2` → `3*2 = 6` → **`4*6 = 24`**"]
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Exam Watch-Out — Missing Base Case = Stack Overflow!",
              "text": "Without a reachable **base case**, every recursive call pushes a brand-new frame onto the call stack until the program runs out of stack memory and **crashes with a stack overflow**. Watch out for passing a negative number into `unsigned` parameters (it wraps to a huge positive number and never hits `0` cleanly!)."
            }
          ]
        }
      ]
    },
    {
      "id": "l4-4-2",
      "code": "4.2",
      "title": "Memory Management",
      "examLOs": ["LO2"],
      "labLOs": [],
      "whyItMatters": "Exam Q2 (LO2, 12.5%) evaluates software robustness and resource management. Knowing the difference between automatic stack storage and manual heap allocation (`new`/`delete`, `new[]`/`delete[]`), preventing dangling pointers, and explaining why memory leaks exhaust RAM and skip destructors are core LO2 marks.",
      "relatedTopics": [
        {
          "topicId": "l4-4-1b",
          "reason": "Connects raw pointer variables and stack frames directly to pointers targeting heap blocks."
        },
        {
          "topicId": "l5-5-2c",
          "reason": "Extends dynamic memory management to class constructors and destructors."
        },
        {
          "topicId": "l6-6-2",
          "reason": "Shows how classes allocate dynamic buffers safely and release them inside destructors."
        },
        {
          "topicId": "l9-9-3",
          "reason": "Explains how STL containers (`vector`, `string`) automate dynamic resizing without manual leaks."
        }
      ],
      "subsections": [
        {
          "id": "4-2-1-static-memory",
          "code": "4.2.1",
          "title": "Static Memory Allocation",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "In C++, memory is assigned to variables in two ways (Slide 35): **static allocation** (size fixed **before** the program runs, at compile time) and **dynamic allocation** (size chosen **while** the program runs, at runtime)."
            },
            {
              "type": "bullets",
              "items": [
                "**Fixed at compile time (Slide 36):** `int x[5];` reserves 5 uninitialized integers (`? ? ? ? ?` — unknown garbage values), while `int y[] = {3, 0, -1, 2, 2, 9};` lets the compiler fix the size at `6`.",
                "**Automatic creation & cleanup:** Stack memory is allocated automatically when the declaration runs and **freed automatically** when execution reaches the enclosing block's closing brace **`}`** (out of scope).",
                "**Key limitation:** The array size **cannot grow or change** while the program executes."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Static Array Allocation & Automatic Scope Lifetime (Slide 36)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int y[] = {3, 0, -1, 2, 2, 9}; // fixed size = 6 at compile time\n    int count = sizeof(y) / sizeof(y[0]);\n\n    for (int i = 0; i < count; i++) {\n        cout << \"y[\" << i << \"] = \" << y[i] << \"\\n\";\n    }\n    // Block ends: y is automatically freed from the stack (no delete needed)\n    return 0;\n}",
              "expectedOutput": "y[0] = 3\ny[1] = 0\ny[2] = -1\ny[3] = 2\ny[4] = 2\ny[5] = 9",
              "explanation": [
                "Because `y` is initialized with 6 integers, the compiler locks its size to 6 × `sizeof(int)` bytes on the stack.",
                "When `main()` exits at `}`, `y`'s stack frame is reclaimed automatically."
              ]
            }
          ]
        },
        {
          "id": "4-2-2-dynamic-memory",
          "code": "4.2.2",
          "title": "Dynamic Memory Allocation, Dangling Pointers & Memory Leaks",
          "collapsible": false,
          "blocks": [
            {
              "type": "diagram",
              "diagramId": "memory-layout",
              "title": "Four-Segment C++ Memory Layout: Stack, Heap, Static & Code",
              "caption": "Local pointers (`x`, `y`, `z`) live on the stack (auto-freed at `}`), while memory allocated with `new` / `new[]` lives on the heap and persists until freed manually with `delete` / `delete[]`."
            },
            {
              "type": "paragraph",
              "text": "**Dynamic memory allocation** requests memory from the **heap** at **runtime** using **`new`** (single object) or **`new[]`** (array whose length `n` can come from user input or a file). Crucially, the pointer variable itself sits on the **stack**, pointing to the array on the **heap** (Slide 37). Heap memory is **NOT freed automatically** — you must explicitly return it with **`delete`** or **`delete[]`**."
            },
            {
              "type": "table",
              "title": "Dynamic Allocation Pairing Rules & Variants",
              "headers": ["Allocation", "What It Creates on Heap", "Required Deallocation"],
              "rows": [
                ["`int *p = new int(42);`", "One `int` initialized to `42`", "**`delete p;`** *(no brackets)*"],
                ["`int *x = new int[5];`", "Array of 5 **uninitialized** `int`s (`? ? ? ? ?`)", "**`delete[] x;`** *(with brackets)*"],
                ["`int *y = new int[6]();`", "Array of 6 **zero-initialized** `int`s (`0 0 0 0 0 0`)", "**`delete[] y;`** *(with brackets)*"],
                ["`int *z = new int[n];`", "Array of `n` `int`s (size chosen at runtime!)", "**`delete[] z;`** *(with brackets)*"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Dynamic Allocation & Proper Cleanup (Slide 37 + Single Object + nullptr)",
              "compilable": true,
              "stdin": "4\n",
              "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // Single object on heap\n    int *single = new int(42);\n\n    // Zero-initialized heap array of 6 ints\n    int *y = new int[6]();\n\n    // Runtime-sized waveform buffer\n    int n = 0;\n    cin >> n; // reads 4\n    int *z = new int[n];\n    for (int i = 0; i < n; i++) {\n        z[i] = (i + 1) * 10;\n    }\n\n    cout << \"*single = \" << *single << \"\\n\";\n    cout << \"y[0..5] = \";\n    for (int i = 0; i < 6; i++) cout << (i > 0 ? \" \" : \"\") << y[i];\n    cout << \"\\nz[0..\" << (n - 1) << \"] = \";\n    for (int i = 0; i < n; i++) cout << (i > 0 ? \" \" : \"\") << z[i];\n    cout << \"\\n\";\n\n    // Free EVERYTHING using the matching delete form, then null pointers!\n    delete single;  single = nullptr;\n    delete[] y;     y = nullptr;\n    delete[] z;     z = nullptr;\n    return 0;\n}",
              "expectedOutput": "*single = 42\ny[0..5] = 0 0 0 0 0 0\nz[0..3] = 10 20 30 40",
              "explanation": [
                "Adding empty parentheses `()` in `new int[6]()` zero-initializes every element safely, unlike plain `new int[5]` which leaves indeterminate garbage.",
                "Rule: pair **`new` → `delete`** and **`new[]` → `delete[]`**, never mixing the two.",
                "Assigning **`nullptr`** right after freeing prevents accidental **dangling-pointer** dereferences or double deletes (`delete nullptr;` is a guaranteed safe no-op)."
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Exam Watch-Out (LO2) — Memory Leaks, Skipped Destructors & Dangling Pointers",
              "text": "**Memory Leak (Slide 38):** Occurs whenever heap memory allocated with `new` / `new[]` is **never released** with `delete` / `delete[]` (or when you overwrite the only pointer to that block, or return early before freeing). The leaked memory stays locked until the program exits — inside loops or long-running engineering software, leaks can **exhaust all available RAM** and crash the system. Even worse, for dynamically allocated **class objects**, forgetting `delete` **skips the object's destructor**, leaking secondary resources like open files or buffers! **Dangling Pointer:** After `delete[] x;`, `x` still holds the old freed address — reading/writing `*x` or deleting `x` twice is **undefined behavior**. Fix both habits: always match every `new`/`new[]` with `delete`/`delete[]`, then set the pointer to **`nullptr`**."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Classic Memory Leak & Dangling Pointer Traps (Do NOT Do This!)",
              "compilable": false,
              "code": "void leakyBuffer() {\n    int *x = new int[5]; // allocates 5 ints on the heap\n    x[0] = 99;\n    // forgot delete[] x; -> x vanishes at '}', heap block is LEAKED!\n}\n\nvoid danglingExample() {\n    int *p = new int(10);\n    delete p;            // heap memory freed, but p still holds the old address!\n    // *p = 20;          // UNDEFINED BEHAVIOR (dangling pointer write)\n    // delete p;         // UNDEFINED BEHAVIOR (double free)\n    p = nullptr;         // FIX: clear pointer immediately after delete\n}",
              "explanation": [
                "In `leakyBuffer()`, the local stack pointer `x` disappears when the function returns, leaving the heap block unreachable forever until the OS closes the program.",
                "Setting `p = nullptr;` after `delete p;` eliminates dangling pointers so any subsequent accidental `delete p;` is harmless."
              ]
            },
            {
              "type": "table",
              "title": "Static vs. Dynamic Memory Allocation (Slide 39)",
              "headers": ["Dimension", "Static Memory Allocation", "Dynamic Memory Allocation"],
              "rows": [
                ["**When allocated**", "Before program runs (**compile time**)", "During program execution (**run time**)"],
                ["**Size**", "Must be **fixed** in the code", "Can be **decided at runtime** (e.g., user input `n`)"],
                ["**Memory segment**", "**Stack** (or Global/Static segment)", "**Heap** *(pointer itself is on the stack)*"],
                ["**Deallocation / lifetime**", "**Automatically freed** when variable goes out of scope `}`", "**Manually freed** using `delete` / `delete[]`"],
                ["**Example**", "`int x[5];`", "`int *x = new int[5];`"],
                ["**Primary hazard**", "Cannot resize; huge arrays risk stack overflow", "**Memory leak** (skipped `delete` / destructor) & **dangling pointer**"]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "l4-4-3",
      "code": "4.3",
      "title": "C++ String Functions",
      "examLOs": ["LO1"],
      "labLOs": [],
      "whyItMatters": "Exam Q1 (LO1, 12.5%) heavily tests `std::string` tracing and debugging: off-by-one `substr(pos, len)` ranges, misusing `copy()` on a `std::string` instead of a `char[]` buffer, forgetting `#include <string>` or `std::`, and counting characters manually without `strlen()`.",
      "relatedTopics": [
        {
          "topicId": "l2-2-5",
          "reason": "Connects string literals and escape sequences (`\\n`, `\\0`) to `std::string` objects."
        },
        {
          "topicId": "l3-3-1",
          "reason": "Contrasts raw null-terminated `char[]` C-strings with self-managing `std::string` objects."
        },
        {
          "topicId": "l5-5-1",
          "reason": "Links `std::string` methods and overloaded operators (`+`, `==`, `[]`) to classes and operator overloading."
        }
      ],
      "subsections": [
        {
          "id": "4-3-overview-assign-compare",
          "code": "4.3.1–4.3.2",
          "title": "std::string Basics, Assigning & Comparing Strings",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "C++ provides **`std::string`** inside **`#include <string>`** to replace fragile raw `char[]` arrays (Slide 40). Internally, `std::string` manages its own dynamic memory (`new` / `delete[]` under the hood) so you do not manually allocate or resize it. You can also use familiar operators such as **`=`**, **`+`**, **`==`**, **`<`**, **`>`**, and **`[]`** — powered by **operator overloading** (covered later in the course)."
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Compile-Error Trap — Missing `#include <string>` or `std::` / `using namespace std;`",
              "text": "Always put **`#include <string>`** at the top of any file using `string` or `stoi()`. Some compilers pull `<string>` in indirectly via `<iostream>`, so code *without* `#include <string>` can appear to work on one machine and **fail to compile** on another! Likewise, omitting **both** `using namespace std;` and the **`std::`** prefix triggers an immediate compile error (`'string' was not declared in this scope`)."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Intentional Compile Error — Missing std:: / using namespace std;",
              "expectCompileError": true,
              "code": "#include <iostream>\n#include <string>\n// Missing: using namespace std; (or std::string prefix!)\n\nint main() {\n    string label = \"SENSOR_OK\"; // ERROR: 'string' was not declared in this scope\n    cout << label << \"\\n\";      // ERROR: 'cout' was not declared in this scope\n    return 0;\n}",
              "errorMessage": "error: 'string' was not declared in this scope; did you mean 'std::string'?\nerror: 'cout' was not declared in this scope; did you mean 'std::cout'?",
              "explanation": [
                "Standard C++ library names (`string`, `cout`, `getline`, `stoi`) live inside namespace **`std`**.",
                "Fix by writing either `using namespace std;` or qualifying each name (`std::string`, `std::cout`)."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "4.3.1 Assigning & Concatenating Strings (Slide 50)",
              "compilable": true,
              "code": "#include <iostream>\n#include <string> // string library\nusing namespace std;\n\nint main() {\n    string str1 = \"EEEE\", str2 = \"2065\", str3; // str3 starts empty \"\"\n    str3 = str1 + str2;                        // assign & concatenate\n    cout << \"str1: \" << str1 << endl;\n    cout << \"str2: \" << str2 << endl;\n    cout << \"str3: \" << str3 << endl;\n    return 0;\n}",
              "expectedOutput": "str1: EEEE\nstr2: 2065\nstr3: EEEE2065",
              "explanation": [
                "Default-declaring `string str3;` creates an **empty string** (`\"\"`, length `0`), unlike uninitialized `int` variables which hold garbage.",
                "`str1 + str2` creates the concatenated text `\"EEEE2065\"` without altering `str1` or `str2`."
              ]
            },
            {
              "type": "paragraph",
              "text": "**4.3.2 Comparing Strings (Slides 51–52):** `std::string` supports **`==`**, **`!=`**, **`<`**, **`<=`**, **`>`**, **`>=`**, and **`.compare()`** (returns `0` when equal, `< 0` if smaller, `> 0` if larger). Strings are compared **character by character in ASCII / dictionary order** — so **`'A'` (65) < `'Z'` (90) < `'a'` (97) < `'z'` (122)** (comparison is **case-sensitive**!)."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "4.3.2 Comparing Strings — Example A & .compare() (Slide 51)",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string str4 = \"ABC\", str5 = \"XYZ\";\n    if (str4 < str5)\n        cout << \"str4 is less than str5\" << endl;\n    else if (str4 == str5)\n        cout << \"str4 is equal to str5\" << endl;\n    else\n        cout << \"str4 is more than str5\" << endl;\n\n    // Equivalent check using .compare(): negative means str4 < str5\n    cout << \"str4.compare(str5) < 0 ? \" << (str4.compare(str5) < 0) << endl;\n    return 0;\n}",
              "expectedOutput": "str4 is less than str5\nstr4.compare(str5) < 0 ? 1",
              "explanation": [
                "Comparing the very first characters `'A'` vs `'X'`, `'A'` comes earlier in ASCII/dictionary order, so `\"ABC\" < \"XYZ\"` is `true`.",
                "`str4.compare(str5)` returns a negative integer when `str4 < str5`, `0` when equal, and a positive integer when `str4 > str5`."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "4.3.2 Sorting Two Names Alphabetically — Example B (Slide 52)",
              "compilable": true,
              "stdin": "Mario\nLuigi\n",
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string name1, name2;\n    getline(cin, name1); // read whole line (supports spaces)\n    getline(cin, name2);\n\n    cout << \"The names sorted alphabetically:\\n\";\n    if (name1 < name2)\n        cout << name1 << endl << name2 << endl;\n    else if (name1 > name2)\n        cout << name2 << endl << name1 << endl;\n    else\n        cout << \"You entered the same names twice.\\n\";\n    return 0;\n}",
              "expectedOutput": "The names sorted alphabetically:\nLuigi\nMario",
              "explanation": [
                "Because `\"Mario\" > \"Luigi\"` (`'M'` comes after `'L'`), the `else if` branch prints `Luigi` first and `Mario` second."
              ]
            }
          ]
        },
        {
          "id": "4-3-ref-table",
          "code": "4.3",
          "title": "Complete Reference: All 9 C++ String Functions (Slides 41–49)",
          "collapsible": false,
          "blocks": [
            {
              "type": "table",
              "title": "All 9 Exam-Required std::string Functions",
              "headers": ["Function & Signature", "What It Does", "Modifies Calling String?", "Key Exam Detail / Gotcha"],
              "rows": [
                ["**`length()`** / **`size()`**", "Returns the number of characters in the string", "No", "`size()` does the exact same job as `length()`"],
                ["**`copy(char *s, len, pos)`**", "Copies `len` chars starting at `pos` **OUT** into raw `char[]` buffer `s`", "No", "**Does NOT add `'\\0'`**! Destination **must** be `char*`, NOT `std::string`"],
                ["**`insert(pos, str, start_pos, len)`** *(or `insert(pos, str)`)*", "Inserts `len` chars of `str` (from `start_pos`) into this string at `pos`", "**Yes**", "Shifts existing chars from `pos` onward to the right"],
                ["**`a.swap(b)`**", "Exchanges the contents of strings `a` and `b`", "**Yes (both)**", "Both `a` and `b` change; works cleanly even if lengths differ"],
                ["**`stoi(str)`**", "Converts numeric text into an **`int`**", "No", "Standalone function `std::stoi(str)` (NOT member `str.stoi()`); `stoi(\"abc\")` throws `std::invalid_argument` runtime error!"],
                ["**`append(str)`** *(+ overloads)*", "Adds text to the **end** of the string", "**Yes**", "`greeting += \" World\"` achieves the same result"],
                ["**`substr(pos, len)`**", "Returns a new substring of **`len` characters** starting at **`pos`**", "No", "**`len` is a COUNT, NOT an end index!** (0-based `pos`)"],
                ["**`find(str)`**", "Returns starting index of first match, or **`string::npos`** if missing", "No", "**Case-sensitive**; spaces count; check `pos != string::npos`"],
                ["**`replace(pos, len, str)`**", "Replaces `len` chars starting at `pos` with `str`", "**Yes**", "New text `str` may be shorter or longer than `len`"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "All 9 String Functions in Action (Slides 41–49 Examples)",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    // 1. length() / size() (Slide 41)\n    string name = \"Hello\";\n    cout << \"1. length=\" << name.length() << \", size=\" << name.size() << \"\\n\";\n\n    // 2. copy(char*, len, pos) (Slide 42) — MUST null-terminate manually!\n    string word = \"Foundation\";\n    char buffer[6];\n    word.copy(buffer, 5, 0);\n    buffer[5] = '\\0';\n    cout << \"2. copy: \" << buffer << \"\\n\";\n\n    // 3. insert(pos, str, start_pos, len) (Slide 43)\n    string s1 = \"SuperWorld\", s2 = \"Mario\";\n    s1.insert(5, s2, 0, 5);\n    cout << \"3. insert: \" << s1 << \"\\n\";\n\n    // 4. swap() (Slide 44)\n    string a = \"Beans\", b = \"Jelly\";\n    a.swap(b);\n    cout << \"4. swap: \" << a << \" \" << b << \"\\n\";\n\n    // 5. stoi() (Slide 45) — note: stoi(\"abc\") throws an exception!\n    string numStr = \"123\";\n    int num = stoi(numStr);\n    cout << \"5. stoi+1: \" << (num + 1) << \"\\n\";\n\n    // 6. append() (Slide 46)\n    string greeting = \"Hello\";\n    greeting.append(\" World\");\n    cout << \"6. append: \" << greeting << \"\\n\";\n\n    // 7. substr(pos, len) (Slide 47)\n    string course = \"Electrical and Electronics Engineering\";\n    cout << \"7. substr: \" << course.substr(0, 10) << \" | \" << course.substr(27, 11) << \"\\n\";\n\n    // 8. find() (Slide 48) — case-sensitive; spaces count\n    string sentence = \"Hello World!\";\n    size_t pos = sentence.find(\"World\");\n    if (pos != string::npos) {\n        cout << \"8. find 'World' at index: \" << pos << \"\\n\";\n    }\n\n    // 9. replace(pos, len, str) (Slide 49)\n    size_t pos2 = sentence.find(\"Hello\");\n    if (pos2 != string::npos) {\n        sentence.replace(pos2, 5, \"Hi\");\n        cout << \"9. replace: \" << sentence << \"\\n\";\n    }\n    return 0;\n}",
              "expectedOutput": "1. length=5, size=5\n2. copy: Found\n3. insert: SuperMarioWorld\n4. swap: Jelly Beans\n5. stoi+1: 124\n6. append: Hello World\n7. substr: Electrical | Engineering\n8. find 'World' at index: 6\n9. replace: Hi World!",
              "explanation": [
                "Matches every single hidden `?` output box across Lecture 4 Slides 41–49: `5`, `Found`, `SuperMarioWorld`, `Jelly Beans`, `124`, `Hello World`, `Electrical` / `Engineering`, `6`, and `Hi World!`.",
                "Always guard `replace()` and `substr()` indices returned by `find()` with **`if (pos != string::npos)`** so a failed search never crashes your program."
              ]
            }
          ]
        },
        {
          "id": "4-3-deep-dives",
          "code": "4.3.3–4.3.7",
          "title": "Detailed Examples, Box Traces & Critical String Traps",
          "collapsible": false,
          "blocks": [
            {
              "type": "code",
              "language": "C++",
              "title": "4.3.3 copy() Overwriting the Front of a char[] Buffer (Slides 53–54)",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string str1 = \"abcdefghijklm\"; // C++ string\n    char str2[] = \"0123456789\";    // C string (10 digits + '\\0')\n    cout << \"String 1: \" << str1 << endl;\n    cout << \"String 2: \" << str2 << endl;\n\n    // Copy 3 characters from str1 starting at index 5 ('f','g','h') into str2[0..2]\n    str1.copy(str2, 3, 5);\n    cout << \"String 2 after copy: \" << str2 << endl;\n    return 0;\n}",
              "expectedOutput": "String 1: abcdefghijklm\nString 2: 0123456789\nString 2 after copy: fgh3456789",
              "explanation": [
                "Parameter order of `copy` is **`(destCharBuf, len, startPos)`** — note `len` comes **BEFORE** `pos`, the *opposite* order of `substr(pos, len)`!",
                "`str1[5..7]` is `'f','g','h'`, overwriting `str2[0..2]` (`'0','1','2'`). Slots `str2[3..10]` (`\"3456789\\0\"`) remain completely untouched — which is the only reason printing `str2` stopped safely at the existing `'\\0'`!"
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Critical Exam Trap — `copy()` CANNOT Append Into a `std::string`!",
              "text": "`str.copy(charBuf, len, pos)` copies characters **OUT of** `str` into a raw **`char[]`** array — it does **NOT** accept a `std::string` destination and does **NOT** append `'\\0'` automatically. Writing `str1.copy(otherString, 3, 0)` is a **compile error**! To copy or append onto another `std::string`, use **`append()`**, **`+=`**, or **`insert()`** instead."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Intentional Compile Error — Passing std::string to copy()",
              "expectCompileError": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string src = \"TELEMETRY\";\n    string dst = \"LOG:\";\n    src.copy(dst, 4, 0); // ERROR: copy() expects char*, NOT std::string!\n    cout << dst << \"\\n\";\n    return 0;\n}",
              "errorMessage": "error: cannot convert 'std::string' to 'char*' in argument passing to 'std::string::copy(char*, size_t, size_t)'",
              "explanation": [
                "The first parameter of `std::string::copy` is a raw `char*` pointer — there is no overload taking `std::string`.",
                "Fix: `dst.append(src, 0, 4);` (produces `\"LOG:TELE\"`) or copy into a `char buf[5];` and add `buf[4] = '\\0';`."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "4.3.4 insert() Character-Shift Example (Slides 55–56)",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string str1 = \"abcdefghijklm\"; // C++ string\n    char str2[] = \"0123456789\";    // C string (char array)\n    cout << \"String 1: \" << str1 << endl;\n    cout << \"String 2: \" << str2 << endl;\n\n    // At index 1 of str1, insert 5 characters of str2 starting at str2[3] (\"34567\")\n    str1.insert(1, str2, 3, 5);\n    cout << \"String 1 after insert: \" << str1 << endl;\n    return 0;\n}",
              "expectedOutput": "String 1: abcdefghijklm\nString 2: 0123456789\nString 1 after insert: a34567bcdefghijklm",
              "explanation": [
                "Because `str2` is a `char[]` C-string, C++ implicitly converts it to a temporary `std::string` so `insert(size_t pos, const std::string& src, size_t start_pos, size_t len)` selects `str2[3..7]` (`\"34567\"`) and splices it right before `str1[1]` (`'b'`).",
                "Unlike `copy()`, `insert()` **grows** `str1` by shifting `'b'..'m'` to the right — no characters are overwritten!"
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "4.3.5 swap() Exchanging Two Strings (Slides 57–58)",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    // Both styles are valid: string buyer(\"money\"); OR string buyer = \"money\";\n    string buyer(\"money\");\n    string seller(\"goods\");\n    cout << \"Before the swap, buyer has \" << buyer\n         << \" and seller has \" << seller << endl;\n\n    seller.swap(buyer); // swap the text of the two strings\n    cout << \"After the swap, buyer has \" << buyer\n         << \" and seller has \" << seller << endl;\n    return 0;\n}",
              "expectedOutput": "Before the swap, buyer has money and seller has goods\nAfter the swap, buyer has goods and seller has money",
              "explanation": [
                "*Note on lecture numbering:* Slide 2 (Outline) and Slide 58's breadcrumb contain a typo (`\"4.4.5 swap()\"`); Slide 57 gives the true section number **`4.3.5 swap()`**.",
                "`buyer.swap(seller)` and `seller.swap(buyer)` produce the exact same result — both objects exchange contents in constant time."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "4.3.6 append() — 7 Calls (6 Overloads) Shown on Slide 59",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string str;                             // empty string\n    string str2 = \"Writing\";\n    string str3 = \"print 10 and then 5 more\";\n\n    str.append(str2);                       // \"Writing\"\n    str.append(str3, 6, 3);                 // \"10 \"\n    str.append(\"dots are cool\", 5);         // first 5 chars: \"dots \"\n    str.append(\"here: \");                   // plain text: \"here: \"\n    str.append(10, '.');                    // \"..........\" (10 dots)\n    str.append(str3.begin() + 8, str3.end()); // index 8 to end: \" and then 5 more\"\n    str.append(5, '.');                     // \".....\" (5 dots)\n\n    cout << str << endl;\n    return 0;\n}",
              "expectedOutput": "Writing10 dots here: .......... and then 5 more.....",
              "explanation": [
                "Notice there is **no space** between `Writing` and `10` because `str2` ends with `'g'` and `str3[6]` is `'1'`.",
                "Notice `str.append(str3, 6, 3)` extracts `str3[6..8]` = `\"10 \"` (including the trailing space), while `str3.begin() + 8` starts at the space before `\"and\"`, yielding `\" and then 5 more\"`."
              ]
            },
            {
              "type": "table",
              "title": "Step-by-Step Build of str in Slide 59",
              "headers": ["Call", "Added Fragment", "Running Result Length"],
              "rows": [
                ["`str.append(str2)`", "`\"Writing\"`", "7"],
                ["`str.append(str3, 6, 3)`", "`\"10 \"`", "10"],
                ["`str.append(\"dots are cool\", 5)`", "`\"dots \"`", "15"],
                ["`str.append(\"here: \")`", "`\"here: \"`", "21"],
                ["`str.append(10, '.')`", "`\"..........\"`", "31"],
                ["`str.append(str3.begin() + 8, str3.end())`", "`\" and then 5 more\"`", "47"],
                ["`str.append(5, '.')`", "`\".....\"`", "52"]
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Critical Exam Trap — `substr(pos, len)` Uses LENGTH, Not End Index!",
              "text": "**`pos` is 0-based**, and **`len` is the NUMBER OF CHARACTERS to take** — **NOT** the ending index! For `str = \"abcdefghijklm\"`, calling **`str.substr(7, 3)`** starts at index `7` (`'h'`) and grabs **3 characters** (`'h'`, `'i'`, `'j'` → `\"hij\"`). Reading `3` as an end index or assuming 1-based indexing is one of the most frequent Exam Q1 debugging errors!"
            },
            {
              "type": "code",
              "language": "C++",
              "title": "4.3.7 substr(pos, len) Index Trace (Slide 60)",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string str = \"abcdefghijklm\"; // indices 0..12\n    cout << str.substr(7, 3) << endl; // start at 7 ('h'), take 3 -> hij\n    cout << str.substr(0, 5) << endl; // start at 0 ('a'), take 5 -> abcde\n    cout << str.substr(9, 4) << endl; // start at 9 ('j'), take 4 -> jklm\n    return 0;\n}",
              "expectedOutput": "hij\nabcde\njklm",
              "explanation": [
                "Character index map: `0:a 1:b 2:c 3:d 4:e 5:f 6:g 7:h 8:i 9:j 10:k 11:l 12:m`.",
                "`substr(9, 4)` reads indices `9, 10, 11, 12` (`jklm`) — stopping right before the end."
              ]
            }
          ]
        },
        {
          "id": "4-3-manual-counting",
          "code": "4.3+",
          "title": "Exam Pattern: Manual Character Counting Without strlen()",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Exam questions sometimes forbid calling **`strlen()`** (or `.length()`), asking you to count characters manually. With a **`std::string`**, iterate cleanly with a **range-based `for` loop**; with a raw **C-style string (`char[]`)**, advance an index until you hit the null terminator **`'\\0'`**."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Counting Characters & Delimiters Manually Without strlen()",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    // 1. std::string — range-for loop (no strlen() or .length())\n    string packet = \"TEMP_24C_OK\";\n    int totalChars = 0;\n    int underscores = 0;\n    for (char ch : packet) {\n        totalChars++;\n        if (ch == '_') {\n            underscores++;\n        }\n    }\n    cout << \"std::string chars=\" << totalChars\n         << \", underscores=\" << underscores << \"\\n\";\n\n    // 2. C-style string — stop at null terminator '\\0'\n    char rawTag[] = \"CH01\";\n    int cLen = 0;\n    while (rawTag[cLen] != '\\0') {\n        cLen++;\n    }\n    cout << \"C-string chars=\" << cLen << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "std::string chars=11, underscores=2\nC-string chars=4",
              "explanation": [
                "The range-for loop visits every character in `packet` exactly once, counting `11` total characters and `2` underscore delimiters.",
                "For raw `char[]`, the `while` loop stops as soon as `rawTag[cLen] == '\\0'`, giving `4` — the exact character count excluding the null terminator."
              ]
            }
          ]
        }
      ]
    }
  ]
}/*JSON_END*/);
