#### Why We Stop at Embedded

Almost any kind of software can involve low-level programming at some point, whether you're optimizing a game, a database, a video codec or a web server. What we're primarily concerned with in this wiki is where low-level and systems programming overlap, particularly the software and infrastructure that other programs rely on. That's generally what we mean by low-level throughout the guide.

[Embedded systems](https://en.wikipedia.org/wiki/Embedded_system) are about as close to the hardware as this wiki goes. [Firmware](https://en.wikipedia.org/wiki/Firmware) controls the device itself, so it often provides the foundation that the rest of the software relies on.

When writing firmware, you'll often be dealing with hardware registers, interrupts and timers just to get the device to work. Some embedded devices also use a [real-time operating system (RTOS)](https://en.wikipedia.org/wiki/Real-time_operating_system) to schedule tasks which have timing requirements. Embedded development is therefore a good example of how low-level and systems programming overlap.

We stop short of **hardware design**. That includes digital logic design, [hardware description languages](https://en.wikipedia.org/wiki/Hardware_description_language) like Verilog and VHDL, [FPGA](https://en.wikipedia.org/wiki/Field-programmable_gate_array) and chip design, and CPU microarchitecture design. Here's why:

- **It's a different discipline.** It belongs to electrical and computer engineering. Hardware design involves describing circuits rather than writing instructions for an existing processor. It uses different tools, such as simulators, synthesis tools, and waveform viewers, to reason about signals and concurrent operations.
- **It's huge by itself.** Each of those topics could fill its own roadmap, and a brief introduction wouldn't do them justice.
- **You don't need it to get started.** It helps to understand how the hardware behaves when writing low-level software, but you don't necessarily need to know how to design that hardware yourself. For this reason the electronics section is fairly small.

> If hardware design interests you, the electronics and computer fundamentals sections provide a starting point. See [Working Directly with Hardware](../../roadmap/8-specializations/which-field-to-pick/following-how-close-you-want-to-be-to-hardware.md) for how embedded development relates to other fields.
