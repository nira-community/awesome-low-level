#### RISC-V

<img width="150" alt="riscv" src="https://github.com/user-attachments/assets/79a52ba6-45a9-4ef7-8de6-a8fc6652a815"/>

[RISC-V](https://en.wikipedia.org/wiki/RISC-V) ஒரு open standard ISA. அந்த instruction set-ஐப் பயன்படுத்தி processor உருவாக்க விரும்புபவர் ISA-க்காக licensing fee செலுத்த வேண்டியதில்லை. ARM போல RISC load/store architecture என்றாலும், சிறிய base instruction set-உடன் தேவையான வசதிகளை extensions ஆகச் சேர்க்கும் முறை இதன் முக்கிய அம்சம்.

RV32I மற்றும் RV64I ஆகிய base integer instruction sets குறைந்த எண்ணிக்கையான instructions-ஐக் கொண்டுள்ளன. Processor-க்கு வேண்டிய வசதிகளைப் பொறுத்து multiplication/division (M), [atomics](https://en.wikipedia.org/wiki/Linearizability) (A), floating point (F, D), compressed instructions (C) போன்ற extensions சேர்க்கலாம். ISA எவ்வாறு வடிவமைக்கப்படுகிறது என்று கற்க, முதலில் base instructions-ஐப் படித்துவிட்டு பின்னர் extensions-ஐ தனித்தனியாகப் பார்க்க முடியும். RISC-V சிறிய microcontroller முதல் research CPU வரை பயன்படுத்தப்படலாம்.

> RISC-V board இல்லாமலேயே தொடங்கலாம். [QEMU](https://en.wikipedia.org/wiki/QEMU) simulator மூலம் உங்கள் வழக்கமான computer-இல் RISC-V programs இயக்கலாம்.

**Resources**

- **[RISCV Learn](https://github.com/riscv/learn)**
- **[Easy RISCV](https://easyriscv.dram.page/)**
