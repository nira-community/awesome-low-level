## 1. Basic Electronics

How does a computer add two numbers and remember the result? You can answer that question with a little digital electronics. We won't go into processor design here, but we'll look at how a circuit represents a bit, how it combines bits and where it stores the result.

Two electrical quantities come up often in digital circuits. [Voltage](https://en.wikipedia.org/wiki/Voltage) is the difference in electric potential between two points, and [current](https://en.wikipedia.org/wiki/Electric_current) is the flow of electric charge. Digital circuits use ranges of voltage to represent `0` and `1`. A voltage signal can control a transistor much like a switch. By connecting these switches, we can build [logic gates](https://en.wikipedia.org/wiki/Logic_gate) such as NAND, AND and XOR, each of which produces a particular output for a given combination of inputs.

A single gate performs a simple operation, but several gates working together can add two binary numbers. In a four-bit adder, each stage adds the two bits at its position and any carry from the previous stage. If the sum won't fit in one bit, the stage passes a carry to the next position.

```text
  0010  (2)
+ 0011  (3)
------
  0101  (5)
```

The adder is a [combinational circuit](https://en.wikipedia.org/wiki/Combinational_logic) because its output depends only on its current inputs. A CPU's [arithmetic logic unit](https://en.wikipedia.org/wiki/Arithmetic_logic_unit) (ALU) uses circuits like this for arithmetic and logical operations. As soon as the inputs change, though, the output can change too. How do we keep the sum long enough to use it in another calculation?

Unlike the adder, [sequential circuits](https://en.wikipedia.org/wiki/Sequential_logic) can retain state. A [flip-flop](https://en.wikipedia.org/wiki/Flip-flop_(electronics)) stores one bit, and a group of flip-flops can form a register that holds several bits. At an edge of the [clock signal](https://en.wikipedia.org/wiki/Clock_signal), the register can capture the ALU's output. The ALU can then move on to another operation while the register holds the result for later use.

Before moving on, get comfortable with:

- Binary numbers and the basic logic gates
- How gates form adders and other combinational circuits
- The difference between combinational and sequential circuits, registers, and clocks

These concepts will come up again in [computer fundamentals](2-computer-fundamentals.md), assembly, and C. The early projects in Nand2Tetris cover logic gates, arithmetic, and memory, so they're a good place to start. You can study electrical circuits and transistor-level circuit design in more depth later if they interest you.

**Resources**

- **[Nand2Tetris](https://www.nand2tetris.org/)**
- **[MIT OpenCourseWare: Circuits & Electronics](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/)**
