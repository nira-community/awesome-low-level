### Why We Stop at Embedded

Low-level programming is a big topic. Almost anything can be made low-level if you push it far enough. You can make a game, a database, a cryptography routine, a video codec, or even a web server. This wiki focuses on the part of low-level programming that overlaps with systems programming. Systems programming is software that other software depends on. So whenever you see "low-level" in this wiki, it usually means low-level programming with a focus on systems programming.

We cover the [Embedded systems](https://en.wikipedia.org/wiki/Embedded_system) field, which is the lowest level. [Firmware](https://en.wikipedia.org/wiki/Firmware) is system software because it's the layer that controls the device. Everything else on it depends on it. It's also low-level because you talk to hardware registers, interrupts, and timers directly. A small [RTOS](https://en.wikipedia.org/wiki/Real-time_operating_system) is basically a tiny operating system. So embedded counts as low-level and systems at the same time.

We stop before going into **hardware design**. That means digital logic design, [hardware description languages](https://en.wikipedia.org/wiki/Hardware_description_language) like Verilog and VHDL, [FPGA](https://en.wikipedia.org/wiki/Field-programmable_gate_array) and chip design, and CPU microarchitecture design. We leave it out because:

- **It's a different discipline.** It belongs to electrical and computer engineering. You're no longer programming a machine, you're *designing* the machine, with different tools (simulators, synthesis tools, waveforms) and a different way of thinking, since hardware runs in parallel instead of line by line.
- **It's huge by itself.** Each of those topics could fill its own roadmap, and a brief introduction wouldn't do them justice.
- **You don't need it to get started.** To write good low-level software, you need to understand how hardware behaves, not how to build it. That's why the electronics section is intentionally small.

> If you're interested in hardware design, you can go there later. The electronics and computer fundamentals sections are a good starting point, and the "Following How Close You Want to Be to Hardware" part of the roadmap will guide you.

---
