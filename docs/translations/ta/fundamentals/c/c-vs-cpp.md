### Low-Level Programming-இல் C vs C++

Stroustrup சொல்வது போல, இன்றைய C மற்றும் C++-ஐ ஒரே language-இன் இரண்டு பதிப்புகளாகப் பார்க்காமல், [sibling languages](https://www.stroustrup.com/siblings_short.pdf#:~:text=C%2B%2B%20is%20a%20descendant%20of%20K%26R%20C.,%2B%20%2B%209%208%20C%208%209) என்று பார்ப்பதே சரி. இரண்டுக்கும் [K&R C](https://en.wikipedia.org/wiki/The_C_Programming_Language) என்ற பொதுவான தொடக்கம் இருந்தாலும், அதன் பிறகு தனித்தனியாகத்தான் வளர்ந்திருக்கின்றன. C99, C11 போன்ற standards-இல் வந்த மாற்றங்கள் எல்லாம் C++-இல் சேர்க்கப்படவில்லை. அதனால்தான் ஒரு code C-இல் compile ஆனாலும் C++-இல் compile ஆகாமல் போகலாம்.

`int *p = malloc(n);` என்ற வரியைப் பாருங்கள். C இதை அனுமதிக்கும். ஆனால் C++-இல் `void *` தானாகவே `int *` போன்ற வேறொரு pointer type-ஆக மாறாது. அதற்கு நாம் [explicit cast](https://en.wikipedia.org/wiki/Type_conversion) கொடுக்க வேண்டும்:

```c
// Valid C, but a compile error in C++
int *p = malloc(10 * sizeof(int));
```

```cpp
// What C++ requires (though in real C++ you'd normally use std::vector or new)
int *p = static_cast<int *>(malloc(10 * sizeof(int)));
```

அப்படியானால், low-level programming கற்றுக்கொள்பவர்களுக்கு ஏன் முதலில் C-ஐப் பரிந்துரைக்கிறோம்? எந்த language முதலில் வந்தது என்பது காரணமல்ல — C எழுதும்போது நாம் நேரடியாகக் கையாளும் விஷயங்கள்தான் காரணம்.

- **C:** Pointers வழியாக memory-ஐ நேரடியாக அணுகலாம். Program இயங்கும்போது தேவையான memory-ஐ allocate செய்வதும், வேலை முடிந்ததும் release செய்வதும் பெரும்பாலும் நம் பொறுப்புதான். ஒரே நேரத்தில் அதிகமான language features-ஐக் கற்காமல், ஒரு object memory-இல் எப்படி அமைந்துள்ளது, எப்போது வரை அதைப் பயன்படுத்தலாம், அதன் data எப்படி represent ஆகிறது என்பதையெல்லாம் புரிந்துகொள்ளலாம். பின்னால் abstractions பயன்படுத்தும்போது, அவை உங்களுக்காக என்ன செய்கின்றன என்பதைப் புரிந்துகொள்ள இந்த அனுபவம் கைகொடுக்கும்.

- **C++:** C தரும் low-level control-உடன் [classes](https://en.wikipedia.org/wiki/Class_(computer_programming)), [templates](https://en.wikipedia.org/wiki/Template_(C++)) போன்ற வசதிகளையும் தருகிறது. ஒரு resource எப்போது release ஆக வேண்டும் என்பதைக் கையாள [RAII](https://en.wikipedia.org/wiki/Resource_acquisition_is_initialization) பயன்படும். மேலும் [standard library](https://en.wikipedia.org/wiki/Standard_library) மூலம் பல பொதுவான வேலைகளை எளிதாக முடிக்கலாம்.

  C++ பயன்படுத்தினால் memory மீதான control-ஐ விட்டுக்கொடுக்க வேண்டியதில்லை. Program-இன் சில பகுதிகளில் abstraction பயன்படுத்தி, வேறு பகுதிகளில் memory-ஐ நேரடியாகக் கையாளலாம். ஆனால் ஒரு abstraction என்ன செய்கிறது, அதனால் performance அல்லது resources-இல் கூடுதல் செலவு வருகிறதா என்று தெரிந்துகொண்டு தேர்வு செய்வது நல்லது.

உண்மையில் எந்த language-இல் இருந்தும் தொடங்கலாம் — முதலில் C கற்றிருக்க வேண்டும் என்ற கட்டாயம் இல்லை. உங்கள் இலக்கைப் பொறுத்து முடிவு செய்யுங்கள்.

உதாரணமாக, C++ பயன்படுத்தும் game engine உருவாக்க வேண்டும் என்றால், நேரடியாக C++-இலேயே தொடங்குவது சரியாக இருக்கும். ஆனால் "language எல்லாவற்றையும் பார்த்துக்கொள்ளும்" என்று நினைத்து memory, pointers, data layout, system-உடன் program பேசும் முறை — இவற்றைத் தவிர்த்துவிடாதீர்கள்.

C-இல் தொடங்குவதன் நன்மை என்னவென்றால், இந்த அடிப்படைகளைக் கற்கும்போது கவனிக்க வேண்டிய language features குறைவாக இருக்கும். C++-இன் வசதிகளைப் படிக்கும்போதும் இந்த அடிப்படை அறிவு கைகொடுக்கும். எந்த language-இல் தொடங்குகிறீர்கள் என்பதைவிட, இந்தக் கருத்துகளைப் புரிந்துகொள்வதே முக்கியம்.
