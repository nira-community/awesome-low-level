### எவ்வளவு Assembly தெரிய வேண்டும்?

Architecture reference manual ஒன்றைத் திறந்தால் பல நூறு instructions இருக்கலாம். அனைத்தையும் மனப்பாடம் செய்ய வேண்டியதில்லை. பொதுவாக நாம் படிக்கும் assembly-ஐ compiler உருவாக்கியிருக்கும். Registers மற்றும் memory-இல் உள்ள values ஒவ்வொரு instruction-க்குப் பிறகும் எப்படி மாறுகின்றன என்பதைப் புரிந்துகொள்ள வேண்டும். தெரியாத instruction வந்தால் manual-இல் அதன் விளக்கத்தைக் கண்டுபிடிக்கத் தெரிந்தால் போதும்.

இதற்கு மேல் எவ்வளவு assembly தேவை என்பது நீங்கள் வேலை செய்யும் துறையைப் பொறுத்தது. Game engine, graphics, network server உருவாக்குபவருக்கு performance ஆய்வு செய்யும்போது அல்லது bug கண்டறியும்போது assembly தேவைப்படலாம். Kernel அல்லது firmware-இல் குறிப்பிட்ட processor வழங்கும் instructions-ஐ நேரடியாகப் பயன்படுத்த வேண்டியிருக்கலாம். Compiler மற்றும் security தொடர்பான வேலைகளில் machine instructions-ஐயே ஆய்வு செய்ய வேண்டியிருக்கும்.

எந்தத் துறைக்குச் சென்றாலும் இவற்றைப் படித்துப் புரிந்துகொள்ளுங்கள்:

- Registers எதற்குப் பயன்படுகின்றன
- Data-வை memory-இலிருந்து load செய்வது, memory-இல் store செய்வது
- அடிப்படை arithmetic மற்றும் logic instructions
- Comparisons, jumps மூலம் `if` மற்றும் loops எவ்வாறு செயல்படுகின்றன
- [stack](https://en.wikipedia.org/wiki/Call_stack), function அழைக்கப்படுவதும் அதிலிருந்து திரும்புவதும் எப்படி நடைபெறுகின்றன

இந்த அறிவு compiler output-ஐப் படிக்கவும் [debugger](https://en.wikipedia.org/wiki/Debugger)-இல் code-ஐ ஒவ்வொரு instruction-ஆகப் பார்த்து crash-இன் காரணத்தைப் புரிந்துகொள்ளவும் போதுமானது. Boot code, interrupt handlers, அதிக வேகம் தேவைப்படும் சிறிய routines போன்ற சில இடங்களில்தான் assembly-ஐக் கையால் எழுத வேண்டியிருக்கும். அந்தத் தேவை வரும்போது மேலும் கற்கலாம்.
