#### ARM

<img width="150"  alt="ARM_powered_Badge" src="https://github.com/user-attachments/assets/63627fce-eca9-45fa-83d4-d977d9e240dd" />

தொலைபேசிகள், டேப்லெட்டுகள், Apple Silicon Macகுகள், Raspberry Pi மற்றும் பெரும்பாலான microcontrollerகளில் [ARM](https://en.wikipedia.org/wiki/ARM_architecture_family) processors-ஐக் காணலாம்.

ARM ஆனது [RISC](https://en.wikipedia.org/wiki/Reduced_instruction_set_computer) [load/store architecture](https://en.wikipedia.org/wiki/Load%E2%80%93store_architecture) ஐப் பயன்படுத்துகிறது. நடைமுறையில் இதன் பொருள் என்னவென்றால், memory-இல் சேமிக்கப்பட்ட ஒரு மதிப்பை register-இல் உள்ள ஒரு மதிப்புடன் சேர்க்க விரும்பினால், நீங்க பொதுவா முதலில் memory மதிப்பை மற்றொரு register-இல் ஏற்ற வேணும். கணித instructions-கள் registers மற்றும் உடனடி மதிப்புகளில் செயல்படுகின்றன, அதே நேரத்தில் தனித்தனி load மற்றும் store instructions-கள் memory-களைக் கையாள்கின்றன. [AArch64](https://en.wikipedia.org/wiki/AArch64)-களில், instructions-கள் 32 bits அகலமுடையவை மற்றும் 31 பொது நோக்கத்திற்கான registers-கள் உள்ளன. கீழே உள்ள example, லோட் மற்றும் கூட்டு செயல்பாடுகளை இரண்டு தனித்தனி instructions-களாகக் காட்டுகிறது.

```asm
// AArch64: add the value at memory address x0 to register w1
ldr w2, [x0]        // load: read memory into register w2
add w1, w1, w2      // arithmetic only works on registers
```

> ARM-இல் சில வெவ்வேறு பதிப்புகள் உள்ளன. நீங்க 64-bit ARM (AArch64)-ஐ தொலைபேசிகள், மேக்குகள் மற்றும் சேவையகங்களில் காணலாம், மேலும் 32-bit ARM, குறிப்பா Thumb instruction set உடன் கூடிய Cortex-M, microcontrollerகளில் பொதுவாப் பயன்படுத்தப்படுது. தொடங்குவதற்கு முன், ஒரு வளம் எந்தப் பதிப்பைக் கற்பிக்கிறது என்பதை நீங்க அறிந்திருப்பதை உறுதிப்படுத்திக் கொள்ளுங்கள்.

**Resources / படிக்க வேண்டியவை**

- **[ARM Assembly Basics (Azeria Labs)](https://azeria-labs.com/writing-arm-assembly-part-1/)**
- **[Arm Architecture Reference Manual](https://developer.arm.com/documentation/ddi0487/latest)**
