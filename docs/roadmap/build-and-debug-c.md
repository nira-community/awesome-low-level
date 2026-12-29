### Building and Debugging C Programs

When a C program goes wrong, first work out **whether the build failed or the executable behaved unexpectedly**. Building and debugging from the terminal gives you a way to inspect both, even if you normally use an IDE.

#### From Source Code to a Program

The [preprocessor](https://en.wikipedia.org/wiki/C_preprocessor) handles directives such as `#include`. The compiler translates the preprocessed source to assembly, and the assembler turns that into an object file. The [linker](https://en.wikipedia.org/wiki/Linker_(computing)) puts the object files and libraries together to make an executable.

The example uses GCC in a Unix-like terminal. On Windows, you can use WSL or a suitable GCC toolchain. Save this program as `main.c` and run the commands below to see what each stage produces.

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

Normally you can run all these steps with `gcc main.c -o main`. Here, you can open the intermediate files one at a time. If you want to look more closely at the assembly, see [Read What the Compiler Writes](3-assembly/read-what-the-compiler-writes.md).

Knowing *which stage failed* helps you decide where to look. A declaration may give the compiler enough information to compile a function call. If the linker can't find the function's definition in an object file or library, the build will still fail. When the build succeeds and the behavior is wrong, you can investigate what happens during the run.

#### Debugging Your Code

Printing a value can be enough when you know what to check. A debugger lets you stop at a particular line or instruction, inspect the program's state, and use the [call stack](https://en.wikipedia.org/wiki/Call_stack) to see how it reached that point.

Build the program with debug information, then open the executable in GDB.

```bash
gcc -std=c17 -Wall -Wextra -g -O0 main.c -o main
gdb ./main
```

Enter these commands at the GDB prompt.

```text
break main
run
next
print total
quit
```

The breakpoint at `main` tells GDB where to stop after `run`. Use `next` to get past the assignment, then `print total` to inspect the value. Change the calculation, rebuild, and repeat the steps to see the result.

> After a fix, run the program again with the input that failed. Then try a few cases such as empty input, one element, or the largest value the program accepts. Keeping those cases as tests helps catch the problem if it returns. [How to Stay Safe in C](../fundamentals/c/safety.md) covers warnings and sanitizers you can use alongside those tests.

**Resources**

- **[GCC Command Options](https://gcc.gnu.org/onlinedocs/gcc/Invoking-GCC.html)**
- **[Debugging with GDB](https://sourceware.org/gdb/current/onlinedocs/gdb.html/)**
