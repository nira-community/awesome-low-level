### Low-Level Programming vs Systems Programming

You'll often hear people use *low-level programming* and *systems programming* interchangeably. The two overlap because systems software often works directly with hardware, but the terms describe different aspects of a program.

**Low-level programming** describes how you work with the machine. Take an array, for example. You might need to know how many bytes each element occupies, where the elements sit in memory and which instructions the CPU uses to access them. That can mean working directly with pointers, registers and instructions.

**[Systems programming](https://en.wikipedia.org/wiki/Systems_programming)** refers to the development of software which other software relies on. Operating systems, compilers, device drivers, databases, [runtimes](https://en.wikipedia.org/wiki/Runtime_system), networking software and servers are some examples of this.

A server written in Go can provide services to other programs even though the Go runtime manages its memory. Conversely, you might spend hours optimizing how an application accesses memory without ever writing a piece of systems software.

**Resources**

- **[What Is Systems Programming, Really?](https://willcrichton.net/notes/systems-programming/)**
