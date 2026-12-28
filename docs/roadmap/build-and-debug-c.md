### Building and Debugging C Programs

When compiling your first few C programs, you might not know whether an error comes from your code or the way you've built the program. Sometimes a program compiles fine but doesn't work as expected when you run it. It's worth learning how to use a compiler and a debugger from the terminal so that you can investigate these issues yourself, even if you generally use an IDE.

#### From Source Code to a Program

There are a few stages involved in building a C program. First the [preprocessor](https://en.wikipedia.org/wiki/C_preprocessor) processes directives such as `#include`. The compiler takes the preprocessed source and generates assembly, which the assembler turns into an object file. Finally the [linker](https://en.wikipedia.org/wiki/Linker_(computing)) takes the object files and any required libraries and produces an executable.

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

It helps to know which of these stages produced an error. You might have a function declaration that the compiler is perfectly happy with, but if the linker can't find its definition, the build will fail. If the program builds successfully, you'll need to look at what happens when you actually run it.

#### Debugging Your Code

Printing a few values is often enough to debug a simple problem. A debugger, however, allows you to pause execution and inspect things like local variables as you go through the code. The [call stack](https://en.wikipedia.org/wiki/Call_stack) is particularly useful if your program has crashed and you're trying to figure out what calls led up to the problem.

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
