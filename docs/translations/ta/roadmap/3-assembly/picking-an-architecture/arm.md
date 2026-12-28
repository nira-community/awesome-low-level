#### ARM

<img width="150"  alt="ARM_powered_Badge" src="https://github.com/user-attachments/assets/63627fce-eca9-45fa-83d4-d977d9e240dd" />

Phone, tablet, Apple Silicon Mac, Raspberry Pi, பெரும்பாலான microcontrollers அனைத்திலும் [ARM](https://en.wikipedia.org/wiki/ARM_architecture_family) processors பார்க்கலாம்.

ARM ஒரு [RISC](https://en.wikipedia.org/wiki/Reduced_instruction_set_computer) [load/store architecture](https://en.wikipedia.org/wiki/Load%E2%80%93store_architecture). Memory-இல் இருக்கும் value-ஐ register value-உடன் add செய்ய வேண்டுமென்றால் பொதுவாக முதலில் memory value-ஐ இன்னொரு register-க்கு load செய்ய வேண்டும். Arithmetic instructions registers, immediate values மீது வேலை செய்யும்; memory access-க்கு தனி load/store instructions இருக்கிறது. [AArch64](https://en.wikipedia.org/wiki/AArch64)-இல் instructions 32 bits wide, 31 general-purpose registers இருக்கிறது. கீழே load, add இரண்டு தனி instructions-ஆக இருப்பதைப் பாருங்கள்.

```asm
// AArch64: add the value at memory address x0 to register w1
ldr w2, [x0]        // load: read memory into register w2
add w1, w1, w2      // arithmetic only works on registers
```

> ARM-இல் பல versions இருக்கிறது. Phone, Mac, server-இல் 64-bit ARM (AArch64) பொதுவாக இருக்கிறது; microcontrollers-இல் 32-bit ARM, குறிப்பாக Cortex-M Thumb instruction set பயன்படுத்துவதைப் பார்க்கலாம். Resource எந்த version-ஐ கற்பிக்கிறது என்று முதலில் சரிபார்த்துக்கொள்ளுங்கள்.

**Resources**

- **[ARM Assembly Basics (Azeria Labs)](https://azeria-labs.com/writing-arm-assembly-part-1/)**
- **[Arm Architecture Reference Manual](https://developer.arm.com/documentation/ddi0487/latest)**
