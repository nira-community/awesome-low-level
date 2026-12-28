### Read What the Compiler Writes

Once you've compiled a few C programs, revisit the [assembly example from earlier](README.md). It's easier to follow the instructions when you already know what the function does. Save the `add` function in `add.c` and ask GCC to show you the assembly it generates.

```bash
gcc -S -O1 -masm=intel add.c -o add.s   # writes the assembly to add.s
```

> The `-S` flag tells GCC to stop after generating assembly, while `-O1` enables optimization so the output is often shorter and easier to read than at `-O0`. The `-masm=intel` flag tells GCC to use Intel syntax for x86 assembly. That last flag only applies to x86; on an ARM or RISC-V machine, leave it out to see that architecture's own assembly.

Another way to experiment with this is to use Compiler Explorer in your browser. You can enter the C source on one side and see the assembly output on the other. Try adjusting the optimization level or changing part of the function. You may find that a change in the C code makes very little difference to the instructions generated, or that the same C source produces quite different assembly with optimization enabled.

- **[Compiler Explorer](https://godbolt.org/)**
