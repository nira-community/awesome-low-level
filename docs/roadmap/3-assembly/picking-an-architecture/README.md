### Picking an Architecture

Assembly is not portable. Every ISA has its own instructions, registers, and conventions. Even on the same ISA, the calling convention can change between operating systems (System V on Linux versus Microsoft x64 on Windows, for example). It's easier to learn one at a time instead of trying to learn them all at once. The core ideas carry over, which makes the second one much easier.

If you're not sure which one to pick, here's a quick guide:

- **Regular PC or laptop with an Intel or AMD chip:** go with [x86-64](x86-64.md).
- **Apple Silicon Mac, Raspberry Pi, or you're leaning toward embedded systems:** go with [ARM](arm.md).
- **You want to see how an instruction set is designed, or you'd rather use a simulator:** go with [RISC-V](risc-v.md).

> The easiest choice is usually the architecture of the machine you already own, since you can assemble, run, and debug your programs directly without any extra setup.
