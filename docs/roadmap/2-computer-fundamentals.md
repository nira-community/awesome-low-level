## 2. Computer Fundamentals

The circuits we just looked at operate on bits. What those bits mean depends on how the program interprets them. For example, the eight bits `11111111` represent 255 as an unsigned [binary](https://en.wikipedia.org/wiki/Binary_number) integer and −1 as an eight-bit [two's complement](https://en.wikipedia.org/wiki/Two%27s_complement) integer. Other formats, such as those defined by [IEEE 754](https://en.wikipedia.org/wiki/IEEE_754), let us represent [floating-point values](https://en.wikipedia.org/wiki/Floating-point_arithmetic). When a value occupies several bytes, two more questions arise. In what order do we store the bytes ([endianness](https://en.wikipedia.org/wiki/Endianness)), and at which addresses can the value start ([alignment](https://en.wikipedia.org/wiki/Data_structure_alignment))?

To see how a processor works with these values, it helps to distinguish its [instruction set architecture (ISA)](https://en.wikipedia.org/wiki/Instruction_set_architecture) from its [microarchitecture](https://en.wikipedia.org/wiki/Microarchitecture). The ISA specifies what software can use, including instructions and [registers](https://en.wikipedia.org/wiki/Processor_register). The microarchitecture describes how a particular processor implements those features. Two CPUs can run the same instructions even if the way each one [fetches, decodes, and executes instructions](https://en.wikipedia.org/wiki/Instruction_cycle) differs.

Registers hold the values the CPU is working with, but there's only room for a small amount of data in them. Where does the rest go? As you study [caches](<https://en.wikipedia.org/wiki/Cache_(computing)>), [RAM](https://en.wikipedia.org/wiki/Random-access_memory) and persistent storage, compare how much each can hold, how quickly the CPU can access it and what happens to the data when you turn off the machine.

There's another distinction to keep in mind when you start using pointers. On systems with [virtual memory](https://en.wikipedia.org/wiki/Virtual_memory), an application usually works with addresses in its own virtual address space. The operating system and hardware map those addresses to physical memory. You'll revisit this mapping when you study how an operating system manages memory.

These topics will prepare you for the assembly section, where you'll learn how software interacts with the CPU and memory.

**Resources**

- **[Exploring How Computers Work](https://www.youtube.com/watch?v=QZwneRb-zqA)**
- **[Computer Systems: A Programmer's Perspective](https://www.amazon.com/dp/9332573905/)**
- **[The Hidden Language of Computer Hardware and Software](https://charlespetzold.com/code/)**
- **[Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/)**
- **[2015 Fall: 15-213 Introduction to Computer Systems](https://scs.hosted.panopto.com/Panopto/Pages/Sessions/List.aspx#folderID=%22b96d90ae-9871-4fae-91e2-b1627b43e25e%22)**
- **[Low-Level Programming](https://evalandaply.neocities.org/books/lowlevelprogramming.pdf)**
