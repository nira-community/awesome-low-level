## Low-Level Programming என்றால் என்ன?

<p align="center">
  <img width="4139" alt="Untitled-2026-08-25-2028" src="https://github.com/user-attachments/assets/8c9d045b-edb1-46d5-91dd-558e0dd53737" />
</p>

நாம் எழுதும் program-இல் variables, loops, functions எல்லாம் இருக்கும். ஆனால் CPU-க்கு இவை இந்த வடிவத்தில் புரியாது — அது புரிந்துகொள்வது நேரடியாக இயக்கக்கூடிய instructions-ஐ மட்டும்தான். மேலே உள்ள diagram, hardware-இலிருந்து நாம் code எழுதும் languages வரையிலான அடுக்குகளைக் காட்டுகிறது.

இந்த diagram-இன் அடிப்பகுதியில் CPU-வை உருவாக்கும் circuits-உம் physical components-உம் உள்ளன. ஒரு CPU எந்தெந்த instructions-ஐ இயக்கும் என்பதை அதன் instruction set architecture (ISA) தீர்மானிக்கிறது. அந்த instructions-ஐ binary வடிவில் எழுதினால் அதுதான் [Machine code](https://en.wikipedia.org/wiki/Machine_code). இதை ஒவ்வொரு முறையும் கையால் binary-ஆக எழுதுவதற்குப் பதிலாக, எளிதில் புரியும் பெயர்களைக் கொண்டு Assembly-இல் எழுதலாம்.

ஆனால் ஒவ்வொரு சின்ன வேலைக்கும் தனித்தனியாக instruction எழுதுவது நடைமுறையில் கடினம். அதற்காகத்தான் high-level languages வந்தன; நாம் என்ன செய்ய நினைக்கிறோம் என்பதைச் சுருக்கமாகவும் எளிமையாகவும் எழுத அவை உதவுகின்றன. [Compilers](https://en.wikipedia.org/wiki/Compiler) நம் source code-ஐ machine code-ஆகவோ வேறு வடிவமாகவோ மாற்றும்; [interpreters](<https://en.wikipedia.org/wiki/Interpreter_(computing)>) ஒரு runtime மூலம் program-ஐ இயக்கும். இப்படி machine level-இல் நடக்கும் பல விவரங்களை நமக்குத் தெரியாமலேயே கையாள்வதுதான் abstraction.

[Low-level programming](https://en.wikipedia.org/wiki/Low-level_programming_language)-இல், மறைத்து வைக்கப்பட்ட அந்த விவரங்கள்தான் சில சமயங்களில் முக்கியமாகிவிடும். [Memory](https://en.wikipedia.org/wiki/Computer_memory)-இல் data எப்படி அடுக்கப்பட்டிருக்கிறது, [CPU](https://en.wikipedia.org/wiki/Central_processing_unit) அதை எப்படிக் கையாள்கிறது, இருக்கும் hardware resources-ஐ எப்படிச் சிறப்பாகப் பயன்படுத்துவது என்பதெல்லாம் நம் கவனத்திற்கு வரும். இதற்காக எல்லா abstraction-ஐயும் கைவிட வேண்டியதில்லை — தேவையான இடத்தில் அந்த விவரங்களைக் கட்டுப்படுத்தும் வசதி இருந்தால் போதும்.

Assembly மற்றும் C அத்தகைய control-ஐத் தருகின்றன. C++, Rust, Zig, Odin போன்ற மொழிகளும் low-level மற்றும் systems programming-க்குப் பயன்படுகின்றன; அவை தரும் abstraction, safety, control ஆகியவற்றின் அளவு மட்டுமே வேறுபடும்.

> Programming-க்கு புதியவராக இருந்தால், கீழே உள்ள code முழுவதையும் இப்போதே புரிந்துகொள்ள வேண்டிய அவசியமில்லை. ஒரே வேலையைச் செய்ய இரண்டு languages நம்மிடம் எவ்வளவு விவரங்களைக் கேட்கின்றன என்பதை மட்டும் கவனியுங்கள். அடிப்படைகளைக் கற்ற பிறகு மீண்டும் இந்த உதாரணத்தைப் பார்க்கலாம்.

ஒரு பட்டியலில் உள்ள எண்களைக் கூட்டி மொத்தம் காண வேண்டும் என வைத்துக்கொள்வோம். Python போன்ற [high-level language](https://en.wikipedia.org/wiki/High-level_programming_language)-இல் `sum()` function-க்கு அந்தப் பட்டியலைக் கொடுத்தால் போதும்; ஒவ்வொரு எண்ணையும் எடுத்துக் கூட்டும் வேலையை அதுவே பார்த்துக்கொள்ளும்:

```python
total = sum(numbers)
```

C-இல் அதே வேலையை நாமே தெளிவாகச் சொல்லலாம். எண்கள் எப்படிச் சேமிக்கப்பட்டுள்ளன, ஒவ்வொரு எண்ணையும் எப்படிப் படித்து மொத்தத்துடன் சேர்ப்பது என்பதைக் code-இலேயே எழுதுவோம்:

```c
int total = 0;
for (size_t i = 0; i < count; i++) {
    total += numbers[i];
}
```

கூட்டும்போது வரும் ஒவ்வொரு மதிப்பையும் `int` type-க்குள் அடக்க முடியும் என்றால், இரண்டு programs-உம் ஒரே விடையைத்தான் தரும். ஆனால் C code-இல் மொத்தத்திற்கான data type, array elements-ஐ அணுகும் வழி, ஒவ்வொரு element-இலும் நடக்கும் operation என எல்லாவற்றையும் நாமே முடிவு செய்துள்ளோம். Python-இல் இதைப் பெரும்பாலும் `sum()` கவனித்துக்கொள்கிறது. விடை மட்டும் போதும் என்றால் அதுவே சுலபமான வழி. ஆனால் அந்தக் கணக்கீடு எவ்வளவு memory எடுக்கிறது, ஏன் மெதுவாக இயங்குகிறது என்பதைத் தெரிந்துகொள்ள வேண்டுமானால், அதன் பின்னால் நடக்கும் வேலைகளை நேரடியாகப் பார்க்க வேண்டியிருக்கும்.

> Operating systems, embedded systems, firmware, device drivers, compilers, game engines, graphics, networking, audio போன்ற துறைகளில் hardware மற்றும் memory மீதான control, வேகம், resources-ஐத் திறமையாகப் பயன்படுத்துவது ஆகியவை முக்கியம். அதனால்தான் அங்கே low-level programming கைகொடுக்கிறது.
