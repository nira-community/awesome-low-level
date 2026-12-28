### Low-Level Programming vs Systems Programming

Low-level programming, systems programming ரெண்டையும் ஒரே அர்த்தத்துல பயன்படுத்துறதைப் பார்த்திருப்பீங்க. Systems software பெரும்பாலும் low-level languages-ல எழுதப்படுறதால தான் அந்தப் பழக்கம் வந்தது. ஆனா ரெண்டுக்கும் வித்தியாசம் இருக்கு.

**Low-level programming** என்பது program machine level-ல எப்படி வேலை செய்யுது என்பதைக் கவனிக்கிற programming. உதாரணத்துக்கு array-ல இருக்கிற elements memory-ல எப்படி அமைஞ்சிருக்கு, எவ்வளவு இடம் எடுக்குது, CPU எப்படி access பண்ணுதுனு ஆராயலாம். Registers, instructions, pointers-ஐ நேரடியா கையாள வேண்டியிருக்கும். High-level languages-ல இதே வேலையை abstraction மூலமா செய்யலாம்.

**[Systems programming](https://en.wikipedia.org/wiki/Systems_programming)**-ல நாம உருவாக்குற software-ஐ மற்ற software பயன்படுத்திக் கொள்ளும். Operating systems, compilers, device drivers, databases, [runtimes](https://en.wikipedia.org/wiki/Runtime_system), networking software, servers இதுக்குச் சில examples.

Systems software எழுதுறீங்கன்னா அதோட எல்லா code-உம் low-level-ல இருக்கணும்னு இல்ல. Memory-ஐ manually manage பண்ணாம Go-ல server எழுதினாலும் அது systems programming தான். அதே நேரம் ஒரு சாதாரண application-ஐ optimize பண்ண low-level code எழுதலாம்; அந்த application systems software-ஆ இருக்க வேண்டிய அவசியமில்லை.

**Resources**

- **[What Is Systems Programming, Really?](https://willcrichton.net/notes/systems-programming/)**
