### Assembly தெரிஞ்சிருக்கிறது ஏன் முக்கியம்?

C மாதிரியான compiled language-ல machine instructions generate பண்ணுற வேலையை compiler-கிட்ட விட்டுடுறோம். Source-ல ஒரு operation-ஐ எப்படி எழுதினோமோ அப்படியே instructions generate ஆகும்னு இல்லை. Assembly படிக்கத் தெரிஞ்சா operation எப்படி implement ஆயிருக்கு, function arguments எப்படி போகுது, எப்ப memory access ஆகுது என்பதைக் காணலாம்.

Performance-ல இது நல்லா தெரிய வரும். [this Stack Overflow discussion](https://stackoverflow.com/questions/11227809/why-is-conditional-processing-of-a-sorted-array-faster-than-of-an-unsorted-array)-ல sorted array process பண்ணுறது unsorted array-வை விட ரொம்ப வேகமா இருந்தது. ரெண்டுலயும் ஒரே values, கிட்டத்தட்ட ஒரே task தான். அப்ப நேரத்துல ஏன் வித்தியாசம் வருது?

அதுக்கு முக்கியக் காரணங்கள்ல ஒண்ணு [branch prediction](https://en.wikipedia.org/wiki/Branch_predictor). CPU ஒரு branch எந்தப் பக்கம் போகும்னு predict பண்ணி result வர்ற வரைக்கும் காத்திருக்காம instructions execute பண்ண ஆரம்பிக்கலாம். Prediction தவறானா அந்த வேலையில ஒரு பகுதியை discard பண்ண வேண்டி வரும்.

Compiler optimization பண்ணினா data-dependent branch-ஏ generate ஆன assembly-ல இல்லாம போகலாம். C source மட்டும் பார்த்து என்ன நடந்திருக்கும் என்று guess பண்ணுறதை விட assembly, computer architecture தெரிஞ்சுக்கிட்டா actual output-ஐ investigate பண்ணலாம்.

Debugging-லயும் assembly பயன்படும். Program crash ஆச்சுன்னா invalid memory address-ஐ access பண்ணுற instruction-ல வந்து நிற்கலாம். அந்த instruction என்ன பண்ணுதுன்னு தெரிஞ்சா original code-ல எங்க தப்பு நடந்திருக்கும் என்று கண்டுபிடிக்க உதவும்.

Assembly-ல பெரிய programs எழுதத் தெரிஞ்சிருக்க வேண்டியதில்லை. Low-level programming-ல பல வேலைகளுக்கு [read what the compiler generates](read-what-the-compiler-writes.md), instructions என்ன செய்கிறது என்று புரிஞ்சுக்குறதே பயனுள்ள skill.
