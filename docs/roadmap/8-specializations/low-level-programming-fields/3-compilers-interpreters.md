#### 3. Compilers & Interpreters

If you're curious how something like `a + b` in your source code ends up being executed, you might enjoy working on compilers and interpreters. A compiler translates the source into another representation, often machine code or bytecode. An interpreter executes the program through a runtime, sometimes working with an intermediate representation. In both cases, much of the work involves figuring out how to implement the syntax and semantics of a language.

Common languages for implementing compilers include C++, Rust, C and OCaml. Have a look at [lexers](https://en.wikipedia.org/wiki/Lexical_analysis) and [parsers](https://en.wikipedia.org/wiki/Parsing) first, as these are involved in turning the source text into something more structured, such as [syntax trees](https://en.wikipedia.org/wiki/Abstract_syntax_tree). You can then look at [type checking](https://en.wikipedia.org/wiki/Type_system), optimization and [code generation](https://en.wikipedia.org/wiki/Code_generation_(compiler)). [LLVM](https://en.wikipedia.org/wiki/LLVM) is worth exploring to get an idea of how compilers represent, optimize and generate code.

> Because native code generation involves the target architecture's instruction set and registers, being able to read assembly is particularly helpful when inspecting compiler output.

**Resources**

- **[Awesome Compilers](https://github.com/aalhour/awesome-compilers)**

**Communities**

- **[r/Compilers](https://www.reddit.com/r/Compilers/)**
- **[r/ProgrammingLanguages](https://www.reddit.com/r/ProgrammingLanguages/)**
- **[LLVM Discussion Forums](https://discourse.llvm.org/)**
