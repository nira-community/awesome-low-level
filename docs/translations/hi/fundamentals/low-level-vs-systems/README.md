### Low-Level Programming vs Systems Programming

You will often see the terms low-level programming and systems programming being used interchangeably. This is mainly because much of systems software is written in low-level languages, although the two terms do not necessarily refer to the same thing.

When we talk about **low-level programming**, we are generally concerned with how a program works at the machine level. For example, when working with an array of data, you might be interested in how the elements are laid out in memory, how much space they occupy, or how the CPU accesses them. You may also be working with registers, instructions and pointers directly. These are things that higher-level languages often allow you to deal with at a greater level of abstraction.

**[Systems programming](https://en.wikipedia.org/wiki/Systems_programming)** refers to the development of software which other software relies on. Operating systems, compilers, device drivers, databases, [runtimes](https://en.wikipedia.org/wiki/Runtime_system), networking software and servers are some examples of this.

Now, just because you are writing systems software does not mean that every part of your program needs to be written at a low level. A server, for example, can be written in Go without having to manually manage its memory, and it would still fall under systems programming. Similarly, you can do low-level programming when optimizing parts of an application which is not necessarily systems software.

**Resources**

- **[What Is Systems Programming, Really?](https://willcrichton.net/notes/systems-programming/)**
