## 1. Basic Electronics

When software works close to the hardware, it helps to know what the hardware does with a bit. Start with how circuits represent bits, perform operations on them, and keep the results for later.

[**Voltage**](https://en.wikipedia.org/wiki/Voltage) is a difference in electrical potential. [**Current**](https://en.wikipedia.org/wiki/Electric_current) is the flow of electric charge. Digital circuits use ranges of voltage to represent `0` and `1`. Transistors can act as switches controlled by electrical signals. Arranged in different ways, they form [logic gates](https://en.wikipedia.org/wiki/Logic_gate) such as NAND, AND, and XOR, each of which produces an output based on its inputs.

Connect a few gates and you can carry out a more involved operation. For example, a four-bit adder takes two binary values and carries a bit over to the next position when an addition requires it. Here's what the numbers look like when you add two and three.

```text
  0010  (2)
+ 0011  (3)
------
  0101  (5)
```

The adder is a [**combinational circuit**](https://en.wikipedia.org/wiki/Combinational_logic). Its output depends on the inputs it has at that moment. The CPU's [arithmetic logic unit](https://en.wikipedia.org/wiki/Arithmetic_logic_unit) (ALU) uses circuits like this for arithmetic and logic. To use one result in another operation, the CPU also needs a way to retain it.

A [**sequential circuit**](https://en.wikipedia.org/wiki/Sequential_logic) can hold state. A [flip-flop](https://en.wikipedia.org/wiki/Flip-flop_(electronics)) holds one bit, and putting several together gives you a register. When an edge of the [clock signal](https://en.wikipedia.org/wiki/Clock_signal) tells the register to capture the ALU's output, it keeps that value available for the next operation.

Spend some time on these ideas before moving on.

- Binary numbers and the basic logic gates
- How gates form adders and other combinational circuits
- The difference between combinational and sequential circuits, and how registers and clocks work

The early Nand2Tetris projects let you build up from gates to arithmetic and memory. You'll see the same ideas again in [computer fundamentals](2-computer-fundamentals.md), assembly, and C. The circuits course goes further into the electrical side if you'd like to spend more time there.

**Resources**

- **[Nand2Tetris](https://www.nand2tetris.org/)**
- **[MIT OpenCourseWare: Circuits & Electronics](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/)**
