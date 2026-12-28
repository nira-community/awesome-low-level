## 1. Basic Electronics

Since you'll be working with software that's quite close to the hardware, it helps to understand what goes on in the hardware itself. You don't need to study electrical engineering or learn to design a CPU. For the purposes of this roadmap, we're interested in how circuits represent bits, do operations on them and store the results.

[Voltage](https://en.wikipedia.org/wiki/Voltage) is an electrical potential difference, while [current](https://en.wikipedia.org/wiki/Electric_current) describes the flow of electric charge. Digital circuits use ranges of voltages to represent the two logic levels, `0` and `1`. Transistors can act as controlled switches, and by arranging them into circuits, we can build [logic gates](https://en.wikipedia.org/wiki/Logic_gate) such as NAND, AND, and XOR. Each gate produces an output based on its inputs.

While an individual gate doesn't do particularly much, connecting several of them allows us to perform more involved operations. A four-bit adder, for instance, takes two binary values and adds them together, passing a carry to the next bit position where necessary:

```text
  0010  (2)
+ 0011  (3)
------
  0101  (5)
```

An adder is an example of a [combinational circuit](https://en.wikipedia.org/wiki/Combinational_logic), meaning that the output is determined by its current inputs. Circuits of this sort are used in the [arithmetic logic unit](https://en.wikipedia.org/wiki/Arithmetic_logic_unit) (ALU) of a CPU to perform arithmetic and logical operations. The CPU also needs somewhere to keep the values it calculates, since it will probably need them for another operation later on.

Unlike combinational circuits, [sequential circuits](https://en.wikipedia.org/wiki/Sequential_logic) can maintain state. A [flip-flop](https://en.wikipedia.org/wiki/Flip-flop_(electronics)) can store a bit, and several flip-flops can form a register that holds multiple bits. An edge of a [clock signal](https://en.wikipedia.org/wiki/Clock_signal) can cause the register to capture a value from the ALU. That value is then available for later operations, which is part of how processors carry out a sequence of instructions.

Before moving on, get comfortable with:

- Binary numbers and the basic logic gates
- How gates form adders and other combinational circuits
- The difference between combinational and sequential circuits, registers, and clocks

These concepts will come up again in [computer fundamentals](2-computer-fundamentals.md), assembly, and C. The early projects in Nand2Tetris cover logic gates, arithmetic, and memory, so they're a good place to start. You can study electrical circuits and transistor-level circuit design in more depth later if they interest you.

**Resources**

- **[Nand2Tetris](https://www.nand2tetris.org/)**
- **[MIT OpenCourseWare: Circuits & Electronics](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/)**
