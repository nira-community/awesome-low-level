### Read What the Compiler Writes

After practicing C and compiling a few programs, revisit the [assembly example from earlier](README.md). Write small C programs and compare them with the assembly the compiler produces. Start by saving the `add` function as `add.c`:

```bash
gcc -S -O1 -masm=intel add.c -o add.s   # writes the assembly to add.s
```

> - `-S` tells GCC to stop after generating assembly.
> - `-O1` turns on light optimization so the output stays short and readable (at `-O0`, it's much noisier).
> - `-masm=intel` switches x86 output to Intel syntax.
>
> That last flag only applies to x86. On an ARM or RISC-V machine, GCC simply writes that architecture's assembly.

If you prefer to experiment in your browser, Compiler Explorer displays your C source code and the generated assembly side by side. Change a line of code or the optimization level to see how the instructions change.

- **[Compiler Explorer](https://godbolt.org/)**
