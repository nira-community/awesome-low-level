#### Why We Stop at Embedded

You can run into low-level problems while optimizing a video codec, a database, a game or a web server. Covering every field where those problems arise would take us through much of software development. In this guide, we focus on the overlap with systems programming, especially the software and infrastructure that other programs rely on.

[Embedded systems](https://en.wikipedia.org/wiki/Embedded_system) are about as close to the hardware as this wiki goes. [Firmware](https://en.wikipedia.org/wiki/Firmware) controls the device itself, so it often provides the foundation that the rest of the software relies on.

For example, firmware might configure a timer through hardware registers and handle an interrupt each time the timer expires. If several tasks need to meet deadlines, the firmware may use a [real-time operating system (RTOS)](https://en.wikipedia.org/wiki/Real-time_operating_system) to schedule them. Here the same software works directly with hardware and provides services to the rest of the system.

We stop short of **hardware design**. That includes digital logic design, [hardware description languages](https://en.wikipedia.org/wiki/Hardware_description_language) like Verilog and VHDL, [FPGA](https://en.wikipedia.org/wiki/Field-programmable_gate_array) and chip design, and CPU microarchitecture design. Here's why:

- **It's a different discipline.** It belongs to electrical and computer engineering. Hardware design involves describing circuits rather than writing instructions for an existing processor. It uses different tools, such as simulators, synthesis tools, and waveform viewers, to reason about signals and concurrent operations.
- **It's huge by itself.** Each of those topics could fill its own roadmap, and a brief introduction wouldn't do them justice.
- **You don't need it to get started.** It helps to understand how the hardware behaves when writing low-level software, but you don't necessarily need to know how to design that hardware yourself. For this reason the electronics section is fairly small.

> If hardware design interests you, the electronics and computer fundamentals sections provide a starting point. See [Working Directly with Hardware](../../roadmap/8-specializations/which-field-to-pick/following-how-close-you-want-to-be-to-hardware.md) for how embedded development relates to other fields.
