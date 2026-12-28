### Assembly தெரிந்திருப்பது ஏன் முக்கியம்?

C போன்ற compiled language-இல் நாம் எழுதும் code-ஐ compiler machine instructions-ஆக மாற்றுகிறது. Code-இல் ஒரு operation எப்படி எழுதப்பட்டுள்ளது என்பதை மட்டும் வைத்து machine அதையே அந்த முறையில் செய்யும் என்று கூற முடியாது. Assembly படிக்கத் தெரிந்தால் operation உண்மையில் எவ்வாறு நடைபெறுகிறது, functions-க்கு values எப்படி அனுப்பப்படுகின்றன, memory எப்போது அணுகப்படுகிறது என்பதைக் காண முடியும்.

Performance-ஐப் புரிந்துகொள்வதற்கு [இந்த Stack Overflow விவாதம்](https://stackoverflow.com/questions/11227809/why-is-conditional-processing-of-a-sorted-array-faster-than-of-an-unsorted-array) ஒரு நல்ல உதாரணம். அதில் வரிசைப்படுத்தப்பட்ட array-ஐ process செய்வது வரிசைப்படுத்தப்படாத array-ஐவிட மிகவும் வேகமாக இருந்தது. இரண்டு arrays-இலும் ஒரே values உள்ளன; program செய்யும் வேலையும் ஒன்றே. அப்படியானால் வேகத்தில் ஏன் வித்தியாசம் ஏற்படுகிறது?

இதற்கான முக்கிய காரணங்களில் ஒன்று [branch prediction](https://en.wikipedia.org/wiki/Branch_predictor). ஒரு branch-இன் நிபந்தனை உண்மையா பொய்யா என்று முடிவு கிடைக்கும் வரை காத்திருக்காமல், CPU எந்தப் பாதையில் program செல்லும் என்று கணித்து instructions இயக்கத் தொடங்கலாம். அந்தக் கணிப்பு தவறாக இருந்தால் ஏற்கனவே செய்த சில வேலைகளைத் தவிர்த்துவிட்டு சரியான பாதையில் தொடர வேண்டும்.

Compiler optimization காரணமாக data-வைச் சார்ந்த branch அந்த assembly-இல் இல்லாமலேயே போகலாம். எனவே C source-ஐ மட்டும் பார்த்து performance பற்றி முடிவு செய்வதைவிட assembly மற்றும் computer architecture தெரிந்திருந்தால் உண்மையில் என்ன நடக்கிறது என்று கண்டறிய முடியும்.

Debugging-க்கும் assembly உதவும். Program crash ஆகும்போது செல்லுபடியாகாத memory address-ஐ அணுகும் instruction ஒன்றைக் காணலாம். அந்த instruction எதைச் செய்ய முயல்கிறது என்று புரிந்தால் தவறான address எங்கிருந்து வந்தது என்று source code-இல் தேட எளிதாகும்.

Assembly-இல் முழு programs எழுதத் திறமை பெற்றிருக்க வேண்டும் என்ற கட்டாயமில்லை. பல low-level வேலைகளில் [read what the compiler generates](read-what-the-compiler-writes.md) மற்றும் instructions என்ன செய்கின்றன என்று புரிந்துகொள்ளும் திறனே பயனுள்ளதாக இருக்கும்.
