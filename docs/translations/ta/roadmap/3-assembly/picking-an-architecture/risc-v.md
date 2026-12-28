#### RISC-V

<img width="150" alt="riscv" src="https://github.com/user-attachments/assets/79a52ba6-45a9-4ef7-8de6-a8fc6652a815"/>

[RISC-V](https://en.wikipedia.org/wiki/RISC-V) open standard ISA. அதன்படி processor உருவாக்க ISA licensing fee கட்ட வேண்டியதில்லை. ARM போலவே RISC load/store architecture. இதில் சிறிய base instruction set இருக்கும்; தேவைப்பட்டால் extensions சேர்க்கப்படலாம் என்பதைக் கவனியுங்கள்.

RV32I, RV64I base integer ISA-இல் instructions ஒப்பீட்டளவில் குறைவு. Processor-க்கு என்ன வசதி தேவைப்படுகிறதோ அதன்படி multiplication/division (M), [atomics](https://en.wikipedia.org/wiki/Linearizability) (A), floating point (F, D), compressed instructions (C) போன்ற extensions implement செய்யலாம். ISA எப்படி design செய்கிறார்கள் என்று படிக்க இது நல்ல example: base-இல் தொடங்கி extensions-ஐ பின்னர் பார்க்கலாம். RISC-V சிறிய microcontroller-இல் இருந்து research CPU வரை implement செய்ய முடியும்.

> ஆரம்பிக்க RISC-V board தேவையில்லை. [QEMU](https://en.wikipedia.org/wiki/QEMU) simulator மூலம் சாதாரண computer-இல் RISC-V programs run செய்யலாம்.

**Resources**

- **[RISCV Learn](https://github.com/riscv/learn)**
- **[Easy RISCV](https://easyriscv.dram.page/)**
