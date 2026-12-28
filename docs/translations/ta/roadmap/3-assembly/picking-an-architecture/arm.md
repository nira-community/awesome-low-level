#### ARM

<img width="150"  alt="ARM_powered_Badge" src="https://github.com/user-attachments/assets/63627fce-eca9-45fa-83d4-d977d9e240dd" />

Phones, tablets, Apple Silicon Macs, Raspberry Pi, பல microcontrollers ஆகியவற்றில் [ARM](https://en.wikipedia.org/wiki/ARM_architecture_family) processors பயன்படுத்தப்படுகின்றன.

ARM [RISC](https://en.wikipedia.org/wiki/Reduced_instruction_set_computer) வகையைச் சேர்ந்த [load/store architecture](https://en.wikipedia.org/wiki/Load%E2%80%93store_architecture)-ஐப் பயன்படுத்துகிறது. இதன் நடைமுறை விளக்கம்: memory-இல் உள்ள ஒரு எண்ணை register-இல் உள்ள எண்ணுடன் கூட்ட முதலில் memory value-ஐ இன்னொரு register-க்கு load செய்ய வேண்டும். Arithmetic instructions registers மற்றும் immediate values மீது செயல்படுகின்றன; memory-ஐப் படிக்கவும் எழுதவும் load/store instructions தனியாக உள்ளன. [AArch64](https://en.wikipedia.org/wiki/AArch64)-இல் instructions 32 bits நீளமுடையவை; 31 general-purpose registers உள்ளன. கீழே load மற்றும் add தனித்தனி instructions-ஆக இருப்பதைப் பாருங்கள்.

```asm
// AArch64: add the value at memory address x0 to register w1
ldr w2, [x0]        // load: read memory into register w2
add w1, w1, w2      // arithmetic only works on registers
```

> ARM-இல் பல versions உள்ளன. Phones, Macs, servers-இல் 64-bit ARM (AArch64) காணலாம். Microcontrollers-இல் 32-bit ARM, குறிப்பாக Thumb instruction set பயன்படுத்தும் Cortex-M பொதுவானது. படிக்கத் தொடங்குவதற்கு முன் resource எந்த version-ஐ விளக்குகிறது என்று உறுதிசெய்யுங்கள்.

**Resources**

- **[ARM Assembly Basics (Azeria Labs)](https://azeria-labs.com/writing-arm-assembly-part-1/)**
- **[Arm Architecture Reference Manual](https://developer.arm.com/documentation/ddi0487/latest)**
