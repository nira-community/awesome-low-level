### Reading Documentation and Source Code

A tutorial might show you how to read a file with `fread` and leave you wondering what to do when it returns fewer items than you requested. The documentation tells you what the return value counts and how to distinguish the end of the file from a read error. Questions like these are a good reason to keep the reference manual handy as you write code.

If you're developing on Linux, you'll often come across manual pages for system calls and library functions. For example, `man 2 read` explains the interface for the `read` system call, while `man 3 printf` describes the `printf` library function. Pay attention to the platform and version that the documentation refers to, since behavior supported by one operating system or compiler isn't necessarily available on another.

Once you know what a function promises to do, you may want to see how it works. Start with a library function you've used and follow the calls it makes. Look at how the library stores the data and how it reports errors to the caller. Then write a small program to test your understanding of what you read.
