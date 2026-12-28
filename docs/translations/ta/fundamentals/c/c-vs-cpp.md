### Low-Level Programming-ல C vs C++

Stroustrup சொல்ற மாதிரி C, C++ ரெண்டையும் [sibling languages](https://www.stroustrup.com/siblings_short.pdf#:~:text=C%2B%2B%20is%20a%20descendant%20of%20K%26R%20C.,%2B%20%2B%209%208%20C%208%209)-ஆ பார்க்குறது பொருத்தமா இருக்கும். ரெண்டுமே [K&R C](https://en.wikipedia.org/wiki/The_C_Programming_Language)-ல இருந்து வந்தாலும், வளர்ந்த விதம் வேற. C99, C11-ல வந்த எல்லா மாற்றங்களும் C++-ல அப்படியே வரல. அதனால ஒரே code ரெண்டு languages-லயும் compile ஆகும்னு நினைக்க முடியாது.

உதாரணத்துக்கு `int *p = malloc(n);` C-ல சரியான code. C++-ல இதே line error கொடுக்கும். காரணம் `void *` தானாகவே இன்னொரு pointer type-க்கு convert ஆகாது; [explicit cast](https://en.wikipedia.org/wiki/Type_conversion) கொடுக்கணும்:

```c
// Valid C, but a compile error in C++
int *p = malloc(10 * sizeof(int));
```

```cpp
// What C++ requires (though in real C++ you'd normally use std::vector or new)
int *p = static_cast<int *>(malloc(10 * sizeof(int)));
```

அப்புறம் ஏன் low-level programming கத்துக்க முதல்ல C recommend பண்றாங்க? எந்த language முதல்ல வந்ததுன்ற வரலாற்றை விட, ஒரு program எழுதும்போது நீங்க என்னென்ன விஷயங்களை கையாள வேண்டியிருக்கும் என்பதுதான் காரணம்.

- **C:** pointer மூலமா memory-ஐ நேரடியா அணுகலாம். Dynamic memory எப்ப allocate பண்ணணும், எப்ப release பண்ணணும் என்பது பொதுவா உங்க பொறுப்பு. Language features குறைவா இருக்கிறதால object-கள் memory-ல எப்படி அமைஞ்சிருக்கு, எவ்வளவு நேரம் valid-ஆ இருக்கும், data எப்படி represent ஆகுது என்பதை focus பண்ணிக் கத்துக்கலாம். பின்னாடி abstraction நமக்காக என்ன வேலை செய்யுதுன்னு புரிஞ்சுக்க இது உதவும்.

- **C++:** C-ல கிடைக்கிற பல low-level வசதிகளைத் தொடர்ந்து, [classes](https://en.wikipedia.org/wiki/Class_(computer_programming)), [templates](https://en.wikipedia.org/wiki/Template_(C++)), resource lifetime நிர்வகிக்க [RAII](https://en.wikipedia.org/wiki/Resource_acquisition_is_initialization) போன்ற வசதிகளும் கிடைக்கும். [standard library](https://en.wikipedia.org/wiki/Standard_library) கூட நிறைய வசதிகளைத் தருது.

  ஆனா C++ பயன்படுத்தினா C-ல இருந்த control போயிடும்னு இல்லை. Program-ல ஒரு இடத்துல abstraction பயன்படுத்தலாம்; இன்னொரு இடத்துல memory-ஐ நேரடியா கையாளலாம். அந்த abstraction என்ன வேலை செய்யுது, அதுக்கு ஏதாவது cost இருக்கா என்பதைப் புரிஞ்சு problem-க்கு பொருந்துதான்னு முடிவு பண்ணுங்க.

எந்த language-ல ஆரம்பிச்சாலும் பரவாயில்லை. C முதல்ல தெரிஞ்சிருக்கணும்னு விதி கிடையாது; உங்களுக்கு என்ன உருவாக்கணும்னு இருக்கோ அதைக் கருத்தில் எடுத்துக்கோங்க.

Game engine அல்லது ஏற்கனவே C++ பயன்படுத்துற project தான் உங்க ஆர்வம்னா, நேரடியா C++ கத்துக்குறது பயனுள்ளதா இருக்கலாம். Language எல்லாத்தையும் பார்த்துக்கும்னு நினைச்சு memory, pointers, data layout, system-கூட program எப்படி interact பண்ணுதுன்ற topics-ஐ விட்டுடாதீங்க.

C-ல ஆரம்பிக்கிறதால இந்த concepts-ஐ கத்துக்கும்போதே நிறைய language features-ஐ புரிஞ்சுக்க வேண்டியதில்லை. இங்க கத்துக்கிட்டது பின்னாடி C++ facilities பயன்படுத்தும்போதும் உதவும். எந்த language முதல்ல கத்துக்குறீங்க என்பதைவிட அந்த concepts புரியணும்.
