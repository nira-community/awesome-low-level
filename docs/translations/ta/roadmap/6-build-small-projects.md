## 6. சின்ன projects உருவாக்குங்க

C, basic DSA தெரிஞ்சதும் சில programs நீங்களே எழுதிப் பாருங்க. File படிக்குறது, memory allocate பண்ணுறது, data எப்படி store பண்ணுறது, error வந்தா என்ன பண்ணுறது என்று தனித்தனியா படிச்ச concepts-ஐ ஒரே இடத்துல பயன்படுத்தலாம்.

Dynamic array example எடுத்துக்கலாம். இப்ப allocate பண்ணின memory-ல குறிப்பிட்ட அளவு elements தான் வைக்க முடியும். இடம் தீர்ந்தா இன்னும் memory வேணும். அடுத்த element-க்கு மட்டும் இடம் allocate பண்ணுவீங்களா, அடுத்த சில insertions-க்கும் சேர்த்து பெருசா allocate பண்ணுவீங்களா? Allocation fail ஆனா? சொந்த implementation பண்ணும்போது தான் இந்தக் கேள்விகள் எல்லாம் வரும்.

கீழே C-ல பண்ணிப் பார்க்க சில ideas. முதல்ல முழுமையான application உருவாக்கணும்னு நினைக்காதீங்க. Hex viewer-னா GUI, file editing எல்லாம் பின்னாடி; இப்ப file படிச்சு bytes display பண்ண வச்சாலே போதும்.

- **Hex viewer:** File படிச்சு bytes-ஐ hexadecimal-ல print பண்ணுங்க. File I/O, byte representation, output formatting practice பண்ணலாம்.
- **Dynamic array:** இடம் தீரும்போது grow ஆகுற array உருவாக்குங்க. Allocate, resize, copy, free பண்ணுறது கத்துக்கலாம்.
- **Word counter:** Text file-ல ஒவ்வொரு word எத்தனை தடவை வருதுன்னு count பண்ணுங்க. Strings, hash tables, empty அல்லது unusual input-ஐ handle பண்ண practice கிடைக்கும்.

**Resources**

- **[Project Based Tutorials in C](https://github.com/nCally/Project-Based-Tutorials-in-C)**
- **[Build Your Own X](https://github.com/codecrafters-io/build-your-own-x)**
- **[AMUNIX : Custom Unix Shell Guide](https://github.com/Cryogenicboom/Amunix/blob/main/docs/Part0.md)**
