### எவ்வளவு Assembly தெரியணும்?

Architecture reference manual திறந்தா எக்கச்சக்க instructions இருக்கும். எல்லாத்தையும் மனப்பாடம் பண்ணணும்னு இல்லை. Low-level programming-ல நாம பார்க்குற assembly-ல பெரும்பகுதி compiler generate பண்ணியது தான். Registers, memory values எப்படி மாறுதுன்னு follow பண்ணத் தெரிஞ்சா போதும்; புதுசா instruction வந்தா reference manual-ல பார்த்துப் புரிஞ்சுக்கலாம்.

அதுக்கு மேல தேவைப்படுற assembly உங்க field-ஐப் பொறுத்தது. Graphics, game engine, network server-ல particular bug debug பண்ணவோ performance பார்க்கவோ assembly தேவைப்படலாம். Kernel, firmware எழுதும்போது processor-specific instructions தேவைப்படும். Compiler, security fields-ல generate ஆகுற instructions-ஏ ஆர்வமான விஷயமா இருக்கலாம்.

எந்த field-ஆ இருந்தாலும் இந்த அளவுக்கு assembly படிக்க தெரிஞ்சிருக்கட்டும்:

- Registers எதுக்கு பயன்படுது
- Data move பண்ணுறது (memory-ல இருந்து load, store)
- Basic arithmetic, logic instructions
- Comparisons, jumps (`if`, loops எப்படி நடக்குது)
- [stack](https://en.wikipedia.org/wiki/Call_stack), functions எப்படி call, return ஆகுது

இதெல்லாம் தெரிஞ்சா compiler generate பண்ணுற code படிக்கவும் [debugger](https://en.wikipedia.org/wiki/Debugger)-ல step பண்ணவும் crash புரிஞ்சுக்கவும் உதவும். Boot code, interrupt handlers, tight performance routines போன்ற சில இடங்களில் கையால் assembly எழுத வேண்டியிருக்கும். தேவைப்படும்போது அதைக் கத்துக்கலாம்.
