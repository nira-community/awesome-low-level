#### 3. Compilers & Interpreters

When you write an expression such as `a + b`, the language gives particular meaning to this expression, but something still has to work out how it should be executed. This is part of what compilers and interpreters deal with. A compiler translates code from one representation to another, such as machine code or bytecode. An interpreter executes a program through a runtime, sometimes working with code that has already been translated into an intermediate representation. In both cases you will be dealing with the syntax of a language and the meaning of the constructs provided by it.

C++, Rust, C and OCaml are examples of languages used to develop compilers. Start by looking at [lexers](https://en.wikipedia.org/wiki/Lexical_analysis) and [parsers](https://en.wikipedia.org/wiki/Parsing). When a compiler first receives the source code, it is essentially working with text. The lexer and parser allow the compiler to turn that text into a representation of the structure of the program, for instance [syntax trees](https://en.wikipedia.org/wiki/Abstract_syntax_tree). There are then other things to consider, such as [type checking](https://en.wikipedia.org/wiki/Type_system), optimization and [code generation](https://en.wikipedia.org/wiki/Code_generation_(compiler)). [LLVM](https://en.wikipedia.org/wiki/LLVM) is worth looking at to see how code can be represented, optimized and translated into instructions for a target architecture.

> Because native code generation involves the target architecture's instruction set and registers, being able to read assembly is particularly helpful when inspecting compiler output.

**Resources**

- **[Awesome Compilers](https://github.com/aalhour/awesome-compilers)**

**Communities**

- **[r/Compilers](https://www.reddit.com/r/Compilers/)**
- **[r/ProgrammingLanguages](https://www.reddit.com/r/ProgrammingLanguages/)**
- **[LLVM Discussion Forums](https://discourse.llvm.org/)**
