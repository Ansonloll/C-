window.CPP_GUIDE.registerLecture(/*JSON_START*/{
  "id": "l3",
  "number": 3,
  "title": "Type Casting, IO and Data Handling",
  "sourceFile": "Lecture3 Type Casting, IO and Data Handling.pdf",
  "slideCount": 53,
  "officialLOs": ["LO1", "LO6"],
  "excludedNote": null,
  "overview": "Covers C-style strings, pointers, and 2D char/int arrays (plus passing arrays to functions and partially initialized string arrays), implicit vs explicit type casting (including integer division and ASCII conversion), command-line inputs via argc and argv, preprocessor directives and function-like macro traps, and complete file and console stream I/O — ifstream, ofstream, fstream, stream state flags, open modes such as ios::app, structured record loops, and fixing the classic cin >> / getline() newline bug.",
  "topics": [
    {
      "id": "l3-3-1",
      "code": "3.1",
      "title": "Strings, Pointers & 2D Arrays",
      "examLOs": ["LO1"],
      "labLOs": [],
      "whyItMatters": "Understanding how C-style strings, `char*` pointers, 2D arrays, and array-to-pointer decay work in memory prevents garbage output, crashes, and subtle off-by-one bugs in Exam Q1 (LO1, 12.5%). It is also essential preparation for `argv` (`char**`) in Section 3.3 and dynamic memory in Lecture 4.",
      "relatedTopics": [
        {
          "topicId": "l2-2-5",
          "reason": "Connects string literals and the trailing null terminator `\\0` to `char` arrays and pointers."
        },
        {
          "topicId": "l4-4-1b",
          "reason": "Builds on pointer basics and address-of `&` when comparing call-by-value and call-by-reference."
        },
        {
          "topicId": "l4-4-3",
          "reason": "Contrasts raw C-style `char` arrays with higher-level `std::string` methods."
        }
      ],
      "subsections": [
        {
          "id": "3-1-strings-pointers",
          "code": "3.1",
          "title": "Strings & Pointers Basics",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "In low-level C and C++, a **C-style string** is simply a contiguous array of `char` values ending with the null terminator **`'\\0'`** (ASCII value `0`). A **pointer** is a variable that stores a **memory address** rather than a direct character or number: declaring `char *s1;` means `s1` holds an address, while **dereferencing** with `*s1` accesses the character stored at that address."
            },
            {
              "type": "table",
              "title": "Comparing char, char*, and char[] in Memory (Lecture 3 Slides 4–8)",
              "headers": ["Declaration", "What It Is", "Memory Size", "Initial State", "Safe with `cout <<`?"],
              "rows": [
                ["`char c;`", "Single character variable", "**1 byte**", "Uninitialized (`?` — indeterminate garbage value)", "Unsafe until assigned a value"],
                ["`char *s1;`", "Pointer holding the memory address of a `char`", "**4 bytes** (32-bit) or **8 bytes** (64-bit)", "Uninitialized (points to a random address `?`)", "**NO — Undefined Behavior!**"],
                ["`char s2[] = \"Hello\";`", "Array of 6 characters (`'H','e','l','l','o','\\0'`)", "**6 bytes** (5 letters + `'\\0'`)", "Initialized with null-terminated text", "**YES** — prints `Hello`"]
              ]
            },
            {
              "type": "bullets",
              "items": [
                "**Address-of (`&`) and aliasing (Slide 9):** After `c = 'Q'; s1 = &c;`, the address of `c` is stored inside `s1`. Now **`*s1`** and **`s1[0]`** are both **aliases** for `c` — assigning `*s1 = 'W';` directly changes `c` to `'W'`.",
                "**Array size vs pointer size (Slide 12):** Writing `char s2[] = \"Hello\";` and `char str[] = \"Hello\";` declares **two arrays** with identical contents. `sizeof(s2)` and `sizeof(str)` both return **`6`** (5 letters + `'\\0'`), whereas `sizeof(s1)` returns the pointer's own size (`4` or `8` bytes)."
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Exam Watch-Out — Why `cout << s1;` Prints Garbage Text (Slides 10–11)",
              "text": "Even *after* `c = 'Q'; s1 = &c;`, **`std::cout << s1;` compiles but is UNSAFE.** The `<<` operator treats any `char*` as a null-terminated C-string and keeps reading byte after byte past `c` until it happens to encounter a `'\\0'` in adjacent memory — producing random garbage (like `Qù≈f╪W` on Slide 11) or crashing! Only print `char*` with `cout <<` when it points to a properly `'\\0'`-terminated string (like `s2`); to print the single char `c` via `s1`, write **`cout << *s1;`**, not `cout << s1;`."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Lecture 3 Slide 11 Unsafe Pattern (Garbage Output Demo)",
              "compilable": false,
              "code": "char c = 'Q';\nchar *s1 = &c;               // Points to ONE char (no '\\0' after it!)\ncout << \"c   = \" << c << '\\n';   // Safe: prints Q\ncout << \"*s1 = \" << *s1 << '\\n'; // Safe: prints Q\ncout << \"s1  = \" << s1 << '\\n';  // UNSAFE (UB): prints Q followed by garbage bytes!\n// Slide 11 screenshot output:\n//   Before: c=Q\n//   Before: *s1=Q\n//   Before: s1=Qù≈f╪W   <-- garbage text until a random '\\0' byte",
              "explanation": [
                "Because `c` occupies only **1 byte** with no trailing `'\\0'`, passing `s1` directly to `cout <<` over-reads unrelated stack memory.",
                "Always dereference (`*s1` or `s1[0]`) when printing a pointer that points to a single character."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Safe Pointer Aliasing & C-String Array Sizes (Slides 9 & 12)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    char c = 'Q';\n    char *s1 = &c;          // s1 stores the address of c\n    char s2[] = \"Hello\";    // 6-byte array: 'H','e','l','l','o','\\0'\n    char str[] = \"Hello\";   // Separate 6-byte array with identical contents\n\n    cout << \"Before: c=\" << c << \", *s1=\" << *s1 << \", s1[0]=\" << s1[0] << \"\\n\";\n    *s1 = 'W';              // Modify c through the pointer alias\n    cout << \"After:  c=\" << c << \", *s1=\" << *s1 << \"\\n\";\n\n    cout << \"s2: \" << s2 << \", sizeof(s2) = \" << sizeof(s2) << \"\\n\";\n    cout << \"str: \" << str << \", sizeof(str) = \" << sizeof(str) << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "Before: c=Q, *s1=Q, s1[0]=Q\nAfter:  c=W, *s1=W\ns2: Hello, sizeof(s2) = 6\nstr: Hello, sizeof(str) = 6",
              "explanation": [
                "Line 6 binds `s1` to `&c`, making both `*s1` and `s1[0]` direct aliases for `c`.",
                "Line 11 writes `'W'` to `*s1`, which updates `c` in place — confirming both read `'W'` afterwards.",
                "Lines 14–15 print both arrays safely (each ends with `'\\0'`) and confirm `sizeof` equals **6 bytes**, not 5."
              ]
            }
          ]
        },
        {
          "id": "3-1-1-2d-string-arrays",
          "code": "3.1.1",
          "title": "2D String Arrays (char[rows][cols])",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "A **2D `char` array** such as `char a[3][6]` stores multiple C-strings in a rectangular grid: **3 rows**, each holding up to **6 characters** (5 visible letters **plus 1 byte for `'\\0'`**). Indexing with a single bracket (`a[0]`) selects an entire row (which behaves like a null-terminated C-string), while double brackets (`a[row][col]`) select a single `char`."
            },
            {
              "type": "table",
              "title": "Memory Grid of char a[3][6] = {\"abcde\", \"fghij\", \"klmno\"} (Slide 14)",
              "headers": ["Row", "Col `[0]`", "Col `[1]`", "Col `[2]`", "Col `[3]`", "Col `[4]`", "Col `[5]`"],
              "rows": [
                ["**`a[0]`** *(1st row)*", "`'a'`", "`'b'`", "`'c'`", "`'d'`", "`'e'`", "`'\\0'`"],
                ["**`a[1]`** *(2nd row)*", "`'f'`", "`'g'`", "`'h'`", "`'i'`", "`'j'`", "`'\\0'`"],
                ["**`a[2]`** *(3rd row)*", "`'k'`", "`'l'`", "`'m'`", "`'n'`", "`'o'`", "`'\\0'`"]
              ]
            },
            {
              "type": "bullets",
              "items": [
                "`a[0]` refers to the entire 1st row (`'a', 'b', 'c', 'd', 'e', '\\0'`), so `cout << a[0]` prints `abcde`.",
                "`a[0][0]` accesses the 1st row, 1st column → `'a'`.",
                "`a[2][0]` accesses the 3rd row, 1st column → `'k'`.",
                "**Column size rule:** For a 5-character string literal, the column count **must be at least 6** to leave room for `'\\0'` (otherwise the compiler reports an initializer-string-too-long error)."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Declaring & Indexing a 2D char Array (Slides 13–14)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 3 rows x 6 chars (5 letters + '\\0' per row)\n    char a[3][6] = {\"abcde\", \"fghij\", \"klmno\"};\n    cout << \"a[0] = \" << a[0] << \"\\n\";\n    cout << \"a[1] = \" << a[1] << \"\\n\";\n    cout << \"a[2] = \" << a[2] << \"\\n\";\n    cout << \"a[0][0] = \" << a[0][0] << \", a[2][0] = \" << a[2][0] << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "a[0] = abcde\na[1] = fghij\na[2] = klmno\na[0][0] = a, a[2][0] = k",
              "explanation": [
                "Each row decays to a `char*` pointing at column `0` of that row; because column `5` holds `'\\0'`, `cout << a[row]` stops cleanly at the end of each word.",
                "Remember C++ uses **zero-based indexing**: row 3 is index `2` and column 1 is index `0`, so `a[2][0]` is `'k'`."
              ]
            }
          ]
        },
        {
          "id": "3-1-2-2d-int-arrays",
          "code": "3.1.2",
          "title": "Initializing 2D int Arrays",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "A **2D `int` array** organizes integers in **rows and columns** (`type name[rows][cols]`), stored contiguously in memory in **row-major order** (all elements of row 0, then row 1, then row 2). Nested brace lists make each row crystal clear — and if you omit trailing values inside an initializer list, C++ automatically zero-initializes them."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "2D int Array Initialization & Access (Slide 15)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a[3][4] = {\n        {0, 1, 2, 3},\n        {4, 5, 6, 7},\n        {8, 9, 10, 11}\n    };\n    cout << \"a[0][0] = \" << a[0][0] << \"\\n\";\n    cout << \"a[1][1] = \" << a[1][1] << \"\\n\";\n    cout << \"a[2][2] = \" << a[2][2] << \"\\n\";\n    cout << \"a[2][3] = \" << a[2][3] << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "a[0][0] = 0\na[1][1] = 5\na[2][2] = 10\na[2][3] = 11",
              "explanation": [
                "First index selects the **row** (`0..2`), second index selects the **column** (`0..3`).",
                "To process every element of a 2D array, pair an outer loop over rows with an inner loop over columns."
              ]
            }
          ]
        },
        {
          "id": "3-1-passing-partial-arrays",
          "code": "3.1+",
          "title": "Passing Arrays to Functions & Partially Initialized String Arrays",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "When you pass an array into a function, **it decays into a pointer to its first element (`&arr[0]`)**. Inside the function, the original array length is lost (`sizeof(arr)` returns pointer size, e.g., `8` bytes on 64-bit systems — *not* the total array bytes), so you must **always pass the array's `size` as a separate parameter**."
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Major LO1 Trap — Partially Initialized `string` Arrays",
              "text": "If you declare **`string arr[7] = {\"A\", \"B\", \"C\", \"D\", \"E\", \"F\"};`** (6 initializers for 7 slots), C++ does **NOT** leave `arr[6]` as garbage and does **NOT** shrink the array to 6! Instead, every omitted trailing element is **default/value-initialized**: **`\"\"` (empty string)** for `std::string`, and **`0`** for `int`/`double`. Looping `for (int i = 0; i < 7; i++) cout << arr[i] << '\\n';` prints **6 text lines followed by 1 blank line**!"
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Passing a Partially Initialized string Array to a Function",
              "compilable": true,
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\n// Array decays to a pointer here, so size must be passed separately\nvoid printChannels(const string channels[], int size) {\n    for (int i = 0; i < size; i++) {\n        cout << \"[\" << i << \"] = \\\"\" << channels[i] << \"\\\"\\n\";\n    }\n}\n\nint main() {\n    const int SIZE = 7;\n    // Only 6 initializers provided for a 7-element array:\n    // element [6] is automatically initialized to \"\" (empty string).\n    string sensorNames[SIZE] = {\"CH0\", \"CH1\", \"CH2\", \"CH3\", \"CH4\", \"CH5\"};\n\n    printChannels(sensorNames, SIZE);\n    cout << \"element[6].empty() = \" << (sensorNames[6].empty() ? \"true\" : \"false\") << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "[0] = \"CH0\"\n[1] = \"CH1\"\n[2] = \"CH2\"\n[3] = \"CH3\"\n[4] = \"CH4\"\n[5] = \"CH5\"\n[6] = \"\"\nelement[6].empty() = true",
              "explanation": [
                "`printChannels` accepts `const string channels[]` (identical to `const string* channels`) and `int size` so it knows how many elements to visit.",
                "Because `sensorNames` has capacity `7` but only `6` initializers, slot `[6]` becomes the empty string `\"\"` — printing it without quotes outputs a blank line!",
                "Note: for **built-in** arrays (`int scores[7];` with *no* `{}` initializer), local elements hold indeterminate garbage; only adding a brace initializer (even `{}` or partial `{1, 2}`) guarantees trailing elements become `0`."
              ]
            },
            {
              "type": "callout",
              "variant": "tip",
              "title": "Passing 2D Arrays to Functions",
              "text": "When passing a 2D array to a function (e.g., `void show(int grid[][4], int rows)`), you may omit the **first** dimension (rows), but you **MUST specify all remaining column dimensions** (`[4]`) so the compiler knows how many elements to skip to jump from row `i` to row `i + 1`."
            }
          ]
        }
      ]
    },
    {
      "id": "l3-3-2",
      "code": "3.2",
      "title": "Type Casting",
      "examLOs": ["LO1"],
      "labLOs": [],
      "whyItMatters": "Integer division bugs like `5 / 9 == 0` and unintended truncation from `float` to `int` are among the most common Exam Q1 (LO1, 12.5%) code-tracing traps. Knowing exactly when C++ promotes types implicitly versus how to apply `static_cast<T>(x)` and ASCII `char`↔`int` casting locks in easy marks.",
      "relatedTopics": [
        {
          "topicId": "l2-2-3a",
          "reason": "Reviews the primitive types (`int`, `float`, `double`, `char`) and ranges involved in casting."
        },
        {
          "topicId": "l2-2-6",
          "reason": "Expands arithmetic operators and precedence rules governing integer vs floating-point division."
        }
      ],
      "subsections": [
        {
          "id": "3-2-1-fahrenheit-celsius",
          "code": "3.2.1",
          "title": "Converting Fahrenheit to Celsius (The 5/9 Trap)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "The temperature conversion formula is **`C = (5 / 9) × (F - 32)`**, where `32°F → 0°C` and `212°F → 100°C`. Lecture 3 Slides 16–21 walk through four versions to expose one of C++'s most famous beginner bugs: **dividing two `int` literals performs integer division and drops the fraction**."
            },
            {
              "type": "table",
              "title": "The Four Lecture 3 Fahrenheit-to-Celsius Versions (Slides 17–21)",
              "headers": ["Version", "Formula Written", "Formatting", "Result for `F = 0, 20, 40, 100`", "Why"],
              "rows": [
                ["**Sample Code I** *(Bug)*", "`C = 5/9*(F-32);`", "Default", "`-0, -0, 0, 0`", "`5/9` is `int / int` = **`0`** before multiplying `(F-32)`!"],
                ["**Sample Code II** *(Still buggy)*", "`C = 5/9*(F-32);`", "`fixed << setprecision(2)` (`<iomanip>`)", "`-0.00, -0.00, 0.00, 0.00`", "Output formatting only displays 2 decimals; it does **not** fix integer division"],
                ["**Sample Code III** *(Fixed via literal)*", "`C = 5.0f/9*(F-32);` *(or `5.0/9`)*", "Default", "`-17.7778, -6.66667, 4.44444, 37.7778`", "`5.0f` is `float`, so compiler implicitly promotes `9` to `float`"],
                ["**Sample Code IV** *(Fixed via cast)*", "`C = static_cast<float>(5)/9*(F-32);`", "`fixed << setprecision(2)`", "`-17.78, -6.67, 4.44, 37.78`", "Explicitly casts `5` to `float` so division keeps fractional precision"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Comparing Buggy 5/9 vs 5.0/9 vs static_cast<float>(5)/9",
              "compilable": true,
              "code": "#include <iostream>\n#include <iomanip> // Required for fixed & setprecision\nusing namespace std;\n\nint main() {\n    float temps[] = {0, 20, 40, 60, 80, 100};\n    cout << fixed << setprecision(2);\n    cout << \"F\\tBug(5/9)\\t5.0/9\\tstatic_cast\\n\";\n    for (float F : temps) {\n        float bad  = 5 / 9 * (F - 32);                       // int 0 * (F-32)\n        float lit  = 5.0f / 9 * (F - 32);                    // float / int -> float\n        float cast = static_cast<float>(5) / 9 * (F - 32);   // explicit float cast\n        cout << F << \"\\t\" << bad << \"\\t\\t\" << lit << \"\\t\" << cast << \"\\n\";\n    }\n    return 0;\n}",
              "expectedOutput": "F\tBug(5/9)\t5.0/9\tstatic_cast\n0.00\t-0.00\t\t-17.78\t-17.78\n20.00\t-0.00\t\t-6.67\t-6.67\n40.00\t0.00\t\t4.44\t4.44\n60.00\t0.00\t\t15.56\t15.56\n80.00\t0.00\t\t26.67\t26.67\n100.00\t0.00\t\t37.78\t37.78",
              "explanation": [
                "Because `5` and `9` are both `int` literals, `5 / 9` evaluates to integer **`0`** before `(F - 32)` is ever touched; multiplying `0.0f` by a negative number produces IEEE-754 **`-0.00`** (matching Slides 18–19!).",
                "`5.0f / 9` (or `5.0 / 9.0` for `double` precision) promotes `9` implicitly to floating-point.",
                "`static_cast<float>(5) / 9` converts `5` explicitly *before* dividing, producing the exact same correct values."
              ]
            }
          ]
        },
        {
          "id": "3-2-2-casting-categories",
          "code": "3.2.2",
          "title": "Type Casting Categories: Implicit vs Explicit",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**Type casting** converts a **value** from one data type (e.g., `int`) to another (e.g., `float` or `double`). Crucially, **casting does NOT modify the original variable** — its stored value and type remain completely unchanged! C++ divides conversions into two categories: **implicit** (done automatically by the compiler) and **explicit** (requested explicitly by the programmer)."
            },
            {
              "type": "table",
              "title": "Implicit vs Explicit Casting Forms in C++ (Slides 22–24)",
              "headers": ["Category / Syntax", "Example", "When Used & Safety Notes"],
              "rows": [
                ["**Implicit casting** *(automatic)*", "`float b = 10.5; int a = b;` *(gives `a = 10`, `b` stays `10.5`)*", "Compiler widens (`int → float`) safely or narrows (`float → int`) by **truncating toward zero** (`.5` is cut off, *not* rounded!)"],
                ["**C++ `static_cast<T>(x)`** *(preferred explicit)*", "`double r = static_cast<double>(sum) / count;`", "Checked at compile time, unmistakable intent, easy to search in large codebases — **always prefer this in C++**"],
                ["**C-style cast `(T)x`** *(explicit)*", "`double r = (double)sum / count;`", "Inherited from C; works in C++ but silently forces unsafe casts — discouraged in modern C++"],
                ["**Functional cast `T(x)`** *(explicit)*", "`int code = int('A');`", "Clean shorthand for single-word primitive types (`int`, `double`, `char`); fails on multi-word types like `unsigned int` without parentheses/alias"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Original Variable Unchanged & Truncation Toward Zero (Slides 23–24)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    float b = 10.5f;\n    int a1 = b;                    // Implicit narrowing: truncates .5\n    int a2 = static_cast<int>(b);  // Explicit static_cast: same result\n    int a3 = (int)b;               // C-style cast: works, but less safe\n    int a4 = int(b);               // Functional cast: works for single-word types\n\n    cout << \"a1=\" << a1 << \", a2=\" << a2 << \", a3=\" << a3 << \", a4=\" << a4 << \"\\n\";\n    cout << \"b is still \" << b << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "a1=10, a2=10, a3=10, a4=10\nb is still 10.5",
              "explanation": [
                "All four conversions drop `.5` (**truncation**, not rounding) and produce `10`.",
                "Line 12 proves the original variable `b` is untouched and remains `10.5`."
              ]
            }
          ]
        },
        {
          "id": "3-2-3-example-1-ascii",
          "code": "3.2.3",
          "title": "Example 1: char ↔ int Typecasting & ASCII Codes",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Under the hood, a `char` is simply a **1-byte integer** storing an **ASCII character code**. Casting between `char` and `int` lets you inspect numeric character codes, convert digit characters to numbers (`'7' - '0' == 7`), and shift between uppercase and lowercase letters."
            },
            {
              "type": "table",
              "title": "Key ASCII Code Ranges for Exams",
              "headers": ["Character Range", "Decimal ASCII Code", "Quick Conversion Expression"],
              "rows": [
                ["`'0'` .. `'9'`", "`48` .. `57`", "`ch - '0'` turns digit char into integer `0..9`"],
                ["`'A'` .. `'Z'`", "`65` .. `90`", "`int('A') == 65`, `int('Q') == 81`, `int('Z') == 90`"],
                ["`'a'` .. `'z'`", "`97` .. `122`", "`'a' - 'A' == 32` (lowercase = uppercase + `32`)"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "char Arithmetic, Promotion & Narrowing Overflow (Slide 25 + ASCII)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    char a;\n    char c = 81; // ASCII 81 is 'Q'\n    cout << \"c (as char) = \" << c << \"\\n\";\n    cout << \"c (as int)  = \" << static_cast<int>(c) << \"\\n\";\n\n    // c + 200 promotes c to int -> 281\n    cout << \"c + 200     = \" << (c + 200) << \"\\n\";\n\n    // Storing 281 into signed 8-bit char wraps mod 256 -> 25 (281 - 256)\n    // (Implementation-defined narrowing into signed char on two's-complement CPUs)\n    a = static_cast<char>(c + 200);\n    cout << \"a (as int)  = \" << static_cast<int>(a) << \"\\n\";\n\n    // Essential ASCII casts\n    cout << \"int('A')=\" << int('A') << \", int('Z')=\" << int('Z')\n         << \", char(65)=\" << char(65) << \", 'd'-'a'=\" << ('d' - 'a') << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "c (as char) = Q\nc (as int)  = 81\nc + 200     = 281\na (as int)  = 25\nint('A')=65, int('Z')=90, char(65)=A, 'd'-'a'=3",
              "explanation": [
                "Assigning `char c = 81;` stores the exact same bit pattern as `'Q'` — printing `c` shows `Q`, while `static_cast<int>(c)` shows `81`.",
                "In `c + 200`, C++ performs **integer promotion**, widening `c` to `int` so the sum is **`281`** (no overflow yet).",
                "Assigning `281` back into a 1-byte `char` discards the upper bits: `281 mod 256 = 25` (matching Lecture 3 Slide 25's exact output!).",
                "Line 19 verifies the uppercase ASCII span (`65`..`90`), converting `65` back to `'A'`, and computing alphabet offset `'d' - 'a' = 3`."
              ]
            }
          ]
        },
        {
          "id": "3-2-4-example-2-mean",
          "code": "3.2.4",
          "title": "Example 2: Computing a Floating-Point Mean from ints",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "When both operands of `/` are `int` variables (like `sum = 17` and `count = 5`), **integer division runs *before* the result is assigned to a `float` variable**. Storing the result into `float mean` does **not** rescue the lost `.4` — you must cast at least one operand *before* the division."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Mean With vs Without Cast — Plus the Parentheses Mistake (Slide 26)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int sum = 17, count = 5;\n    float mean;\n\n    mean = static_cast<float>(sum) / count;   // Cast happens FIRST -> 17.0f / 5\n    cout << \"mean with typecast: \" << mean << \"\\n\";\n\n    mean = sum / count;                       // int / int = 3, then assigned to float\n    cout << \"mean without typecast: \" << mean << \"\\n\";\n\n    // Common mistake: casting AFTER integer division already finished!\n    mean = static_cast<float>(sum / count);   // Still casts 3 -> 3.0f!\n    cout << \"cast too late: \" << mean << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "mean with typecast: 3.4\nmean without typecast: 3\ncast too late: 3",
              "explanation": [
                "`static_cast<float>(sum) / count` converts `sum` to `17.0f` first, so `count` is promoted to `5.0f` and the division returns `3.4`.",
                "`sum / count` computes integer `3` first, then implicitly converts `3` to `3.0f`.",
                "`static_cast<float>(sum / count)` is a classic exam trap: the parentheses force integer division first, so it is already too late to recover `.4`!"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "l3-3-3",
      "code": "3.3",
      "title": "Command-Line Inputs (argc & argv)",
      "examLOs": ["LO1"],
      "labLOs": [],
      "whyItMatters": "Command-line arguments are a staple LO1 Exam Q1 topic (12.5%): you are frequently asked to define `argc` and `argv`, state what `argv[0]` holds, write a short loop printing every argument, or safely convert CLI text arguments into numbers with `std::stoi` / `std::stod`.",
      "relatedTopics": [
        {
          "topicId": "l3-3-1",
          "reason": "Explains why `argv` is declared as `char **argv` (pointer to array of C-string pointers)."
        },
        {
          "topicId": "l3-3-5",
          "reason": "Commonly paired with `<fstream>` so a program accepts input/output filenames from the command line."
        },
        {
          "topicId": "l4-4-3",
          "reason": "Connects `std::stoi` / `std::stod` and `std::string` conversions to numeric parsing."
        }
      ],
      "subsections": [
        {
          "id": "3-3-argc-argv",
          "code": "3.3",
          "title": "Definitions of argc and argv",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Instead of prompting a user with `cin` after launch, a C++ program can receive inputs directly from the terminal at startup through two special parameters to **`main`**: **`int main(int argc, char **argv)`** (equivalently written **`int main(int argc, char *argv[])`**)."
            },
            {
              "type": "table",
              "title": "Command-Line Parameters to main() (Slide 27)",
              "headers": ["Parameter", "Type", "Exact Meaning", "Example for `.\\helloWorld This is a test`"],
              "rows": [
                ["**`argc`**", "`int`", "**Argument count** — total number of whitespace-separated tokens on the command line, **INCLUDING the program name itself** (so `argc >= 1`)", "`argc == 5`"],
                ["**`argv`**", "`char **argv` or `char *argv[]`", "**Argument vector** — array of null-terminated C-strings containing each command-line token", "`argv[0] = \".\\helloWorld\"`, `argv[1] = \"This\"`, `argv[2] = \"is\"`, `argv[3] = \"a\"`, `argv[4] = \"test\"`"],
                ["**`argv[0]`**", "`char*`", "The **program name or path** used to launch the executable (user inputs always start at **`argv[1]`**!)", "`\".\\helloWorld\"` (CLI) or full `.exe` path (Code::Blocks)"],
                ["**`argv[argc]`**", "`char*`", "Guaranteed **`nullptr`** sentinel marking the end of the array", "`nullptr`"]
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Exam Watch-Out — Off-by-One & Out-of-Bounds Access",
              "text": "If a user runs `./tool alpha 42`, **`argc` is `3`** (NOT `2`!). Accessing `argv[2]` without first checking **`if (argc < 3)`** causes **undefined behavior / crash** when fewer arguments are passed. Always check `argc` before indexing `argv[i]`!"
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Compact <10-Line Loop Printing Every CLI Argument",
              "compilable": true,
              "args": ["alpha", "42", "3.14"],
              "code": "#include <iostream>\nusing namespace std;\n\nint main(int argc, char *argv[]) {\n    cout << \"argc = \" << argc << \"\\n\";\n    for (int i = 1; i < argc; i++) {\n        cout << \"argv[\" << i << \"] = \" << argv[i] << \"\\n\";\n    }\n    return 0;\n}",
              "expectedOutput": "argc = 4\nargv[1] = alpha\nargv[2] = 42\nargv[3] = 3.14",
              "explanation": [
                "With 3 user arguments (`alpha`, `42`, `3.14`), `argc` is **`4`** because `argv[0]` holds the executable name/path (omitted from this loop's output so it stays deterministic across machines).",
                "To include the program name itself in an exam answer, simply start the loop at **`i = 0`** (`for (int i = 0; i < argc; i++)`).",
                "Notice the loop condition is strictly `i < argc` — valid indices are `0` through `argc - 1`."
              ]
            }
          ]
        },
        {
          "id": "3-3-converting-cli-args",
          "code": "3.3.1",
          "title": "Validating argc & Converting argv Strings with stoi / stod",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Every element of `argv` is a **C-string (`char*`)**, even when the user types digits like `42` or `3.14`! You cannot multiply or add `argv[2]` numerically directly — convert it first using **`std::stoi(argv[i])`** (`string` to `int`) or **`std::stod(argv[i])`** (`string` to `double`) from `<string>`."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Safe CLI Telemetry Scaler Using argc Check, stoi & stod",
              "compilable": true,
              "args": ["gain", "12", "2.5"],
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main(int argc, char **argv) {\n    if (argc < 4) { // Require program name + label + int + double\n        cout << \"Usage: tool <label> <samples> <scale>\\n\";\n        return 1; // Non-zero indicates usage error\n    }\n\n    string label = argv[1];\n    int samples = stoi(argv[2]);    // Convert C-string \"12\" -> int 12\n    double scale = stod(argv[3]);   // Convert C-string \"2.5\" -> double 2.5\n\n    cout << label << \": \" << samples << \" x \" << scale\n         << \" = \" << (samples * scale) << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "gain: 12 x 2.5 = 30",
              "explanation": [
                "Line 6 verifies `argc >= 4` *before* touching `argv[1..3]`, returning exit code `1` gracefully if the user omits arguments.",
                "`stoi` and `stod` (from `<string>`) accept `const char*` implicitly and throw `std::invalid_argument` or `std::out_of_range` if passed non-numeric text (wrap in `try`/`catch` in production code)."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Why You Cannot Do Arithmetic Directly on argv[i]",
              "expectCompileError": true,
              "code": "#include <iostream>\nusing namespace std;\n\nint main(int argc, char **argv) {\n    (void)argc;\n    double total = argv[1] + argv[2]; // Error: cannot add char* + char*!\n    cout << total;\n    return 0;\n}",
              "errorMessage": "error: invalid operands of types 'char*' and 'char*' to binary 'operator+'",
              "explanation": [
                "`argv[1]` and `argv[2]` are `char*` pointers, not numbers — C++ forbids adding two pointers together. Always convert with `stoi()` / `stod()` first."
              ]
            }
          ]
        },
        {
          "id": "3-3-running-cli-ide",
          "code": "3.3.2",
          "title": "Running with Arguments: Windows CMD & Code::Blocks",
          "collapsible": true,
          "blocks": [
            {
              "type": "table",
              "title": "Two Ways to Supply Command-Line Arguments (Slides 28–30)",
              "headers": ["Environment", "Step-by-Step Instructions", "Key Gotcha"],
              "rows": [
                ["**Windows Command Prompt (`cmd`)** *(Slides 28–29)*", "1. Save `helloWorld.cpp` using **UTF-8** encoding.\n2. Run `cd C:\\Users\\[your folder]`.\n3. Compile: `g++ helloWorld.cpp -o helloWorld`.\n4. Run: `.\\helloWorld This is a test`.", "If Notepad saves as **ANSI**, smart quotes like `’` turn into mojibake (`ZeroΓÇÖth` — Slide 28!). If `g++` is missing from `PATH`, Windows prints `'g++' is not recognized`."],
                ["**Code::Blocks IDE** *(Slide 30)*", "1. Create a **C++ Project** (standalone files do not have argument menus).\n2. Place code in `main.cpp`.\n3. Open **Project → Set programs' arguments...** and enter `This is a test`.\n4. Build and run.", "`argv[0]` prints the full path to the compiled `.exe` inside your project folder rather than `.\\helloWorld`."]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "l3-3-4",
      "code": "3.4",
      "title": "Preprocessor & Macro Expansion",
      "examLOs": ["LO1"],
      "labLOs": [],
      "whyItMatters": "Before the compiler ever parses your C++, the **preprocessor** performs pure text substitution for every `#include`, `#define`, and `#ifdef` directive. Missing parentheses around macro arguments or adding a stray semicolon to `#define` are classic Exam Q1 (LO1, 12.5%) trace-and-spot-the-bug questions.",
      "relatedTopics": [
        {
          "topicId": "l1-1-2",
          "reason": "Expands the preprocessor step that precedes compilation and linking."
        },
        {
          "topicId": "l4-4-1a",
          "reason": "Shows why typed inline functions and `constexpr` constants often outperform macros."
        }
      ],
      "subsections": [
        {
          "id": "3-4-preprocessor-directives",
          "code": "3.4",
          "title": "Preprocessor Directives & Header Guards",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "The **preprocessor** runs *before* the compiler translates source code into object files (note Slide 31 emphasizes that preprocessing sits immediately ahead of the compiler arrow). Every directive starts with **`#`** and ends at the newline — **NEVER place a semicolon `;` at the end of a directive**."
            },
            {
              "type": "diagram",
              "diagramId": "build-pipeline",
              "title": "Where Preprocessing Fits in the C++ Build Pipeline (Slide 31)",
              "caption": "Preprocessing expands `#include` headers, `#define` macros, and `#ifdef`/`#ifndef` guards into a pure C++ translation unit *before* compilation and linking."
            },
            {
              "type": "table",
              "title": "Essential Preprocessor Directives",
              "headers": ["Directive", "Effect (Pure Text / Conditional)", "Example & Key Rule"],
              "rows": [
                ["`#include <file>`", "Pastes contents of a **standard library** header into this file", "`#include <iostream>` (searches system include paths)"],
                ["`#include \"file.h\"`", "Pastes contents of a **local project** header into this file", "`#include \"sensor.h\"` (searches current folder first)"],
                ["`#define NAME val`", "Object-like macro: cuts-and-pastes `val` wherever `NAME` appears", "`#define PI 3.1415` *(no `=` and no `;`!)*"],
                ["`#ifdef` / `#ifndef` / `#endif`", "Includes or skips code conditionally depending on whether a macro is defined", "Used for **header include guards** and debug flags"]
              ]
            },
            {
              "type": "bullets",
              "items": [
                "**Slide 32 substitution & note:** Writing `#define PI 3.1415` turns `double A = PI * r * r;` into `double A = 3.1415 * r * r;` before the compiler sees it. *(Note: Slide 32's bullet mentions `3.14159` while its code box defines `3.1415` — the preprocessor pastes literally what is written in `#define`.)*",
                "**Prefer `constexpr` for typed constants:** Modern C++ prefers `constexpr double PI = 3.14159;` over `#define PI 3.14159` because `constexpr` obeys scoping rules and has a real data type."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Standard Header Include Guard Pattern (#ifndef / #define / #endif)",
              "compilable": false,
              "code": "// sensor.h — prevents duplicate-definition errors if included twice\n#ifndef SENSOR_H\n#define SENSOR_H\n\nstruct Reading {\n    int channel;\n    double volts;\n};\n\n#endif // SENSOR_H",
              "explanation": [
                "On the first `#include \"sensor.h\"`, `SENSOR_H` is not yet defined, so the preprocessor defines it and keeps the contents down to `#endif`.",
                "If another header includes `sensor.h` a second time in the same `.cpp` file, `SENSOR_H` is *already* defined, so the entire body is skipped — avoiding redefinition errors."
              ]
            }
          ]
        },
        {
          "id": "3-4-1-function-like-macros",
          "code": "3.4.1",
          "title": "Function-Like Macros & The Parentheses Trap",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "A **function-like macro** accepts parameter tokens like **`#define MULT_TWO(x) (2*(x))`** (Slide 33), where `MULT_TWO` is the macro name (UPPERCASE by convention), `x` is the parameter, and `(2*(x))` is the replacement text. For example, writing `int price = 3; cout << MULT_TWO(price);` is rewritten before compilation into `cout << (2*(price));` (Slide 34). Remember: **it is NOT a real function** — it performs dumb text substitution with **no type checking** and **no automatic grouping**, and there must be **no space** between the macro name and `(`."
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Classic Exam Trap — Always Double-Parenthesize Macros! (Slides 35–36)",
              "text": "If you write **`#define SQUARE(x) x*x`**, calling `SQUARE(3)` happens to produce `3*3 = 9`, hiding the bug! Pass an expression like **`SQUARE(2 + 3)`** and it expands verbatim to **`2 + 3*2 + 3 = 11`** instead of **`25`** (because `*` has higher precedence than `+`!). Writing `SQUARE(x) (x)*(x)` fixes `SQUARE(2 + 3)` but *still* breaks **`100 / SQUARE(2)`** (`100 / (2)*(2) = 100` instead of `25`). **Rule:** Wrap *every* parameter AND the *entire* macro body: **`#define SQUARE(x) ((x)*(x))`**."
            },
            {
              "type": "table",
              "title": "Comparing Bad, Half-Fixed, and Safe SQUARE Macros",
              "headers": ["Macro Definition", "`SQUARE(x+2)` (`x=1`)", "`SQUARE(3+4)` *(Slide 37)*", "`100 / SQUARE(2)`"],
              "rows": [
                ["`#define SQUARE(x) x*x` *(bad)*", "`1+2*1+2` = **`5`** ❌", "`3+4*3+4` = **`19`** ❌", "`100/2*2` = **`100`** ❌"],
                ["`#define SQUARE(x) (x)*(x)` *(missing outer parens)*", "`(1+2)*(1+2)` = **`9`** ✓", "`(3+4)*(3+4)` = **`49`** ✓", "`100/(2)*(2)` = **`100`** ❌"],
                ["`#define SQUARE(x) ((x)*(x))` *(safe)*", "`((1+2)*(1+2))` = **`9`** ✓", "`((3+4)*(3+4))` = **`49`** ✓", "`100/((2)*(2))` = **`25`** ✓"]
              ]
            }
          ]
        },
        {
          "id": "3-4-2-macro-examples",
          "code": "3.4.2",
          "title": "Examples: Preprocessor & Function-Like Macros",
          "collapsible": false,
          "blocks": [
            {
              "type": "code",
              "language": "C++",
              "title": "Live Proof of Macro Precedence Traps & Safe Parenthesization (Slides 35–37)",
              "compilable": true,
              "code": "#include <iostream>\nusing namespace std;\n\n#define PI 3.1415\n#define BAD_SQ(r)     r*r\n#define PARTIAL_SQ(r) (r)*(r)\n#define GOOD_SQ(r)    ((r)*(r))\n\nint main() {\n    double x = 3.0, y = 4.0;\n    cout << \"Area (r=4): \" << (PI * 4.0 * 4.0) << \"\\n\";\n    cout << \"BAD_SQ(x+y)     = \" << BAD_SQ(x + y) << \" (expected 49)\\n\";\n    cout << \"BAD_SQ(2+3)     = \" << BAD_SQ(2 + 3) << \" (expected 25)\\n\";\n    cout << \"PARTIAL_SQ(x+y) = \" << PARTIAL_SQ(x + y) << \"\\n\";\n    cout << \"100 / PARTIAL_SQ(2) = \" << (100 / PARTIAL_SQ(2)) << \" (expected 25)\\n\";\n    cout << \"100 / GOOD_SQ(2)    = \" << (100 / GOOD_SQ(2)) << \"\\n\";\n    return 0;\n}",
              "expectedOutput": "Area (r=4): 50.264\nBAD_SQ(x+y)     = 19 (expected 49)\nBAD_SQ(2+3)     = 11 (expected 25)\nPARTIAL_SQ(x+y) = 49\n100 / PARTIAL_SQ(2) = 100 (expected 25)\n100 / GOOD_SQ(2)    = 25",
              "explanation": [
                "`BAD_SQ(x + y)` expands to `x + y*x + y` = `3 + 12 + 4 = 19` (matching Slide 37 Output II!).",
                "`BAD_SQ(2 + 3)` expands to `2 + 3*2 + 3 = 11`, proving why raw text replacement ignores your intended grouping.",
                "`100 / PARTIAL_SQ(2)` evaluates left-to-right as `(100 / 2) * 2 = 100`, whereas outer parentheses in `GOOD_SQ(2)` force `100 / 4 = 25`.",
                "Note two subtle details: (1) Slide 37 Output III shows `9.0` / `16.0` / `49.0`, whereas default `cout` prints `9` / `16` / `49` unless `showpoint` or `fixed` is set; (2) **never pass side effects** like `GOOD_SQ(i++)` into a macro, because `i++` gets pasted and executed **twice**!"
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Stray Semicolon Bug in #define",
              "expectCompileError": true,
              "code": "#include <iostream>\n#define LIMIT 10; // BUG: trailing semicolon!\nusing namespace std;\n\nint main() {\n    int doubled = LIMIT * 2; // Expands to: int doubled = 10; * 2;\n    cout << doubled;\n    return 0;\n}",
              "errorMessage": "error: expected primary-expression before '*' token",
              "explanation": [
                "Because `#define` pastes text blindly, `LIMIT * 2` turns into `10; * 2;` — terminating the statement early and leaving `* 2;` as a syntax error."
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "l3-3-5",
      "code": "3.5",
      "title": "File I/O Streams & cin/getline()",
      "examLOs": ["LO1", "LO2"],
      "labLOs": [],
      "whyItMatters": "This is the **highest-yield topic in Lecture 3**, assessed in **both Exam Q1 (LO1, 12.5%) and Exam Q2 (LO2, 12.5%)**. Past exams repeatedly test: opening/closing files with `.is_open()` error handling, appending safely with `ios::app` / `ios_base::app`, reading structured records with `while (in >> a >> b >> c)`, checking stream states, and fixing the **`cin >>` followed by `getline(cin, s)`** leftover-newline bug with **`cin.ignore()`**.",
      "relatedTopics": [
        {
          "topicId": "l2-2-4",
          "reason": "Connects file streams to console `cin`, `cout`, and `endl` introduced in Lecture 2."
        },
        {
          "topicId": "l4-4-3",
          "reason": "Pairs `getline()` file/console reads with `std::string` parsing and manipulation."
        },
        {
          "topicId": "l5-5-2a",
          "reason": "Prepares you to persist and load OOP object records safely in LO2 tasks."
        }
      ],
      "subsections": [
        {
          "id": "3-5-1-opening-closing",
          "code": "3.5.1",
          "title": "Opening & Closing Files with fstreams",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "A **stream** is a flow of characters moving **out** of your program via the **insertion operator `<<`** (e.g., `cout` → screen, `ofstream` → file) or **in** via the **extraction operator `>>`** (e.g., `cin` ← keyboard, `ifstream` ← file). Include **`<fstream>`** to work with files using three stream classes:"
            },
            {
              "type": "table",
              "title": "C++ File Stream Classes in <fstream> (Slides 38–41)",
              "headers": ["Class", "Direction / Purpose", "Default Open Mode"],
              "rows": [
                ["**`ofstream`**", "**Output file stream** — write data to a file", "`ios::out` (creates file; truncates existing content!)"],
                ["**`ifstream`**", "**Input file stream** — read data from a file", "`ios::in` (file must already exist)"],
                ["**`fstream`**", "**Bidirectional file stream** — both read & write", "Always pass mode explicitly (`ios::in`, `ios::out`, `ios::app`, etc.)"]
              ]
            },
            {
              "type": "bullets",
              "items": [
                "**Step 1 — Create & open:** Either call `f.open(\"data.txt\");` separately or pass the filename directly to the constructor (`ifstream inFile(\"data.txt\");`).",
                "**Step 2 — Check `.is_open()` EVERY TIME (both read AND write!):** Wrap file logic in `if (f.is_open()) { ... } else { cerr << \"Unable to open file\\n\"; }`. Missing permissions, invalid paths, or missing input files silently skip reads/writes if you forget this check.",
                "**Step 3 — Close with `f.close()`:** Unlinks the stream so the same object can open another file, releases the OS file lock so other programs can access it, and flushes buffered writes so data is not lost if the program crashes."
              ]
            }
          ]
        },
        {
          "id": "3-5-2-writing-files",
          "code": "3.5.2 & 3.5.6",
          "title": "Writing to a File (ofstream & fstream ios::out)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Once open, writing to an `ofstream` (Slide 42) or an `fstream` opened with `ios::out` (Slide 47) uses the exact same `<<` operator as `cout`. Always check `.is_open()` with an explicit error branch and call `.close()` before reopening the file for reading."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Write with ofstream (and Verify Contents Back with ifstream)",
              "compilable": true,
              "code": "#include <iostream>\n#include <fstream>\n#include <string>\nusing namespace std;\n\nint main() {\n    // Write mode using ofstream (Slide 42 pattern)\n    ofstream outFile(\"lab_log.txt\");\n    if (!outFile.is_open()) {\n        cerr << \"Unable to open lab_log.txt for writing\\n\";\n        return 1;\n    }\n    outFile << \"This is a line.\\n\";\n    outFile << \"This is another line.\\n\";\n    outFile.close(); // Flush buffers and release file\n\n    // Read back with fstream + ios::in (Slide 48 pattern) to confirm\n    fstream inFile;\n    inFile.open(\"lab_log.txt\", ios::in);\n    if (!inFile.is_open()) {\n        cerr << \"Unable to open lab_log.txt for reading\\n\";\n        return 1;\n    }\n    string line;\n    while (getline(inFile, line)) {\n        cout << line << \"\\n\";\n    }\n    inFile.close();\n    return 0;\n}",
              "expectedOutput": "This is a line.\nThis is another line.",
              "explanation": [
                "Lines 8–15 open `lab_log.txt` for writing, check `outFile.is_open()`, write two lines, and call `outFile.close()` so the buffer flushes to disk before reading.",
                "Lines 18–28 reopen the same file with `fstream` and `ios::in` (Slide 48), verify `is_open()`, read every line back with `getline()`, and close again."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Writing with fstream + ios::out (Slide 47)",
              "compilable": true,
              "code": "#include <iostream>\n#include <fstream>\n#include <string>\nusing namespace std;\n\nint main() {\n    fstream f;\n    f.open(\"notes.txt\", ios::out);\n    if (f.is_open()) {\n        f << \"Write a line of text.\\n\";\n        f << \"Alpha Omega.\\n\";\n        f.close();\n    } else {\n        cout << \"Unable to open notes.txt for writing\\n\";\n        return 1;\n    }\n\n    // Confirm contents written\n    ifstream check(\"notes.txt\");\n    string line;\n    while (check.is_open() && getline(check, line)) {\n        cout << line << \"\\n\";\n    }\n    check.close();\n    return 0;\n}",
              "expectedOutput": "Write a line of text.\nAlpha Omega.",
              "explanation": [
                "Unlike `ofstream`, a plain `fstream` does not assume write mode — passing `ios::out` explicitly creates or overwrites `notes.txt` for writing."
              ]
            }
          ]
        },
        {
          "id": "3-5-3-reading-files",
          "code": "3.5.3, 3.5.4 & 3.5.7",
          "title": "Reading Files: getline() vs >> Token & Structured Record Loops",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Choose your reading method based on the file's structure: **`getline(inFile, line)`** reads an **entire line including spaces** (ideal for sentences or logs — Slides 43–44 & 48), whereas the **extraction operator `>>`** skips leading whitespace and reads **one token at a time** (ideal for single words or fixed-column data — Slide 45)."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Full-Line Reading with while (getline(inFile, line)) (Slides 43–44)",
              "compilable": true,
              "setupFiles": {
                "sensor_notes.txt": "Node A online\nNode B nominal\n"
              },
              "code": "#include <iostream>\n#include <fstream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string line;\n    ifstream inFile(\"sensor_notes.txt\");\n    if (inFile.is_open()) {\n        while (getline(inFile, line)) {\n            cout << line << \"\\n\";\n        }\n        inFile.close();\n    } else {\n        cout << \"Unable to open sensor_notes.txt\\n\";\n    }\n    return 0;\n}",
              "expectedOutput": "Node A online\nNode B nominal",
              "explanation": [
                "`getline(inFile, line)` returns a reference to `inFile`, which converts to `true` if a line was read and `false` upon reaching EOF or encountering an error.",
                "Spaces inside `\"Node A online\"` are preserved intact."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Word-by-Word Reading with while (f >> word) (Slide 45)",
              "compilable": true,
              "setupFiles": {
                "sample.txt": "This is a line.\nThis is another line.\n"
              },
              "code": "#include <iostream>\n#include <fstream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string word;\n    ifstream f(\"sample.txt\");\n    if (f.is_open()) {\n        while (f >> word) {\n            cout << word << \"\\n\";\n        }\n        f.close();\n    } else {\n        cout << \"Unable to open sample.txt\\n\";\n    }\n    return 0;\n}",
              "expectedOutput": "This\nis\na\nline.\nThis\nis\nanother\nline.",
              "explanation": [
                "`>>` skips spaces, tabs, and newlines, reads characters up to the next whitespace, and stops — printing one word per line (exactly matching Slide 45!)."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Structured Multi-Field File Loop: while (f >> a >> b >> c)",
              "compilable": true,
              "setupFiles": {
                "resistors.txt": "R1 470 5\nR2 1000 1\nR3 2200 2\n"
              },
              "code": "#include <iostream>\n#include <fstream>\n#include <string>\nusing namespace std;\n\nint main() {\n    ifstream f(\"resistors.txt\");\n    if (!f.is_open()) {\n        cout << \"Unable to open resistors.txt\\n\";\n        return 1;\n    }\n\n    string label;\n    int ohms;\n    int tolPercent;\n    // Best-practice loop: stops cleanly if ANY field hits EOF or bad format\n    while (f >> label >> ohms >> tolPercent) {\n        cout << label << \": \" << ohms << \" ohm (+/- \" << tolPercent << \"%)\" << \"\\n\";\n    }\n    f.close();\n    return 0;\n}",
              "expectedOutput": "R1: 470 ohm (+/- 5%)\nR2: 1000 ohm (+/- 1%)\nR3: 2200 ohm (+/- 2%)",
              "explanation": [
                "Chaining `f >> label >> ohms >> tolPercent` inside the `while` condition reads one complete 3-column record per iteration and exits automatically at EOF or on malformed input.",
                "**Avoid `while (!f.eof())`!** `eof()` only becomes `true` *after* a read attempts to go past the end, so `while (!f.eof())` famously runs one extra iteration and duplicates the last record."
              ]
            }
          ]
        },
        {
          "id": "3-5-5-stream-state",
          "code": "3.5.5",
          "title": "Checking the State of the Stream",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Every C++ stream tracks internal status flags. Check these `bool` member functions (Slide 46) to diagnose missing files, end-of-file, or mismatched input types — and call **`clear()`** to reset error flags before reusing the stream."
            },
            {
              "type": "table",
              "title": "Stream State & Recovery Functions (Slide 46 + is_open / clear)",
              "headers": ["Function", "Returns `true` When", "Typical Example"],
              "rows": [
                ["**`is_open()`**", "Stream is currently linked to an open file", "Verify `open()` succeeded before reading or writing"],
                ["**`good()`**", "No error flags set and **not** at EOF", "Everything is healthy and ready for I/O"],
                ["**`eof()`**", "A read operation has attempted past the end of file", "Finished reading the last line, then tried again"],
                ["**`fail()`**", "A read/write format or open failure occurred *(includes `bad()`!)*", "Opening a missing file; reading letters like `\"abc\"` into an `int`"],
                ["**`bad()`**", "A serious, unrecoverable I/O stream error occurred", "Hardware fault or corrupted stream buffer"],
                ["**`clear()`**", "*(void)* Clears all error flags (`eof`, `fail`, `bad`)", "Reset stream state after catching bad input or before seeking/reopening"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Detecting Missing Files, EOF, fail() & Resetting with clear()",
              "compilable": true,
              "setupFiles": {
                "bad_num.txt": "abc\n"
              },
              "code": "#include <iostream>\n#include <fstream>\nusing namespace std;\n\nint main() {\n    // 1. Missing file check\n    ifstream missing(\"does_not_exist.txt\");\n    cout << \"missing is_open=\" << missing.is_open()\n         << \", fail=\" << missing.fail() << \"\\n\";\n\n    // 2. Reading text into an int sets fail() (and good() becomes false)\n    ifstream numFile(\"bad_num.txt\");\n    int val = 0;\n    numFile >> val;\n    cout << \"after bad read: good=\" << numFile.good()\n         << \", fail=\" << numFile.fail()\n         << \", bad=\" << numFile.bad() << \"\\n\";\n\n    // Reset error flags\n    numFile.clear();\n    cout << \"after clear():  fail=\" << numFile.fail()\n         << \", good=\" << numFile.good() << \"\\n\";\n    numFile.close();\n    return 0;\n}",
              "expectedOutput": "missing is_open=0, fail=1\nafter bad read: good=0, fail=1, bad=0\nafter clear():  fail=0, good=1",
              "explanation": [
                "Trying to open a missing file leaves `is_open() == false` and sets `fail() == true`.",
                "Reading `\"abc\"` into `int val` triggers a logical format error (`fail() == 1`, `good() == 0`), not a hardware crash (`bad() == 0`).",
                "`numFile.clear()` clears the flags — note you would still discard the bad text (e.g., `ignore()` / read into `string`) before trying another numeric read."
              ]
            }
          ]
        },
        {
          "id": "3-5-8-open-modes",
          "code": "3.5.8",
          "title": "Input & Output Attributes (File Open Modes)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Pass open-mode flags as the second argument to `.open(...)` or the stream constructor to control **how** the file is accessed. Because `std::ios` inherits from `std::ios_base`, **`ios::app` and `ios_base::app` are completely identical** — use bitwise OR (**`|`**) to combine multiple flags (for example, `ios::out | ios::app`)."
            },
            {
              "type": "table",
              "title": "Complete File Open Modes Table (Slide 49)",
              "headers": ["Mode Flag", "Description", "Key Exam Detail"],
              "rows": [
                ["**`ios::in`**", "Open for **reading**", "File **must already exist** (fails otherwise)"],
                ["**`ios::out`**", "Open for **writing**", "Creates file if missing; **erases old content** by default unless paired with `ios::app` or `ios::in`"],
                ["**`ios::app`** / **`ios_base::app`**", "Open for writing, **append** to the end", "**Preserves existing content**; *every* write goes to the end of the file"],
                ["**`ios::ate`**", "Open, then seek to **at-end** immediately", "Unlike `ios::app`, you can seek backward and overwrite earlier bytes — **note:** on `ofstream` alone it still truncates existing content unless `ios::in` is also set (e.g. `fstream` with `ios::in | ios::out | ios::ate`)"],
                ["**`ios::trunc`**", "Open and **truncate** (erase) old content", "Explicitly wipes any existing file data upon opening"],
                ["**`ios::binary`**", "Open in **binary mode**", "Disables OS newline translation (e.g., `\\r\\n` ↔ `\\n` on Windows)"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Appending Without Erasing Existing Data (ios::app / ios_base::app)",
              "compilable": true,
              "setupFiles": {
                "telemetry.log": "BOOT OK\n"
              },
              "code": "#include <iostream>\n#include <fstream>\n#include <string>\nusing namespace std;\n\nint main() {\n    // Append without wiping \"BOOT OK\"\n    ofstream logFile(\"telemetry.log\", ios::out | ios::app);\n    if (!logFile.is_open()) {\n        cerr << \"Unable to open telemetry.log for appending\\n\";\n        return 1;\n    }\n    logFile << \"TEMP 24.5\\n\";\n    logFile << \"VOLT 3.31\\n\";\n    logFile.close();\n\n    // Read back to prove original line is preserved\n    ifstream readBack(\"telemetry.log\");\n    string line;\n    while (readBack.is_open() && getline(readBack, line)) {\n        cout << line << \"\\n\";\n    }\n    readBack.close();\n    return 0;\n}",
              "expectedOutput": "BOOT OK\nTEMP 24.5\nVOLT 3.31",
              "explanation": [
                "`ios::out | ios::app` combines write and append flags with bitwise OR (`|`), keeping `BOOT OK` intact and appending `TEMP 24.5` and `VOLT 3.31` at the end.",
                "Omitting `ios::app` (plain `ofstream(\"telemetry.log\")`) would silently **erase `BOOT OK`**!"
              ]
            }
          ]
        },
        {
          "id": "3-5-9-getline-cin-bug",
          "code": "3.5.9",
          "title": "C++ Streams: The getline() & cin >> Leftover-Newline Bug",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Mixing **`cin >> variable`** with **`getline(cin, text)`** is the **single most tested C++ console I/O bug**. When the user types a number and presses **Enter**, `cin >>` extracts only the digits and **leaves the trailing newline `'\\n'` sitting inside the input buffer**. The very next `getline()` sees that leftover `'\\n'` immediately, consumes it, and returns an **empty string `\"\"`** without waiting for the user to type anything!"
            },
            {
              "type": "bullets",
              "items": [
                "**1. First `getline(cin, device);`** reads the full line *and* discards its `'\\n'` (works fine).",
                "**2. `cin >> watts;`** reads `65` and stops at `'\\n'`, leaving `'\\n'` in `cin`'s buffer *(note: Slide 50's callout text says \"20\" while Slide 51's output enters `25` — the exact same rule applies to any number)*.",
                "**3. Second `getline(cin, cooling);`** finds that leftover `'\\n'` right away, removes it, and leaves `cooling` **empty (`\"\"`)**!"
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "THE BUG — cin >> Followed Immediately by getline() Skips Input (Slides 50–51)",
              "compilable": true,
              "stdin": "Power Supply Unit\n65\nActive Fan\n",
              "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string device, cooling;\n    int watts;\n\n    getline(cin, device);      // Reads \"Power Supply Unit\" and consumes '\\n'\n    cin >> watts;              // Reads 65, LEAVES '\\n' in the input buffer!\n    getline(cin, cooling);     // Immediately reads the leftover '\\n' -> \"\"\n\n    cout << \"device  = [\" << device << \"]\\n\";\n    cout << \"watts   = \" << watts << \"\\n\";\n    cout << \"cooling = [\" << cooling << \"]\\n\";\n    return 0;\n}",
              "expectedOutput": "device  = [Power Supply Unit]\nwatts   = 65\ncooling = []",
              "explanation": [
                "Even though `Active Fan` was provided in `stdin`, `cooling` prints **`[]` (empty)** because `getline()` consumed the leftover `'\\n'` right after `65`!"
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "THE FIX — Flush the Leftover Newline with cin.ignore() (Slide 52 + Full Flush)",
              "compilable": true,
              "stdin": "Power Supply Unit\n65\nActive Fan\n",
              "code": "#include <iostream>\n#include <string>\n#include <limits> // Required for numeric_limits\nusing namespace std;\n\nint main() {\n    string device, cooling;\n    int watts;\n\n    getline(cin, device);\n    cin >> watts;\n    // Slide 52 simple fix: cin.ignore(); (drops 1 char, the '\\n')\n    // Extra-safe full-line flush (also handles trailing spaces like \"65   \\n\"):\n    cin.ignore(numeric_limits<streamsize>::max(), '\\n');\n    getline(cin, cooling);\n\n    cout << \"device  = [\" << device << \"]\\n\";\n    cout << \"watts   = \" << watts << \"\\n\";\n    cout << \"cooling = [\" << cooling << \"]\\n\";\n    return 0;\n}",
              "expectedOutput": "device  = [Power Supply Unit]\nwatts   = 65\ncooling = [Active Fan]",
              "explanation": [
                "**`cin.ignore();`** (Slide 52) discards the single leftover `'\\n'` character right after `cin >> watts;` so the next `getline()` waits cleanly for `\"Active Fan\"`.",
                "**`cin.ignore(numeric_limits<streamsize>::max(), '\\n');`** (requires `<limits>`) is the rock-solid upgrade: it discards *everything* left on that line (even accidental trailing spaces or units) up to and including `'\\n'`."
              ]
            }
          ]
        }
      ]
    }
  ]
}/*JSON_END*/);
