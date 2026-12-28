#### ARM

<img width="150"  alt="ARM_powered_Badge" src="https://github.com/user-attachments/assets/63627fce-eca9-45fa-83d4-d977d9e240dd" />

You'll find [ARM](https://en.wikipedia.org/wiki/ARM_architecture_family) processors in phones, tablets, Apple Silicon Macs, Raspberry Pis and most microcontrollers.

ARM uses a [RISC](https://en.wikipedia.org/wiki/Reduced_instruction_set_computer) [load/store architecture](https://en.wikipedia.org/wiki/Load%E2%80%93store_architecture). This means that when you want to perform arithmetic on something in memory, you generally load it into a register first, as the arithmetic instructions operate on registers and immediate values. Separate load and store instructions handle memory access. In [AArch64](https://en.wikipedia.org/wiki/AArch64), instructions are 32 bits wide, and there are 31 general-purpose registers.

```asm
// AArch64: add the value at memory address x0 to register w1
ldr w2, [x0]        // load: read memory into register w2
add w1, w1, w2      // arithmetic only works on registers
```

> ARM has a few different versions. You'll find 64-bit ARM (AArch64) in phones, Macs, and servers, and 32-bit ARM, especially Cortex-M with the Thumb instruction set, is common on microcontrollers. Make sure you know which one a resource teaches before you start.

**Resources**

- **[ARM Assembly Basics (Azeria Labs)](https://azeria-labs.com/writing-arm-assembly-part-1/)**
- **[Arm Architecture Reference Manual](https://developer.arm.com/documentation/ddi0487/latest)**
