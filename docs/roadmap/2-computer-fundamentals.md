## 2. Computer Fundamentals

In the previous section we looked at circuits which perform operations on bits. What a particular set of bits represents is another matter. The same bit pattern could represent a positive integer in one context and a negative integer in another, depending on how the program interprets it. You will want to learn how integers are represented in [binary](https://en.wikipedia.org/wiki/Binary_number), including the commonly used [two's complement](https://en.wikipedia.org/wiki/Two%27s_complement) representation for signed integers. There are also formats such as [IEEE 754](https://en.wikipedia.org/wiki/IEEE_754) which define the representation of [floating-point values](https://en.wikipedia.org/wiki/Floating-point_arithmetic). Have a look at [endianness](https://en.wikipedia.org/wiki/Endianness) and [alignment](https://en.wikipedia.org/wiki/Data_structure_alignment) as well, since where and in what order bytes are stored in memory becomes particularly relevant when working with data in C.

You will often come across two concepts when reading about processors: the [instruction set architecture (ISA)](https://en.wikipedia.org/wiki/Instruction_set_architecture) and the [microarchitecture](https://en.wikipedia.org/wiki/Microarchitecture). The ISA describes the features visible to the software, such as the instructions you can use and the available [registers](https://en.wikipedia.org/wiki/Processor_register). The microarchitecture deals with how a particular processor actually implements these things. Get some idea of how the CPU [fetches, decodes, and executes instructions](https://en.wikipedia.org/wiki/Instruction_cycle) and how registers are used to hold the data involved in those operations.

The registers in a processor can only hold a relatively small amount of data, so the CPU also has to fetch data and instructions from elsewhere in memory. It is useful to understand why we have several kinds of storage rather than just a single large set of registers. Registers, [caches](<https://en.wikipedia.org/wiki/Cache_(computing)>), [RAM](https://en.wikipedia.org/wiki/Random-access_memory) and persistent storage each have different capacities, access times and purposes.

Another concept you will encounter is [virtual memory](https://en.wikipedia.org/wiki/Virtual_memory). Most applications deal with addresses in their own virtual address space, which can be mapped to physical memory. These are subjects you will have reason to revisit when working with pointers or studying how an operating system manages memory.

These topics will prepare you for the assembly section, where you'll learn how software interacts with the CPU and memory.

**Resources**

- **[Exploring How Computers Work](https://www.youtube.com/watch?v=QZwneRb-zqA)**
- **[Computer Systems: A Programmer's Perspective](https://www.amazon.com/dp/9332573905/)**
- **[The Hidden Language of Computer Hardware and Software](https://charlespetzold.com/code/)**
- **[Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/)**
- **[2015 Fall: 15-213 Introduction to Computer Systems](https://scs.hosted.panopto.com/Panopto/Pages/Sessions/List.aspx#folderID=%22b96d90ae-9871-4fae-91e2-b1627b43e25e%22)**
- **[Low-Level Programming](https://evalandaply.neocities.org/books/lowlevelprogramming.pdf)**
