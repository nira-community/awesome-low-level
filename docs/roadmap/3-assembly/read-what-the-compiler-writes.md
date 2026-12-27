### Read What the Compiler Writes

After practicing C and compiling a few programs, revisit the [assembly example from earlier](README.md). Write small C programs and compare them with the assembly the compiler produces. Start by saving the `add` function as `add.c`:

```bash
gcc -S -O1 -masm=intel add.c -o add.s   # writes the assembly to add.s
```

> The `-S` flag tells GCC to stop after generating assembly, while `-O1` enables optimization so the output is often shorter and easier to read than at `-O0`. The `-masm=intel` flag tells GCC to use Intel syntax for x86 assembly. That last flag only applies to x86; on an ARM or RISC-V machine, leave it out to see that architecture's own assembly.

If you prefer to experiment in your browser, Compiler Explorer displays your C source code and the generated assembly side by side. Change a line of code or the optimization level to see how the instructions change.

- **[Compiler Explorer](https://godbolt.org/)**
