#### RISC-V

<img width="150" alt="riscv" src="https://github.com/user-attachments/assets/79a52ba6-45a9-4ef7-8de6-a8fc6652a815"/>

[RISC-V](https://en.wikipedia.org/wiki/RISC-V) is an open instruction set standard. You can design a processor that implements it without paying a licensing fee for the ISA. Like ARM, RISC-V uses a RISC load/store architecture. What makes it especially useful for studying instruction sets is the way it separates a small base from optional extensions.

Start with the small base integer ISA, RV32I or RV64I. A processor can extend that base with instructions for multiplication and division (M), [atomics](https://en.wikipedia.org/wiki/Linearizability) (A), floating-point arithmetic (F and D) or compressed instructions (C). This modular design lets you study one group of instructions at a time. It also lets designers choose which features to include in anything from a small microcontroller to a research CPU.

> You don't need a RISC-V board to get started. [QEMU](https://en.wikipedia.org/wiki/QEMU) is a simulator that lets you run RISC-V programs on your normal computer.

**Resources**

- **[RISCV Learn](https://github.com/riscv/learn)**
- **[Easy RISCV](https://easyriscv.dram.page/)**
