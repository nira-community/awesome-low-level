### Read What the Compiler Writes

Once you've compiled a few C programs, come back to the [earlier assembly example](README.md). Save its `add` function as `add.c` and run GCC with the command below. The function is small enough that you can follow the work from its source through to the assembly.

```bash
gcc -S -O1 -masm=intel add.c -o add.s   # writes the assembly to add.s
```

> `-S` stops the build after GCC writes the assembly. `-O1` turns on optimization and often gives you fewer instructions to read. **On x86**, `-masm=intel` selects Intel syntax. Leave that flag out on ARM or RISC-V to see assembly for that architecture.

You can also try this in Compiler Explorer. Put the C source in one pane and compare it with the generated assembly in the other. Change the function or choose a different optimization level and see what happens. Sometimes two versions of the C code produce the same instructions, while changing the optimization level can alter the output for the same source.

- **[Compiler Explorer](https://godbolt.org/)**
