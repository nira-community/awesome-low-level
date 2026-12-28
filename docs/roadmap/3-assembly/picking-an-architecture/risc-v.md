#### RISC-V

<img width="150" alt="riscv" src="https://github.com/user-attachments/assets/79a52ba6-45a9-4ef7-8de6-a8fc6652a815"/>

[RISC-V](https://en.wikipedia.org/wiki/RISC-V) is an open standard ISA, which means you don't have to pay a licensing fee to implement the instruction set. Like ARM, it's a RISC load/store architecture, although its instructions are organized around a small base ISA and a number of optional extensions.

The integer base ISA (RV32I or RV64I) only contains a relatively small set of instructions. Other instructions are provided by extensions, such as multiplication and division (M), [atomics](https://en.wikipedia.org/wiki/Linearizability) (A), floating point (F and D) and compressed instructions (C). This makes it quite approachable for studying how an ISA is put together, and allows implementations ranging from microcontrollers to research CPUs.

> You don't need a RISC-V board to get started. [QEMU](https://en.wikipedia.org/wiki/QEMU) is a simulator that lets you run RISC-V programs on your normal computer.

**Resources**

- **[RISCV Learn](https://github.com/riscv/learn)**
- **[Easy RISCV](https://easyriscv.dram.page/)**
