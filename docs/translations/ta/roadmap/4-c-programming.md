## 4. C Programming

<img width="150" alt="c_512x512" src="https://github.com/user-attachments/assets/4b52552b-d591-4bf8-9d59-64f2e86d61cc" />

இதுவரை computer மற்றும் CPU instructions பற்றிப் பார்த்தோம். C-இல் code எழுதும்போது இந்தக் கருத்துகளை நேரடியாகப் பயன்படுத்துவீர்கள். Pointer இருந்தால், memory-இல் இருக்கும் ஒரு object-ஐ அதன் address வழியாகவே அணுக முடியும். ஒரு function-இன் assembly output-ஐப் பார்த்தால், சில local variables எப்படி [stack frame](https://en.wikipedia.org/wiki/Call_stack#Structure)-இல் சேமிக்கப்படுகின்றன என்பதும் தெரியும். முன்பு பார்த்த hardware பகுதிகள், C-இன் இந்த விஷயங்களைப் புரிந்துகொள்ள நல்ல உதவியாக இருக்கும்.

இந்த roadmap ஏன் C-இல் தொடங்குகிறது என்பதை [C ஏன் கற்க வேண்டும்?](../fundamentals/c/README.md) மற்றும் [C vs C++](../fundamentals/c/c-vs-cpp.md) பகுதிகளில் பார்க்கலாம்.

C கற்கும்போது pointers, [pointer arithmetic](https://en.wikipedia.org/wiki/Pointer_(computer_programming)#C), arrays, structs — இவற்றில் கொஞ்சம் கூடுதல் கவனம் கொடுங்கள். உதாரணமாக, `int *` pointer-க்கு 1 கூட்டினால் address ஒரே ஒரு byte மட்டும் நகராது — அடுத்த `int` object-இன் address-க்கு நகரும். இதைப் புரிந்துகொள்ள, வெவ்வேறு types memory-இல் எப்படி அமைந்திருக்கின்றன என்று தெரிந்திருக்க வேண்டும். Padding, alignment, stack மற்றும் heap-க்கு உள்ள வேறுபாடு — இவற்றையும் படியுங்கள்.

Program-இல் memory-ஐ நீங்களே allocate செய்யத் தொடங்கும்போது, எது இன்னும் பயன்பாட்டில் இருக்கிறது, எதை எப்போது release செய்ய வேண்டும் என்பதைக் கவனமாகப் பார்த்துக்கொள்ள வேண்டும். Data representation மற்றும் [bitwise operations](https://en.wikipedia.org/wiki/Bitwise_operation) மூலம் ஒரு value-இல் இருக்கும் தனித்தனி bits-ஐக் கையாளப் பழகுங்கள். Undefined behavior மற்றும் [C-இல் நடக்கும் பொதுவான தவறுகள்](../fundamentals/c/expectations.md) பற்றியும் படியுங்கள் — இவற்றில் பல தவறுகள் compile error காட்டாது; program இயங்கும்போதுதான் வெளியே தெரியும்.

C course முடியும் வரை காத்திருந்துதான் [C programs-ஐ build செய்து debug செய்வதைக்](build-and-debug-c.md) கற்க வேண்டும் என்றில்லை. ஆரம்ப programs வேலை செய்யாதபோதே compiler, debugger வழியாகக் காரணத்தைக் கண்டுபிடிக்கப் பழகுங்கள். ஒரு function எப்படி வேலை செய்கிறது என்று புரிந்ததும், [compiler உருவாக்கும் assembly](3-assembly/read-what-the-compiler-writes.md)-ஐத் திறந்து நீங்கள் கற்றுக்கொண்ட hardware கருத்துகளுடன் ஒப்பிட்டுப் பாருங்கள்.

**Resources**

- **[All Resources of C Language](https://www.c-language.org/resources)**
- **[Beej's Guide to C Programming](https://beej.us/guide/bgc/)**
- **[C FAQ](https://c-faq.com/)**
- **[Dive into Systems](https://diveintosystems.org/book/)**
- **[C Interfaces and Implementations](https://github.com/drh/cii)**
