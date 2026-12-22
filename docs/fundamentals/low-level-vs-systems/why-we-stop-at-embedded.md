### Why We Stop at Embedded

Low-level programming on its own is a massive topic, because almost anything can be made low-level if you push it far enough: a game, a database, a cryptography routine, a video codec, even a web server. To keep this wiki focused, we cover the part of low-level programming that overlaps with systems programming, meaning software that other software depends on. So whenever you see "low-level" in this wiki, it usually means low-level programming with a focus on systems programming.

[Embedded systems](https://en.wikipedia.org/wiki/Embedded_system) is the lowest field we cover, and it sits right inside that overlap. [Firmware](https://en.wikipedia.org/wiki/Firmware) is systems software, because it's the layer that runs the device and everything else on it depends on it. It's also low-level, because you talk to hardware registers, interrupts, and timers directly. A small [RTOS](https://en.wikipedia.org/wiki/Real-time_operating_system) is basically a tiny operating system. So embedded counts as low-level *and* systems at the same time.

Going below that, into the territory of **hardware design**, is where we stop. That means digital logic design, [hardware description languages](https://en.wikipedia.org/wiki/Hardware_description_language) like Verilog and VHDL, [FPGA](https://en.wikipedia.org/wiki/Field-programmable_gate_array) and chip design, and CPU microarchitecture design. We leave it out because:

- **It's a different discipline.** It belongs to electrical and computer engineering. You're no longer programming a machine, you're *designing* the machine, with different tools (simulators, synthesis tools, waveforms) and a different way of thinking, since hardware runs in parallel instead of line by line.
- **It's huge by itself.** Each of those topics could fill its own roadmap, and covering them poorly would be worse than not covering them.
- **You don't need it to get started.** To write good low-level software you need to understand how hardware behaves, not how to build it. That's why the electronics section is intentionally small.

> If hardware design interests you, nothing stops you from going there later. The electronics and computer fundamentals sections are a good bridge, and the "Following How Close You Want to Be to Hardware" part of the roadmap points the way.

---
