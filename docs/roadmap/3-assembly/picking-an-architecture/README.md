### Picking an Architecture

Unlike most higher-level languages, assembly is specific to the architecture you're working with. Each ISA defines its own registers and instructions, and even on the same ISA you'll come across differences in calling conventions between operating systems (System V on Linux and Microsoft x64 on Windows, for example). It's generally easier to get familiar with one architecture first, since much of what you learn will carry over when you pick up another.

If you're not sure which one to pick, here's a quick guide:

- **Regular PC or laptop with an Intel or AMD chip:** go with [x86-64](x86-64.md).
- **Apple Silicon Mac, Raspberry Pi, or you're leaning toward embedded systems:** go with [ARM](arm.md).
- **You want to see how an instruction set is designed, or you'd rather use a simulator:** go with [RISC-V](risc-v.md).

> The easiest choice is usually the architecture of the machine you already own. You can assemble, run, and debug your programs directly without any extra setup.
