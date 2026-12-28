### Building and Debugging C Programs

When a C program doesn't work, the first question is whether you managed to build it. If the build failed, the compiler or linker can usually tell you where to start looking. If the executable runs but produces the wrong result, a debugger can help you find out why. Even if you normally use an IDE, running these tools from a terminal makes it easier to see what each one does.

#### From Source Code to a Program

You can follow a C program through four stages as GCC builds it. First, the [preprocessor](https://en.wikipedia.org/wiki/C_preprocessor) handles directives such as `#include`. The compiler translates the resulting source into assembly, and the assembler turns that into an object file. Finally, the [linker](https://en.wikipedia.org/wiki/Linker_(computing)) combines the object files with the libraries the program needs to produce an executable.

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

The stage that failed gives you a clue about what to check. Suppose you've declared a function and called it from `main`. The declaration tells the compiler enough to compile the call, but the linker still has to find the function's definition. If you get an undefined reference, check whether you linked the object file or library that contains that definition.

#### Debugging Your Code

Once the program builds, you can investigate what happens as it runs. Printing a few values often helps, but adding print statements throughout a program gets tedious. A debugger lets you pause at a particular line or instruction and inspect the program's state. If the program crashes, the [call stack](https://en.wikipedia.org/wiki/Call_stack) shows you the chain of calls that led there.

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

The breakpoint causes GDB to stop execution at `main`. Use `next` to execute the statements one at a time until the assignment to `total` has been executed. `print` then allows you to inspect the value of the variable. Try changing the calculation, rebuilding the program and following the same steps again.

> After you fix a bug, try the same input again. Then try a few other cases, like empty input, one element, or the largest value your program is meant to handle. Keeping those cases as tests helps you catch the same problem if it comes back. Check out [How to Stay Safe in C](../fundamentals/c/safety.md) for warnings and sanitizers.

**Resources**

- **[GCC Command Options](https://gcc.gnu.org/onlinedocs/gcc/Invoking-GCC.html)**
- **[Debugging with GDB](https://sourceware.org/gdb/current/onlinedocs/gdb.html/)**
