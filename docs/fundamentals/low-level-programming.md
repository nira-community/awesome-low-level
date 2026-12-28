## What Is Low-Level Programming?

<p align="center">
  <img width="1800" alt="Stack" src="https://github.com/user-attachments/assets/16045354-e2ce-41f2-9e03-4bac5e952580" />
</p>

When you write a loop, you describe what the program should repeat. The CPU executes a sequence of instructions that carry out that work. The diagram above shows how the language you write in relates to the circuits that execute those instructions.

At the bottom of the diagram are the CPU's physical circuits. The processor's instruction set architecture (ISA) defines the instructions it can execute and how to encode them in binary. [Machine code](https://en.wikipedia.org/wiki/Machine_code) consists of instructions in that binary form. Assembly language gives you a readable way to write the instructions without having to encode each one by hand.

Even a simple loop can take several instructions to set up, execute and repeat. Higher-level languages let you describe the whole operation in a few lines. [Compilers](https://en.wikipedia.org/wiki/Compiler) translate that code into machine code or an intermediate representation, and [interpreters](<https://en.wikipedia.org/wiki/Interpreter_(computing)>) can execute the source or an intermediate form at runtime.

In [low-level programming](https://en.wikipedia.org/wiki/Low-level_programming_language), you often have a reason to look more closely at the work behind those few lines. How much space does the data occupy in [memory](https://en.wikipedia.org/wiki/Computer_memory)? How does the [CPU](https://en.wikipedia.org/wiki/Central_processing_unit) access it on each iteration? You can still use higher-level abstractions while taking control of the details that matter for your program.

Examples of languages that give you this kind of control include assembly and C. Modern languages like C++, Rust, Zig and Odin are also used in low-level and systems programming, albeit with varying degrees of safety, abstraction and control.

> If you're new to programming, no need to worry about understanding every line of code in the examples below. For now, just notice that the two programs do the same thing and give you different amounts of control. You'll come back to these ideas after you learn the basics.

For example, suppose you want to add up a sequence of integers. In a [high-level language](https://en.wikipedia.org/wiki/High-level_programming_language) such as Python, you can pass the sequence to `sum()`, which visits each element and keeps a running total.

```python
total = sum(numbers)
```

In C, you can write the loop yourself and choose how to store both the input and the running total.

```c
int total = 0;
for (size_t i = 0; i < count; i++) {
    total += numbers[i];
}
```

The two examples give the same result as long as every intermediate sum fits in a C `int`. That qualification matters. By choosing `int` for `total`, you've put a limit on the range of values it can hold. Python's built-in integers can grow as needed. If all you need is the sum, that's convenient. If you're working within a fixed memory budget, you'll want to know how much space each value takes and whether the largest sum you expect will fit.

> You'll encounter similar trade-offs in operating systems, firmware, device drivers and compilers. They also come up in game engines, graphics, networking and audio, where the way you use memory and hardware can determine whether a program finishes its work on time.
