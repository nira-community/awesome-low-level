#### RISC-V

<img width="150" alt="riscv" src="https://github.com/user-attachments/assets/79a52ba6-45a9-4ef7-8de6-a8fc6652a815"/>

[RISC-V](https://en.wikipedia.org/wiki/RISC-V) is an open standard ISA. In other words, someone wanting to create a processor which implements the instruction set does not need to pay a licensing fee for the ISA. Like ARM it is a RISC load/store architecture, but one feature worth looking at is how it is organized around a small base instruction set and optional extensions.

The base integer ISA (RV32I or RV64I) contains relatively few instructions. Depending on the capabilities you want the processor to have, other sets of instructions can be implemented as extensions. Examples include multiplication and division (M), [atomics](https://en.wikipedia.org/wiki/Linearizability) (A), floating point (F and D) and compressed instructions (C). This makes it an interesting architecture to study if you want to have some idea of how an ISA is designed, since you can get familiar with the base first and look at its extensions later. RISC-V can be implemented in anything from a small microcontroller to a research CPU.

> You don't need a RISC-V board to get started. [QEMU](https://en.wikipedia.org/wiki/QEMU) is a simulator that lets you run RISC-V programs on your normal computer.

**Resources**

- **[RISCV Learn](https://github.com/riscv/learn)**
- **[Easy RISCV](https://easyriscv.dram.page/)**
