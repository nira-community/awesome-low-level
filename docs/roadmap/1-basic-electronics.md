## 1. Basic Electronics

While an electrical engineering background isn't necessary to learn low-level programming, understanding the basics of digital electronics can help you grasp how a computer represents information, performs calculations, and stores results.

**From electrical signals to bits.** [Voltage](https://en.wikipedia.org/wiki/Voltage) and [current](https://en.wikipedia.org/wiki/Electric_current) describe electrical behavior. Digital circuits interpret low and high voltage ranges as binary `0` and `1`. Transistors can act as controlled switches, and combinations of transistors form [logic gates](https://en.wikipedia.org/wiki/Logic_gate) such as NAND, AND, and XOR.

**From bits to calculations.** Logic gates can be combined to build an adder. For example, a four-bit adder takes two binary numbers and adds them, carrying a bit to the next position when necessary:

```text
  0010  (2)
+ 0011  (3)
------
  0101  (5)
```

An adder is a [combinational circuit](https://en.wikipedia.org/wiki/Combinational_logic): its output depends on its current inputs. A CPU's [arithmetic logic unit](https://en.wikipedia.org/wiki/Arithmetic_logic_unit) (ALU) uses circuits like these to perform arithmetic and logical operations.

**From calculations to stored results.** Unlike combinational circuits, [sequential circuits](https://en.wikipedia.org/wiki/Sequential_logic) can retain state. [Flip-flops](https://en.wikipedia.org/wiki/Flip-flop_(electronics)) can store individual bits, and registers can store several bits together. A register can capture an ALU result at an edge of the [clock signal](https://en.wikipedia.org/wiki/Clock_signal), making that value available for later operations.

Before moving on, get comfortable with:

- Binary numbers and the basic logic gates
- How gates form adders and other combinational circuits
- The difference between combinational and sequential circuits, registers, and clocks

These concepts will come up again in [computer fundamentals](2-computer-fundamentals.md), assembly, and C. You can study transistor-level circuit design in more depth later if it interests you.

**Resources**

- **[Nand2Tetris](https://www.nand2tetris.org/):** start with the early projects on logic gates, arithmetic, and memory.
- **[MIT OpenCourseWare: Circuits & Electronics](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/):** optional background for studying electrical circuits in more depth.
