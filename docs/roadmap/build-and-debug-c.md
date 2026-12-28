### Building and Debugging C Programs

There are two quite different situations you will come across when working on C programs. Sometimes you are unable to produce an executable because something went wrong when building the program. Other times you get an executable but it does not do what you expect when you run it. Learning how to work with the compiler and debugger directly from a terminal can help you understand both of these situations, even if you normally develop within an IDE.

#### From Source Code to a Program

When you build a C program there are a number of operations which take place before you get the executable. First, the [preprocessor](https://en.wikipedia.org/wiki/C_preprocessor) processes directives such as `#include`. The compiler then takes the resulting source code and produces assembly. The assembler converts this into an object file, and finally the [linker](https://en.wikipedia.org/wiki/Linker_(computing)) combines the object files and required libraries to produce an executable.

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

Knowing which of these stages the error comes from gives you some idea of what to look for. For instance, if you declare a function and make use of it in your code, the compiler may have enough information to compile the call. The linker will still need to find the actual definition of the function in an object file or library. If it cannot do so, you will get a linker error even though the source compiled successfully. And if the program builds but behaves incorrectly, you then need to look at what happens during execution.

#### Debugging Your Code

One way of investigating what a program is doing is to print values at different points in the code. As the problem becomes more involved, you might want to stop the program at a certain instruction or line of code and inspect its state without adding print statements everywhere. A debugger allows you to do this. It also lets you look at the [call stack](https://en.wikipedia.org/wiki/Call_stack), which can help you find out how execution reached a certain function when the program crashed.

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
