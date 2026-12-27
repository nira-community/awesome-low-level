#### Why We Stop at Embedded

Low-level programming is a broad topic because almost any kind of software can involve low-level work. You might be optimizing a game, a database, a video codec, or even a web server. This wiki focuses on the part of low-level programming that overlaps with systems programming: building the software and infrastructure that other programs rely on. That's usually what we mean by "low-level" throughout the guide.

[Embedded systems](https://en.wikipedia.org/wiki/Embedded_system) are about as close to the hardware as this wiki goes. [Firmware](https://en.wikipedia.org/wiki/Firmware) controls the device itself, so it often provides the foundation that the rest of the software relies on.

What makes firmware development low-level is that you often need to interact directly with hardware registers, interrupts, and timers to get the device working. Some embedded devices also use a [real-time operating system (RTOS)](https://en.wikipedia.org/wiki/Real-time_operating_system) to schedule tasks with timing requirements. Embedded development therefore gives a particularly good example of how systems programming and low-level programming can overlap.

We stop short of **hardware design**. That includes digital logic design, [hardware description languages](https://en.wikipedia.org/wiki/Hardware_description_language) like Verilog and VHDL, [FPGA](https://en.wikipedia.org/wiki/Field-programmable_gate_array) and chip design, and CPU microarchitecture design. Here's why:

- **It's a different discipline.** It belongs to electrical and computer engineering. Hardware design involves describing circuits rather than writing instructions for an existing processor. It uses different tools, such as simulators, synthesis tools, and waveform viewers, to reason about signals and concurrent operations.
- **It's huge by itself.** Each of those topics could fill its own roadmap, and a brief introduction wouldn't do them justice.
- **You don't need it to get started.** If you want to write good low-level software, you need to understand how hardware behaves, not how to build it. That's why the electronics section is intentionally small.

> If hardware design interests you, the electronics and computer fundamentals sections provide a starting point. See [Working Directly with Hardware](../../roadmap/8-specializations/which-field-to-pick/following-how-close-you-want-to-be-to-hardware.md) for how embedded development relates to other fields.
