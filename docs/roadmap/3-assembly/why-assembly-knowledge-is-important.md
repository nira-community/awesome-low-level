### Why Is Assembly Knowledge Important?

When you build a C program, the compiler chooses the instructions that carry out the work. If you can read the assembly, you can inspect those choices and see how the program passes arguments, works with registers, and accesses memory.

There's a good example in [this Stack Overflow discussion](https://stackoverflow.com/questions/11227809/why-is-conditional-processing-of-a-sorted-array-faster-than-of-an-unsorted-array). A program does the same operation on two arrays with the same values, but it finishes much sooner when the values are sorted. In the sorted array, the branch takes the same path for longer stretches of the loop.

Much of the difference in that example comes from [**branch prediction**](https://en.wikipedia.org/wiki/Branch_predictor). The CPU guesses which path a branch will take so it can keep working while it waits for the result. When it guesses wrong, it has to discard some of that work.

The compiler can also optimize the code so that the generated instructions have no branch that depends on the data. Looking at the assembly tells you which behavior you're actually measuring.

Assembly is useful when debugging too. If a program stops at an instruction that accesses an invalid address, you can see which registers supplied that address and use them to trace it back to the source.

Start by learning to [read what the compiler generates](read-what-the-compiler-writes.md). A few small functions are enough to get practice following the instructions.
