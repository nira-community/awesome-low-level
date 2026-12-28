## Low-Level Programming என்றால் என்ன?

<p align="center">
  <img width="4139" alt="Untitled-2026-08-25-2028" src="https://github.com/user-attachments/assets/8c9d045b-edb1-46d5-91dd-558e0dd53737" />
</p>

நீங்கள் எழுதும் program-இல் functions, loops, variables போன்றவை இருக்கும். ஆனால் CPU அவற்றை அந்த வடிவத்தில் புரிந்துகொள்வதில்லை. அதற்குப் புரியக்கூடிய instructions மட்டுமே CPU-க்குக் கிடைக்கின்றன. Hardware-இல் இருந்து நாம் பயன்படுத்தும் programming languages வரை உள்ள பல்வேறு layers-ஐ மேலே உள்ள diagram காட்டுகிறது.

Diagram-இன் அடிப்பகுதியில் CPU-ஐ உருவாக்கும் physical components மற்றும் circuits உள்ளன. CPU எந்த instructions-ஐப் பயன்படுத்த முடியும் என்பதை அதன் instruction set architecture (ISA) வரையறுக்கிறது. அந்த instructions-இன் binary encoding தான் [Machine code](https://en.wikipedia.org/wiki/Machine_code). ஒவ்வொரு instruction-இன் binary encoding-ஐயும் கையால் எழுதுவதற்குப் பதிலாக, படித்துப் புரிந்துகொள்ளக்கூடிய வடிவத்தில் எழுத Assembly language உதவுகிறது.

ஒவ்வொரு operation-ஐயும் தனித்தனி machine instructions-ஆக எழுதுவது நடைமுறையில் சிரமமானது. Higher-level languages மூலம் நாம் தீர்க்க வேண்டிய சிக்கலுக்கு ஏற்ற வகையில் program எழுத முடியும். [Compilers](https://en.wikipedia.org/wiki/Compiler) source code-ஐ machine code அல்லது வேறொரு representation-க்கு மாற்றுகின்றன. [Interpreters](<https://en.wikipedia.org/wiki/Interpreter_(computing)>) runtime மூலமாக program-ஐ execute செய்கின்றன. Abstraction அதிகமாகும்போது machine instructions தொடர்பான பல விவரங்களை நாமே கையாள வேண்டியதில்லை.

ஆனால் [low-level programming](https://en.wikipedia.org/wiki/Low-level_programming_language)-இல் இந்த விவரங்கள் முக்கியமானவை. Data [memory](https://en.wikipedia.org/wiki/Computer_memory)-இல் எப்படி store செய்யப்படுகிறது, [CPU](https://en.wikipedia.org/wiki/Central_processing_unit) அதை எப்படிக் கையாளுகிறது, hardware resources-ஐ எப்படித் திறமையாகப் பயன்படுத்தலாம் என்பதில் நாம் கவனம் செலுத்துகிறோம். இதற்காக எல்லா abstractions-ஐயும் தவிர்க்க வேண்டியதில்லை. தேவையானபோது அந்த விவரங்களை நாமே கட்டுப்படுத்த முடிந்தால் போதும்.

Assembly மற்றும் C ஆகியவை இத்தகைய control-ஐ வழங்கும் languages. C++, Rust, Zig, Odin போன்ற modern languages-உம் low-level programming மற்றும் systems programming-இல் பயன்படுத்தப்படுகின்றன. Abstraction, safety, control ஆகியவற்றுக்கு ஒவ்வொரு language-உம் வெவ்வேறு அளவில் முக்கியத்துவம் கொடுக்கிறது.

> Programming-க்கு நீங்கள் புதியவராக இருந்தால் கீழே உள்ள code முழுவதையும் உடனடியாகப் புரிந்துகொள்ள வேண்டியதில்லை. இரண்டு programs-உம் ஒரே வேலையைச் செய்கின்றன. ஆனால் அவற்றில் நமக்குக் கிடைக்கும் control வேறுபடுவதைக் கவனியுங்கள். அடிப்படைகளைக் கற்றுக்கொண்ட பிறகு இந்த உதாரணங்களுக்கு மீண்டும் வரலாம்.

ஒரு பட்டியலில் உள்ள எண்களின் மொத்தத்தைக் கணக்கிட வேண்டும் என வைத்துக்கொள்வோம். Python போன்ற [high-level language](https://en.wikipedia.org/wiki/High-level_programming_language)-இல் built-in `sum()` function இந்த வேலையைச் செய்துவிடுகிறது:

```python
total = sum(numbers)
```

C-இல் iteration மற்றும் accumulation ஆகியவற்றை நாமே code-இல் எழுதலாம். அதே நேரத்தில் input data எவ்வாறு represent செய்யப்படுகிறது, memory-இல் அதன் layout எப்படி இருக்க வேண்டும் என்பதையும் கட்டுப்படுத்த முடியும்:

```c
int total = 0;
for (size_t i = 0; i < count; i++) {
    total += numbers[i];
}
```

ஒவ்வொரு addition-ஐயும் `int` type-இல் represent செய்ய முடிந்தால் இரண்டு உதாரணங்களும் ஒரே மொத்தத்தைக் கொடுக்கும். ஆனால் C உதாரணத்தில் total எந்த type-இல் இருக்க வேண்டும், array elements-ஐ எப்படி access செய்ய வேண்டும், ஒவ்வொரு element-இலும் எந்த operation செய்ய வேண்டும் என்பதையெல்லாம் நாமே குறிப்பிட்டுள்ளோம். Python-இல் அந்த வேலையின் பெரும் பகுதியை `sum()` function கையாளுகிறது. மொத்தம் மட்டும் தேவைப்பட்டால் இது வசதியானது. ஆனால் calculation எவ்வளவு memory பயன்படுத்துகிறது அல்லது ஏன் குறிப்பிட்ட அளவு நேரம் எடுத்துக்கொள்கிறது என்பதை ஆராயும்போது அந்த விவரங்களில் சிலவற்றை நாமே கையாள வேண்டியிருக்கலாம்.

> Operating systems, embedded systems, firmware, device drivers, compilers, game engines, graphics, networking மற்றும் audio போன்ற துறைகளில் performance, efficiency மற்றும் hardware control முக்கியமானவை. Memory, hardware, system ஆகியவற்றின் செயல்பாட்டில் அதிக control தேவைப்படும் software-இல் low-level programming பயன்படுகிறது.
