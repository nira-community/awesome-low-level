#### Why We Stop at Embedded

Low-level work can come up wherever software needs more control over how it runs. You might see it in a video codec, a database, a game, or a web server. This guide spends most of its time where that work overlaps with systems programming, particularly on software and infrastructure that other programs use.

[Embedded systems](https://en.wikipedia.org/wiki/Embedded_system) are about as close to the hardware as the guide goes. [Firmware](https://en.wikipedia.org/wiki/Firmware) controls the device and often gives the rest of the software a way to use it.

To make a device do something at the right time, firmware may need to configure registers, set up timers, and handle interrupts. Some devices also use a [real-time operating system (RTOS)](https://en.wikipedia.org/wiki/Real-time_operating_system) to run tasks with timing constraints. It's a good example of low-level work that also provides a foundation for other code.

We stop at **programming existing hardware**. Digital logic design in [hardware description languages](https://en.wikipedia.org/wiki/Hardware_description_language) such as Verilog and VHDL, [FPGA](https://en.wikipedia.org/wiki/Field-programmable_gate_array) and chip design, and CPU microarchitecture each belong to hardware design. Each could fill a roadmap of its own.

Hardware designers use simulators, synthesis tools, and waveform viewers to see how circuits and signals behave concurrently. For the software in this guide, you can start by learning how a processor behaves and how to use what it provides. That's the focus of the electronics section.

> If hardware design interests you, the electronics and computer fundamentals sections give you a place to start. [Working Directly with Hardware](../../roadmap/8-specializations/which-field-to-pick/following-how-close-you-want-to-be-to-hardware.md) describes how embedded programming relates to other fields.