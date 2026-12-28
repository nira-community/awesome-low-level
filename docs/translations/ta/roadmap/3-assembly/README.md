## 3. Assembly

Computer fundamentals-ல CPU எப்படி instructions fetch, execute பண்ணுதுன்னு பார்த்தோம். ஆனா அந்த instruction-ஐ நாம எப்படி எழுதுவோம்? ஒவ்வொண்ணுக்கும் ஒரு binary encoding இருக்கு. அதை ஒவ்வொரு தடவையும் கையால எழுதறதுக்கு பதிலா [Assembly language](https://en.wikipedia.org/wiki/Assembly_language) மூலம் படிக்கக்கூடிய instruction names-ஆ எழுதலாம். எந்த instructions கிடைக்குதுன்னு architecture முடிவு பண்ணும்.

ISA CPU support பண்ணுற instructions, programmer பயன்படுத்தக்கூடிய registers, memory access rules-ஐ define பண்ணுது. Assembly-ல ஒரு mnemonic எழுதினா ISA-ல உள்ள operation-ஐ குறிக்கிறோம். Assembler தான் அதுக்கான machine code-ஐ generate பண்ணும்.

பல assembly instructions machine instructions-க்கு நேரடியா பொருந்தும். அதோட assembler labels, directives, macros, சில நேரம் பல real instructions-ஆ expand ஆகுற pseudo-instructions போன்ற வசதிகளையும் கொடுக்கும்.

இப்போதைக்கு registers எதுக்கு, register-க்கும் memory-க்கும் data எப்படி move ஆகுது, execution flow எப்படி மாறுதுன்னு கத்துக்கோங்க. முழு application assembly-ல எழுதத் தேவையில்லை. C-க்கு போனதும் உங்க சொந்த programs-ல compiler generate பண்ணுற assembly-ல இவற்றைப் பார்ப்பீங்க.

ஒரு சின்ன C function-க்கு [GCC](https://en.wikipedia.org/wiki/GNU_Compiler_Collection) optimization enable பண்ணும்போது generate ஆகுற x86-64 assembly (Intel syntax) இதோ:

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

> **எப்படி படிக்கிறது?** C-ல இருந்த `a`, `b` பெயர்கள் assembly-ல இல்லை. அப்ப எந்த values-ஐ add பண்ணணும்னு function-க்கு எப்படி தெரியும்? x86-64 Linux [System V calling convention](https://en.wikipedia.org/wiki/X86_calling_conventions#System_V_AMD64_ABI) படி முதல் ரெண்டு integer arguments `rdi`, `rsi`-வோட தகுந்த parts-ல வரும். `int` result `eax`-ல return ஆகும். Function, அதை call பண்ணுற code ரெண்டுமே இந்த rules follow பண்ணும்.
>
> `lea` memory access பண்ணாம effective address கணக்கிடும். இங்க compiler அதை ரெண்டு arguments சேர்க்க பயன்படுத்தியிருக்கு. `ret` caller-க்கு control திரும்ப கொடுக்கும்; இந்தச் சின்ன function-க்கு stack frame தேவைப்படல.

**Resources**

- **[Modern Microprocessors: A 90-Minute Guide](https://www.lighterra.com/papers/modernmicroprocessors/)**
