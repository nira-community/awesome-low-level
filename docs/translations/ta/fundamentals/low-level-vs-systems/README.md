### Low-Level Programming vs Systems Programming

Low-level programming, systems programming — இந்த இரண்டு சொற்களையும் ஒரே அர்த்தத்தில் பயன்படுத்துவதை அடிக்கடி பார்க்கலாம். Systems software-இல் பெரும்பகுதி low-level languages-இல் எழுதப்படுவதால்தான் அப்படிச் சொல்கிறார்கள். ஆனால் இரண்டும் ஒரே விஷயத்தைக் குறிக்கவில்லை.

**Low-level programming** என்பது நாம் எழுதும் code computer-இல் எப்படி வேலை செய்கிறது என்பதைக் கவனித்து எழுதுவது. உதாரணமாக, array-இன் elements memory-இல் எந்த வரிசையில் இருக்கின்றன, எவ்வளவு இடம் எடுக்கின்றன, CPU அவற்றை எப்படி அணுகுகிறது என்பதையெல்லாம் நாமே முடிவு செய்யலாம். Registers, instructions, pointers — இவற்றையும் நேரடியாகக் கையாளலாம். High-level languages பொதுவாக இவற்றில் பலவற்றை abstraction பின்னால் மறைத்துவிடும்.

**[Systems programming](https://en.wikipedia.org/wiki/Systems_programming)** என்பது மற்ற software இயங்கத் தேவையான அடிப்படை software-ஐ உருவாக்குவது. Operating systems, compilers, device drivers, databases, [runtimes](https://en.wikipedia.org/wiki/Runtime_system), networking software, servers — இவையெல்லாம் இதற்கான உதாரணங்கள்.

Systems software-இன் எல்லா code பகுதியும் low-level-ஆக இருக்க வேண்டும் என்ற அவசியமில்லை. Memory-ஐ நேரடியாக நிர்வகிக்காமல் Go-இல் ஒரு server எழுதினாலும் அது systems programming தான். அதேபோல், ஒரு சாதாரண application-இன் வேகத்தை அதிகரிக்க memory layout-ஐ மாற்றினால் அது low-level programming ஆக இருக்கலாம் — அந்த application முழுவதும் systems software-ஆக இருக்க வேண்டியதில்லை.

**Resources**

- **[What Is Systems Programming, Really?](https://willcrichton.net/notes/systems-programming/)**
