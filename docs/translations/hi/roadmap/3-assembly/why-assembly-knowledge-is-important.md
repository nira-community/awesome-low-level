### Why Is Assembly Knowledge Important?

When writing a program in C or another compiled language, we generally rely on the compiler to generate the machine instructions for us. The way an operation is expressed in the source code is not necessarily the way it ends up being implemented by the compiler. Being able to read assembly allows you to see how an operation has been implemented, how values are passed to functions and when memory is being accessed.

This becomes particularly interesting when dealing with the performance of a program. Take [this Stack Overflow discussion](https://stackoverflow.com/questions/11227809/why-is-conditional-processing-of-a-sorted-array-faster-than-of-an-unsorted-array) as an example, where processing an array of sorted values was found to be considerably faster than processing an array of unsorted values. Both arrays contain the same values, and the program is essentially performing the same task on both of them. So why is there such a difference in performance?

In this case, much of it has to do with [branch prediction](https://en.wikipedia.org/wiki/Branch_predictor). The CPU tries to predict which direction a branch will take so that it can continue executing instructions without having to wait for the outcome of the branch. If the prediction turns out to be incorrect, some of that work has to be discarded.

Of course, there is also the possibility that the compiler optimizes the code in such a way that there is no longer a data-dependent branch in the generated assembly. Having some knowledge of both assembly and computer architecture allows you to investigate these things rather than making assumptions based purely on the C code.

Another area where you will find assembly useful is debugging. When a program crashes, you may come across an instruction which accesses an invalid memory address. If you understand what that instruction is doing, you have a better chance of figuring out what went wrong in your original code.

You don't necessarily need to be particularly good at writing programs in assembly. In many areas of low-level programming, being able to [read what the compiler generates](read-what-the-compiler-writes.md) and understand what the instructions are doing is already quite useful.
