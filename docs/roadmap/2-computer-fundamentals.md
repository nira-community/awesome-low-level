## 2. Computer Fundamentals

In the electronics section we looked at circuits that operate on bits. Something to keep in mind is that the same bit pattern can represent different things depending on how we interpret it. Integers are represented in [binary](https://en.wikipedia.org/wiki/Binary_number), with [two's complement](https://en.wikipedia.org/wiki/Two%27s_complement) commonly used for signed integers. Formats like [IEEE 754](https://en.wikipedia.org/wiki/IEEE_754) specify how [floating-point values](https://en.wikipedia.org/wiki/Floating-point_arithmetic) are represented. You'll also want to get familiar with [endianness](https://en.wikipedia.org/wiki/Endianness) and [alignment](https://en.wikipedia.org/wiki/Data_structure_alignment), as both have to do with how these values are laid out and accessed in memory.

It's also worth distinguishing between the CPU's [instruction set architecture (ISA)](https://en.wikipedia.org/wiki/Instruction_set_architecture), which defines things like the instructions and [registers](https://en.wikipedia.org/wiki/Processor_register) available to programs, and its [microarchitecture](https://en.wikipedia.org/wiki/Microarchitecture), which describes how a processor goes about implementing them. Learn how the CPU [fetches, decodes, and executes instructions](https://en.wikipedia.org/wiki/Instruction_cycle), and the role registers play in holding the data that those instructions operate on.

There is only so much data that can be kept in registers, so the processor needs to fetch data and instructions from memory as well. Have a look at how the memory hierarchy is organized: registers, [caches](<https://en.wikipedia.org/wiki/Cache_(computing)>), [RAM](https://en.wikipedia.org/wiki/Random-access_memory) and persistent storage serve different purposes and vary in both capacity and access time. Most applications also use [virtual memory](https://en.wikipedia.org/wiki/Virtual_memory), where addresses in a program's virtual address space can be mapped to physical memory. Both of these topics will come up quite often when working with pointers and operating systems.

These topics will prepare you for the assembly section, where you'll learn how software interacts with the CPU and memory.

**Resources**

- **[Exploring How Computers Work](https://www.youtube.com/watch?v=QZwneRb-zqA)**
- **[Computer Systems: A Programmer's Perspective](https://www.amazon.com/dp/9332573905/)**
- **[The Hidden Language of Computer Hardware and Software](https://charlespetzold.com/code/)**
- **[Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/)**
- **[2015 Fall: 15-213 Introduction to Computer Systems](https://scs.hosted.panopto.com/Panopto/Pages/Sessions/List.aspx#folderID=%22b96d90ae-9871-4fae-91e2-b1627b43e25e%22)**
- **[Low-Level Programming](https://evalandaply.neocities.org/books/lowlevelprogramming.pdf)**
