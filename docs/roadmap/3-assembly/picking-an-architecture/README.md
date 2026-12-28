### Picking an Architecture

Start with one instruction set architecture (ISA). Each ISA has its own instructions and registers, so assembly written for one generally won't run on another. Even on the same processor, operating systems can use different calling conventions. For example, x86-64 Linux normally uses the System V convention, while Windows uses Microsoft x64. Once you've followed a function call on one platform, it's much easier to see what changes on the next.

If you're not sure which one to pick, here's a quick guide:

- **Regular PC or laptop with an Intel or AMD chip:** go with [x86-64](x86-64.md).
- **Apple Silicon Mac, Raspberry Pi, or you're leaning toward embedded systems:** go with [ARM](arm.md).
- **You want to see how an instruction set is designed, or you'd rather use a simulator:** go with [RISC-V](risc-v.md).

> The easiest choice is usually the architecture of the machine you already own. You can assemble, run, and debug your programs directly without any extra setup.
