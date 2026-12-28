### Assembly தெரிந்திருப்பது ஏன் முக்கியம்?

C போன்ற compiled language-இல் நாம் எழுதும் code-ஐ compiler machine instructions-ஆக மாற்றுகிறது. Code-இல் ஒரு operation எப்படி எழுதியிருக்கிறோம் என்பதை மட்டும் வைத்து, machine-உம் அதே வழியில்தான் செய்யும் என்று சொல்ல முடியாது. Assembly படிக்கத் தெரிந்தால், அந்த operation உண்மையில் எப்படி நடக்கிறது, functions-க்கு values எப்படிப் போகின்றன, memory எப்போது அணுகப்படுகிறது — எல்லாவற்றையும் நேரில் பார்க்கலாம்.

Performance-ஐப் புரிந்துகொள்ள [இந்த Stack Overflow விவாதம்](https://stackoverflow.com/questions/11227809/why-is-conditional-processing-of-a-sorted-array-faster-than-of-an-unsorted-array) ஒரு நல்ல உதாரணம். அதில் வரிசைப்படுத்தப்பட்ட (sorted) array-ஐ process செய்வது, வரிசைப்படுத்தப்படாத (unsorted) array-ஐ விட மிகவும் வேகமாக இருந்தது. இரண்டு arrays-லும் ஒரே values-தான் உள்ளன; program செய்யும் வேலையும் ஒன்றுதான். அப்படியானால் வேகத்தில் ஏன் இவ்வளவு வித்தியாசம்?

அதற்கு ஒரு முக்கியக் காரணம் [branch prediction](https://en.wikipedia.org/wiki/Branch_predictor). ஒரு branch-இன் நிபந்தனை உண்மையா பொய்யா என்று முடிவு வரும் வரை காத்திருக்காமல், CPU எந்தப் பாதையில் program செல்லும் என்று கணித்து instructions-ஐ இயக்க ஆரம்பித்துவிடும். அந்தக் கணிப்பு தவறாகப் போனால், ஏற்கனவே செய்த சில வேலைகளைத் தவிர்த்துவிட்டு சரியான பாதையில் மீண்டும் தொடங்க வேண்டும்.

Compiler optimization காரணமாக, data-வைப் பொறுத்த branch சில சமயம் அந்த assembly-லேயே இல்லாமல் போகலாம். அதனால் C source-ஐ மட்டும் பார்த்து performance பற்றி முடிவுக்கு வராமல், assembly-உம் computer architecture-உம் தெரிந்திருந்தால் உண்மையில் என்ன நடக்கிறது என்று துல்லியமாகக் கண்டுபிடிக்கலாம்.

Debugging-க்கும் assembly மிகவும் கைகொடுக்கும். Program crash ஆகும்போது, செல்லாத ஒரு memory address-ஐ அணுகும் instruction-ஐப் பார்க்கலாம். அந்த instruction என்ன செய்ய முயல்கிறது என்று புரிந்தால், அந்தத் தவறான address எங்கிருந்து வந்தது என்று source code-இல் தேடுவது எளிதாகிவிடும்.

முழு programs-ஐயும் assembly-இல் எழுதும் அளவுக்குத் திறமை கட்டாயமில்லை. பல low-level வேலைகளில் [compiler எழுதும் code-ஐப் படித்து](read-what-the-compiler-writes.md), அந்த instructions என்ன செய்கின்றன என்று புரிந்துகொள்ளும் திறனே போதும்.
