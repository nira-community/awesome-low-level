#### 3. Compilers & Interpreters

If you have ever wondered how an expression such as `a + b` becomes instructions the processor can execute, compiler development is the area to look at. A compiler translates source code into another representation, such as machine code or bytecode. An interpreter executes the program through a runtime, sometimes using an intermediate representation. Both are concerned with how the syntax and semantics of a language are implemented, but they approach execution in different ways.

You'll usually use C++, Rust, C, or OCaml. To understand how source code becomes an executable program, start with [lexers](https://en.wikipedia.org/wiki/Lexical_analysis) and [parsers](https://en.wikipedia.org/wiki/Parsing), which turn the text of a program into a structured representation such as [syntax trees](https://en.wikipedia.org/wiki/Abstract_syntax_tree). From there, topics such as [type checking](https://en.wikipedia.org/wiki/Type_system), optimization, and [code generation](https://en.wikipedia.org/wiki/Code_generation_(compiler)) become easier to understand. [LLVM](https://en.wikipedia.org/wiki/LLVM) can be helpful when exploring how compilers represent, optimize, and generate code.

> Because native code generation involves the target architecture's instruction set and registers, being able to read assembly is particularly helpful when inspecting compiler output.

**Resources**

- **[Awesome Compilers](https://github.com/aalhour/awesome-compilers)**

**Communities**

- **[r/Compilers](https://www.reddit.com/r/Compilers/)**
- **[r/ProgrammingLanguages](https://www.reddit.com/r/ProgrammingLanguages/)**
- **[LLVM Discussion Forums](https://discourse.llvm.org/)**
