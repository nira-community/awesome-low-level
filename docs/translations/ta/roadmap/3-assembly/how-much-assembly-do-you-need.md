### எவ்வளவு Assembly தெரிய வேண்டும்?

Architecture reference manual திறந்தால் ஏராளமான instructions இருக்கும். அனைத்தையும் மனப்பாடம் செய்ய வேண்டியதில்லை. Low-level programming-இல் நாம் பார்க்கும் assembly-இல் பெரும்பகுதி compiler generate செய்தது தான். Registers, memory values எப்படி மாறுகிறது என்று பின்பற்றத் தெரிந்தால் போதும்; புதிதாக instruction வந்தால் reference manual-இல் பார்த்துப் புரிந்துகொள்ளலாம்.

அதற்கு மேல தேவைப்படும் assembly உங்கள் துறையைப் பொறுத்தது. Graphics, game engine, network server-இல் குறிப்பிட்ட bug debug செய்யவோ performance பார்க்கவோ assembly தேவைப்படலாம். Kernel, firmware எழுதும்போது processor-specific instructions தேவைப்படும். Compiler, security துறைகளில் generate ஆகும் instructions-ஏ ஆர்வமான விஷயமாக இருக்கலாம்.

எந்தத் துறையாக இருந்தாலும் இந்த அளவுக்கு assembly படிக்க தெரிந்திருக்கட்டும்:

- Registers எதற்கு பயன்படுகிறது
- Data move செய்வது (memory-இல் இருந்து load, store)
- Basic arithmetic, logic instructions
- Comparisons, jumps (`if`, loops எப்படி நடக்கிறது)
- [stack](https://en.wikipedia.org/wiki/Call_stack), functions எப்படி call, return ஆகிறது

இவை அனைத்தும் தெரிந்தால் compiler generate செய்யும் code படிக்கவும் [debugger](https://en.wikipedia.org/wiki/Debugger)-இல் step செய்யவும் crash புரிந்துகொள்ளவும் உதவும். Boot code, interrupt handlers, tight performance routines போன்ற சில இடங்களில் கையால் assembly எழுத வேண்டியிருக்கும். தேவைப்படும்போது அதைக் கற்றுக்கொள்ளலாம்.
