#### Why We Stop at Embedded

You can take almost any kind of software down to a low level: games, databases, cryptography routines, video codecs, even web servers. This wiki focuses on the overlap with systems programming, so that's usually what we mean when we say "low-level" here.

The deepest area this wiki covers is [embedded systems](https://en.wikipedia.org/wiki/Embedded_system). [Firmware](https://en.wikipedia.org/wiki/Firmware) is system software because it's the layer that controls the device. Other software on the device relies on it.

At the same time, firmware development is low-level because it involves direct interaction with hardware registers, interrupts, and timers. A small [RTOS](https://en.wikipedia.org/wiki/Real-time_operating_system) is basically a tiny operating system. That puts embedded development in both categories.

We stop short of **hardware design**. That includes digital logic design, [hardware description languages](https://en.wikipedia.org/wiki/Hardware_description_language) like Verilog and VHDL, [FPGA](https://en.wikipedia.org/wiki/Field-programmable_gate_array) and chip design, and CPU microarchitecture design. Here's why:

- **It's a different discipline.** It belongs to electrical and computer engineering. You're no longer programming a machine, you're *designing* the machine, with different tools (simulators, synthesis tools, waveforms) and a different way of thinking, since hardware runs in parallel instead of line by line.
- **It's huge by itself.** Each of those topics could fill its own roadmap, and a brief introduction wouldn't do them justice.
- **You don't need it to get started.** If you want to write good low-level software, you need to understand how hardware behaves, not how to build it. That's why the electronics section is intentionally small.

> If you're interested in hardware design, you can check that out later. The electronics and computer fundamentals sections are a good place to start, and the "Following How Close You Want to Be to Hardware" part of the roadmap will guide you.
