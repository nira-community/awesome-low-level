## 1. Basic Electronics

<figure class="video-figure">
  <video width="720" controls playsinline preload="metadata" src="../../media/videos/VoltToALU.mp4" aria-label="From voltage to the arithmetic logic unit">
    <a href="../../media/videos/VoltToALU.mp4">Watch the voltage-to-ALU animation</a>
  </video>
  <figcaption align="center">From voltage to the CPU's ALU</figcaption>
</figure>

The video follows a simple calculation, `2 + 3`, from electrical signals to the CPU's arithmetic logic unit (ALU). It starts with [voltage](https://en.wikipedia.org/wiki/Voltage) and [current](https://en.wikipedia.org/wiki/Electric_current), showing how low and high voltage ranges represent binary `0` and `1`. Transistors act as controlled switches, which can be wired together to build [logic gates](https://en.wikipedia.org/wiki/Logic_gate) such as NAND, AND, and XOR.

These gates can be combined to build adders. In the video, a four-bit adder takes `0010` (2) and `0011` (3), passes the carry between bit positions, and produces `0101` (5). This is a [combinational circuit](https://en.wikipedia.org/wiki/Combinational_logic), where the output depends on the current inputs. A [sequential circuit](https://en.wikipedia.org/wiki/Sequential_logic) can hold a value using [flip-flops](https://en.wikipedia.org/wiki/Flip-flop_(electronics)) and registers. As the final CPU diagram shows, the ALU performs the addition and a destination register captures the result on a rising edge of the [clock signal](https://en.wikipedia.org/wiki/Clock_signal).

This basic electronics knowledge helps you understand how a CPU executes arithmetic and bitwise operations, stores data in registers, and performs calculations over time. These are the hardware concepts you'll encounter when learning C, assembly, and low-level programming. A basic understanding of them is all you need to get started.

- **[MIT OpenCourseWare: Circuits & Electronics](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/)**
- **[Nand2Tetris](https://www.nand2tetris.org/)**
