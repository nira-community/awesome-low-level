#### 3. Compilers & Interpreters

An expression like `a + b` has a meaning defined by the language. **A compiler** translates the expression to a representation such as bytecode or native machine instructions. **An interpreter** evaluates code through a runtime and may start from an intermediate form such as bytecode. In either case, the implementation has to understand the structure of the expression and what the operation means for those values.

C++, Rust, C, and OCaml are among the languages used to implement compilers. Begin with [lexers](https://en.wikipedia.org/wiki/Lexical_analysis) and [parsers](https://en.wikipedia.org/wiki/Parsing). A lexer groups source text into tokens, and a parser uses those tokens to build a representation such as a [syntax tree](https://en.wikipedia.org/wiki/Abstract_syntax_tree). From there you can explore [type checking](https://en.wikipedia.org/wiki/Type_system), optimization, and [code generation](https://en.wikipedia.org/wiki/Code_generation_(compiler)). [LLVM](https://en.wikipedia.org/wiki/LLVM) is an example of how a compiler can represent and optimize code before generating instructions for a target.

> Reading assembly helps when you're inspecting native code generation and want to see which instructions and registers the compiler chose.

**Resources**

- **[Awesome Compilers](https://github.com/aalhour/awesome-compilers)**

**Communities**

- **[r/Compilers](https://www.reddit.com/r/Compilers/)**
- **[r/ProgrammingLanguages](https://www.reddit.com/r/ProgrammingLanguages/)**
- **[LLVM Discussion Forums](https://discourse.llvm.org/)**
