window.CPP_GUIDE.registerSyllabus(/*JSON_START*/{
  "courseCode": "EEEE2065",
  "courseName": "Design and Implementation of Engineering Software (C++)",
  "institution": "University of Nottingham Malaysia",
  "academicYear": "2026-2027",
  "examWeight": "50%",
  "examStructure": "4 equal exam questions (12.5% each) mapped to LO1, LO2, LO3, and LO5",
  "examLOs": [
    {
      "id": "LO1",
      "weight": "12.5%",
      "questionLabel": "Exam Q1",
      "title": "Modular Decomposition & Procedural C++ Foundations",
      "description": "Demonstrate critical judgment in decomposing large tasks into collections of small objects and functions.",
      "focusSummary": "Compilation pipeline, C++ tokens, data types, operators and control pitfalls, pointers and 2D arrays, type casting, command-line arguments, preprocessor macros, file I/O streams, call-by-value vs call-by-reference, recursion, string manipulation, and variable scope."
    },
    {
      "id": "LO2",
      "weight": "12.5%",
      "questionLabel": "Exam Q2",
      "title": "Scalable OOP Design, Memory & STL",
      "description": "Design scalable object-oriented software with an appreciation of a larger environment encompassing code recycling, maintenance, expansion and issues of robustness.",
      "focusSummary": "Maintainable commenting, OOP class design, dynamic memory management (new/delete), access specifiers, constructors and destructors, the this pointer, encapsulation, arrays of objects, and STL containers, iterators, maps, and sorting."
    },
    {
      "id": "LO3",
      "weight": "12.5%",
      "questionLabel": "Exam Q3",
      "title": "Inheritance in C++",
      "description": "Implement the concept of inheritance in the C++ language.",
      "focusSummary": "Base and derived class relationships, public/protected/private inheritance visibility modes, constructor and destructor invocation order in hierarchies, and the five inheritance patterns (single, multilevel, multiple, hierarchical, hybrid)."
    },
    {
      "id": "LO5",
      "weight": "12.5%",
      "questionLabel": "Exam Q4",
      "title": "Polymorphism & Operator Overloading",
      "description": "Implement the concepts of polymorphism and operator overloading in the C++ language.",
      "focusSummary": "Compile-time vs run-time polymorphism, function overloading, operator overloading rules and syntax, virtual functions, function overriding, and dynamic dispatch through base-class pointers."
    }
  ],
  "labOnlyLOs": [
    {
      "id": "LO4",
      "weight": "8%",
      "assessment": "Lab 2",
      "title": "Encapsulation in C++",
      "description": "Implement the concept of encapsulation in the C++ language."
    },
    {
      "id": "LO6",
      "weight": "16%",
      "assessment": "Lab 1 & Lab 2",
      "title": "Object-Oriented Design from a Brief",
      "description": "Design & write object oriented code against a design brief."
    }
  ],
  "diagramIds": [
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
    "ctor-dtor-order"
  ],
  "expectedTopics": [
    {
      "lectureNumber": 1,
      "lectureId": "l1",
      "id": "l1-1-1",
      "code": "1.1",
      "title": "Introduction to C++",
      "examLOs": ["LO1"],
      "labLOs": []
    },
    {
      "lectureNumber": 1,
      "lectureId": "l1",
      "id": "l1-1-2",
      "code": "1.2",
      "title": "OS, IDE & Compiler",
      "examLOs": ["LO1"],
      "labLOs": []
    },
    {
      "lectureNumber": 1,
      "lectureId": "l1",
      "id": "l1-1-3",
      "code": "1.3",
      "title": "Code::Blocks & Multi-File Projects",
      "examLOs": [],
      "labLOs": []
    },
    {
      "lectureNumber": 1,
      "lectureId": "l1",
      "id": "l1-1-4",
      "code": "1.4",
      "title": "Modular Programming",
      "examLOs": ["LO1"],
      "labLOs": []
    },
    {
      "lectureNumber": 1,
      "lectureId": "l1",
      "id": "l1-1-5",
      "code": "1.5",
      "title": "Commenting Code",
      "examLOs": ["LO1", "LO2"],
      "labLOs": []
    },
    {
      "lectureNumber": 2,
      "lectureId": "l2",
      "id": "l2-2-1",
      "code": "2.1–2.2",
      "title": "Hello World & Tokens",
      "examLOs": ["LO1"],
      "labLOs": []
    },
    {
      "lectureNumber": 2,
      "lectureId": "l2",
      "id": "l2-2-3a",
      "code": "2.3A",
      "title": "Keywords, Data Types, Declarations & Functions",
      "examLOs": ["LO1"],
      "labLOs": []
    },
    {
      "lectureNumber": 2,
      "lectureId": "l2",
      "id": "l2-2-3b",
      "code": "2.3B",
      "title": "Qualifiers, Classes & OOP Concepts",
      "examLOs": ["LO1", "LO2"],
      "labLOs": []
    },
    {
      "lectureNumber": 2,
      "lectureId": "l2",
      "id": "l2-2-4",
      "code": "2.4",
      "title": "Identifiers & Console I/O",
      "examLOs": ["LO1"],
      "labLOs": []
    },
    {
      "lectureNumber": 2,
      "lectureId": "l2",
      "id": "l2-2-5",
      "code": "2.5",
      "title": "Literals & String Literals",
      "examLOs": ["LO1"],
      "labLOs": []
    },
    {
      "lectureNumber": 2,
      "lectureId": "l2",
      "id": "l2-2-6",
      "code": "2.6",
      "title": "Operators & Control Traps",
      "examLOs": ["LO1"],
      "labLOs": []
    },
    {
      "lectureNumber": 2,
      "lectureId": "l2",
      "id": "l2-2-7",
      "code": "2.7–2.8",
      "title": "Separators & White-space",
      "examLOs": [],
      "labLOs": []
    },
    {
      "lectureNumber": 3,
      "lectureId": "l3",
      "id": "l3-3-1",
      "code": "3.1",
      "title": "Strings, Pointers & 2D Arrays",
      "examLOs": ["LO1"],
      "labLOs": []
    },
    {
      "lectureNumber": 3,
      "lectureId": "l3",
      "id": "l3-3-2",
      "code": "3.2",
      "title": "Type Casting",
      "examLOs": ["LO1"],
      "labLOs": []
    },
    {
      "lectureNumber": 3,
      "lectureId": "l3",
      "id": "l3-3-3",
      "code": "3.3",
      "title": "Command-Line Inputs (argc & argv)",
      "examLOs": ["LO1"],
      "labLOs": []
    },
    {
      "lectureNumber": 3,
      "lectureId": "l3",
      "id": "l3-3-4",
      "code": "3.4",
      "title": "Preprocessor & Macro Expansion",
      "examLOs": ["LO1"],
      "labLOs": []
    },
    {
      "lectureNumber": 3,
      "lectureId": "l3",
      "id": "l3-3-5",
      "code": "3.5",
      "title": "File I/O Streams & cin/getline()",
      "examLOs": ["LO1", "LO2"],
      "labLOs": []
    },
    {
      "lectureNumber": 4,
      "lectureId": "l4",
      "id": "l4-4-1a",
      "code": "4.1A",
      "title": "Function Declarations, Calls & Examples",
      "examLOs": ["LO1"],
      "labLOs": []
    },
    {
      "lectureNumber": 4,
      "lectureId": "l4",
      "id": "l4-4-1b",
      "code": "4.1B",
      "title": "Call-by-Value, Call-by-Reference & Recursion",
      "examLOs": ["LO1"],
      "labLOs": []
    },
    {
      "lectureNumber": 4,
      "lectureId": "l4",
      "id": "l4-4-2",
      "code": "4.2",
      "title": "Memory Management",
      "examLOs": ["LO2"],
      "labLOs": []
    },
    {
      "lectureNumber": 4,
      "lectureId": "l4",
      "id": "l4-4-3",
      "code": "4.3",
      "title": "C++ String Functions",
      "examLOs": ["LO1"],
      "labLOs": []
    },
    {
      "lectureNumber": 5,
      "lectureId": "l5",
      "id": "l5-5-1",
      "code": "5.1",
      "title": "Scope, Global Variables & String Pitfalls",
      "examLOs": ["LO1", "LO2"],
      "labLOs": []
    },
    {
      "lectureNumber": 5,
      "lectureId": "l5",
      "id": "l5-5-2a",
      "code": "5.2A",
      "title": "Classes, Objects & Access Specifiers",
      "examLOs": ["LO2"],
      "labLOs": []
    },
    {
      "lectureNumber": 5,
      "lectureId": "l5",
      "id": "l5-5-2b",
      "code": "5.2B",
      "title": "Member Functions, Constructors & Destructors",
      "examLOs": ["LO2"],
      "labLOs": []
    },
    {
      "lectureNumber": 5,
      "lectureId": "l5",
      "id": "l5-5-2c",
      "code": "5.2C",
      "title": "Multiple Objects, Class Pointers & this",
      "examLOs": ["LO2"],
      "labLOs": []
    },
    {
      "lectureNumber": 6,
      "lectureId": "l6",
      "id": "l6-6-1",
      "code": "6.1",
      "title": "Encapsulation & Data Hiding",
      "examLOs": ["LO2"],
      "labLOs": ["LO4"]
    },
    {
      "lectureNumber": 6,
      "lectureId": "l6",
      "id": "l6-6-2",
      "code": "6.2",
      "title": "The Four Constructor Types & Destructors",
      "examLOs": ["LO2"],
      "labLOs": []
    },
    {
      "lectureNumber": 6,
      "lectureId": "l6",
      "id": "l6-6-4",
      "code": "6.4",
      "title": "Arrays of Objects",
      "examLOs": ["LO2"],
      "labLOs": []
    },
    {
      "lectureNumber": 7,
      "lectureId": "l7",
      "id": "l7-7-1",
      "code": "7.1",
      "title": "Introduction to Polymorphism",
      "examLOs": ["LO5"],
      "labLOs": []
    },
    {
      "lectureNumber": 7,
      "lectureId": "l7",
      "id": "l7-7-2",
      "code": "7.2",
      "title": "Overloading, Operator Overloading & Overriding",
      "examLOs": ["LO5"],
      "labLOs": []
    },
    {
      "lectureNumber": 7,
      "lectureId": "l7",
      "id": "l7-7-3",
      "code": "7.3",
      "title": "Introduction to Vectors & Iterators",
      "examLOs": ["LO2"],
      "labLOs": []
    },
    {
      "lectureNumber": 8,
      "lectureId": "l8",
      "id": "l8-8-1",
      "code": "8.1",
      "title": "Introduction to STL & Containers",
      "examLOs": ["LO2"],
      "labLOs": []
    },
    {
      "lectureNumber": 8,
      "lectureId": "l8",
      "id": "l8-8-2",
      "code": "8.2",
      "title": "STL Vectors",
      "examLOs": ["LO2"],
      "labLOs": []
    },
    {
      "lectureNumber": 8,
      "lectureId": "l8",
      "id": "l8-8-3",
      "code": "8.3",
      "title": "STL Lists",
      "examLOs": ["LO2"],
      "labLOs": []
    },
    {
      "lectureNumber": 8,
      "lectureId": "l8",
      "id": "l8-8-4",
      "code": "8.4",
      "title": "STL Arrays",
      "examLOs": ["LO2"],
      "labLOs": []
    },
    {
      "lectureNumber": 8,
      "lectureId": "l8",
      "id": "l8-8-5",
      "code": "8.5",
      "title": "Maps & Unordered Maps",
      "examLOs": ["LO2"],
      "labLOs": []
    },
    {
      "lectureNumber": 8,
      "lectureId": "l8",
      "id": "l8-8-6",
      "code": "8.6",
      "title": "Sorting with STL",
      "examLOs": ["LO2"],
      "labLOs": []
    },
    {
      "lectureNumber": 9,
      "lectureId": "l9",
      "id": "l9-9-1",
      "code": "9.1",
      "title": "Introduction to Inheritance",
      "examLOs": ["LO3"],
      "labLOs": []
    },
    {
      "lectureNumber": 9,
      "lectureId": "l9",
      "id": "l9-9-2",
      "code": "9.2",
      "title": "Visibility Modes & Member Access",
      "examLOs": ["LO3"],
      "labLOs": []
    },
    {
      "lectureNumber": 9,
      "lectureId": "l9",
      "id": "l9-9-3",
      "code": "9.3",
      "title": "Constructors & Destructors in Inheritance",
      "examLOs": ["LO3"],
      "labLOs": []
    },
    {
      "lectureNumber": 9,
      "lectureId": "l9",
      "id": "l9-9-4",
      "code": "9.4",
      "title": "The Five Types of Inheritance",
      "examLOs": ["LO3"],
      "labLOs": []
    }
  ]
}/*JSON_END*/);
