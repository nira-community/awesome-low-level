## 1. Basic Electronics

Since much of what we will be doing involves software which works close to the hardware, it helps to know a little about how this hardware works. We are not going to go into electrical engineering in much detail or learn to design our own processor. For now, we are interested in how electronic components can be used to represent bits, perform operations on them and store the results of those operations.

There are a couple of electrical concepts you will come across when looking at digital circuits. [Voltage](https://en.wikipedia.org/wiki/Voltage) refers to an electrical potential difference, whereas [current](https://en.wikipedia.org/wiki/Electric_current) refers to the flow of electric charge. A digital circuit uses particular ranges of voltage to represent the two logic levels, `0` and `1`. Transistors can act as switches controlled by electrical signals, and by arranging them in certain ways we can create [logic gates](https://en.wikipedia.org/wiki/Logic_gate) such as NAND, AND and XOR. What a gate outputs depends on the inputs it receives.

On its own a logic gate can only carry out a relatively simple operation. By connecting gates together, however, we can construct circuits which perform operations that are useful to a computer. A four-bit adder is one example. It takes two binary values and adds them, passing a carry to the next bit position if the result of an addition requires it:

```text
  0010  (2)
+ 0011  (3)
------
  0101  (5)
```

This is an example of a [combinational circuit](https://en.wikipedia.org/wiki/Combinational_logic), meaning that the output of the circuit is based on its current inputs. The [arithmetic logic unit](https://en.wikipedia.org/wiki/Arithmetic_logic_unit) (ALU) in a CPU contains circuits of this sort to perform arithmetic and logical operations. But if we want to use the result of one calculation in another calculation later on, we also need somewhere to store that value.

This is where [sequential circuits](https://en.wikipedia.org/wiki/Sequential_logic) come in, as these circuits have some notion of state. A [flip-flop](https://en.wikipedia.org/wiki/Flip-flop_(electronics)) can hold one bit, and by grouping a number of flip-flops together we can form a register which holds multiple bits. An edge of a [clock signal](https://en.wikipedia.org/wiki/Clock_signal) can cause the register to store the output of the ALU. When the next operation needs that value, it is still available in the register. In this manner the result of a calculation can be used in subsequent operations.

Before moving on, get comfortable with:

- Binary numbers and the basic logic gates
- How gates form adders and other combinational circuits
- The difference between combinational and sequential circuits, registers, and clocks

These concepts will come up again in [computer fundamentals](2-computer-fundamentals.md), assembly, and C. The early projects in Nand2Tetris cover logic gates, arithmetic, and memory, so they're a good place to start. You can study electrical circuits and transistor-level circuit design in more depth later if they interest you.

**Resources**

- **[Nand2Tetris](https://www.nand2tetris.org/)**
- **[MIT OpenCourseWare: Circuits & Electronics](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/)**
