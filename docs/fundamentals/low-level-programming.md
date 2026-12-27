## What Is Low-Level Programming?

<p align="center">
  <img width="4139" alt="Untitled-2026-08-25-2028" src="https://github.com/user-attachments/assets/8c9d045b-edb1-46d5-91dd-558e0dd53737" />
</p>

When you write a program, the CPU doesn't see the variables, loops, or functions the way you do. It receives instructions in a form it can execute. The diagram above shows how we get from the physical hardware to the languages we write programs in. At the bottom are the physical components and circuits that make up the processor. Higher up is [machine code](https://en.wikipedia.org/wiki/Machine_code), the binary encoding of the instructions defined by the CPU's instruction set architecture (ISA). Assembly gives us a readable way to express those instructions without having to write their binary encodings by hand.

Of course, writing an instruction for every operation isn't particularly convenient. Higher-level languages let you express operations in a way that is closer to the problem you're trying to solve. [Compilers](https://en.wikipedia.org/wiki/Compiler) translate the source into machine code or some other representation, while [interpreters](<https://en.wikipedia.org/wiki/Interpreter_(computing)>) execute programs through a runtime. The further those facilities take you from the individual machine instructions, the less of the underlying work you have to deal with yourself.

In [low-level programming](https://en.wikipedia.org/wiki/Low-level_programming_language), much of that underlying work is precisely what you're interested in. You may need to decide how data is represented in [memory](https://en.wikipedia.org/wiki/Computer_memory), what the [CPU](https://en.wikipedia.org/wiki/Central_processing_unit) does with it, or how the program uses the available hardware resources. This doesn't mean you have to avoid abstractions altogether; what matters is having control over those details when the program needs it.

Assembly and C are classic examples of languages that provide this level of control. Modern languages such as C++, Rust, Zig, and Odin are also used for low-level and systems work, each with different trade-offs between control, safety, and abstraction.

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

Assuming each addition fits in an `int`, the end result is the same. But notice what the C version makes explicit: the type of the accumulator, the order in which the elements are read, and the operation performed on each element. The Python version saves you from handling those details in the source code, which is useful when all you want is the sum. On the other hand, if you're trying to work out how much memory a large calculation uses or where an unexpected delay comes from, being able to inspect and change those operations is often exactly what you want.

> Low-level programming is important in areas like performance, efficiency, and controlling hardware. Examples include operating systems, embedded systems, firmware, device drivers, compilers, game engines, graphics, networking, audio, and other software that requires a lot of control over memory, hardware, and how the system functions.
