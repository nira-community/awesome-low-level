### Reading Documentation and Source Code

At some point you'll probably want to do something for which you can't find a suitable tutorial. This is when reference documentation starts becoming particularly useful. You may have seen a tutorial that uses `fread` to read from a file, for example, but the documentation explains what the return value means and what happens when you reach the end of the file. You'll need to know those details if you want to handle cases other than the one in the tutorial.

If you're developing on Linux, you'll often come across manual pages for system calls and library functions. For example, `man 2 read` explains the interface for the `read` system call, while `man 3 printf` describes the `printf` library function. Pay attention to the platform and version that the documentation refers to, since behavior supported by one operating system or compiler isn't necessarily available on another.

It's also worth getting used to reading other people's code. There isn't much point in trying to understand a large codebase by reading every file in order. If you're looking through a library, start with a function you've used before and follow its implementation to see how it stores data or handles errors. A small test program can help you check whether the code really behaves the way you think it does.
