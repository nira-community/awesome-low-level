## 6. சிறிய projects உருவாக்குங்கள்

C, basic DSA தெரிந்ததும் சில programs நீங்களே எழுதிப் பாருங்கள். File படிப்பது, memory allocate செய்வது, data எப்படி store செய்வது, error வந்தால் என்ன செய்வது என்று தனித்தனியாக படித்த கருத்துகளை ஒரே இடத்தில் பயன்படுத்தலாம்.

Dynamic array example எடுத்துக்கலாம். இப்போது allocate செய்த memory-இல் குறிப்பிட்ட அளவு elements தான் வைக்க முடியும். இடம் தீர்ந்தால் இன்னும் memory வேண்டும். அடுத்த element-க்கு மட்டும் இடம் allocate செய்வீர்களா, அடுத்த சில insertions-க்கும் சேர்த்து பெரிதாக allocate செய்வீர்களா? Allocation fail ஆனால்? சொந்த implementation செய்யும்போது தான் இந்தக் கேள்விகள் அனைத்தும் வரும்.

கீழே C-இல் செய்து பார்க்க சில யோசனைகள். முதலில் முழுமையான application உருவாக்க வேண்டும் என்று நினைக்காதீர்கள். Hex viewer என்றால் GUI, file editing அனைத்தும் பின்னர்; இப்போது file படித்து bytes display செய்ய வைத்தாலே போதும்.

- **Hex viewer:** File படித்து bytes-ஐ hexadecimal-இல் print செய்யுங்கள். File I/O, byte representation, output formatting practice செய்யலாம்.
- **Dynamic array:** இடம் தீரும்போது grow ஆகும் array உருவாக்குங்கள். Allocate, resize, copy, free செய்வது கற்றுக்கொள்ளலாம்.
- **Word counter:** Text file-இல் ஒவ்வொரு word எத்தனை முறை வருகிறது என்று count செய்யுங்கள். Strings, hash tables, empty அல்லது unusual input-ஐ handle செய்ய practice கிடைக்கும்.

**Resources**

- **[Project Based Tutorials in C](https://github.com/nCally/Project-Based-Tutorials-in-C)**
- **[Build Your Own X](https://github.com/codecrafters-io/build-your-own-x)**
- **[AMUNIX : Custom Unix Shell Guide](https://github.com/Cryogenicboom/Amunix/blob/main/docs/Part0.md)**
