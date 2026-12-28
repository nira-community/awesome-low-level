## Low-Level Programming என்றால் என்ன?

<p align="center">
  <img width="4139" alt="Untitled-2026-08-25-2028" src="https://github.com/user-attachments/assets/8c9d045b-edb1-46d5-91dd-558e0dd53737" />
</p>

நீங்க ஒரு program எழுதும்போது, அதுல இருக்கிற functions, loops, variables எல்லாம் CPU-க்கு அப்படியே புரியாது. CPU execute பண்ணக்கூடிய instructions தான் அதுக்குக் கிடைக்கும். மேல இருக்கிற diagram, actual hardware-ல இருந்து நாம program எழுதுற languages வரைக்கும் எப்படி வர்றோம் என்பதைக் காட்டுது.

கீழ இருக்கிற layer-ல CPU-வோட physical components, circuits எல்லாம் இருக்கு. [Machine code](https://en.wikipedia.org/wiki/Machine_code) என்பது CPU-வோட instruction set architecture (ISA) வரையறுக்கிற instructions-ஐ binary-ல represent பண்ணுற விதம். ஒவ்வொரு instruction-க்கும் binary encoding-ஐ நாமே எழுத வேண்டிய அவசியம் இல்லாமல், assembly language மூலமா படிக்கக்கூடிய வடிவத்துல எழுதலாம்.

ஒவ்வொரு operation-ஐயும் தனித்தனி instructions-ஆ எழுதுறது practical இல்லை. Higher-level languages-ல நாம solve பண்ண முயற்சி பண்ற problem-க்கு நெருக்கமான விதத்துல operations-ஐ எழுதலாம். [Compilers](https://en.wikipedia.org/wiki/Compiler) source code-ஐ machine code அல்லது வேறொரு representation-க்கு translate பண்ணும்; [interpreters](<https://en.wikipedia.org/wiki/Interpreter_(computing)>) runtime மூலம் programs-ஐ execute பண்ணும். Machine instructions-ல இருந்து எவ்வளவு அதிகமா abstraction கிடைக்குதோ, அவ்வளவு குறைவா அந்த details-ஐப் பற்றி நாம கவலைப்பட வேண்டியிருக்கும்.

ஆனா [low-level programming](https://en.wikipedia.org/wiki/Low-level_programming_language)-ல இந்த details தான் நமக்கு முக்கியம். Data எப்படி [memory](https://en.wikipedia.org/wiki/Computer_memory)-ல store ஆகுது, [CPU](https://en.wikipedia.org/wiki/Central_processing_unit) அதை எப்படி manipulate பண்ணுது, இல்ல hardware resources-ஐ எப்படி நல்லா பயன்படுத்தலாம் என்றெல்லாம் நீங்க கவனிக்க வேண்டியிருக்கும். அதுக்காக எல்லா abstractions-ஐயும் தவிர்க்கணும்னு இல்லை; தேவைப்படும்போது அந்த details மேல control இருக்கணும், அவ்வளவுதான்.

இந்த மாதிரியான control கொடுக்கிற languages-க்கு assembly மற்றும் C நல்ல examples. C++, Rust, Zig, Odin மாதிரியான modern languages-உம் low-level programming மற்றும் systems programming-ல பயன்படுத்தப்படுது. ஒவ்வொண்ணிலும் abstraction, safety, control வெவ்வேறு அளவுல கிடைக்கும்.

> நீங்க programming-க்கு புதுசுனா, கீழ இருக்கிற examples-ல ஒவ்வொரு line of code-உம் புரியணும்னு கவலைப்பட வேண்டாம். இப்போதைக்கு ரெண்டு programs-உம் ஒரே வேலையைச் செய்தாலும், உங்களுக்கு வெவ்வேறு அளவுல control கிடைக்குதுன்னு மட்டும் கவனிங்க. Basics கத்துக்கிட்ட பிறகு இதை மறுபடியும் பார்க்கலாம்.

ஒரு sequence of numbers-ஐ add பண்ணுற ரெண்டு விதத்தைப் பார்க்கலாம். Python மாதிரியான [high-level language](https://en.wikipedia.org/wiki/High-level_programming_language)-ல built-in `sum()` function தான் iteration மற்றும் accumulation-ஐ handle பண்ணும்:

```python
total = sum(numbers)
```

C-ல input data எப்படி represent ஆகுது, memory-ல எப்படி layout ஆகுது என்பதைக் control பண்ணிக்கிட்டே, iteration மற்றும் accumulation-ஐ நாமே எழுதலாம்:

```c
int total = 0;
for (size_t i = 0; i < count; i++) {
    total += numbers[i];
}
```

ஒவ்வொரு addition-ஐயும் `int`-ல represent பண்ண முடியும்னு எடுத்துக்கிட்டா, ரெண்டு examples-உம் ஒரே sum-ஐ கொடுக்கும். வித்தியாசம் என்னனா, operation-ல எவ்வளவு details-ஐ நாமே code-ல எழுதுறோம் என்பதுதான். Python-ல `sum()` அதை handle பண்ணும். C-ல sum-ஐ store பண்ணுற type, array elements-ஐ எப்படி access பண்ணுறோம், ஒவ்வொண்ணிலும் என்ன operation பண்ணணும் என்பதையெல்லாம் நாமே குறிப்பிடுறோம்.

> Performance, efficiency, hardware control முக்கியமான இடங்கள்ல Low-level programming பயன்படும். Operating systems, embedded systems, firmware, device drivers, compilers, game engines, graphics, networking, audio மாதிரியான fields-ல memory, hardware, system resources மேல அதிக control தேவைப்படும்.
