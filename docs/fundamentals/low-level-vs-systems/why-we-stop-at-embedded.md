#### Why We Stop at Embedded

Almost any kind of software can involve some amount of low-level programming. You might come across it when optimizing a video codec, a database, a game or even a web server. If we were to cover every area of software development where low-level programming can be useful, this wiki would become rather large. What we are mostly interested in here is the part which overlaps with systems programming, particularly software and infrastructure that other programs rely on. This is generally what we mean when referring to low-level programming throughout the guide.

[Embedded systems](https://en.wikipedia.org/wiki/Embedded_system) are about as close to the hardware as this wiki goes. [Firmware](https://en.wikipedia.org/wiki/Firmware) controls the device itself, so it often provides the foundation that the rest of the software relies on.

In firmware development, you may have to configure the hardware registers of the device, deal with interrupts and use timers in order for the device to operate in a particular way. If the system has tasks which must run within certain timing constraints, it might also make use of a [real-time operating system (RTOS)](https://en.wikipedia.org/wiki/Real-time_operating_system). These are the kinds of problems that make embedded development a good example of the overlap between low-level and systems programming.

We stop short of **hardware design**. That includes digital logic design, [hardware description languages](https://en.wikipedia.org/wiki/Hardware_description_language) like Verilog and VHDL, [FPGA](https://en.wikipedia.org/wiki/Field-programmable_gate_array) and chip design, and CPU microarchitecture design. Here's why:

- **It's a different discipline.** It belongs to electrical and computer engineering. Hardware design involves describing circuits rather than writing instructions for an existing processor. It uses different tools, such as simulators, synthesis tools, and waveform viewers, to reason about signals and concurrent operations.
- **It's huge by itself.** Each of those topics could fill its own roadmap, and a brief introduction wouldn't do them justice.
- **You don't need it to get started.** It helps to understand how the hardware behaves when writing low-level software, but you don't necessarily need to know how to design that hardware yourself. For this reason the electronics section is fairly small.

> If hardware design interests you, the electronics and computer fundamentals sections provide a starting point. See [Working Directly with Hardware](../../roadmap/8-specializations/which-field-to-pick/following-how-close-you-want-to-be-to-hardware.md) for how embedded development relates to other fields.
