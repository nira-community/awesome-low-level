#### RISC-V

<img width="150" alt="riscv" src="https://github.com/user-attachments/assets/79a52ba6-45a9-4ef7-8de6-a8fc6652a815"/>

[RISC-V](https://en.wikipedia.org/wiki/RISC-V) என்பது ஒரு திறந்த தரமான ISA ஆகும். வேறு வார்த்தைகளில் கூறுவதானால், instruction set-ஐ செயல்படுத்தும் processor-ஐ உருவாக்க விரும்பும் ஒருவர் ISA-க்கான உரிமக் கட்டணம் செலுத்த வேண்டாம். ARM-ஐப் போலவே இது ஒரு RISC லோட்/ஸ்டோர் architecture ஆகும், ஆனால் ஒரு சிறிய அடிப்படை instruction set மற்றும் விருப்பத் தேர்வு நீட்டிப்புகளைச் சுற்றி இது எப்படி கட்டமைக்கப்பட்டுள்ளது என்பது கவனிக்கத்தக்க ஒரு அம்சமாகும்.

அடிப்படை integer ISA (RV32I அல்லது RV64I) ஒப்பீட்டளவில் சில instructions-களைக் கொண்டுள்ளது. processor-க்கு நீங்க விரும்பும் திறன்களைப் பொறுத்து, பிற instructions தொகுப்புகள் நீட்டிப்புகளாகச் செயல்படுத்தப்படலாம். exampleகளில் பெருக்கல் மற்றும் வகுத்தல் (M), [atomics](https://en.wikipedia.org/wiki/Linearizability) (A), floating point (F மற்றும் D) மற்றும் சுருக்கப்பட்ட instructions (C) ஆகியவை அடங்கும். ஒரு ISA எப்படி வடிவமைக்கப்பட்டுள்ளது என்பது பற்றிய சில யோசனைகளை நீங்க பெற விரும்பினால், இது படிப்பதற்கு ஒரு சுவாரஸ்யமான architecture ஆகும், ஏனெனில் நீங்க முதலில் அடிப்படைப் பகுதியைப் பற்றி அறிந்து கொண்டு பின்னர் அதன் நீட்டிப்புகளைப் பார்க்கலாம். RISC-V-ஐ ஒரு சிறிய மைக்ரோகண்ட்ரோலரில் இருந்து ஒரு ஆராய்ச்சி CPU வரை எதிலும் செயல்படுத்தலாம்.

> தொடங்குவதற்கு உங்களுக்கு RISC-V போர்டு தேவையில்லை. [QEMU](https://en.wikipedia.org/wiki/QEMU) என்பது உங்கள் சாதாரண computerயில் RISC-V programs-ஐ இயக்க உதவும் ஒரு சிமுலேட்டர் ஆகும்.

**Resources / படிக்க வேண்டியவை**

- **[RISCV Learn](https://github.com/riscv/learn)**
- **[Easy RISCV](https://easyriscv.dram.page/)**
