### Reading Documentation and Source Code

As you get further into low-level programming, you'll encounter subjects for which there isn't a tutorial that explains exactly what you're trying to do. This is where reference documentation becomes particularly useful. A tutorial might show you how to read from a file, but the documentation for a function such as `fread` will tell you what its return value means and how it behaves when it reaches the end of the file. Those details matter when you want your program to handle more than just the example shown in the tutorial.

If you're developing on Linux, you'll often come across manual pages for system calls and library functions. For example, `man 2 read` explains the interface for the `read` system call, while `man 3 printf` describes the `printf` library function. Pay attention to the platform and version that the documentation refers to, since behavior supported by one operating system or compiler isn't necessarily available on another.

Reading existing source code is another useful way to learn. Rather than trying to understand an entire codebase from the first file onward, pick one small feature that you're interested in and follow how it works. If you're reading a library, for instance, start with a function you've used before and see how it stores its data or handles errors. You can run a small test program alongside the code to check whether your understanding of the implementation is correct.

**Resources**

- **[cppreference C Reference](https://en.cppreference.com/c/language)**: reference material for the C language.
- **[Linux Manual Pages](https://man7.org/linux/man-pages/)**: documentation for Linux system calls, library interfaces, and related facilities.
- **[Compiler Explorer](https://godbolt.org/)**: lets you inspect generated assembly and compare the output of different compilers using small code examples.
