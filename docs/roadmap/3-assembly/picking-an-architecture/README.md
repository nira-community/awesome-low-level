### Picking an Architecture

One thing you will have to decide when learning assembly is which instruction set architecture to learn. Assembly written for one ISA is not generally usable on another, since the registers and instructions available are different. There can also be differences in calling conventions on the same ISA when working with different operating systems (System V on Linux and Microsoft x64 on Windows, for example). We recommend getting familiar with one architecture first. Many of the concepts you learn will still be applicable to the others.

If you're not sure which one to pick, here's a quick guide:

- **Regular PC or laptop with an Intel or AMD chip:** go with [x86-64](x86-64.md).
- **You use an Apple Silicon Mac or Raspberry Pi, or you're leaning toward embedded systems:** go with [ARM](arm.md).
- **You want to see how an instruction set is designed, or you'd rather use a simulator:** go with [RISC-V](risc-v.md).

> The easiest choice is usually the architecture of the machine you already own. You can assemble, run, and debug your programs directly without any extra setup.
