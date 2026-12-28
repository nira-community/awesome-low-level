## 3. Assembly

CPU instructions-ஐ fetch செய்து execute செய்வது பற்றி Computer Fundamentals பகுதியில் பார்த்தோம். அந்த instructions ஒவ்வொன்றும் binary encoding கொண்டுள்ளது. அதை binary வடிவிலேயே எழுதுவது கடினம். [Assembly language](https://en.wikipedia.org/wiki/Assembly_language) மூலம் CPU புரிந்துகொள்ளும் operations-ஐ நாம் படிக்கக்கூடிய instruction names பயன்படுத்தி எழுதலாம். கிடைக்கும் instructions நீங்கள் பயன்படுத்தும் architecture-ஐப் பொறுத்தது.

ISA என்பது CPU புரிந்துகொள்ளும் instructions, programmer பயன்படுத்தக்கூடிய registers, memory அணுகுவதற்கான rules ஆகியவற்றை வரையறுக்கிறது. Assembly-இல் ஒரு instruction name (mnemonic) எழுதும்போது ISA-இல் உள்ள operation-ஐக் குறிப்பிடுகிறோம். Assembler அதை machine code-ஆக மாற்றுகிறது.

பெரும்பாலான assembly instructions நேரடியாக machine instructions-க்கு இணையானவை. ஆனால் assembler, labels, directives, macros போன்ற கூடுதல் வசதிகளையும் வழங்குகிறது. சில pseudo-instructions ஒன்றுக்கு மேற்பட்ட உண்மையான instructions-ஆக மாற்றப்படலாம்.

இப்போதைக்கு registers எதற்குப் பயன்படுகின்றன, அவற்றுக்கும் memory-க்கும் இடையில் data எவ்வாறு நகர்கிறது, program அடுத்து எந்த instruction-ஐச் செயல்படுத்த வேண்டும் என்று எப்படி முடிவெடுக்கிறது என்பதைக் கற்றுக்கொள்ளுங்கள். முழு application assembly-இல் எழுதத் தேவையில்லை. C கற்கும்போது உங்கள் code-இன் compiler output-இல் இந்த instructions-ஐக் காணலாம்.

ஒரு சிறிய C function-ஐ optimization enable செய்து compile செய்யும்போது [GCC](https://en.wikipedia.org/wiki/GNU_Compiler_Collection) உருவாக்கும் x86-64 assembly (Intel syntax) கீழே உள்ளது:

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

> **இதை எப்படி படிப்பது?** Assembly-இல் `a`, `b` என்ற பெயர்கள் இல்லை. அப்படியானால் function எந்த values-ஐக் கூட்டும்? x86-64 Linux-இல் [System V calling convention](https://en.wikipedia.org/wiki/X86_calling_conventions#System_V_AMD64_ABI) படி முதல் இரண்டு integer arguments `rdi`, `rsi` registers-இன் பொருத்தமான பகுதிகளில் கொடுக்கப்படுகின்றன. `int` result `eax`-இல் திருப்பப்படுகிறது. Function-ஐ அழைக்கும் code-உம் function-உம் ஒரே rules-ஐப் பின்பற்றுகின்றன.
>
> `lea` என்பது memory-ஐ அணுகாமல் ஒரு effective address-ஐக் கணக்கிடும் instruction. இங்கு இரண்டு arguments-ஐக் கூட்ட compiler அதைப் பயன்படுத்தியுள்ளது. `ret` மூலம் program function-ஐ அழைத்த இடத்திற்குத் திரும்புகிறது. இந்தச் சிறிய function-க்கு stack frame தேவையில்லை.

**Resources**

- **[Modern Microprocessors: A 90-Minute Guide](https://www.lighterra.com/papers/modernmicroprocessors/)**
