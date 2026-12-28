#### RISC-V

<img width="150" alt="riscv" src="https://github.com/user-attachments/assets/79a52ba6-45a9-4ef7-8de6-a8fc6652a815"/>

[RISC-V](https://en.wikipedia.org/wiki/RISC-V) open standard ISA. அதன்படி processor உருவாக்க ISA licensing fee கட்ட வேண்டியதில்லை. ARM மாதிரியே RISC load/store architecture. இதுல சின்ன base instruction set இருக்கும்; தேவைப்பட்டா extensions சேர்க்கப்படலாம் என்பதைக் கவனிங்க.

RV32I, RV64I base integer ISA-ல instructions ஒப்பீட்டளவில் குறைவு. Processor-க்கு என்ன வசதி தேவைப்படுதோ அதன்படி multiplication/division (M), [atomics](https://en.wikipedia.org/wiki/Linearizability) (A), floating point (F, D), compressed instructions (C) போன்ற extensions implement பண்ணலாம். ISA எப்படி design பண்ணுறாங்குன்னு படிக்க இது நல்ல example: base-ல ஆரம்பிச்சு extensions-ஐ பின்னாடி பார்க்கலாம். RISC-V சின்ன microcontroller-ல இருந்து research CPU வரைக்கும் implement பண்ண முடியும்.

> ஆரம்பிக்க RISC-V board தேவையில்லை. [QEMU](https://en.wikipedia.org/wiki/QEMU) simulator மூலம் சாதாரண computer-ல RISC-V programs run பண்ணலாம்.

**Resources**

- **[RISCV Learn](https://github.com/riscv/learn)**
- **[Easy RISCV](https://easyriscv.dram.page/)**
