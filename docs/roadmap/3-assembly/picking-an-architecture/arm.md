#### ARM

<img width="150"  alt="ARM_powered_Badge" src="https://github.com/user-attachments/assets/63627fce-eca9-45fa-83d4-d977d9e240dd" />

[ARM](https://en.wikipedia.org/wiki/ARM_architecture_family) is used in phones, tablets, Apple Silicon Macs, Raspberry Pis, and most microcontrollers.

ARM uses a [RISC](https://en.wikipedia.org/wiki/Reduced_instruction_set_computer) [load/store architecture](https://en.wikipedia.org/wiki/Load%E2%80%93store_architecture), in which arithmetic instructions operate on registers and immediate values instead of reading memory directly. Load and store instructions transfer data between registers and memory. The [AArch64](https://en.wikipedia.org/wiki/AArch64) architecture uses 32-bit fixed-width instructions and 31 general-purpose registers.

```asm
// AArch64: add the value at memory address x0 to register w1
ldr w2, [x0]        // load: read memory into register w2
add w1, w1, w2      // arithmetic only works on registers
```

> ARM has a few different versions. You'll find 64-bit ARM (AArch64) in phones, Macs, and servers, and 32-bit ARM, especially Cortex-M with the Thumb instruction set, is common on microcontrollers. Make sure you know which one a resource teaches before you start.

**Resources**

- **[ARM Assembly Basics (Azeria Labs)](https://azeria-labs.com/writing-arm-assembly-part-1/)**
- **[Arm Architecture Reference Manual](https://developer.arm.com/documentation/ddi0487/latest)**
