window.CPP_GUIDE.registerLecture(/*JSON_START*/{
  "id": "l8",
  "number": 8,
  "title": "C++ Standard Template Library (STL)",
  "sourceFile": "Lecture 8 C++ Standard Template Library (STL).pdf",
  "slideCount": 33,
  "officialLOs": ["LO2", "LO6"],
  "excludedNote": null,
  "overview": "Covers the **C++ Standard Template Library (STL)** (**LO2 — scalable, reusable software**): its **four core components** (**Containers**, **Iterators**, **Algorithms**, **Functors**), the **three container categories** (sequence, associative/unordered associative, and container adaptors), dynamic **`std::vector`** modifiers and iterator invalidation, doubly-linked **`std::list`** with `std::advance()` (and why `[]` and `it + n` fail to compile), fixed-size **`std::array<T, N>`**, ordered **`std::map`** (ASCII/lexicographical key sorting — including why **\"durian\" comes second**) vs hashed **`std::unordered_map`**, and **`std::sort()`** over half-open **`[start_it, end_it)`** random-access ranges (plus `myList.sort()` for lists).",
  "topics": [
    {
      "id": "l8-8-1",
      "code": "8.1",
      "title": "Introduction to STL & Containers",
      "examLOs": ["LO2"],
      "labLOs": [],
      "whyItMatters": "**Core LO2 Exam Topic (12.5% of the module grade):** STL is the C++ standard answer to **code reuse, scalability, robustness, and maintainability**. Exam questions routinely ask you to name the **four STL components**, classify containers (**sequence** vs **associative** vs **unordered associative** vs **container adaptors**), and justify which container fits a real engineering task.",
      "relatedTopics": [
        {
          "topicId": "l7-7-3",
          "reason": "First introduced `std::vector` and `begin()`/`end()` iterators as the bridge into full STL."
        },
        {
          "topicId": "l8-8-2",
          "reason": "Deep-dives into `std::vector`, the default contiguous sequence container."
        },
        {
          "topicId": "l8-8-5",
          "reason": "Covers key-value associative containers (`std::map` and `std::unordered_map`)."
        },
        {
          "topicId": "l8-8-6",
          "reason": "Shows how STL algorithms (`std::sort`) and functors (`std::greater<T>`) operate across containers via iterators."
        }
      ],
      "subsections": [
        {
          "id": "8-1-intro-to-stl",
          "code": "8.1",
          "title": "Introduction to the Standard Template Library (Slides 4, 33)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "In C++, **STL** stands for the **Standard Template Library** — a powerful set of **template classes, functions, and algorithms** built directly into the C++ standard. Because STL relies on **generic programming (templates)**, a single container or algorithm works cleanly with `int`, `double`, `std::string`, or your own custom classes without rewriting data structures from scratch."
            },
            {
              "type": "bullets",
              "items": [
                "**Code reuse & maintenance (LO2):** Reuse thoroughly tested, standardized data structures and algorithms instead of hand-rolling brittle raw arrays and linked lists.",
                "**Scalability & efficiency:** Choose memory layouts and complexity guarantees (contiguous array, doubly-linked list, balanced tree, hash table) that fit the problem size.",
                "**Type safety & robustness:** Templates catch type mismatches at compile time, and bounds-checked helpers like `at()` prevent silent buffer overflows.",
                "**Four main components of the C++ STL (Slide 4):** (i) **Containers**, (ii) **Iterators**, (iii) **Algorithms**, and (iv) **Functors**."
              ]
            },
            {
              "type": "callout",
              "variant": "tip",
              "title": "Why Templates Matter in STL",
              "text": "Angle brackets `<T>` pass a **data type** as a parameter at compile time — for example `std::vector<int>`, `std::vector<double>`, or `std::map<std::string, float>`. You write the logic once, and the compiler generates type-safe machine code for each type you use."
            }
          ]
        },
        {
          "id": "8-1-1-components-of-stl",
          "code": "8.1.1",
          "title": "The Four Components of STL (Slides 5–6)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "STL splits responsibilities cleanly into four cooperating building blocks so algorithms do not have to be rewritten for every container:"
            },
            {
              "type": "table",
              "title": "Components of the C++ STL (Slides 5–6)",
              "headers": ["Component", "Role", "How It Works", "Slide 6 Examples"],
              "rows": [
                ["**Containers**", "Store and organize data", "Template classes managing element storage and lifetime", "`vector`, `list`, `array`, `map`"],
                ["**Iterators**", "Access and traverse elements", "Pointer-like objects giving a uniform interface across containers", "`begin()`, `end()`, `++it`"],
                ["**Algorithms**", "Perform operations on data", "Generic functions operating on iterator ranges (sorting, searching, manipulating)", "`sort()`, `find()`, `copy()`, `count_if()`, `for_each()`"],
                ["**Functors (Function Objects)**", "Customize algorithm behavior", "Objects that act like functions, encapsulating logic to pass as arguments to algorithms", "`greater<int>`"]
              ]
            },
            {
              "type": "callout",
              "variant": "note",
              "title": "Slide 5 Note: Functors / Function Objects",
              "text": "A **functor** is a class/struct object that behaves like a callable function (by overloading `operator()`). Passing a functor such as `std::greater<int>()` to `std::sort()` flips the comparison rule from ascending to descending without changing `sort()` itself (covered in Section 8.6)."
            }
          ]
        },
        {
          "id": "8-1-1-1-types-of-containers",
          "code": "8.1.1.1",
          "title": "Types of STL Containers (Slides 7–8)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Slides 7 and 8 organize STL containers into **three primary families** (with **unordered associative containers** highlighted as the hashed, faster-average sibling of ordered associative containers):"
            },
            {
              "type": "diagram",
              "diagramId": "stl-containers",
              "title": "STL Architecture & Container Categories",
              "caption": "Containers store data, iterators provide a uniform traversal interface, and algorithms operate generically over iterator ranges. Sequence containers preserve position order, whereas associative containers organize elements by key."
            },
            {
              "type": "table",
              "title": "STL Container Categories (Slides 7–8 + Lecture 8 Summary)",
              "headers": ["Category", "Header(s)", "Ordering & Structure", "Typical Lookup / Access", "Examples & Notes"],
              "rows": [
                ["**Sequence Containers**", "`<vector>`, `<list>`, `<array>`, `<deque>`", "Stored sequentially; **insertion/position order is preserved**", "`vector`/`array`/`deque`: **O(1)** random access; `list`: **O(n)** sequential", "`vector`, `list`, `deque` (double-ended queue), and fixed-size `array`"],
                ["**Associative Containers (Ordered)**", "`<map>`, `<set>`", "Stored by **key**; kept in **sorted key order automatically** (balanced tree)", "**O(log n)** lookup, insert, erase", "`set` (unique sorted keys), `map` (unique sorted key-value pairs)"],
                ["**Unordered Associative Containers**", "`<unordered_map>`, `<unordered_set>`", "Stored by **key** in a **hash table**; **NOT sorted**", "**O(1)** average lookup/insert/erase (O(n) worst case)", "`unordered_set`, `unordered_map` — faster on average when order does not matter"],
                ["**Container Adaptors**", "`<stack>`, `<queue>`", "Wraps an underlying sequence container with **restricted access**", "Only top/front/back operations allowed", "`stack`: **LIFO** (Last In, First Out); `queue`: **FIFO** (First In, First Out); `priority_queue`: arranged by priority"]
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Exam Watch-Out: Matching Container to Problem Requirements",
              "text": "Do not default blindly to `std::vector` in a design justification — name the specific property that fits the brief:",
              "bullets": [
                "Frequent indexing `v[i]` + append at the end → **`std::vector`**.",
                "Frequent insert/erase in the middle with an already-known iterator (and no random access needed) → **`std::list`**.",
                "Compile-time fixed number of elements (safer replacement for raw C-arrays) → **`std::array<T, N>`**.",
                "Key-value lookup **needed in sorted key order** → **`std::map`**.",
                "Fastest average key-value lookup where **order does not matter** → **`std::unordered_map`**.",
                "Strict **LIFO** / **FIFO** / **priority** access rules → **`stack`** / **`queue`** / **`priority_queue`**."
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "l8-8-2",
      "code": "8.2",
      "title": "STL Vectors",
      "examLOs": ["LO2"],
      "labLOs": [],
      "whyItMatters": "**Most frequently tested STL container (`LO2`):** You must understand `std::vector`'s **contiguous dynamic-array memory model**, the difference between **`size()` and `capacity()`**, **modifier functions** (`push_back`, `pop_back`, `insert`, `erase`, `swap`, `emplace`, `emplace_back`, `assign`, `clear`), **`begin()` + offset** iterator arithmetic, and **iterator invalidation** after modifying a vector.",
      "relatedTopics": [
        {
          "topicId": "l7-7-3",
          "reason": "Covers vector declaration, constructors, `at()` vs `[]`, and basic `begin()`/`end()` iteration."
        },
        {
          "topicId": "l8-8-3",
          "reason": "Contrasts contiguous `std::vector` against doubly-linked `std::list` for middle inserts/erases and iterator arithmetic."
        },
        {
          "topicId": "l8-8-4",
          "reason": "Contrasts dynamic-size `std::vector` against compile-time fixed-size `std::array<T, N>`."
        },
        {
          "topicId": "l8-8-6",
          "reason": "Uses `v.begin()` and `v.end()` random-access iterators with `std::sort()`."
        }
      ],
      "subsections": [
        {
          "id": "8-2-vectors-recap-memory",
          "code": "8.2",
          "title": "Vectors Recap, Contiguous Memory Model & Core Functions (Slides 9–10)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "A **`std::vector`** (`#include <vector>`) is a **dynamic array** whose elements sit in **contiguous memory locations in RAM** (right next to each other, just like a C-array). That contiguous layout enables instant **O(1) random access** via `v[i]`, `v.at(i)`, or iterator arithmetic (`v.begin() + k`), and fast CPU cache traversal."
            },
            {
              "type": "bullets",
              "items": [
                "**Size vs Capacity (Slide 9):** Adding or removing elements changes **`size()`** (how many live elements are stored). **Removing elements does NOT normally reduce `capacity()`** (how much heap memory is currently reserved), so future `push_back()` calls can reuse that space without reallocating.",
                "**End operations are efficient:** `push_back()` and `pop_back()` run in **amortized O(1)** time (occasional reallocation doubles capacity when full).",
                "**Middle operations are less efficient:** `insert()` and `erase()` in the middle run in **O(n)** time because every trailing element must be **shifted right or left** to keep memory contiguous.",
                "**Iterators:** Easily traversed and manipulated through `begin()`, `end()`, and pointer-like `*it` dereferencing."
              ]
            },
            {
              "type": "table",
              "title": "Common & Useful Member Functions for Vectors (Slide 10)",
              "headers": ["Member Function", "What It Does", "Notes / Safety"],
              "rows": [
                ["`begin()`", "Iterator pointing to the **beginning** (first element) of the vector", "Equals `end()` when the vector is empty"],
                ["`end()`", "Iterator **one position past the last element**", "Sentinel only — **never dereference `*v.end()`**"],
                ["`size()`", "Returns the current number of elements", "Distinct from `capacity()` (allocated slots)"],
                ["`resize(n)`", "Resizes the vector to contain exactly `n` elements", "Appends default values if `n > size()`; truncates if `n < size()`"],
                ["`at(n)`", "Returns element `n` **with bounds checking**", "Throws `std::out_of_range` if `n >= size()` (unlike unchecked `v[n]`)"],
                ["`front()`", "References the **first** element in the vector", "Guard with `if (!v.empty())` — UB on empty vector"],
                ["`back()`", "References the **last** element in the vector", "Guard with `if (!v.empty())` — UB on empty vector"]
              ]
            }
          ]
        },
        {
          "id": "8-2-1-vectors-modifiers",
          "code": "8.2.1",
          "title": "Vectors: Declaration & Modifier Functions (Slides 11–12)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**Modifier functions** change the contents of a vector — adding, removing, replacing, or swapping elements. Declare a vector with **`std::vector<data-type> vector_name;`** (Slide 11 example: **`std::vector<double> x, y;`**)."
            },
            {
              "type": "table",
              "title": "Vector Modifier Functions (Slide 12 + Bonus Standard Modifiers)",
              "headers": ["Modifier Function", "Source", "What It Does", "Typical Cost"],
              "rows": [
                ["`push_back(val)`", "Slide 12", "Pushes a copy/move of `val` onto the **end** of the vector", "Amortized O(1)"],
                ["`pop_back()`", "Slide 12", "Removes the **last** element (returns `void`, not the value!)", "O(1)"],
                ["`insert(pos, val)`", "Slide 12", "Inserts `val` **before** iterator `pos` (middle/front/end); shifts later elements right", "O(n) in middle"],
                ["`erase(pos)`", "Slide 12", "Removes the element at iterator `pos` (or range `[first, last)`); shifts later elements left", "O(n) in middle"],
                ["`swap(other)`", "Slide 12", "Swaps contents with another vector of the **same type** (**sizes may differ**)", "O(1) pointer swap"],
                ["`emplace(pos, args...)`", "Slide 12", "Constructs a new element **in place** at iterator `pos` (avoids extra temporary copy)", "O(n) in middle"],
                ["`emplace_back(args...)`", "Slide 12", "Constructs a new element **in place** at the **end** of the vector", "Amortized O(1)"],
                ["`assign(n, val)` / `assign(it1, it2)`", "Extra STL", "Replaces all current elements with `n` copies of `val` (or a range)", "O(n)"],
                ["`clear()`", "Extra STL", "Removes **all** elements (`size()` becomes `0`; `capacity()` normally stays allocated)", "O(n)"]
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Demo — size() vs capacity(), swap(), assign(), emplace(), emplace_back(), resize() & clear()",
              "compilable": true,
              "code": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nstruct SensorReading {\n    int channel;\n    double volts;\n    SensorReading(int ch, double v) : channel(ch), volts(v) {}\n};\n\nint main() {\n    vector<int> a = {10, 20, 30, 40};\n    vector<int> b = {99, 100};\n    a.swap(b); // Sizes may differ (4 vs 2), types must match!\n    cout << \"after swap, a.size() = \" << a.size() << \", a[0] = \" << a[0] << endl;\n\n    b.assign(3, 7); // Replaces all contents of b with {7, 7, 7}\n    cout << \"after assign: \";\n    for (int v : b) cout << v << \" \";\n    cout << endl;\n\n    b.resize(5, 1); // Grow to 5 elements, filling new slots with 1\n    cout << \"after resize(5,1): size=\" << b.size() << \", back=\" << b.back() << endl;\n\n    size_t capBefore = b.capacity();\n    b.clear(); // Removes elements; capacity normally does NOT shrink\n    cout << \"after clear: size=\" << b.size() << \", cap kept? \" << (b.capacity() == capBefore ? \"yes\" : \"no\") << endl;\n\n    vector<SensorReading> log;\n    log.emplace_back(1, 3.3);          // Constructs SensorReading directly in-place\n    log.emplace(log.begin(), 0, 5.0);  // Constructs in-place at front\n    cout << \"first reading: ch=\" << log.front().channel << \", V=\" << log.front().volts << endl;\n    return 0;\n}",
              "expectedOutput": "after swap, a.size() = 2, a[0] = 99\nafter assign: 7 7 7 \nafter resize(5,1): size=5, back=1\nafter clear: size=0, cap kept? yes\nfirst reading: ch=0, V=5",
              "explanation": [
                "`a.swap(b)` exchanges both vectors' internal buffers even though `a` had 4 elements and `b` had 2 (their element types must match).",
                "`b.clear()` drops `b.size()` to `0`, yet `b.capacity()` remains equal to `capBefore` — confirming Slide 9's rule that removing elements does not normally release capacity.",
                "`emplace_back(1, 3.3)` and `emplace(log.begin(), 0, 5.0)` forward constructor arguments directly to build `SensorReading` objects in place inside the vector's storage."
              ]
            }
          ]
        },
        {
          "id": "8-2-ex1-iterator",
          "code": "Ex 1",
          "title": "Vectors Example 1: Explicit vs auto Iterators (Slides 13–14)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Slides 13–14 show **two ways** to declare a vector iterator inside a `for` loop: writing the full type **`vector<int>::iterator`** explicitly, or letting **`auto`** deduce the exact iterator type from `g1.begin()`."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slides 13–14 — Vectors Example 1: Iterator (vector<int>::iterator vs auto)",
              "compilable": true,
              "code": "// C++ program to illustrate the iterators in the vector container\n#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> g1; // Declare a vector of integers\n    for (int i = 0; i < 5; i++) // Fill the vector with 5 elements\n        g1.push_back(2*i); // each element is twice its index\n\n    // 1) Explicit iterator declaration for vector<int>\n    for (vector<int>::iterator i = g1.begin(); i != g1.end(); ++i) {\n        cout << *i << \" \"; // print out the elements of the vector\n        *i = *i / 2;       // Modify the values of the elements of the vector\n    }\n    cout << endl;\n\n    // 2) Alternate declaration: auto deduces vector<int>::iterator from context\n    for (auto i = g1.begin(); i != g1.end(); ++i)\n        cout << *i << \" \"; // To verify vector has been modified\n    return 0;\n}",
              "expectedOutput": "0 2 4 6 8 \n0 1 2 3 4",
              "explanation": [
                "The first loop pushes `0, 2, 4, 6, 8` (`2*i` for `i = 0..4`).",
                "**Callout 1 (Slide 13):** `vector<int>::iterator i = g1.begin();` explicitly declares `i` as a mutable iterator. Dereferencing `*i = *i / 2;` prints the old value first, then halves each element **in place**.",
                "**Callout 2 (Slide 14):** `auto i = g1.begin();` is completely equivalent at runtime — the compiler deduces `vector<int>::iterator` automatically from the return type of `g1.begin()`.",
                "Because both loops check `i != g1.end()`, `g1.end()` (one past the last element) is never dereferenced."
              ]
            }
          ]
        },
        {
          "id": "8-2-ex2-insert-erase",
          "code": "Ex 2",
          "title": "Vectors Example 2: Inserting & Erasing (Slides 15–17)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Because `std::vector` stores elements contiguously, its iterators support **random-access offset arithmetic**: `g1.begin() + index` jumps straight to element `index` in **O(1)** time. Trace the exact indices carefully after an `erase()` shifts elements left!"
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slides 15–17 — Vectors Example 2: Inserting & Erasing",
              "compilable": true,
              "code": "// C++ program to illustrate inserting and erasing\n#include <iostream>\n#include <vector>\nusing namespace std;\n\nvoid printVector(vector<int> g) {\n    for (auto i = g.begin(); i != g.end(); ++i)\n        cout << *i << \" \"; // Print out elements of the vector\n    cout << \"\\n\";\n}\n\nint main() {\n    vector<int> g1 = {1, 2, 3, 4, 5}; // Initialize vector\n    printVector(g1);\n    auto it = g1.begin() + 2;      // Iterator pointing to index 2 (value 3)\n    g1.erase(it);                  // Erase element at it; later elements shift left\n    printVector(g1);               // Now {1, 2, 4, 5}\n    g1.insert(g1.begin() + 3, 100); // Insert 100 BEFORE index 3 (the 4th element, 5)\n    printVector(g1);               // Now {1, 2, 4, 100, 5}\n    return 0;\n}",
              "expectedOutput": "1 2 3 4 5 \n1 2 4 5 \n1 2 4 100 5",
              "explanation": [
                "Initial vector: `{1, 2, 3, 4, 5}` (indices `0, 1, 2, 3, 4`).",
                "**Callout 1 (Slide 15 — Erase):** `it = g1.begin() + 2` points to index `2` (value `3`). Calling `g1.erase(it)` removes `3`, and **all elements after that position shift left** to fill the gap → `{1, 2, 4, 5}` (size is now `4`).",
                "**Callout 2 (Slide 16 — Insert):** Next, `g1.begin() + 3` points to the **4th position (index 3)** of the updated vector — currently holding `5`! `insert()` places `100` **before** that element → `{1, 2, 4, 100, 5}`.",
                "Bonus best practice: in larger programs, declare `void printVector(const vector<int>& g)` so printing does not copy the whole vector by value."
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Exam Watch-Out: Iterator Invalidation After insert() & erase()!",
              "text": "Notice how Slide 16 recomputed `g1.begin() + 3` instead of reusing the old `it` from before `g1.erase(it)`! Modifying a `std::vector` can **invalidate existing iterators, pointers, and references**:",
              "bullets": [
                "**After `g1.erase(it)`:** `it` and **every iterator at or after the erased element** become invalid. Always use the valid iterator returned by erase: `it = g1.erase(it);` (which points to the element immediately following the removed one).",
                "**After `g1.insert(...)` / `push_back(...)`:** If the vector **does not reallocate**, iterators at or after the insertion point are invalidated. If it **reallocates** to a bigger RAM block, **ALL** iterators, pointers, and references become invalid!",
                "**Safe pattern inside a loop:** When conditionally erasing elements, advance with `if (cond) it = v.erase(it); else ++it;` — never run `++it` on an invalidated iterator."
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "l8-8-3",
      "code": "8.3",
      "title": "STL Lists",
      "examLOs": ["LO2"],
      "labLOs": [],
      "whyItMatters": "**Classic Compile-Error Exam Trap (`LO2`):** `std::list` is a **doubly-linked list** with **bidirectional (NOT random-access) iterators**. Students lose easy marks by writing `myList[i]` or `myList.erase(myList.begin() + 3)` — both fail to compile! You must know the Slide 18 node diagram, Slide 21 vs Slide 22 fix using **`std::advance(it, 3)`**, and when to pick `list` over `vector`.",
      "relatedTopics": [
        {
          "topicId": "l8-8-2",
          "reason": "Direct trade-off comparison: contiguous `std::vector` (fast `[i]`, slow middle edit) vs linked `std::list` (slow traversal, O(1) middle edit)."
        },
        {
          "topicId": "l8-8-1",
          "reason": "Places `std::list` in the sequence container family alongside `vector`, `array`, and `deque`."
        },
        {
          "topicId": "l8-8-6",
          "reason": "Explains why `std::sort(myList.begin(), myList.end())` fails to compile and why you must call `myList.sort()`."
        }
      ],
      "subsections": [
        {
          "id": "8-3-doubly-linked-lists",
          "code": "8.3",
          "title": "Doubly-Linked Lists, Trade-Offs & Functions (Slides 18–20)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "`std::list` (`#include <list>`) allows **non-contiguous memory allocation** — each element lives in its own heap node linked by pointers. In C++, `std::list` is implemented as a **doubly-linked list**."
            },
            {
              "type": "table",
              "title": "Conceptual Node Layout Shown on Slide 18",
              "headers": ["Diagram (Slide 18)", "Pointers Inside Each Node", "Traversal Direction", "End Marker Note"],
              "rows": [
                ["**Top: Singly-linked (concept)**", "`LL *next;` only", "Forward only (`head` → next → ...)", "Diagram draws `NULL` — Slide 18 red box warns: **conceptual only; use `list.end()` in C++!**"],
                ["**Bottom: Doubly-linked (`std::list`)**", "`LL *next;` **and** `LL *prev;`", "**Bidirectional** (both forward `++it` and backward `--it`)", "Allows O(1) unlink/insert at a known node once an iterator points there"]
              ]
            },
            {
              "type": "bullets",
              "items": [
                "**Vs `std::vector` (Slide 19):** `std::list` has **slow traversal** (follows pointers node-by-node), **no random access** (sequential only), **but** once you already hold an iterator to a position, insertion and deletion are **quick — constant time O(1)** without shifting other elements.",
                "**When to use `vector`:** Need **fast random access** (`[]`, `at()`) and mostly add/remove at the end.",
                "**When to use `list`:** Need **frequent insertions/deletions anywhere** (including the front via `push_front`/`pop_front`), when indexed access speed is less important.",
                "**Declaration syntax (Slide 19):** `std::list <data-type> name_of_list;` — e.g. `std::list <int> x, L1;`"
              ]
            },
            {
              "type": "table",
              "title": "Common std::list Member Functions (Slide 20)",
              "headers": ["Function", "Role", "Function", "Role"],
              "rows": [
                ["`front()`", "References the **first** element", "`insert(it, val)`", "Inserts an element **before** iterator `it` (O(1))"],
                ["`back()`", "References the **last** element", "`erase(it)`", "Erases the element at iterator `it` (O(1))"],
                ["`push_front(val)`", "Pushes a new element to the **front** (O(1))", "`begin()`", "Iterator pointing to the beginning of the list"],
                ["`push_back(val)`", "Pushes a new element to the **back** (O(1))", "`end()`", "Iterator one past the last element"],
                ["`pop_front()`", "Removes the **first** element (O(1))", "`size()`", "Returns number of elements in the list"],
                ["`pop_back()`", "Removes the **last** element (O(1))", "`sort()`", "Member sort (covered in 8.6 — `std::sort` cannot be used!)"]
              ]
            },
            {
              "type": "callout",
              "variant": "exam-watchout",
              "title": "Exam Watch-Out: No Random Access on std::list!",
              "text": "`std::list` does **NOT** provide `operator[]`, `.at(i)`, or iterator arithmetic (`it + 2`, `it - 1`, `it1 < it2`). Both `myList[2]` and `myList.begin() + 3` are **compile-time errors**! Move a list iterator step-by-step with **`++it` / `--it`**, or jump `n` steps with **`std::advance(it, n)`** (from `#include <iterator>`)."
            }
          ]
        },
        {
          "id": "8-3-list-example-compile-error",
          "code": "Ex 1",
          "title": "Lists Example: Compile Error with begin() + 3 (Slide 21)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Slide 21 attempts the exact same `begin() + 3` trick that worked on `std::vector` — and the compiler rejects it:"
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slide 21 — Lists Example: Compile Error (g1.begin() + 3 fails!)",
              "expectCompileError": true,
              "errorMessage": "error: no match for 'operator+' (operand types are 'std::__cxx11::list<int>::iterator' and 'int')\nBecause std::list iterators are bidirectional (not random-access), neither g1.begin()+3 nor g1[3] compiles.",
              "code": "// C++ program to illustrate the iterators in a list container\n#include <iostream>\n#include <list>\nusing namespace std;\n\nvoid printList(list<int> g) {\n    list<int>::iterator it;\n    for (it = g.begin(); it != g.end(); ++it)\n        cout << \"\\t\" << *it;\n    cout << \"\\n\";\n}\n\nint main() {\n    list<int> g1;\n    for (int i = 0; i < 5; i++) // Create the list: 0, 3, 6, 9, 12\n        g1.push_back(i * 3);\n    printList(g1);\n    g1.erase(g1.begin() + 3); // COMPILE ERROR: list has NO random-access '+'!\n    printList(g1);\n    return 0;\n}",
              "explanation": [
                "On a `std::vector`, `begin() + 3` compiles because contiguous memory lets C++ multiply `3 * sizeof(int)` and jump straight to index `3`.",
                "On a `std::list`, nodes are scattered across RAM and connected only by `prev`/`next` pointers — there is no `operator+` (and no `g1[3]`) to jump directly.",
                "**Fix (Slide 22):** Include `<iterator>`, declare `auto it = g1.begin();`, step forward with **`advance(it, 3);`**, and then call **`g1.erase(it);`**."
              ]
            }
          ]
        },
        {
          "id": "8-3-list-example-modified",
          "code": "Ex 2",
          "title": "Lists Example: Iterator (Modified with std::advance) (Slide 22)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "Slide 22 fixes Slide 21 by adding **`#include <iterator>`** and walking the iterator forward 3 nodes using **`advance(it, 3);`** before erasing the element at `it` (`9`):"
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slide 22 — Lists Example: Iterator (Modified)",
              "compilable": true,
              "code": "#include <iterator>\n#include <iostream>\n#include <list>\nusing namespace std;\n\n// function for printing the elements in a list\nvoid printList(list<int> g) {\n    list<int>::iterator it;\n    for (it = g.begin(); it != g.end(); ++it)\n        cout << \"\\t\" << *it;\n    cout << \"\\n\";\n}\n\nint main() {\n    list<int> g1;\n    for (int i = 0; i < 5; i++) // Create the list: 0, 3, 6, 9, 12\n        g1.push_back(i * 3);\n    printList(g1);\n    auto it = g1.begin();\n    advance(it, 3); // Advance the iterator by 3 elements (now points to 9)\n    g1.erase(it);   // Erase the element at the given iterator position\n    printList(g1);\n    return 0;\n}",
              "expectedOutput": "\t0\t3\t6\t9\t12\n\t0\t3\t6\t12",
              "explanation": [
                "`g1.push_back(i * 3)` builds the doubly-linked list `{0, 3, 6, 9, 12}`.",
                "`auto it = g1.begin();` starts at `0`. `advance(it, 3);` walks node-by-node (`++it` three times internally — **O(n)** steps!) until `it` points to `9`.",
                "`g1.erase(it);` unlinks the node holding `9` in **O(1)** pointer updates (no shifting!), leaving `{0, 3, 6, 12}`.",
                "Bonus contrast: `g1.erase(it)` invalidates only the iterator to the erased node (`it`) — iterators pointing to **other** nodes in a `std::list` stay valid, unlike `std::vector`!"
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Demo — push_front(), pop_front(), Bidirectional Traversal (--it) & O(1) insert()",
              "compilable": true,
              "code": "#include <iostream>\n#include <list>\nusing namespace std;\n\nint main() {\n    list<int> tasks = {20, 30};\n    tasks.push_front(10); // {10, 20, 30} (vector has NO push_front!)\n    tasks.push_back(40);  // {10, 20, 30, 40}\n\n    auto it = tasks.begin();\n    ++it;                 // points to 20\n    tasks.insert(it, 15); // inserts 15 BEFORE 20 -> {10, 15, 20, 30, 40}\n\n    cout << \"forward:  \";\n    for (auto fwd = tasks.begin(); fwd != tasks.end(); ++fwd)\n        cout << *fwd << \" \";\n    cout << endl;\n\n    tasks.pop_front(); // removes 10 -> {15, 20, 30, 40}\n    tasks.pop_back();  // removes 40 -> {15, 20, 30}\n\n    cout << \"backward: \";\n    auto rev = tasks.end();\n    while (rev != tasks.begin()) {\n        --rev; // valid because std::list iterators are bidirectional\n        cout << *rev << \" \";\n    }\n    cout << endl;\n    return 0;\n}",
              "expectedOutput": "forward:  10 15 20 30 40 \nbackward: 30 20 15",
              "explanation": [
                "`push_front()` and `pop_front()` run in **O(1)** on `std::list` (just updating the head pointer), whereas `std::vector` omits them because shifting every element would be O(n).",
                "Walking backward with `--rev` works because every doubly-linked node stores a `prev` pointer as well as `next` — decrement **before** dereferencing since `end()` is one past the last node!"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "l8-8-4",
      "code": "8.4",
      "title": "STL Arrays",
      "examLOs": ["LO2"],
      "labLOs": [],
      "whyItMatters": "**Safer Modern Replacement for Raw C-Arrays (`LO2`):** Exam questions comparing raw C-arrays vs `std::array<T, N>` vs `std::vector<T>` reward knowing three facts: **`std::array` has a compile-time fixed size**, **knows its own `.size()` without decaying silently to a pointer**, and offers **bounds-checked `.at(i)`** alongside unchecked `operator[]`.",
      "relatedTopics": [
        {
          "topicId": "l3-3-1",
          "reason": "Covers raw C-style arrays and how they decay into pointers when passed to functions."
        },
        {
          "topicId": "l6-6-4",
          "reason": "Demonstrates fixed arrays of objects, which can also be stored safely in `std::array<ClassName, N>`."
        },
        {
          "topicId": "l8-8-2",
          "reason": "Contrasts fixed-size stack-allocated `std::array` with dynamic heap-backed `std::vector`."
        },
        {
          "topicId": "l8-8-6",
          "reason": "Shows `std::sort(a.begin(), a.end())` working directly on `std::array` random-access iterators."
        }
      ],
      "subsections": [
        {
          "id": "8-4-fixed-size-std-array",
          "code": "8.4",
          "title": "Fixed-Size std::array<T, N> vs Raw C-Arrays (Slide 23)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**`std::array<T, N>`** (`#include <array>`) is a fixed-size STL container wrapping a contiguous C-style array. Its size `N` must be known at **compile time** and cannot change afterward. Declare one with **`std::array <data-type, size> name_of_array;`** (Slide 23 example: **`std::array <double, 10> x;`**)."
            },
            {
              "type": "bullets",
              "items": [
                "**Knows its own size:** `a.size()` always returns `N` — unlike a raw C-array, `std::array` **does NOT silently decay to a pointer** when passed to a function, so you do not have to pass a separate `(ptr, length)` pair!",
                "**Safe bounds checking:** `a.at(i)` checks bounds at runtime and throws **`std::out_of_range`** if `i >= N`; `a[i]` skips bounds checking (faster, but out-of-range is undefined behavior).",
                "**STL-compatible helpers:** Supports `.front()`, `.back()`, `.fill(val)`, `.empty()`, `.size()`, `.begin()` / `.end()`, range-based `for`, and algorithms like `std::sort()`.",
                "**Zero heap overhead:** Stored contiguously (typically on the stack, just like a raw C-array)."
              ]
            },
            {
              "type": "table",
              "title": "Raw C-Array vs std::array vs std::vector",
              "headers": ["Feature", "Raw C-Array (`int a[6]`)", "`std::array<int, 6>`", "`std::vector<int>`"],
              "rows": [
                ["Header", "Built-in", "`<array>`", "`<vector>`"],
                ["Size flexibility", "Fixed at compile time", "Fixed at compile time", "**Dynamic** (grows/shrinks at runtime)"],
                ["Memory location", "Contiguous (usually stack)", "Contiguous (usually stack)", "Contiguous (heap buffer)"],
                ["Knows `.size()`?", "**No** (decays to `int*` in functions)", "**Yes** (`a.size()`)", "**Yes** (`v.size()`)"],
                ["Bounds-checked access", "**No**", "**Yes** (`a.at(i)` throws)", "**Yes** (`v.at(i)` throws)"],
                ["Works with `std::sort`?", "Yes (`sort(a, a + 6)`)", "Yes (`sort(a.begin(), a.end())`)", "Yes (`sort(v.begin(), v.end())`)"]
              ]
            }
          ]
        },
        {
          "id": "8-4-arrays-example",
          "code": "Ex",
          "title": "Arrays Example & Utility Functions (Slide 24)",
          "collapsible": false,
          "blocks": [
            {
              "type": "code",
              "language": "C++",
              "title": "Slide 24 — Accessing std::array Elements with at() and operator[]",
              "compilable": true,
              "code": "// C++ program to illustrate accessing elements in an array\n#include <iostream>\n#include <array>\nusing namespace std;\n\nint main() {\n    // Initializing array elements\n    array<int, 6> ar = {1, 2, 3, 4, 5, 6};\n\n    // Printing array elements using at()\n    cout << \"The array elements are (using at()) : \";\n    for (int i = 0; i < 6; i++)\n        cout << ar.at(i) << \" \";\n    cout << endl;\n\n    // Printing array elements using operator[]\n    cout << \"The array elements are (using operator[]) : \";\n    for (int i = 0; i < 6; i++)\n        cout << ar[i] << \" \";\n    cout << endl;\n    return 0;\n}",
              "expectedOutput": "The array elements are (using at()) : 1 2 3 4 5 6 \nThe array elements are (using operator[]) : 1 2 3 4 5 6",
              "explanation": [
                "`array<int, 6> ar = {1, 2, 3, 4, 5, 6};` creates a fixed-size container of 6 `int`s.",
                "Both `ar.at(i)` and `ar[i]` return references to element `i` (so valid indices `0..5` print identically). Only `ar.at(i)` guards against out-of-range indices by throwing `std::out_of_range`."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Demo — size(), front(), back(), fill(), No Pointer Decay & Bounds Safety",
              "compilable": true,
              "code": "#include <iostream>\n#include <array>\n#include <stdexcept>\nusing namespace std;\n\n// No separate length parameter needed — std::array keeps its size!\ndouble sumVoltages(const array<double, 4>& v) {\n    double total = 0.0;\n    for (size_t i = 0; i < v.size(); ++i)\n        total += v.at(i);\n    return total;\n}\n\nint main() {\n    array<double, 4> rails;\n    rails.fill(3.3); // Sets all 4 slots to 3.3\n    rails.front() = 5.0;\n    rails.back() = 1.8;\n\n    cout << \"size=\" << rails.size() << \", front=\" << rails.front()\n         << \", back=\" << rails.back() << \", sum=\" << sumVoltages(rails) << endl;\n\n    try {\n        cout << rails.at(4) << endl; // Index 4 is out of bounds for size 4!\n    } catch (const out_of_range&) {\n        cout << \"Caught out_of_range from rails.at(4)\" << endl;\n    }\n    return 0;\n}",
              "expectedOutput": "size=4, front=5, back=1.8, sum=13.4\nCaught out_of_range from rails.at(4)",
              "explanation": [
                "`sumVoltages()` takes `const array<double, 4>&` and queries `v.size()` directly — no decaying to `double*` and no forgotten `n` parameter.",
                "`rails.fill(3.3)` resets every slot in one call; `front()` and `back()` update the first and last elements cleanly.",
                "`rails.at(4)` catches the off-by-one error safely via `std::out_of_range`, whereas `rails[4]` would trigger undefined behavior."
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "l8-8-5",
      "code": "8.5",
      "title": "Maps & Unordered Maps",
      "examLOs": ["LO2"],
      "labLOs": [],
      "whyItMatters": "**Key Exam Distinction (`LO2`):** You must explain **why `std::map` prints keys in sorted order rather than insertion order** (Slide 27: **\"Why 'durian' comes second?\"**), understand **ASCII/lexicographical string ordering** (`'A'..'Z'` before `'a'..'z'`), avoid the **`m[missing]` silent-insertion trap**, and compare **`std::map` (sorted tree, O(log n))** against **`std::unordered_map` (hash table, avg O(1), no order guarantee)**.",
      "relatedTopics": [
        {
          "topicId": "l8-8-1",
          "reason": "Classifies `map` as an ordered associative container and `unordered_map` as an unordered associative container."
        },
        {
          "topicId": "l2-2-5",
          "reason": "Connects string literals and character/ASCII encoding rules to `std::map` lexicographical key sorting."
        },
        {
          "topicId": "l3-3-2",
          "reason": "Reinforces ASCII integer codes behind `char` comparisons (`'A'` = 65, `'a'` = 97)."
        }
      ],
      "subsections": [
        {
          "id": "8-5-std-map",
          "code": "8.5",
          "title": "std::map — Ordered Key-Value Pairs (Slide 25)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**`std::map`** (`#include <map>`) is an **associative container** that stores **key–value pairs** (`std::pair<const Key, Value>`). Whereas a normal array is indexed by integer positions (`x[0]`, `x[1]`, `x[2]`), a map is an **associative array** indexed by keys (`x[\"apple\"]`, `x[\"orange\"]`, `x[\"banana\"]`)."
            },
            {
              "type": "bullets",
              "items": [
                "**Keys are unique; mapped values may repeat:** Two different keys can store the same value, e.g. both `\"apple\"` and `\"pear\"` may map to `1.70`, but each key appears at most once.",
                "**Iterator pair members:** Dereferencing a map iterator exposes **`it->first`** (the **const key**) and **`it->second`** (the **mutable mapped value**).",
                "**Declaration syntax (Slide 25):** `std::map <key-type, data-type> name_of_map;` — e.g. **`std::map <string, double> x;`** (keys are `string`, values are `double`).",
                "**Always kept sorted by key:** Internally implemented as a balanced binary search tree (typically a Red-Black tree)."
              ]
            },
            {
              "type": "table",
              "title": "Key Operations: operator[] vs insert() vs find()",
              "headers": ["Operation", "If Key Exists", "If Key Does NOT Exist", "Exam Trap / Tip"],
              "rows": [
                ["`m[key] = val`", "**Overwrites** the existing value", "**Creates a new entry** `{key, val}`", "Easy way to add or update entries"],
                ["`m[key]` (read)", "Returns reference to value", "**SILENTLY INSERTS** `{key, default}` (e.g. `0` / `\"\"`)!", "**Never** use `m[key]` just to test if a key is present"],
                ["`m.insert({key, val})`", "**Does NOT overwrite** (leaves old value intact!)", "Inserts `{key, val}`", "Returns `{iterator, bool inserted}`"],
                ["`m.find(key)`", "Returns iterator to that element", "Returns **`m.end()`** (does **NOT** insert!)", "Safest read-only lookup: `if (it != m.end())`"]
              ]
            }
          ]
        },
        {
          "id": "8-5-maps-example-and-ascii-order",
          "code": "Ex 1",
          "title": "Maps Example & Why \"durian\" Comes Second (Slides 26–27)",
          "collapsible": false,
          "blocks": [
            {
              "type": "code",
              "language": "C++",
              "title": "Slide 26 — Maps Example (Inserted apple, orange, durian)",
              "compilable": true,
              "code": "#include <string>\n#include <iostream>\n#include <map>\nusing namespace std;\n\nint main() {\n    // Declare the map\n    map<string, float> x;\n    // Insert some values into the associative array\n    x[\"apple\"] = 1.70;\n    x[\"orange\"] = 2.30;\n    x[\"durian\"] = 10.00;\n\n    // Declare an iterator for this map\n    map<string, float>::iterator it;\n    // Iterate from first element (x.begin()) to one past last (x.end())\n    for (it = x.begin(); it != x.end(); it++) {\n        cout << \"Key: \" << it->first << \", Value: \" << it->second << endl;\n    }\n    return 0;\n}",
              "expectedOutput": "Key: apple, Value: 1.7\nKey: durian, Value: 10\nKey: orange, Value: 2.3",
              "explanation": [
                "Even though we inserted `\"apple\"`, then `\"orange\"`, then `\"durian\"`, the output prints **`\"apple\"`**, **`\"durian\"`**, **`\"orange\"`**!",
                "Slide 26 note: walk through the map from `x.begin()` until `it != x.end()`, accessing key via `it->first` and value via `it->second`."
              ]
            },
            {
              "type": "callout",
              "variant": "tip",
              "title": "Slide 27 Explained — Order of Output: Why \"durian\" Comes Second?",
              "text": "**`std::map` stores key–value pairs in sorted order by key — NOT insertion order.** For `std::string` keys, C++ compares strings **lexicographically by ASCII character code**:",
              "bullets": [
                "For lowercase words: `'a'` (97) < `'d'` (100) < `'o'` (111), so **`\"apple\"`**, **`\"durian\"`**, **`\"orange\"`** are sorted alphabetically — putting **`\"durian\"` second** even though it was inserted third!",
                "**Watch out for mixed case (ASCII order!):** Digits `'0'..'9'` (**48–57**) come before uppercase `'A'..'Z'` (**65–90**), which come before lowercase `'a'..'z'` (**97–122**). So **`\"Zebra\"`** (starts with `'Z'` = 90) sorts **BEFORE** **`\"apple\"`** (starts with `'a'` = 97)!",
                "**Slide 27 rule of thumb:** Use **`map`** when you need elements **sorted by key**; use **`unordered_map`** if you want **faster access** and do not care about order."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Demo — ASCII Case Order, insert() No-Overwrite & Safe find()",
              "compilable": true,
              "code": "#include <iostream>\n#include <map>\n#include <string>\nusing namespace std;\n\nint main() {\n    map<string, int> stock;\n    stock[\"apple\"] = 5;\n    stock[\"durian\"] = 2;\n    stock[\"Zebra\"] = 9; // 'Z' (ASCII 90) < 'a' (ASCII 97)!\n    stock[\"apple\"] = 8; // operator[] overwrites 5 -> 8\n    stock.insert({\"apple\", 99}); // insert() does NOT overwrite existing key!\n\n    for (const auto& entry : stock)\n        cout << entry.first << \": \" << entry.second << \"  \";\n    cout << endl;\n\n    // Safe lookup: find() does NOT accidentally insert \"mango\"\n    auto it = stock.find(\"mango\");\n    cout << \"mango found? \" << (it != stock.end() ? \"yes\" : \"no\")\n         << \", size still \" << stock.size() << endl;\n    return 0;\n}",
              "expectedOutput": "Zebra: 9  apple: 8  durian: 2  \nmango found? no, size still 3",
              "explanation": [
                "`\"Zebra\"` prints **first** because ASCII `'Z'` (`90`) is smaller than ASCII `'a'` (`97`).",
                "`stock.insert({\"apple\", 99})` leaves `stock[\"apple\"]` at `8` because `\"apple\"` already exists; use `operator[]` to overwrite.",
                "`stock.find(\"mango\")` returns `stock.end()` and keeps `stock.size()` at `3` (whereas writing `stock[\"mango\"]` would have silently grown the map to size `4` with value `0`!)."
              ]
            }
          ]
        },
        {
          "id": "8-5-unordered-map",
          "code": "Ex 2",
          "title": "std::unordered_map & Comparison Table (Slide 28)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**`std::unordered_map`** (`#include <unordered_map>`) stores unique key–value pairs inside a **hash table** instead of a sorted tree. Lookups, insertions, and erasures jump straight to a hashed bucket in **O(1) average time** — at the cost of having **no guaranteed iteration order**."
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Slide 28 — Unordered Map Example (Order NOT Guaranteed!)",
              "compilable": true,
              "code": "#include <string>\n#include <iostream>\n#include <unordered_map>\nusing namespace std;\n\nint main() {\n    // Declare the unordered_map\n    unordered_map<string, float> x;\n    // Insert some key-values into the unordered_map\n    x[\"apple\"] = 1.70;\n    x[\"orange\"] = 2.30;\n    x[\"durian\"] = 10.00;\n\n    // Define an iterator for the unordered_map\n    unordered_map<string, float>::iterator it;\n    // Iterate through the unordered_map and print the elements\n    for (it = x.begin(); it != x.end(); it++) {\n        cout << \"Key: \" << it->first << \", Value: \" << it->second << endl;\n    }\n    return 0;\n}",
              "explanation": [
                "**Slide 28 observed screenshot output:** `durian: 10`, `orange: 2.3`, `apple: 1.7` — notice it is **neither** alphabetical **nor** insertion order!",
                "Depending on your compiler, standard library version, and hash function, running this exact code may print the three lines in a **different** order. That is why Slide 28 emphasizes: **\"`unordered_map` does not guarantee any specific order.\"**",
                "Notice the API (`[]`, `begin()`, `end()`, `it->first`, `it->second`, `find()`, `insert()`) mirrors `std::map` almost identically — swapping headers makes it easy to trade ordering for speed."
              ]
            },
            {
              "type": "table",
              "title": "std::map vs std::unordered_map",
              "headers": ["Property", "`std::map` (`<map>`)", "`std::unordered_map` (`<unordered_map>`)"],
              "rows": [
                ["Internal data structure", "Balanced binary search tree (Red-Black tree)", "Hash table (buckets)"],
                ["Element / key order", "**Sorted automatically by key** (ASCII/lexicographical for strings)", "**No guaranteed order** (bucket order)"],
                ["Duplicate keys?", "No (keys are unique)", "No (keys are unique)"],
                ["Lookup / insert / erase (average)", "**O(log n)**", "**O(1)** (faster on average!)"],
                ["Lookup / insert / erase (worst case)", "**O(log n)** guaranteed", "O(n) if many hash collisions"],
                ["Key requirement", "Comparable via `<`", "Hashable (`std::hash<K>`) & comparable via `==`"],
                ["When to choose", "Need **sorted keys**, range traversal, or worst-case O(log n)", "Need **fastest average lookup** and **do not care about order**"]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "l8-8-6",
      "code": "8.6",
      "title": "Sorting with STL",
      "examLOs": ["LO2"],
      "labLOs": [],
      "whyItMatters": "**Final Lecture 8 Exam Checkpoint (`LO2`):** Remember three high-yield rules for **`std::sort(start_it, end_it)`** (`#include <algorithm>`): (1) it uses a **half-open range `[start_it, end_it)`** where `end_it` is **excluded**, (2) it **requires random-access iterators** (`vector`, `array`, `deque`, raw pointers) so **`std::list` must call `myList.sort()`**, and (3) pass the **functor `greater<T>()`** (or a custom comparator) for descending/custom order.",
      "relatedTopics": [
        {
          "topicId": "l8-8-2",
          "reason": "Provides contiguous random-access iterators (`v.begin(), v.end()`) for `std::sort()`."
        },
        {
          "topicId": "l8-8-3",
          "reason": "Lacks random-access iterators, so `std::sort()` fails to compile and `myList.sort()` must be used instead."
        },
        {
          "topicId": "l8-8-4",
          "reason": "Supports `std::sort(a.begin(), a.end())` directly alongside raw pointer sorting `sort(arr, arr + n)`."
        }
      ],
      "subsections": [
        {
          "id": "8-6-std-sort-algorithm",
          "code": "8.6",
          "title": "std::sort() Rules, Half-Open Ranges & Comparators (Slides 29–30)",
          "collapsible": false,
          "blocks": [
            {
              "type": "paragraph",
              "text": "**`std::sort()`** (declared in **`#include <algorithm>`**) sorts a range of elements in place. Its syntax (Slide 30) is **`std::sort(start_it, end_it);`** — or with a third comparator/functor argument, **`std::sort(start_it, end_it, comp);`**."
            },
            {
              "type": "bullets",
              "items": [
                "**Half-open range `[start_it, end_it)` (Slide 30):** `start_it` points to the **first element to sort**. `end_it` points **one position past the last element to sort and is EXCLUDED**.",
                "**Requires random-access iterators (Slide 29):** Works directly with **`std::vector`**, **`std::array`**, **`std::deque`**, and **raw C-array pointers** (`arr, arr + n`).",
                "**Algorithm is implementation-defined (Slide 29):** The C++ standard does **not** require one particular sorting algorithm (it specifies sorted output and O(n log n) complexity; GCC commonly uses introsort).",
                "**Default vs Descending / Custom order:** Defaults to ascending (`<`). Pass the functor **`greater<T>()`** (from `<functional>`, connecting back to Slide 6!) for descending order, or a custom comparator function/lambda returning `true` when the first element should come before the second.",
                "**Lists & Maps (Slide 29):** Use the member function **`myList.sort()`** to sort a `std::list`. A **`std::map`** already maintains sorted key order automatically."
              ]
            },
            {
              "type": "table",
              "title": "How Each Container Is Sorted in STL (Slide 29)",
              "headers": ["Container", "Random-Access Iterators?", "How to Sort (Ascending)", "How to Sort (Descending)"],
              "rows": [
                ["`std::vector<T> v`", "Yes", "`sort(v.begin(), v.end());`", "`sort(v.begin(), v.end(), greater<T>());`"],
                ["`std::array<T, N> a`", "Yes", "`sort(a.begin(), a.end());`", "`sort(a.begin(), a.end(), greater<T>());`"],
                ["`std::deque<T> d`", "Yes", "`sort(d.begin(), d.end());`", "`sort(d.begin(), d.end(), greater<T>());`"],
                ["Raw array `T arr[N]`", "Yes (pointers!)", "`sort(arr, arr + N);`", "`sort(arr, arr + N, greater<T>());`"],
                ["`std::list<T> L`", "**No** (bidirectional)", "**`L.sort();`** (member function)", "`L.sort(greater<T>());`"],
                ["`std::map<K, V> m`", "**No** (already sorted!)", "Maintains key order automatically", "`std::map<K, V, greater<K>>`"]
              ]
            }
          ]
        },
        {
          "id": "8-6-ex1-sorting-vectors",
          "code": "Ex 1",
          "title": "Example 1: Sorting on Vectors + Descending / Custom Comparators (Slide 31)",
          "collapsible": false,
          "blocks": [
            {
              "type": "code",
              "language": "C++",
              "title": "Slide 31 — Example 1: Sorting on Vectors",
              "compilable": true,
              "code": "// C++ program to illustrate sorting on vectors\n#include <iostream>\n#include <algorithm>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Initializing vector elements\n    vector<int> x = {5, 2, 8, 1, 6, 9};\n    // Print out the vector before sorting\n    for (auto i = x.begin(); i != x.end(); ++i)\n        cout << *i << \" \";\n    cout << endl;\n\n    sort(x.begin(), x.end());\n\n    // Print out the vector after sorting\n    for (auto i = x.begin(); i != x.end(); ++i)\n        cout << *i << \" \";\n    cout << endl;\n    return 0;\n}",
              "expectedOutput": "5 2 8 1 6 9 \n1 2 5 6 8 9",
              "explanation": [
                "Don't forget **`#include <algorithm>`** — without it, `sort()` will not compile!",
                "`sort(x.begin(), x.end());` rearranges all 6 elements in ascending order inside `x`."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Demo — Descending Sort (greater<int>()) & Custom Comparator",
              "compilable": true,
              "code": "#include <iostream>\n#include <algorithm>\n#include <functional>\n#include <vector>\n#include <cmath>\nusing namespace std;\n\n// Custom comparator: sort by absolute magnitude ascending\nbool byAbsAsc(int a, int b) {\n    return abs(a) < abs(b);\n}\n\nint main() {\n    vector<int> vals = {5, -2, 8, -1, 6, -9};\n\n    sort(vals.begin(), vals.end(), greater<int>()); // Functor from <functional>\n    cout << \"desc: \";\n    for (int v : vals) cout << v << \" \";\n    cout << endl;\n\n    sort(vals.begin(), vals.end(), byAbsAsc); // Custom comparator function\n    cout << \"abs:  \";\n    for (int v : vals) cout << v << \" \";\n    cout << endl;\n    return 0;\n}",
              "expectedOutput": "desc: 8 6 5 -1 -2 -9 \nabs:  -1 -2 5 6 8 -9",
              "explanation": [
                "`greater<int>()` is the **functor** introduced on Slide 6 (`#include <functional>`), flipping `std::sort()` to descending order.",
                "`byAbsAsc(a, b)` defines a strict weak ordering (`<`, never `<=`!), ordering elements by distance from zero (`|-1| < |-2| < |5| < |6| < |8| < |-9|`)."
              ]
            }
          ]
        },
        {
          "id": "8-6-ex2-sorting-arrays-and-list-watchout",
          "code": "Ex 2",
          "title": "Example 2: Sorting on Arrays (std::array & Raw) + std::list Watch-Out (Slide 32)",
          "collapsible": false,
          "blocks": [
            {
              "type": "code",
              "language": "C++",
              "title": "Slide 32 — Example 2: Sorting on std::array",
              "compilable": true,
              "code": "// C++ program to illustrate sorting on arrays\n#include <iostream>\n#include <algorithm>\n#include <array>\nusing namespace std;\n\nint main() {\n    // Initializing array elements\n    array<int, 7> x = {9, 12, 6, 2, -1, 8, 0};\n    // Print out the array before sorting\n    for (auto i = x.begin(); i != x.end(); ++i)\n        cout << *i << \" \";\n    cout << endl;\n\n    sort(x.begin(), x.end());\n\n    // Print out the array after sorting\n    for (auto i = x.begin(); i != x.end(); ++i)\n        cout << *i << \" \";\n    cout << endl;\n    return 0;\n}",
              "expectedOutput": "9 12 6 2 -1 8 0 \n-1 0 2 6 8 9 12",
              "explanation": [
                "`std::array<int, 7>` supplies contiguous random-access iterators via `x.begin()` and `x.end()`, so `sort(x.begin(), x.end())` works identically to `std::vector`."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Demo — Sorting a Raw C-Array (sort(arr, arr + n)) & Partial Subrange",
              "compilable": true,
              "code": "#include <iostream>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int raw[] = {9, 12, 6, 2, -1, 8, 0};\n    int n = sizeof(raw) / sizeof(raw[0]);\n\n    // Half-open [raw + 1, raw + 5) sorts ONLY indices 1, 2, 3, 4 (index 5 excluded!)\n    sort(raw + 1, raw + 5);\n    cout << \"subrange: \";\n    for (int v : raw) cout << v << \" \";\n    cout << endl;\n\n    // Sort the entire raw C-array using pointer bounds [raw, raw + n)\n    sort(raw, raw + n);\n    cout << \"full raw: \";\n    for (int v : raw) cout << v << \" \";\n    cout << endl;\n    return 0;\n}",
              "expectedOutput": "subrange: 9 -1 2 6 12 8 0 \nfull raw: -1 0 2 6 8 9 12",
              "explanation": [
                "Raw pointers behave as random-access iterators: `raw` points to element `0`, and `raw + n` points **one past the last element** (excluded).",
                "`sort(raw + 1, raw + 5)` sorts `{12, 6, 2, -1}` → `{-1, 2, 6, 12}` while leaving index `0` (`9`), index `5` (`8`), and index `6` (`0`) untouched — proving `[start_it, end_it)` excludes `end_it`!"
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Exam Watch-Out — std::sort(myList.begin(), myList.end()) Does NOT Compile!",
              "expectCompileError": true,
              "errorMessage": "error: no match for 'operator-' (operand types are 'std::_List_iterator<int>' and 'std::_List_iterator<int>')\nstd::sort() requires random-access iterators. Call myList.sort() instead!",
              "code": "#include <algorithm>\n#include <list>\nusing namespace std;\n\nint main() {\n    list<int> myList = {5, 2, 8, 1};\n    sort(myList.begin(), myList.end()); // COMPILE ERROR!\n    return 0;\n}",
              "explanation": [
                "`std::list` iterators are **bidirectional**, NOT random-access, so `std::sort()` refuses to compile because it needs `it + n`, `it - n`, and `it1 - it2`."
              ]
            },
            {
              "type": "code",
              "language": "C++",
              "title": "Fix — Sorting a std::list with Member Function myList.sort()",
              "compilable": true,
              "code": "#include <iostream>\n#include <functional>\n#include <list>\nusing namespace std;\n\nint main() {\n    list<int> myList = {5, 2, 8, 1, 6, 9};\n    myList.sort(); // Ascending member sort (no <algorithm> needed)\n    cout << \"asc:  \";\n    for (int v : myList) cout << v << \" \";\n    cout << endl;\n\n    myList.sort(greater<int>()); // Descending member sort\n    cout << \"desc: \";\n    for (int v : myList) cout << v << \" \";\n    cout << endl;\n    return 0;\n}",
              "expectedOutput": "asc:  1 2 5 6 8 9 \ndesc: 9 8 6 5 2 1",
              "explanation": [
                "`std::list::sort()` relinks the doubly-linked node pointers directly (no random-access requirement, no element copying) and accepts comparators like `greater<int>()`."
              ]
            },
            {
              "type": "callout",
              "variant": "note",
              "title": "Lecture 8 Complete Recap (Slide 33)",
              "text": "Review every checkpoint from Slide 33 before moving on to Lecture 9 (Inheritance):",
              "bullets": [
                "**STL** provides ready-made template classes and functions for common data structures and algorithms (**LO2**: reuse, scalability, robustness).",
                "**4 STL Components:** **Containers** (store data) · **Iterators** (access data) · **Algorithms** (process data) · **Functors** (customize operations, e.g. `greater<int>`).",
                "**Containers:** **Vector** (dynamic contiguous array, fast indexed access, `size()` vs `capacity()`) · **List** (doubly-linked, O(1) insert/erase at known iterator, no `[]` or `it + n` — use `std::advance()`) · **Array** (fixed-size contiguous, knows `.size()`, bounds-checked `.at()`) · **Map** (unique auto-sorted key–value pairs in ASCII/lexicographical order; use **`unordered_map`** for avg O(1) lookup with no order guarantee).",
                "**Algorithms:** **`std::sort(start_it, end_it)`** sorts half-open **`[start_it, end_it)`** random-access ranges — call **`myList.sort()`** for `std::list`!"
              ]
            }
          ]
        }
      ]
    }
  ]
}/*JSON_END*/);
