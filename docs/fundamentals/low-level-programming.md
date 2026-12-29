## What Is Low-Level Programming?

<p align="center">
  <img width="1800" alt="Stack" src="https://github.com/user-attachments/assets/16045354-e2ce-41f2-9e03-4bac5e952580" />
</p>

The CPU executes instructions. When you write a function or a loop, other software has to express that work in a form the processor can run. The diagram above shows some of the layers between the code you write and the circuits that carry it out.

The processor's **instruction set architecture (ISA)** defines the instructions its circuits can execute. [Machine code](https://en.wikipedia.org/wiki/Machine_code) encodes those instructions in binary. Assembly gives them readable names so you can work with them directly.

Most programs are easier to express in a language that lets you describe the work in larger steps. [Compilers](https://en.wikipedia.org/wiki/Compiler) translate source code into machine code or another representation. [Interpreters](<https://en.wikipedia.org/wiki/Interpreter_(computing)>) run programs through a runtime. These tools take care of much of the work of expressing your program in individual machine instructions.

In [low-level programming](https://en.wikipedia.org/wiki/Low-level_programming_language), the machine details can be part of the problem you're solving. You might need to understand how a value is laid out in [memory](https://en.wikipedia.org/wiki/Computer_memory), what the [CPU](https://en.wikipedia.org/wiki/Central_processing_unit) does to it, or how much time and memory the operation costs. You can still use abstractions and choose the places where you need direct control.

You'll see assembly and C used for this work, alongside C++, Rust, Zig, and Odin. Each gives you different ways to manage what your program does at the machine level.

> If you're just starting out, look at *what each example asks the programmer to specify*. The C syntax will make more sense once you've worked through the basics.

Suppose you want to add up a sequence of numbers. In a [high-level language](https://en.wikipedia.org/wiki/High-level_programming_language) such as Python, the built-in `sum()` function goes through the sequence and adds the values for you.

```python
total = sum(numbers)
```

In C, you can write out the loop and choose how the input and the running total are represented.

```c
int total = 0;
for (size_t i = 0; i < count; i++) {
    total += numbers[i];
}
```

Both examples calculate the same sum as long as the values and intermediate results fit in a C `int`. The C example makes the steps visible. It tells you which type holds the total, which array element gets read each time, and how the total is updated. Those details matter if you're investigating the cost of the calculation.

> You'll see this kind of work in operating systems, firmware, drivers, compilers, and parts of game engines, graphics, networking, and audio software.
