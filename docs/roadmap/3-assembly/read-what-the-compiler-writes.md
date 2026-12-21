### Read What the Compiler Writes

Learn the basics here first, then once you reach C in the next section, come back and write small C programs and compare them with the assembly the compiler produces. You can try it yourself by saving the `add` function from earlier as `add.c`:

```bash
gcc -S -O1 -masm=intel add.c -o add.s   # writes the assembly to add.s
```

> `-S` tells GCC to stop after generating assembly, `-O1` turns on light optimization so the output stays short and readable (at `-O0` it's much noisier), and `-masm=intel` switches x86 output to Intel syntax. That last flag only applies to x86. On an ARM or RISC-V machine, GCC simply writes that architecture's assembly.

Compiler Explorer shows the same thing side by side with your code in the browser. Change the code a bit, watch how the output changes. After a while you'll have a pretty good idea of what the compiler does for you behind the scenes.

- **[Compiler Explorer](https://godbolt.org/)**
