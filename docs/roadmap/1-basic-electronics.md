## 1. Basic Electronics

Before writing software that interacts closely with hardware, it helps to know a little about what the hardware is doing. You don't need an electrical engineering background, nor are we going to design a CPU from scratch here. What you should come away with is an understanding of how electronic circuits represent bits, perform operations on them, and retain their results.

[Voltage](https://en.wikipedia.org/wiki/Voltage) is an electrical potential difference, while [current](https://en.wikipedia.org/wiki/Electric_current) describes the flow of electric charge. Digital circuits use ranges of voltages to represent the two logic levels, `0` and `1`. Transistors can act as controlled switches, and by arranging them into circuits, we can build [logic gates](https://en.wikipedia.org/wiki/Logic_gate) such as NAND, AND, and XOR. Each gate produces an output based on its inputs.

A single gate can only perform a simple logical operation, but it is quite remarkable what you can do by connecting several of them. Take binary addition, for example. A four-bit adder takes two binary numbers and produces their sum, propagating a carry into the next bit position when necessary:

```text
  0010  (2)
+ 0011  (3)
------
  0101  (5)
```

An adder is a [combinational circuit](https://en.wikipedia.org/wiki/Combinational_logic), which means its output depends on its current inputs. A CPU's [arithmetic logic unit](https://en.wikipedia.org/wiki/Arithmetic_logic_unit) (ALU) uses circuits like these to perform arithmetic and logical operations. But calculating a result is only half the picture: the computer also needs a way to retain that result for use in a later instruction.

That's where [sequential circuits](https://en.wikipedia.org/wiki/Sequential_logic) come in. Unlike combinational circuits, they can maintain state. A [flip-flop](https://en.wikipedia.org/wiki/Flip-flop_(electronics)) can store one bit, and groups of flip-flops form registers that hold multiple bits. An edge of a [clock signal](https://en.wikipedia.org/wiki/Clock_signal) can trigger a register to capture the result from the ALU, keeping it available for subsequent operations. Together, these circuits help explain how a processor can carry out a series of calculations instead of producing a single result.

Before moving on, get comfortable with:

- Binary numbers and the basic logic gates
- How gates form adders and other combinational circuits
- The difference between combinational and sequential circuits, registers, and clocks

These concepts will come up again in [computer fundamentals](2-computer-fundamentals.md), assembly, and C. You can study transistor-level circuit design in more depth later if it interests you.

**Resources**

- **[Nand2Tetris](https://www.nand2tetris.org/):** start with the early projects on logic gates, arithmetic, and memory.
- **[MIT OpenCourseWare: Circuits & Electronics](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/):** optional background for studying electrical circuits in more depth.
