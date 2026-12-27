## 2. Computer Fundamentals

The previous section showed how a circuit can add two numbers, but how does the computer know whether the bits it receives represent numbers at all? The meaning of a bit pattern depends on how it is interpreted. Computers represent integers in [binary](https://en.wikipedia.org/wiki/Binary_number), commonly using [two's complement](https://en.wikipedia.org/wiki/Two%27s_complement) for signed values, while formats such as [IEEE 754](https://en.wikipedia.org/wiki/IEEE_754) define how to interpret [floating-point values](https://en.wikipedia.org/wiki/Floating-point_arithmetic). It's also worth learning about [endianness](https://en.wikipedia.org/wiki/Endianness) and [alignment](https://en.wikipedia.org/wiki/Data_structure_alignment), since the arrangement of those values in memory determines how your program accesses them.

Once you know how data is represented, look at what the CPU does with it. The [instruction set architecture (ISA)](https://en.wikipedia.org/wiki/Instruction_set_architecture) defines the instructions and [registers](https://en.wikipedia.org/wiki/Processor_register) available to software, while the [microarchitecture](https://en.wikipedia.org/wiki/Microarchitecture) describes how a particular processor implements them. Try to understand how the CPU [fetches, decodes, and executes instructions](https://en.wikipedia.org/wiki/Instruction_cycle) and how registers hold the values used in those operations.

Registers can only hold a limited amount of data, so the processor also needs to fetch instructions and operands from memory. It is useful here to understand why there are several levels of storage rather than one: registers, [caches](<https://en.wikipedia.org/wiki/Cache_(computing)>), [RAM](https://en.wikipedia.org/wiki/Random-access_memory), and persistent storage differ in capacity, access time, and purpose. Most applications also work with [virtual memory](https://en.wikipedia.org/wiki/Virtual_memory), which gives a program a virtual address space whose addresses can be mapped to physical memory. You'll encounter both the memory hierarchy and address spaces again when you work with pointers and operating systems.

These topics will prepare you for the assembly section, where you'll learn how software interacts with the CPU and memory.

**Resources**

- **[Exploring How Computers Work](https://www.youtube.com/watch?v=QZwneRb-zqA)**
- **[Computer Systems: A Programmer's Perspective](https://www.amazon.com/dp/9332573905/)**
- **[The Hidden Language of Computer Hardware and Software](https://charlespetzold.com/code/)**
- **[Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/)**
- **[2015 Fall: 15-213 Introduction to Computer Systems](https://scs.hosted.panopto.com/Panopto/Pages/Sessions/List.aspx#folderID=%22b96d90ae-9871-4fae-91e2-b1627b43e25e%22)**
- **[Low-Level Programming](https://evalandaply.neocities.org/books/lowlevelprogramming.pdf)**
