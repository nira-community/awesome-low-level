### Low-Level Programming vs Systems Programming

Low-level programming, systems programming இரண்டையும் ஒரே பொருளில் பயன்படுத்துவதைப் பார்த்திருப்பீர்கள். Systems software பெரும்பாலும் low-level languages-இல் எழுதப்படுவதால் தான் அந்தப் பழக்கம் வந்தது. ஆனால் இரண்டிற்கும் வித்தியாசம் இருக்கிறது.

**Low-level programming** என்பது program machine level-இல் எப்படி வேலை செய்கிறது என்பதைக் கவனிக்கும் programming. உதாரணத்திற்கு array-இல் இருக்கும் elements memory-இல் எப்படி அமைந்துள்ளது, எவ்வளவு இடம் எடுக்கிறது, CPU எப்படி access செய்கிறது என்று ஆராயலாம். Registers, instructions, pointers-ஐ நேரடியாகக் கையாள வேண்டியிருக்கும். High-level languages-இல் இதே வேலையை abstraction மூலம் செய்யலாம்.

**[Systems programming](https://en.wikipedia.org/wiki/Systems_programming)**-இல் நாம் உருவாக்கும் software-ஐ மற்ற software பயன்படுத்திக் கொள்ளும். Operating systems, compilers, device drivers, databases, [runtimes](https://en.wikipedia.org/wiki/Runtime_system), networking software, servers இதற்குச் சில examples.

Systems software எழுதினால் அதன் அனைத்து code-உம் low-level-இல் இருக்க வேண்டியதில்லை. Memory-ஐ manually manage செய்யாமல் Go-இல் server எழுதினாலும் அது systems programming தான். அதே நேரம் ஒரு சாதாரண application-ஐ optimize செய்ய low-level code எழுதலாம்; அந்த application systems software-ஆக இருக்க வேண்டிய அவசியமில்லை.

**Resources**

- **[What Is Systems Programming, Really?](https://willcrichton.net/notes/systems-programming/)**
