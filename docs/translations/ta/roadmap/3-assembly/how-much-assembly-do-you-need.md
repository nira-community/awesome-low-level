### எவ்வளவு Assembly தெரிய வேண்டும்?

ஒரு architecture reference manual-ஐத் திறந்து பார்த்தால் பல நூறு instructions இருக்கும் — எல்லாவற்றையும் மனப்பாடம் செய்ய வேண்டியதில்லை. பெரும்பாலும் நாம் படிக்கும் assembly-ஐ compiler-தான் உருவாக்கியிருக்கும். ஒவ்வொரு instruction-க்குப் பிறகும் registers மற்றும் memory-இல் உள்ள values எப்படி மாறுகின்றன என்பதைப் புரிந்துகொண்டால் போதும். தெரியாத instruction ஏதாவது வந்தால், manual-இல் தேடி அதன் விளக்கத்தைக் கண்டுபிடிக்கத் தெரிந்தாலே போதும்.

இதற்கு மேல் எவ்வளவு assembly தேவைப்படும் என்பது நீங்கள் வேலை செய்யும் துறையைப் பொறுத்தது. Game engine, graphics, network server போன்றவற்றில் performance பார்க்கும்போது அல்லது bug தேடும்போது assembly கைகொடுக்கும். Kernel அல்லது firmware வேலையில், குறிப்பிட்ட processor தரும் instructions-ஐ நேரடியாகப் பயன்படுத்த நேரிடலாம். Compiler மற்றும் security துறைகளில் machine instructions-ஐயே நேரில் ஆய்வு செய்ய வேண்டிய சூழல் வரும்.

எந்தத் துறைக்குச் சென்றாலும், இந்த அடிப்படைகளைப் படித்துப் புரிந்துகொள்ளுங்கள்:

- Registers எதற்குப் பயன்படுகின்றன
- Memory-இலிருந்து data-வை load செய்வதும், memory-இல் store செய்வதும்
- அடிப்படை arithmetic மற்றும் logic instructions
- Comparisons, jumps வழியாக `if`-உம் loops-உம் எப்படி வேலை செய்கின்றன
- [stack](https://en.wikipedia.org/wiki/Call_stack), ஒரு function எப்படி அழைக்கப்படுகிறது, எப்படித் திரும்புகிறது என்பது

Compiler output-ஐப் படிக்கவும், [debugger](https://en.wikipedia.org/wiki/Debugger)-இல் code-ஐ ஒவ்வொரு instruction-ஆக நகர்த்திப் பார்த்து crash-க்கான காரணத்தைக் கண்டுபிடிக்கவும் இந்த அறிவே போதும். Boot code, interrupt handlers, அதிக வேகம் தேவைப்படும் சிறிய routines போன்ற சில இடங்களில்தான் assembly-ஐக் கையால் எழுத நேரும் — அந்தத் தேவை வரும்போது இன்னும் ஆழமாகக் கற்றுக்கொள்ளலாம்.
