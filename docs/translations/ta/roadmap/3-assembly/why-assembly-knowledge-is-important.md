### Assembly தெரிந்திருப்பது ஏன் முக்கியம்?

C போன்ற compiled language-இல் machine instructions generate செய்யும் வேலையை compiler-அருகில் விடுகிறோம். Source-இல் ஒரு operation-ஐ எப்படி எழுதினோமோ அப்படியே instructions generate ஆகும் என்று இல்லை. Assembly படிக்கத் தெரிந்தால் operation எப்படி implement ஆகியுள்ளது, function arguments எப்படி செல்கிறது, எப்போது memory access ஆகிறது என்பதைக் காணலாம்.

Performance-இல் இது நன்றாக தெரிய வரும். [this Stack Overflow discussion](https://stackoverflow.com/questions/11227809/why-is-conditional-processing-of-a-sorted-array-faster-than-of-an-unsorted-array)-இல் sorted array process செய்வது unsorted array-வை விட மிகவும் வேகமாக இருந்தது. இரண்டிலும் ஒரே values, கிட்டத்தட்ட ஒரே task தான். அப்போது நேரத்தில் ஏன் வித்தியாசம் வருகிறது?

அதற்கு முக்கியக் காரணங்களில் ஒன்று [branch prediction](https://en.wikipedia.org/wiki/Branch_predictor). CPU ஒரு branch எந்தப் பக்கம் செல்லும் என்று predict செய்து result வரும் வரை காத்திருக்காமல் instructions execute செய்ய ஆரம்பிக்கலாம். Prediction தவறானால் அந்த வேலையில் ஒரு பகுதியை discard செய்ய வேண்டி வரும்.

Compiler optimization செய்தால் data-dependent branch-ஏ generate ஆன assembly-இல் இல்லாமல் போகலாம். C source மட்டும் பார்த்து என்ன நடந்திருக்கும் என்று ஊகிப்பதை விட assembly, computer architecture தெரிந்துகொண்டால் உண்மையான output-ஐ investigate செய்யலாம்.

Debugging-இலும் assembly பயன்படும். Program crash ஆனால் invalid memory address-ஐ access செய்யும் instruction-இல் வந்து நிற்கலாம். அந்த instruction என்ன செய்கிறது என்று தெரிந்தால் original code-இல் எங்கு தவறு நடந்திருக்கும் என்று கண்டுபிடிக்க உதவும்.

Assembly-இல் பெரிய programs எழுதத் தெரிந்திருக்க வேண்டியதில்லை. Low-level programming-இல் பல வேலைகளுக்கு [read what the compiler generates](read-what-the-compiler-writes.md), instructions என்ன செய்கிறது என்று புரிந்துகொள்வதே பயனுள்ள skill.
