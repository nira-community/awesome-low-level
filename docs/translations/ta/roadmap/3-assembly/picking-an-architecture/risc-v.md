#### RISC-V

<img width="150" alt="riscv" src="https://github.com/user-attachments/assets/79a52ba6-45a9-4ef7-8de6-a8fc6652a815"/>

[RISC-V](https://en.wikipedia.org/wiki/RISC-V) ஒரு open standard ISA. இந்த instruction set-ஐ வைத்து processor உருவாக்க விரும்புபவர்கள், ISA-க்காக licensing fee எதுவும் செலுத்த வேண்டியதில்லை. ARM போல இதுவும் RISC load/store architecture-தான் — ஆனால் ஒரு சிறிய base instruction set-உடன் தேவையான வசதிகளை extensions-ஆகச் சேர்த்துக்கொள்ளும் முறைதான் இதன் சிறப்பு.

RV32I, RV64I ஆகிய base integer instruction sets குறைந்த எண்ணிக்கையிலான instructions-ஐக் கொண்டுள்ளன. Processor-க்கு என்ன தேவை என்பதைப் பொறுத்து multiplication/division (M), [atomics](https://en.wikipedia.org/wiki/Linearizability) (A), floating point (F, D), compressed instructions (C) போன்ற extensions சேர்த்துக்கொள்ளலாம். ISA எப்படி வடிவமைக்கப்படுகிறது என்று கற்க, முதலில் base instructions-ஐ மட்டும் பார்த்துவிட்டு, பிறகு ஒவ்வொரு extension-ஆகத் தனித்தனியாகப் படிக்கலாம். சிறிய microcontroller முதல் research CPU வரை எதற்கும் RISC-V பொருந்தும்.

> கையில் RISC-V board இல்லாமலேயே தொடங்கலாம். [QEMU](https://en.wikipedia.org/wiki/QEMU) simulator வழியாக உங்கள் சாதாரண computer-லேயே RISC-V programs இயக்க முடியும்.

**Resources**

- **[RISCV Learn](https://github.com/riscv/learn)**
- **[Easy RISCV](https://easyriscv.dram.page/)**
