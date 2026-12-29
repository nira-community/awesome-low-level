#### ARM

<img width="150"  alt="ARM_powered_Badge" src="https://github.com/user-attachments/assets/63627fce-eca9-45fa-83d4-d977d9e240dd" />

You'll find [ARM](https://en.wikipedia.org/wiki/ARM_architecture_family) in phones, tablets, Apple Silicon Macs, and Raspberry Pis. It's also common in microcontrollers.

ARM uses a [RISC](https://en.wikipedia.org/wiki/Reduced_instruction_set_computer) [load/store architecture](https://en.wikipedia.org/wiki/Load%E2%80%93store_architecture). To add a value from memory to one already in a register, you load the memory value into a register and then add. Arithmetic instructions work with registers and, where supported, immediate values. Separate load and store instructions access memory. In [AArch64](https://en.wikipedia.org/wiki/AArch64), instructions occupy 32 bits and there are **31 general-purpose registers**. You can see the load and the addition as separate steps below.

```asm
// AArch64: add the value at memory address x0 to register w1
ldr w2, [x0]        // load: read memory into register w2
add w1, w1, w2      // arithmetic only works on registers
```

> Check which ARM instruction set a resource teaches before you follow it. You'll see AArch64 on phones, Macs, and servers, and 32-bit Cortex-M processors commonly use Thumb on microcontrollers.

**Resources**

- **[ARM Assembly Basics (Azeria Labs)](https://azeria-labs.com/writing-arm-assembly-part-1/)**
- **[Arm Architecture Reference Manual](https://developer.arm.com/documentation/ddi0487/latest)**
