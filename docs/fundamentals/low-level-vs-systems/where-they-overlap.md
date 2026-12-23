### Where They Overlap

- **Low-level but not systems:** Tuning a rendering loop by hand to improve cache usage is low-level programming, but the program is a game or a visualization, not software that other programs depend on.
- **Systems but not low-level:** A database server or a [container runtime](https://en.wikipedia.org/wiki/OS-level_virtualization) is systems software, but much of it can be written with plenty of abstraction and little hardware knowledge.
- **Both:** A kernel, a driver, or the firmware running a device. It manages resources for other software *and* has to talk to the hardware directly.

Also notice that "low-level" isn't an on/off switch, it's a spectrum. You can be low-level in the way you write one function inside an otherwise high-level program.
