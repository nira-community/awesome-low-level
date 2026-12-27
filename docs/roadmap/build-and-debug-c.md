### Building and Debugging C Programs

The first time a C program fails to build, it can be hard to tell whether the compiler is complaining about your code or whether something is wrong with the way you've built it. Even a program that builds without errors may behave quite differently from what you expected. Learning how to invoke a compiler and use a debugger from the terminal gives you a way to investigate each of these problems, even if you normally work in an IDE.

#### From Source Code to a Program

A C program goes through a few stages before you can run it. The [preprocessor](https://en.wikipedia.org/wiki/C_preprocessor) handles directives like `#include`. The compiler turns the processed source into assembly. The assembler turns assembly into an object file, and the [linker](https://en.wikipedia.org/wiki/Linker_(computing)) combines object files and any needed libraries into an executable.

These commands use GCC in a Unix-like terminal. On Windows, you can follow along using WSL or a suitable GCC toolchain. Start with a small C program saved as `main.c`:

```c
#include <stdio.h>

int main(void) {
    int total = 2 + 3;
    printf("%d\n", total);
    return 0;
}
```

```bash
gcc -E main.c -o main.i  # preprocess
gcc -S main.i -o main.s  # compile to assembly
gcc -c main.s -o main.o  # assemble to an object file
gcc main.o -o main       # link the executable
./main
```

You can usually build the same program with `gcc main.c -o main`. Try checking out the intermediate files to see what each stage produces, especially the assembly from [Read What the Compiler Writes](3-assembly/read-what-the-compiler-writes.md).

Knowing which stage failed can help you identify the problem. A compiler error indicates an issue in the source code, while a linker error may mean a function definition is missing, even if the source code compiled successfully. If the program builds successfully but fails when you run it, investigate what happens at runtime.

#### Debugging Your Code

Print statements are useful for simple problems. A debugger lets you pause a running program, check the values of variables, and see what the program does step by step. If a program crashes, the [call stack](https://en.wikipedia.org/wiki/Call_stack) can help you understand how it reached that point.

Compile the program with debug information and start GDB:

```bash
gcc -std=c17 -Wall -Wextra -g -O0 main.c -o main
gdb ./main
```

Inside GDB, try these commands:

```text
break main
run
next
print total
quit
```

The breakpoint pauses the program at `main`. Use `next` to step through the code until `total` has been assigned, then use `print` to inspect its value. Try changing the program, rebuilding it, and checking what happens.

> After you fix a bug, try the same input again. Then try a few other cases, like empty input, one element, or the largest value your program is meant to handle. Keeping those cases as tests helps you catch the same problem if it comes back. Check out [How to Stay Safe in C](../fundamentals/c/safety.md) for warnings and sanitizers.

**Resources**

- **[GCC Command Options](https://gcc.gnu.org/onlinedocs/gcc/Invoking-GCC.html)**
- **[Debugging with GDB](https://sourceware.org/gdb/current/onlinedocs/gdb.html/)**
