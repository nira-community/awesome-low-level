#### ARM

<img width="150"  alt="ARM_powered_Badge" src="https://github.com/user-attachments/assets/63627fce-eca9-45fa-83d4-d977d9e240dd" />

Phone, tablet, Apple Silicon Mac, Raspberry Pi, பெரும்பாலான microcontrollers எல்லாத்துலயும் [ARM](https://en.wikipedia.org/wiki/ARM_architecture_family) processors பார்க்கலாம்.

ARM ஒரு [RISC](https://en.wikipedia.org/wiki/Reduced_instruction_set_computer) [load/store architecture](https://en.wikipedia.org/wiki/Load%E2%80%93store_architecture). Memory-ல இருக்கிற value-ஐ register value-கூட add பண்ணணும்னா பொதுவா முதல்ல memory value-ஐ இன்னொரு register-க்கு load பண்ணணும். Arithmetic instructions registers, immediate values மேல வேலை செய்யும்; memory access-க்கு தனி load/store instructions இருக்கு. [AArch64](https://en.wikipedia.org/wiki/AArch64)-ல instructions 32 bits wide, 31 general-purpose registers இருக்கு. கீழே load, add ரெண்டு தனி instructions-ஆ இருக்கிறதைப் பாருங்க.

```asm
// AArch64: add the value at memory address x0 to register w1
ldr w2, [x0]        // load: read memory into register w2
add w1, w1, w2      // arithmetic only works on registers
```

> ARM-ல பல versions இருக்கு. Phone, Mac, server-ல 64-bit ARM (AArch64) பொதுவா இருக்கு; microcontrollers-ல 32-bit ARM, குறிப்பா Cortex-M Thumb instruction set பயன்படுத்துவதைப் பார்க்கலாம். Resource எந்த version-ஐ கற்பிக்குதுன்னு முதல்ல check பண்ணிக்கோங்க.

**Resources**

- **[ARM Assembly Basics (Azeria Labs)](https://azeria-labs.com/writing-arm-assembly-part-1/)**
- **[Arm Architecture Reference Manual](https://developer.arm.com/documentation/ddi0487/latest)**
