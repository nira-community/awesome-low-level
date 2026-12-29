#### RISC-V

<img width="150" alt="riscv" src="https://github.com/user-attachments/assets/79a52ba6-45a9-4ef7-8de6-a8fc6652a815"/>

[RISC-V](https://en.wikipedia.org/wiki/RISC-V) is an open standard ISA, so processor designers can implement it without paying to license the instruction set. It's a RISC load/store architecture with a small base set of instructions and **optional extensions**.

Start with the **base integer instructions**, RV32I or RV64I. From there you can explore extensions for multiplication and division (M), [atomic operations](https://en.wikipedia.org/wiki/Linearizability) (A), floating point (F and D), and compressed instructions (C). The split between base and extensions helps explain how the same architecture can suit both a small microcontroller and a research processor.

> You can get started on your usual computer. [QEMU](https://en.wikipedia.org/wiki/QEMU) can emulate RISC-V so you can run programs before you have a board.

**Resources**

- **[RISCV Learn](https://github.com/riscv/learn)**
- **[Easy RISCV](https://easyriscv.dram.page/)**
