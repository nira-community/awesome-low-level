### Low-Level Programming-இல் C vs C++

Stroustrup சொல்வதைப் போல C, C++ இரண்டையும் [sibling languages](https://www.stroustrup.com/siblings_short.pdf#:~:text=C%2B%2B%20is%20a%20descendant%20of%20K%26R%20C.,%2B%20%2B%209%208%20C%208%209)-ஆக பார்ப்பது பொருத்தமாக இருக்கும். இரண்டுமே [K&R C](https://en.wikipedia.org/wiki/The_C_Programming_Language)-இல் இருந்து வந்தாலும், வளர்ந்த விதம் வேறு. C99, C11-இல் வந்த அனைத்து மாற்றங்களும் C++-இல் அப்படியே வரவில்லை. அதனால் ஒரே code இரண்டு languages-இலும் compile ஆகும் என்று நினைக்க முடியாது.

உதாரணத்திற்கு `int *p = malloc(n);` C-இல் சரியான code. C++-இல் இதே line error கொடுக்கும். காரணம் `void *` தானாகவே இன்னொரு pointer type-க்கு convert ஆகாது; [explicit cast](https://en.wikipedia.org/wiki/Type_conversion) கொடுக்க வேண்டும்:

```c
// Valid C, but a compile error in C++
int *p = malloc(10 * sizeof(int));
```

```cpp
// What C++ requires (though in real C++ you'd normally use std::vector or new)
int *p = static_cast<int *>(malloc(10 * sizeof(int)));
```

பிறகு ஏன் low-level programming கற்றுக்கொள்ள முதலில் C பரிந்துரைக்கிறார்கள்? எந்த language முதலில் வந்தது என்ற வரலாற்றை விட, ஒரு program எழுதும்போது நீங்கள் என்னென்ன விஷயங்களை கையாள வேண்டியிருக்கும் என்பதுதான் காரணம்.

- **C:** pointer மூலம் memory-ஐ நேரடியாக அணுகலாம். Dynamic memory எப்போது allocate செய்ய வேண்டும், எப்போது release செய்ய வேண்டும் என்பது பொதுவாக உங்கள் பொறுப்பு. Language features குறைவாக இருப்பதால் object-கள் memory-இல் எப்படி அமைந்துள்ளது, எவ்வளவு நேரம் valid-ஆக இருக்கும், data எப்படி represent ஆகிறது என்பதை கவனம் செலுத்திக் கற்றுக்கொள்ளலாம். பின்னர் abstraction நமக்காக என்ன வேலை செய்கிறது என்று புரிந்துகொள்ள இது உதவும்.

- **C++:** C-இல் கிடைக்கும் பல low-level வசதிகளைத் தொடர்ந்து, [classes](https://en.wikipedia.org/wiki/Class_(computer_programming)), [templates](https://en.wikipedia.org/wiki/Template_(C++)), resource lifetime நிர்வகிக்க [RAII](https://en.wikipedia.org/wiki/Resource_acquisition_is_initialization) போன்ற வசதிகளும் கிடைக்கும். [standard library](https://en.wikipedia.org/wiki/Standard_library) கூட நிறைய வசதிகளைத் தருகிறது.

  ஆனால் C++ பயன்படுத்தினால் C-இல் இருந்த control போய்விடும் என்று இல்லை. Program-இல் ஒரு இடத்தில் abstraction பயன்படுத்தலாம்; இன்னொரு இடத்தில் memory-ஐ நேரடியாகக் கையாளலாம். அந்த abstraction என்ன வேலை செய்கிறது, அதற்கு ஏதாவது cost இருக்கிறதா என்பதைப் புரிந்து சிக்கலுக்கு பொருந்துகிறதா என்று முடிவு செய்யுங்கள்.

எந்த language-இல் தொடங்கினாலும் பரவாயில்லை. C முதலில் தெரிந்திருக்க வேண்டும் என்று விதி கிடையாது; உங்களுக்கு என்ன உருவாக்க வேண்டும் என்று இருக்கிறதோ அதைக் கருத்தில் எடுத்துக்கொள்ளுங்கள்.

Game engine அல்லது ஏற்கனவே C++ பயன்படுத்தும் project தான் உங்கள் ஆர்வம் இருந்தால், நேரடியாக C++ கற்றுக்கொள்வது பயனுள்ளதாக இருக்கலாம். Language அனைத்தையும் பார்த்துக்கொள்ளும் என்று நினைத்து memory, pointers, data layout, system-உடன் program எப்படி interact செய்கிறது என்ற தலைப்புகளை தவிர்க்க வேண்டாம்.

C-இல் தொடங்குவதால் இந்த கருத்துகளை கற்றுக்கொள்ளும்போதே நிறைய language features-ஐ புரிந்துகொள்ள வேண்டியதில்லை. இங்கு கற்றுக்கொண்டவை பின்னர் C++ facilities பயன்படுத்தும்போதும் உதவும். எந்த language முதலில் கற்றுக்கொள்கிறீர்கள் என்பதைவிட அந்த கருத்துகள் புரிய வேண்டும்.
