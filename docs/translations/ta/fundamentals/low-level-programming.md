## Low-Level Programming என்றால் என்ன?

<p align="center">
  <img width="4139" alt="Untitled-2026-08-25-2028" src="https://github.com/user-attachments/assets/8c9d045b-edb1-46d5-91dd-558e0dd53737" />
</p>

நீங்க எழுதுற program-ல functions, loops, variables எல்லாம் இருக்கும். ஆனா அந்த வடிவத்துல CPU-க்கு எதுவும் புரியாது; அது execute பண்ணக்கூடிய instructions-ஆ தான் program போகும். மேல இருக்கிற diagram-ல hardware-ல இருந்து நாம பயன்படுத்துற programming languages வரைக்கும் இந்த layers எப்படி அமைஞ்சிருக்குன்னு பார்க்கலாம்.

Diagram-ஐ கீழே இருந்து பாருங்க. அடியில CPU-வோட physical circuits, components இருக்கு. CPU எந்த instructions-ஐ புரிஞ்சுக்கும்னு அதோட instruction set architecture (ISA) வரையறுக்கும். அந்த instructions-வோட binary encoding தான் [Machine code](https://en.wikipedia.org/wiki/Machine_code). Binary numbers-ஐ நாமே எழுதாம படிக்கக்கூடிய instruction names மூலமா எழுத Assembly உதவுது.

எல்லா வேலையையும் தனித்தனி assembly instructions-ஆ எழுதணும்னா நிறைய நேரம் போகும். Higher-level languages நாம தீர்க்குற problem-ஐ மையமா வச்சு code எழுத வசதி கொடுக்குது. [Compilers](https://en.wikipedia.org/wiki/Compiler) source-ஐ machine code அல்லது வேறொரு intermediate representation-க்கு மாற்றும்; [interpreters](<https://en.wikipedia.org/wiki/Interpreter_(computing)>) runtime வழியா program-ஐ execute பண்ணும். இந்த மாதிரி abstraction அதிகமாகும்போது machine instructions பின்னாடி நடக்குற வேலையை நாம ஒவ்வொண்ணா கவனிக்க வேண்டியதில்லை.

ஆனா சில programs-க்கு அந்த details தான் முக்கியம். Data [memory](https://en.wikipedia.org/wiki/Computer_memory)-ல எப்படி store ஆகுது, [CPU](https://en.wikipedia.org/wiki/Central_processing_unit) அதை எப்படி கையாளுது, hardware resources-ஐ எப்படி பயன்படுத்துறோம் என்பதெல்லாம் [low-level programming](https://en.wikipedia.org/wiki/Low-level_programming_language)-ல நம்ம கவனத்துக்கு வரும். அதுக்காக எல்லா abstraction-ஐயும் ஒதுக்க வேண்டியதில்லை. தேவைப்படும்போது அந்த விஷயங்களை நாம முடிவு பண்ண முடியணும்.

Assembly, C ரெண்டும் அந்த control கிடைக்கிற languages. C++, Rust, Zig, Odin மாதிரி modern languages-உம் low-level, systems programming-ல பயன்படுது. Abstraction, safety, control மூணுக்கும் ஒவ்வொரு language வேற விதமா இடம் கொடுக்குது.

> Programming-க்கு புதுசா இருந்தா கீழே இருக்கிற code முழுசா புரியணும்னு அவசியமில்லை. ரெண்டு programs-உம் ஒரே வேலையைத் தான் பண்ணுது; அதை எழுதுற விதத்துல என்ன வித்தியாசம் என்பதை இப்ப பாருங்க. Basics கத்துக்கிட்ட பிறகு இதுக்கு திரும்பி வரலாம்.

Numbers எல்லாத்தையும் சேர்த்து total எடுக்கணும்னு வச்சுக்கோங்க. Python மாதிரியான [high-level language](https://en.wikipedia.org/wiki/High-level_programming_language)-ல `sum()` function-க்கு அந்த வேலையைக் கொடுத்தா போதும்:

```python
total = sum(numbers)
```

C-ல அப்படியே ஒரு function பயன்படுத்தணும்னு இல்லை. எத்தனை elements, எப்படி அவற்றை ஒவ்வொண்ணா access பண்ணணும், total எப்படி accumulate ஆகணும் என்பதையும் input data-வோட representation, layout-ஐயும் நாமே குறிப்பிடலாம்:

```c
int total = 0;
for (size_t i = 0; i < count; i++) {
    total += numbers[i];
}
```

ஒவ்வொரு addition-உம் `int`-ல represent பண்ண முடிஞ்சா ரெண்டு examples-உம் ஒரே answer கொடுக்கும். ஆனா C example-ல total எந்த type-ல இருக்கணும், array-வை எப்படி படிக்கணும், ஒவ்வொரு element-ஐ என்ன பண்ணணும்னு code-லேயே தெரியுது. Python-ல அந்த வேலையின் பெரும் பகுதியை `sum()` பார்த்துக்குது. Total மட்டும் வேணும்னா அது வசதி. ஆனா calculation எவ்வளவு memory எடுத்துக்குது, ஏன் அவ்வளவு நேரம் ஆகுதுன்னு investigate பண்ணுறீங்கன்னா அந்த details-ல சிலவற்றை நேரடியா கையாள விரும்பலாம்.

> OS, embedded systems, firmware, device drivers, compilers, game engines, graphics, networking, audio மாதிரியான fields-ல performance, efficiency, hardware-ஐ control பண்ணுறது முக்கியமா இருக்கும். Memory, hardware, system எப்படி வேலை செய்யுதுன்னு அதிக control தேவைப்படுற software-ல low-level programming பயன்படுது.
