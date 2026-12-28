## What Is Low-Level Programming?

<p align="center">
  <img width="4139" alt="Untitled-2026-08-25-2028" src="https://github.com/user-attachments/assets/8c9d045b-edb1-46d5-91dd-558e0dd53737" />
</p>

When you create a program, the CPU doesn't work with your functions, loops and variables as you see them in the source code. Rather, it receives instructions which it can execute. The diagram above illustrates the path from the actual hardware to the languages we use to program. The lowest layer represents the physical components and circuits of the CPU. [Machine code](https://en.wikipedia.org/wiki/Machine_code) is the binary representation of the instructions specified by the CPU's instruction set architecture (ISA). Assembly language allows us to represent these instructions in a readable form without manually writing their binary encodings.

It isn't particularly practical to write out the instructions for every operation. There are higher-level languages where you can express operations in a manner closer to the problem you're trying to solve. [Compilers](https://en.wikipedia.org/wiki/Compiler) translate the source to machine code or another representation, while [interpreters](<https://en.wikipedia.org/wiki/Interpreter_(computing)>) execute programs through a runtime environment. The more these facilities abstract away the machine instructions, the less of that work you have to deal with yourself.

In [low-level programming](https://en.wikipedia.org/wiki/Low-level_programming_language), however, many of these things are of interest to us. You may be concerned with how data is stored in [memory](https://en.wikipedia.org/wiki/Computer_memory), how it's manipulated by the [CPU](https://en.wikipedia.org/wiki/Central_processing_unit), or how best to use the available hardware resources. That said, you don't necessarily want to get rid of all these abstractions, as long as you retain control over these aspects when required.

Examples of languages that give you this kind of control include assembly and C. Modern languages like C++, Rust, Zig and Odin are also used in low-level and systems programming, albeit with varying degrees of safety, abstraction and control.

> If you're new to programming, no need to worry about understanding every line of code in the examples below. For now, just notice that the two programs do the same thing and give you different amounts of control. You'll come back to these ideas after you learn the basics.

Compare two ways of summing a sequence of numbers. In a [high-level language](https://en.wikipedia.org/wiki/High-level_programming_language) such as Python, the built-in `sum()` function handles the iteration and accumulation:

```python
total = sum(numbers)
```

In C, you can express the iteration and accumulation explicitly, while also controlling the representation and layout of the input data:

```c
int total = 0;
for (size_t i = 0; i < count; i++) {
    total += numbers[i];
}
```

Assuming each addition fits in an `int`, both versions give you the same result. In the C version, however, you're specifying the type of the accumulator, the order in which the elements are read and what to do with each element. With Python you don't have to deal with those details in your own code, which is quite convenient if you just want the sum. If you're trying to investigate memory usage or find out why the calculation is taking so long, having some control over these operations can be useful.

> Low-level programming is important in areas like performance, efficiency, and controlling hardware. Examples include operating systems, embedded systems, firmware, device drivers, compilers, game engines, graphics, networking, audio, and other software that requires a lot of control over memory, hardware, and how the system functions.
