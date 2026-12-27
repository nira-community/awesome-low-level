### Read What the Compiler Writes

After practicing C and compiling a few programs, revisit the [assembly example from earlier](README.md). Write small C programs and compare them with the assembly the compiler produces. Start by saving the `add` function as `add.c`:

```bash
gcc -S -O1 -masm=intel add.c -o add.s   # writes the assembly to add.s
```

> The `-S` flag tells GCC to stop after generating assembly. The `-O1` flag turns on light optimization so the output stays short and readable (at `-O0`, it's much noisier). The `-masm=intel` flag switches x86 output to Intel syntax. That last flag only applies to x86. On an ARM or RISC-V machine, GCC simply writes that architecture's assembly.

Compiler Explorer puts your source code and the generated assembly side by side in your browser. Change a line of C or the optimization level and watch the instructions change.

- **[Compiler Explorer](https://godbolt.org/)**
