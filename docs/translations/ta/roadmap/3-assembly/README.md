## 3. Assembly

computer அடிப்படைகள் section-ல, CPU எப்படி instructions-ஐப் பெற்று செயல்படுத்துகிறது என்பதை நாம கருதினோம், ஆனால் இந்த instructions-களில் ஒன்று உண்மையில் எப்படி இருக்கும்? ஒவ்வொரு instruction-க்கும் ஒரு குறிப்பிட்ட binary குறியாக்கம் உள்ளது. இந்த instructions-களுடன் programming பண்ணும்போது, அந்தக் குறியாக்கங்களுடன் நாமே வேலை பண்ணுறது மிகவும் சிரமமாக இருக்கும். [Assembly language](https://en.wikipedia.org/wiki/Assembly_language), instructions-ஐ ஒரு படிக்கக்கூடிய வடிவத்தில் வெளிப்படுத்த அனுமதிக்கிறது, மேலும் நாம பயன்படுத்தும் architecture-ஐப் பொறுத்து instructions நமக்குக் கிடைக்கிறது.

Instruction set architecture (ISA) தான் CPU support பண்ணுற instructions, programmer-க்கு கிடைக்கிற registers, memory-ஐ access பண்ணுற rules போன்றவற்றை define பண்ணுது. Assembly-ல ஒரு instruction-ஐ அதோட name (அல்லது mnemonic) மூலம் குறிப்பிடும்போது, அந்த ISA-வுல இருக்கிற ஒரு operation-ஐ எழுதுறீங்க. அதற்கான machine code-ஐ generate பண்ணுறது assembler-வோட வேலை.

பெரும்பாலான assembly instructions ஆகியவை நேரடியாக machine instructions உடன் தொடர்புபடுத்தப்பட்டாலும், ஒரு assembler லேபிள்கள், வழிமுறைகள், மேக்ரோக்கள் போன்ற கூடுதல் அம்சங்களையும், சில சமயங்களில் உண்மையான instructions ஆக விரிவடையும் போலி-instructions-களையும் வழங்குகிறது.

தற்போதைக்கு, registers எதுக்குப் பயன்படுத்தப்படுகின்றன, data என்பது registers மற்றும் memory இடையில் எப்படி நகர்த்தப்படுகிறது, மற்றும் செயல்படுத்தும் ஓட்டம் எப்படி மாற்றப்படுகிறது என்பதைப் பற்றி அறிந்துகொள்ள சிறிது நேரம் செலவிடுங்கள். இந்தக் கட்டத்தில் assembly-ல் முழுமையான பயன்பாடுகளை எழுத வேண்டிய அவசியமில்லை. நீங்க C-ஐ அடையும்போது, உங்கள் சொந்த programs-லிருந்து உருவாக்கப்பட்ட assembly-ல் இந்த instructions-களில் சிலவற்றைக் காண முடியும்.

[GCC](https://en.wikipedia.org/wiki/GNU_Compiler_Collection), உகப்பாக்கம் இயக்கப்பட்ட நிலையில், அதுக்காக உருவாக்கும் ஒரு சிறிய C function மற்றும் x86-64 assembly (Intel syntax) இதோ:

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

> **இதைப் படிக்கும்போது:** உருவாக்கப்பட்ட assembly-ல் `a` மற்றும் `b` பெயர்கள் எங்கும் காணப்படவில்லை. அப்படியானால், எந்த மதிப்புகளைச் சேர்க்க வேண்டும் என்பதை function எப்படித் தெரிந்துகொள்கிறது? x86-64 Linux-இல், [System V calling convention](https://en.wikipedia.org/wiki/X86_calling_conventions#System_V_AMD64_ABI) ஆனது முதல் இரண்டு integer arguments `rdi` மற்றும் `rsi`-இன் பொருத்தமான பகுதிகளில் அனுப்பப்படுவதையும், மேலும் `eax`-இல் ஒரு `int` முடிவு திருப்பியனுப்பப்படுவதையும் குறிப்பிடுகிறது. code அழைக்கும் function மற்றும் function இரண்டும் இந்த விதிகளைப் பின்பற்றுகின்றன.
>
> `lea`, memory-ஐ அணுகாமல் ஒரு பயனுள்ள முகவரியைக் கணக்கிடுகிறது; இங்கு compiler அதைப் பயன்படுத்தி இரண்டு arguments-ஐக் கூட்டுகிறது. `ret` instruction கட்டுப்பாட்டை அழைப்பாளருக்குத் திருப்பியனுப்புகிறது, மேலும் இந்த சிறிய function-க்கு stack சட்டகம் தேவையில்லை.

**Resources / படிக்க வேண்டியவை**

- **[Modern Microprocessors: A 90-Minute Guide](https://www.lighterra.com/papers/modernmicroprocessors/)**
