### Read What the Compiler Writes

When you've got a little experience writing and compiling C programs, go back to the [assembly example from earlier](README.md). Try compiling a few small functions and reading the assembly to see what the compiler has done with them. You can start by saving the `add` function in `add.c`:

```bash
gcc -S -O1 -masm=intel add.c -o add.s   # writes the assembly to add.s
```

> The `-S` flag tells GCC to stop after generating assembly, while `-O1` enables optimization so the output is often shorter and easier to read than at `-O0`. The `-masm=intel` flag tells GCC to use Intel syntax for x86 assembly. That last flag only applies to x86; on an ARM or RISC-V machine, leave it out to see that architecture's own assembly.

You can also do this in your browser using Compiler Explorer, which shows the C source and the corresponding assembly next to each other. Play around with the source and the optimization level to see what difference they make to the generated instructions.

- **[Compiler Explorer](https://godbolt.org/)**
