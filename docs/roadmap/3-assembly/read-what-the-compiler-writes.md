### Read What the Compiler Writes

Now that you've learned some C and practiced compiling it, go back to the [assembly example from earlier](README.md). Write small C programs and compare them with the assembly the compiler produces. You can try this by saving the earlier `add` function as `add.c`:

```bash
gcc -S -O1 -masm=intel add.c -o add.s   # writes the assembly to add.s
```

> The `-S` flag tells GCC to stop after generating assembly. The `-O1` flag turns on light optimization so the output stays short and readable (at `-O0`, it's much noisier). The `-masm=intel` flag switches x86 output to Intel syntax. That last flag only applies to x86. On an ARM or RISC-V machine, GCC simply writes that architecture's assembly.

Compiler Explorer shows your code and its results side by side in the browser. Change the code a bit, and you'll see how the output changes. After using it a while, you'll understand how the compiler works.

- **[Compiler Explorer](https://godbolt.org/)**
