### Low-Level Programming vs Systems Programming

You'll often hear the terms low-level programming and systems programming used together. A kernel provides services to other programs, and parts of it need to work directly with hardware. Those two responsibilities show why the terms overlap.

When we talk about **low-level programming**, we're often talking about decisions that affect what the machine does. You might look at how much space an array takes up, how the CPU accesses its elements, or which registers and instructions a routine uses.

**[Systems programming](https://en.wikipedia.org/wiki/Systems_programming)** concerns software that other software relies on. Operating systems, compilers, device drivers, databases, [runtimes](https://en.wikipedia.org/wiki/Runtime_system), and network services all provide some kind of foundation for other programs.

Systems software can also be written at a higher level. A server built in Go still provides a service to other programs even when the runtime manages its memory. Within an application, a programmer can do low-level work by changing the way its data is laid out.

**Resources**

- **[What Is Systems Programming, Really?](https://willcrichton.net/notes/systems-programming/)**
