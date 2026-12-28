## 3. Assembly

Computer fundamentals-இல் CPU எப்படி instructions fetch, execute செய்கிறது என்று பார்த்தோம். ஆனால் அந்த instruction-ஐ நாம் எப்படி எழுதுவோம்? ஒவ்வொன்றிற்கும் ஒரு binary encoding இருக்கிறது. அதை ஒவ்வொரு முறையும் கையால் எழுதுவதற்கு பதிலாக [Assembly language](https://en.wikipedia.org/wiki/Assembly_language) மூலம் படிக்கக்கூடிய instruction names-ஆக எழுதலாம். எந்த instructions கிடைக்கிறது என்று architecture முடிவு செய்யும்.

ISA CPU support செய்யும் instructions, programmer பயன்படுத்தக்கூடிய registers, memory access rules-ஐ define செய்கிறது. Assembly-இல் ஒரு mnemonic எழுதினால் ISA-இல் உள்ள operation-ஐ குறிக்கிறோம். Assembler தான் அதற்கான machine code-ஐ generate செய்யும்.

பல assembly instructions machine instructions-க்கு நேரடியாக பொருந்தும். அதன் assembler labels, directives, macros, சில நேரம் பல real instructions-ஆக expand ஆகும் pseudo-instructions போன்ற வசதிகளையும் கொடுக்கும்.

இப்போதைக்கு registers எதற்கு, register-க்கும் memory-க்கும் data எப்படி move ஆகிறது, execution flow எப்படி மாறுகிறது என்று கற்றுக்கொள்ளுங்கள். முழு application assembly-இல் எழுதத் தேவையில்லை. C-க்கு சென்றதும் உங்கள் சொந்த programs-இல் compiler generate செய்யும் assembly-இல் இவற்றைப் பார்ப்பீர்கள்.

ஒரு சிறிய C function-க்கு [GCC](https://en.wikipedia.org/wiki/GNU_Compiler_Collection) optimization enable செய்யும்போது generate ஆகும் x86-64 assembly (Intel syntax) இதோ:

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

> **எப்படி படிப்பது?** C-இல் இருந்த `a`, `b` பெயர்கள் assembly-இல் இல்லை. அப்போது எந்த values-ஐ add செய்ய வேண்டும் என்று function-க்கு எப்படி தெரியும்? x86-64 Linux [System V calling convention](https://en.wikipedia.org/wiki/X86_calling_conventions#System_V_AMD64_ABI) படி முதல் இரண்டு integer arguments `rdi`, `rsi`-இன் தகுந்த பகுதிகளில் வரும். `int` result `eax`-இல் return ஆகும். Function, அதை call செய்யும் code இரண்டுமே இந்த rules பின்பற்றும்.
>
> `lea` memory access செய்யாமல் effective address கணக்கிடும். இங்கு compiler அதை இரண்டு arguments சேர்க்க பயன்படுத்தியுள்ளது. `ret` caller-க்கு control மீண்டும் கொடுக்கும்; இந்தச் சிறிய function-க்கு stack frame தேவைப்படவில்லை.

**Resources**

- **[Modern Microprocessors: A 90-Minute Guide](https://www.lighterra.com/papers/modernmicroprocessors/)**
