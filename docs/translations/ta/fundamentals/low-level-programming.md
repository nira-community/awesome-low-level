## Low-Level Programming என்றால் என்ன?

<p align="center">
  <img width="4139" alt="Untitled-2026-08-25-2028" src="https://github.com/user-attachments/assets/8c9d045b-edb1-46d5-91dd-558e0dd53737" />
</p>

நாம் எழுதும் program-இல் variables, loops, functions உள்ளன. ஆனால் CPU இவற்றை நாம் எழுதிய வடிவத்தில் புரிந்துகொள்வதில்லை. CPU-க்கு அனுப்பப்படுவது அது செயல்படுத்தக்கூடிய instructions. மேலே உள்ள diagram, hardware முதல் நாம் code எழுதும் மொழிகள் வரை உள்ள அடுக்குகளைக் காட்டுகிறது.

Diagram-இன் அடியில் CPU-ஐ உருவாக்கும் circuits மற்றும் physical components உள்ளன. CPU எந்த instructions-ஐச் செயல்படுத்த முடியும் என்பதை அதன் instruction set architecture (ISA) வரையறுக்கிறது. அந்த instructions-ஐ binary வடிவத்தில் குறிப்பிடுவது [Machine code](https://en.wikipedia.org/wiki/Machine_code). இந்த binary encoding-ஐ ஒவ்வொரு முறையும் கையால் எழுதுவதற்குப் பதிலாக Assembly மூலம் புரிந்துகொள்ளக்கூடிய பெயர்களைப் பயன்படுத்தி எழுதலாம்.

ஒவ்வொரு சிறிய operation-க்கும் தனித்தனி instruction எழுதுவது நடைமுறையில் சிரமமானது. Higher-level languages நாம் செய்ய விரும்பும் வேலையை எளிய முறையில் code-ஆக எழுத உதவுகின்றன. [Compilers](https://en.wikipedia.org/wiki/Compiler) source code-ஐ machine code அல்லது மற்றொரு representation-க்கு மாற்றுகின்றன; [interpreters](<https://en.wikipedia.org/wiki/Interpreter_(computing)>) runtime மூலம் program-ஐ இயக்குகின்றன. இதன் மூலம் machine level-இல் நடைபெறும் பல வேலைகளை நாமே குறிப்பிட வேண்டியதில்லை. இதைத்தான் abstraction என்கிறோம்.

ஆனால் [low-level programming](https://en.wikipedia.org/wiki/Low-level_programming_language)-இல் மறைக்கப்பட்ட அந்த விவரங்களே சில நேரங்களில் நமக்கு முக்கியமாகின்றன. Data [memory](https://en.wikipedia.org/wiki/Computer_memory)-இல் எவ்வாறு அமைந்துள்ளது, [CPU](https://en.wikipedia.org/wiki/Central_processing_unit) அதை எவ்வாறு கையாளுகிறது, கிடைக்கும் hardware resources-ஐ எப்படிப் பயன்படுத்தலாம் என்பதை நாமே கவனிக்க வேண்டியிருக்கும். இதற்காக எல்லா abstraction-ஐயும் தவிர்க்க வேண்டியதில்லை. தேவையான இடத்தில் அந்த விவரங்கள் மீது control இருந்தால் போதும்.

Assembly மற்றும் C இத்தகைய control-ஐ வழங்குகின்றன. C++, Rust, Zig, Odin போன்ற மொழிகளும் low-level மற்றும் systems programming-க்குப் பயன்படுகின்றன. அவை வழங்கும் abstraction, safety, control ஆகியவற்றின் அளவு மட்டும் வேறுபடும்.

> Programming-க்கு புதியவராக இருந்தால் கீழே உள்ள code முழுவதையும் இப்போதே புரிந்துகொள்ள வேண்டியதில்லை. ஒரே வேலையைச் செய்வதற்கு இரண்டு மொழிகள் எவ்வளவு விவரங்களை நம்மிடம் எதிர்பார்க்கின்றன என்பதைக் கவனியுங்கள். அடிப்படைகளைக் கற்ற பிறகு இந்த உதாரணத்திற்குத் திரும்பலாம்.

ஒரு பட்டியலில் உள்ள எண்களைக் கூட்டி மொத்தத்தைக் கண்டறிய வேண்டும். Python போன்ற [high-level language](https://en.wikipedia.org/wiki/High-level_programming_language)-இல் `sum()` function-க்கு அந்தப் பட்டியலைக் கொடுத்தாலே போதும். ஒவ்வொரு எண்ணையும் எடுத்து கூட்டும் வேலையை அந்த function கவனித்துக்கொள்கிறது:

```python
total = sum(numbers)
```

C-இல் அதே வேலையை நாமே விவரிக்கலாம். எண்கள் எவ்வாறு சேமிக்கப்படுகின்றன என்பதோடு, ஒவ்வொரு எண்ணையும் படித்து மொத்தத்துடன் சேர்க்கும் முறையையும் code-இல் எழுதலாம்:

```c
int total = 0;
for (size_t i = 0; i < count; i++) {
    total += numbers[i];
}
```

ஒவ்வொரு கூட்டலின் மதிப்பையும் `int` type-இல் குறிப்பிட முடிந்தால் இரண்டு programs-உம் ஒரே மொத்தத்தைக் கொடுக்கும். ஆனால் C உதாரணத்தில் மொத்தத்திற்கான type, array elements-ஐ அணுகும் முறை, ஒவ்வொரு element-இலும் செய்யும் operation ஆகியவற்றை நாமே தேர்வு செய்துள்ளோம். Python-இல் இந்த வேலைகளைப் பெரும்பாலும் `sum()` function கையாளுகிறது. மொத்தத்தை மட்டும் தெரிந்துகொள்ள இது எளிதான வழி. ஆனால் calculation எவ்வளவு memory பயன்படுத்துகிறது, ஏன் அதிக நேரம் எடுத்துக்கொள்கிறது என்பதைக் கண்டறிய வேண்டுமென்றால் அதன் அடிப்படை வேலைகளில் சிலவற்றை நேரடியாகக் கையாள வேண்டியிருக்கும்.

> Operating systems, embedded systems, firmware, device drivers, compilers, game engines, graphics, networking, audio போன்ற துறைகளில் hardware மற்றும் memory மீது control, performance, resources-ஐத் திறமையாகப் பயன்படுத்துதல் போன்றவை முக்கியம் என்பதால் low-level programming உதவுகிறது.
