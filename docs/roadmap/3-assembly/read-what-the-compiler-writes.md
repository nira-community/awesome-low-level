### Read What the Compiler Writes

Once you have written and compiled a few C programs, come back to the [assembly example from earlier](README.md). It is worth looking at the output of the compiler for code which you already understand in C, as you can then see how the corresponding operations are expressed in assembly. Save the `add` function from the example in a file called `add.c` and try the following:

```bash
gcc -S -O1 -masm=intel add.c -o add.s   # writes the assembly to add.s
```

> The `-S` flag tells GCC to stop after generating assembly, while `-O1` enables optimization so the output is often shorter and easier to read than at `-O0`. The `-masm=intel` flag tells GCC to use Intel syntax for x86 assembly. That last flag only applies to x86; on an ARM or RISC-V machine, leave it out to see that architecture's own assembly.

Another way to experiment with this is to use Compiler Explorer in your browser. You can enter the C source on one side and see the assembly output on the other. Try adjusting the optimization level or changing part of the function. You may find that a change in the C code makes very little difference to the instructions generated, or that the same C source produces quite different assembly with optimization enabled.

- **[Compiler Explorer](https://godbolt.org/)**
