#### ARM

<img width="150"  alt="ARM_powered_Badge" src="https://github.com/user-attachments/assets/63627fce-eca9-45fa-83d4-d977d9e240dd" />

You'll find [ARM](https://en.wikipedia.org/wiki/ARM_architecture_family) processors in phones, tablets, Apple Silicon Macs, Raspberry Pis and most microcontrollers.

ARM uses a [RISC](https://en.wikipedia.org/wiki/Reduced_instruction_set_computer) [load/store architecture](https://en.wikipedia.org/wiki/Load%E2%80%93store_architecture). What this means in practice is that if you want to add a value stored in memory to a value in a register, you generally need to load the memory value into another register first. Arithmetic instructions work on registers and immediate values, while separate load and store instructions deal with memory. In [AArch64](https://en.wikipedia.org/wiki/AArch64), instructions are 32 bits wide and there are 31 general-purpose registers. The example below shows the load and add operations as two separate instructions.

```asm
// AArch64: add the value at memory address x0 to register w1
ldr w2, [x0]        // load: read memory into register w2
add w1, w1, w2      // arithmetic only works on registers
```

> ARM has a few different versions. You'll find 64-bit ARM (AArch64) in phones, Macs, and servers, and 32-bit ARM, especially Cortex-M with the Thumb instruction set, is common on microcontrollers. Make sure you know which one a resource teaches before you start.

**Resources**

- **[ARM Assembly Basics (Azeria Labs)](https://azeria-labs.com/writing-arm-assembly-part-1/)**
- **[Arm Architecture Reference Manual](https://developer.arm.com/documentation/ddi0487/latest)**
