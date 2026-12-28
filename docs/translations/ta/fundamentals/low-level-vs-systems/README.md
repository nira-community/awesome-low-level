### Low-Level Programming vs Systems Programming

Low-level programming, systems programming ஆகிய சொற்களை ஒரே பொருளில் பயன்படுத்துவதை அடிக்கடி காணலாம். காரணம் systems software-இல் பெரும்பகுதி low-level languages-இல் எழுதப்படுகிறது. ஆனாலும் இரண்டும் ஒரே விஷயத்தைக் குறிப்பதில்லை.

**Low-level programming** என்பது நாம் எழுதும் code computer-இல் எவ்வாறு செயல்படுகிறது என்பதைக் கவனிப்பது. உதாரணமாக, array-இன் elements memory-இல் எந்த வரிசையில் உள்ளன, எவ்வளவு இடம் பயன்படுத்துகின்றன, CPU அவற்றை எப்படி அணுகுகிறது என்பதைப் பற்றிய முடிவுகளை நாமே எடுக்கலாம். Registers, instructions, pointers ஆகியவற்றையும் நேரடியாகக் கையாளலாம். High-level languages பொதுவாக இந்த வேலைகளில் பலவற்றை abstraction மூலம் மறைக்கின்றன.

**[Systems programming](https://en.wikipedia.org/wiki/Systems_programming)** என்பது மற்ற software இயங்குவதற்குத் தேவையான அடிப்படை software-ஐ உருவாக்குவது. Operating systems, compilers, device drivers, databases, [runtimes](https://en.wikipedia.org/wiki/Runtime_system), networking software, servers போன்றவை இதற்கான உதாரணங்கள்.

Systems software-இல் உள்ள ஒவ்வொரு code பகுதியும் low-level-ஆக இருக்க வேண்டியதில்லை. Memory-ஐ நேரடியாக நிர்வகிக்காமல் Go-இல் server எழுதினாலும் அது systems programming. அதேபோல் ஒரு சாதாரண application-இன் வேகத்தை அதிகரிக்க memory layout-ஐ மாற்றினால் அது low-level programming ஆக இருக்கலாம். Application முழுவதும் systems software-ஆக இருக்க வேண்டிய அவசியமில்லை.

**Resources**

- **[What Is Systems Programming, Really?](https://willcrichton.net/notes/systems-programming/)**
