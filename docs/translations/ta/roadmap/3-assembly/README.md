## 3. Assembly

CPU instructions-ஐ fetch செய்து execute செய்வது பற்றி Computer Fundamentals பகுதியில் பார்த்தோம். அந்த instructions ஒவ்வொன்றுக்கும் ஒரு binary encoding இருக்கும் — அதை அப்படியே binary-இல் எழுதுவது மிகவும் கடினம். [Assembly language](https://en.wikipedia.org/wiki/Assembly_language) மூலம் CPU புரிந்துகொள்ளும் operations-ஐ நாம் படிக்கக்கூடிய instruction names வைத்து எழுதலாம். எந்தெந்த instructions கிடைக்கும் என்பது நீங்கள் பயன்படுத்தும் architecture-ஐப் பொறுத்தது.

ISA என்பது CPU புரிந்துகொள்ளும் instructions, programmer பயன்படுத்தக்கூடிய registers, memory அணுகுவதற்கான rules ஆகியவற்றை வரையறுக்கிறது. Assembly-இல் ஒரு instruction name (mnemonic) எழுதும்போது, ISA-இல் உள்ள ஒரு operation-ஐக் குறிப்பிடுகிறோம். Assembler அதை machine code-ஆக மாற்றிவிடும்.

பெரும்பாலான assembly instructions நேரடியாக machine instructions-க்கு இணையானவைதான். ஆனால் assembler கூடவே labels, directives, macros போன்ற வசதிகளையும் தரும். சில pseudo-instructions ஒன்றுக்கு மேற்பட்ட உண்மையான instructions-ஆகக்கூட மாற்றப்படலாம்.

இப்போதைக்கு இந்த அடிப்படைகளைக் கற்றுக்கொண்டாலே போதும்: registers எதற்குப் பயன்படுகின்றன, அவற்றுக்கும் memory-க்கும் இடையே data எப்படி நகர்கிறது, program அடுத்து எந்த instruction-ஐ இயக்க வேண்டும் என்று எப்படி முடிவெடுக்கிறது. முழு application-ஐயும் assembly-இல் எழுத வேண்டிய அவசியமில்லை. C கற்கும்போது உங்கள் code-இன் compiler output-லேயே இந்த instructions-ஐப் பார்க்கலாம்.

ஒரு சிறிய C function-ஐ optimization இயக்கி compile செய்யும்போது [GCC](https://en.wikipedia.org/wiki/GNU_Compiler_Collection) உருவாக்கும் x86-64 assembly (Intel syntax) கீழே உள்ளது:

```c
int add(int a, int b) {
    return a + b;
}
```

```asm
add:
    lea eax, [rdi + rsi]   ; eax = rdi + rsi (a + b)
    ret                    ; return to the caller
```

> **இதை எப்படி படிப்பது?** Assembly-இல் `a`, `b` என்ற பெயர்களே இருக்காது. அப்படியானால் function எந்த values-ஐக் கூட்டும்? x86-64 Linux-இல் [System V calling convention](https://en.wikipedia.org/wiki/X86_calling_conventions#System_V_AMD64_ABI) படி, முதல் இரண்டு integer arguments-உம் `rdi`, `rsi` registers-இன் பொருத்தமான பகுதிகளில் வரும்; `int` result `eax`-இல் திரும்பக் கிடைக்கும். Function-ஐ அழைக்கும் code-உம் function-உம் ஒரே rules-ஐப் பின்பற்றுவதால் இது சரியாக வேலை செய்யும்.
>
> `lea` என்பது memory-ஐ அணுகாமலேயே ஒரு effective address-ஐக் கணக்கிடும் instruction — இங்கு இரண்டு arguments-ஐக் கூட்ட compiler அதைப் பயன்படுத்தியுள்ளது. `ret` மூலம் program, function-ஐ அழைத்த இடத்திற்கே திரும்பிவிடும். இந்தச் சிறிய function-க்கு stack frame-கூட தேவையில்லை.

**Resources**

- **[Modern Microprocessors: A 90-Minute Guide](https://www.lighterra.com/papers/modernmicroprocessors/)**
