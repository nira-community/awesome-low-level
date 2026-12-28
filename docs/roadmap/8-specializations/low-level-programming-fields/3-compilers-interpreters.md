#### 3. Compilers & Interpreters

When you write `a + b`, how does the computer know what to add? The language defines what the expression means, and a compiler or interpreter has to put those rules into practice. A compiler translates the program into another form, such as machine code or bytecode. An interpreter executes the program, often using an intermediate form produced by a compiler. Both have to recognize the structure of the expression and determine what the operation means for the values involved.

Start with [lexers](https://en.wikipedia.org/wiki/Lexical_analysis) and [parsers](https://en.wikipedia.org/wiki/Parsing). The lexer turns `a + b` into three tokens, and the parser groups them into an expression with two operands and an operator. Compilers often represent these relationships using [syntax trees](https://en.wikipedia.org/wiki/Abstract_syntax_tree). From there, you can explore [type checking](https://en.wikipedia.org/wiki/Type_system), optimization and [code generation](https://en.wikipedia.org/wiki/Code_generation_(compiler)). Look at [LLVM](https://en.wikipedia.org/wiki/LLVM) to see how a compiler represents and optimizes a program before translating it into instructions for a particular processor. Common implementation languages include C++, Rust, C and OCaml.

> Because native code generation involves the target architecture's instruction set and registers, being able to read assembly is particularly helpful when inspecting compiler output.

**Resources**

- **[Awesome Compilers](https://github.com/aalhour/awesome-compilers)**

**Communities**

- **[r/Compilers](https://www.reddit.com/r/Compilers/)**
- **[r/ProgrammingLanguages](https://www.reddit.com/r/ProgrammingLanguages/)**
- **[LLVM Discussion Forums](https://discourse.llvm.org/)**
