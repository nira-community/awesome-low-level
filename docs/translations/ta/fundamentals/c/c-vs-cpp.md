### Low-Level Programming-இல் C vs C++

Stroustrup கூறுவது போல, இன்றைய C மற்றும் C++ ஆகியவற்றை ஒரே மொழியின் இரண்டு பதிப்புகளாகப் பார்க்காமல் [sibling languages](https://www.stroustrup.com/siblings_short.pdf#:~:text=C%2B%2B%20is%20a%20descendant%20of%20K%26R%20C.,%2B%20%2B%209%208%20C%208%209) எனப் பார்ப்பது பொருத்தமானது. இரண்டிற்கும் [K&R C](https://en.wikipedia.org/wiki/The_C_Programming_Language) என்ற பொதுவான தொடக்கம் இருந்தாலும், அதன் பிறகு தனித்தனியாக வளர்ந்துள்ளன. C99, C11 ஆகிய standards-இல் வந்த மாற்றங்கள் அனைத்தும் C++-இல் சேர்க்கப்படவில்லை. அதனால்தான் ஒரு code C-இல் compile ஆனாலும் C++-இல் compile ஆகாமல் போகலாம்.

`int *p = malloc(n);` என்ற வரியை எடுத்துக்கொள்ளுங்கள். C இதை அனுமதிக்கிறது. ஆனால் C++ தானாகவே `void *`-ஐ `int *` போன்ற வேறொரு pointer type-க்கு மாற்றுவதை அனுமதிப்பதில்லை. அதற்கு நாம் [explicit cast](https://en.wikipedia.org/wiki/Type_conversion) கொடுக்க வேண்டும்:

```c
// Valid C, but a compile error in C++
int *p = malloc(10 * sizeof(int));
```

```cpp
// What C++ requires (though in real C++ you'd normally use std::vector or new)
int *p = static_cast<int *>(malloc(10 * sizeof(int)));
```

அப்படியானால் ஏன் low-level programming கற்றுக்கொள்பவர்களுக்கு C-ஐ முதலில் பரிந்துரைக்கிறோம்? எந்த மொழி முதலில் உருவானது என்பது காரணமல்ல. C எழுதும்போது நாம் நேரடியாகக் கையாள வேண்டிய விஷயங்கள்தான் காரணம்.

- **C:** Pointers மூலம் memory-ஐ நேரடியாக அணுக முடியும். Program இயங்கும்போது தேவையான memory-ஐ allocate செய்தல், பயன்படுத்தி முடித்ததும் release செய்தல் போன்ற பொறுப்புகள் பெரும்பாலும் உங்களுடையவை. ஒரு object memory-இல் எப்படி அமைந்துள்ளது, எப்போது வரை அதைப் பயன்படுத்தலாம், அதன் data எப்படி represent செய்யப்படுகிறது என்பதை அதிகமான language features-ஐ ஒரே நேரத்தில் கற்காமல் புரிந்துகொள்ளலாம். பின்னர் abstractions பயன்படுத்தும்போது அவை உங்களுக்காக என்ன செய்கின்றன என்பதை அறிய இந்த அனுபவம் உதவும்.

- **C++:** C வழங்கும் low-level control-உடன் [classes](https://en.wikipedia.org/wiki/Class_(computer_programming)), [templates](https://en.wikipedia.org/wiki/Template_(C++)) போன்ற வசதிகளையும் வழங்குகிறது. ஒரு resource எப்போது release ஆக வேண்டும் என்பதைக் கையாள [RAII](https://en.wikipedia.org/wiki/Resource_acquisition_is_initialization) பயன்படுகிறது. மேலும் [standard library](https://en.wikipedia.org/wiki/Standard_library) மூலம் பல பொதுவான வேலைகளை எளிதாகச் செய்ய முடியும்.

  C++ பயன்படுத்தினால் memory மீது உள்ள control-ஐ விட்டுக்கொடுக்க வேண்டியதில்லை. Program-இன் சில பகுதிகளில் abstraction பயன்படுத்தி, வேறு பகுதிகளில் memory-ஐ நேரடியாக அணுகலாம். ஒரு abstraction என்ன செய்கிறது, அதனால் performance அல்லது resources பயன்பாட்டில் கூடுதல் செலவு ஏற்படுகிறதா என்பதைப் புரிந்துகொண்டு தேர்வு செய்வது நல்லது.

நடைமுறையில் எந்த மொழியிலிருந்தும் தொடங்கலாம். C முதலில் கற்றிருக்க வேண்டும் என்ற கட்டாயமில்லை. உங்கள் நோக்கத்திற்கு ஏற்ப முடிவு செய்யுங்கள்.

உதாரணமாக, C++ பயன்படுத்தும் game engine உருவாக்க விரும்பினால் C++-ஐ நேரடியாகக் கற்பது பொருத்தமாக இருக்கலாம். ஆனால் மொழியே எல்லாவற்றையும் கவனித்துக்கொள்ளும் என்ற எண்ணத்தில் memory, pointers, data layout மற்றும் system-உடன் program தொடர்புகொள்ளும் முறை ஆகியவற்றைத் தவிர்த்துவிடாதீர்கள்.

C-இல் தொடங்குவதன் நன்மை, இந்த அடிப்படைகளைக் கற்கும்போது கவனிக்க வேண்டிய language features குறைவாக இருப்பதுதான். C++-இல் உள்ள வசதிகளைக் கற்கும்போதும் இந்த அறிவு பயன்படும். எந்த மொழியிலிருந்து தொடங்குகிறீர்கள் என்பதைவிட இந்தக் கருத்துகளைப் புரிந்துகொள்வதே முக்கியம்.
