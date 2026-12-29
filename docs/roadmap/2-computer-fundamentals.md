## 2. Computer Fundamentals

A circuit operates on bits. What those bits mean depends on how your program reads them. The same pattern may represent a positive number in one place and a negative number in another. Learn how to read integers in [binary](https://en.wikipedia.org/wiki/Binary_number), how [two's complement](https://en.wikipedia.org/wiki/Two%27s_complement) represents signed integers, and how [IEEE 754](https://en.wikipedia.org/wiki/IEEE_754) represents [floating-point values](https://en.wikipedia.org/wiki/Floating-point_arithmetic). [Endianness](https://en.wikipedia.org/wiki/Endianness) tells you how bytes are ordered. [Alignment](https://en.wikipedia.org/wiki/Data_structure_alignment) tells you about the addresses where data can be placed. Both come up when you work with data in C.

The [**instruction set architecture (ISA)**](https://en.wikipedia.org/wiki/Instruction_set_architecture) describes what software can use on a processor, including instructions and [registers](https://en.wikipedia.org/wiki/Processor_register). The [**microarchitecture**](https://en.wikipedia.org/wiki/Microarchitecture) is how a particular processor implements it. Start by looking at how a CPU [fetches, decodes, and executes instructions](https://en.wikipedia.org/wiki/Instruction_cycle) and what it keeps in registers while doing so.

Registers give the processor quick access to a small amount of data. The processor also relies on [caches](<https://en.wikipedia.org/wiki/Cache_(computing)>) and [RAM](https://en.wikipedia.org/wiki/Random-access_memory) for instructions and data, and the system uses persistent storage to keep data over time. Each kind of storage has a different capacity, access time, and purpose.

An application generally uses addresses in a **virtual address space**. [Virtual memory](https://en.wikipedia.org/wiki/Virtual_memory) lets the system map those addresses to physical memory. You'll revisit this when you work with pointers and see how an operating system manages memory.

In the assembly section, you'll use this background to read instructions that move data between registers and memory.

**Resources**

- **[Exploring How Computers Work](https://www.youtube.com/watch?v=QZwneRb-zqA)**
- **[Computer Systems: A Programmer's Perspective](https://www.amazon.com/dp/9332573905/)**
- **[The Hidden Language of Computer Hardware and Software](https://charlespetzold.com/code/)**
- **[Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/)**
- **[2015 Fall: 15-213 Introduction to Computer Systems](https://scs.hosted.panopto.com/Panopto/Pages/Sessions/List.aspx#folderID=%22b96d90ae-9871-4fae-91e2-b1627b43e25e%22)**
- **[Low-Level Programming](https://evalandaply.neocities.org/books/lowlevelprogramming.pdf)**
