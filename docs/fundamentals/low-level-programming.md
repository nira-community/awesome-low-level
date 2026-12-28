## What Is Low-Level Programming?

<p align="center">
  <img width="4139" alt="Untitled-2026-08-25-2028" src="https://github.com/user-attachments/assets/8c9d045b-edb1-46d5-91dd-558e0dd53737" />
</p>

When you create a program, the CPU does not see your functions, loops and variables in the form in which you've written them. What it receives are instructions which it can execute. The diagram above illustrates the path from the actual hardware to the languages we use to program.

The lowest layer represents the physical components and circuits of the CPU. [Machine code](https://en.wikipedia.org/wiki/Machine_code) is the binary representation of the instructions specified by the CPU's instruction set architecture (ISA). Assembly language allows us to represent these instructions in a readable form without manually writing their binary encodings.

It is certainly not very practical to express every operation in terms of individual instructions. Higher-level languages allow us to express operations in a manner closer to the problem we are trying to solve. [Compilers](https://en.wikipedia.org/wiki/Compiler) translate the source into machine code or another representation, while [interpreters](<https://en.wikipedia.org/wiki/Interpreter_(computing)>) execute programs through a runtime environment. The further these facilities abstract us away from the machine instructions, the less of the underlying work we have to deal with ourselves.

In [low-level programming](https://en.wikipedia.org/wiki/Low-level_programming_language), however, many of these details are of interest to us. You may be concerned with how data is stored in [memory](https://en.wikipedia.org/wiki/Computer_memory), how it is manipulated by the [CPU](https://en.wikipedia.org/wiki/Central_processing_unit) or how best to use the resources available on the hardware. That said, we do not necessarily want to remove all these abstractions, but to retain control over those aspects when required.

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

Assuming each addition can be represented as an `int`, both of these examples produce the same sum. What differs is how much of the operation you are specifying in your own code. In C you have chosen the type used to hold the sum, how the elements of the array are accessed and the operation to perform on each of them. With Python much of this is handled by the `sum()` function. If all you need is the sum, this is convenient, but if you are investigating how much memory the calculation uses or why it takes a certain amount of time, you may want to deal with some of those details yourself.

> Low-level programming is important in areas like performance, efficiency, and controlling hardware. Examples include operating systems, embedded systems, firmware, device drivers, compilers, game engines, graphics, networking, audio, and other software that requires a lot of control over memory, hardware, and how the system functions.
