## 6. சிறிய projects உருவாக்குங்கள்

C மற்றும் அடிப்படை DSA கற்ற பிறகு, சில programs-ஐ நீங்களே உருவாக்கிப் பாருங்கள். File படிப்பது, memory allocate செய்வது, data-வை அமைப்பது, error வந்தால் அதைக் கையாள்வது — இப்படித் தனித்தனியாகக் கற்ற எல்லாவற்றையும் ஒன்றாக இணைத்துப் பார்க்க இந்த projects உதவும்.

Dynamic array-ஐ உதாரணமாக எடுத்துக்கொள்வோம். Allocate செய்த memory-இல் ஒரு குறிப்பிட்ட எண்ணிக்கை elements மட்டும்தான் வைக்க முடியும். இடம் தீர்ந்துவிட்டால் இன்னும் memory தேவைப்படும். அப்போது அடுத்த ஒரே element-க்கு மட்டும் இடம் ஒதுக்கலாமா, அல்லது இனி சேர்க்கப்போகும் சில elements-க்கும் சேர்த்துக் கொஞ்சம் கூடுதல் இடம் ஒதுக்கலாமா? Allocation தோல்வியடைந்தால் என்ன செய்ய வேண்டும்? நீங்களே ஒரு data structure எழுதும்போது, இந்த மாதிரியான கேள்விகளை நீங்களே யோசித்துப் பதில் கண்டுபிடிக்க வேண்டும்.

C-இல் தொடங்குவதற்குச் சில சிறிய projects கீழே இருக்கின்றன. முதல் முயற்சியிலேயே முழுமையான application உருவாக்க வேண்டும் என்ற அவசியமில்லை. உதாரணமாக hex viewer செய்தால், முதலில் file படித்து அதன் bytes-ஐக் காட்ட முடிந்தாலே போதும்; GUI, file editing போன்ற வசதிகளைப் பிறகு சேர்த்துக்கொள்ளலாம்.

- **Hex viewer:** ஒரு file-இல் உள்ள bytes-ஐ hexadecimal வடிவில் print செய்யுங்கள். File I/O, byte representation, output formatting — இவற்றைப் பயிற்சி செய்யலாம்.
- **Dynamic array:** இடம் தீர்ந்ததும் தானாக வளரும் array உருவாக்குங்கள். Memory allocate, resize, copy, free செய்வதையெல்லாம் பயிற்சி செய்யலாம்.
- **Word counter:** ஒரு text file-இல் ஒவ்வொரு சொல்லும் எத்தனை முறை வருகிறது என்று கணக்கிடுங்கள். Strings, hash tables, அத்துடன் empty அல்லது எதிர்பாராத input-ஐக் கையாளப் பழகலாம்.

**Resources**

- **[Project Based Tutorials in C](https://github.com/nCally/Project-Based-Tutorials-in-C)**
- **[Build Your Own X](https://github.com/codecrafters-io/build-your-own-x)**
- **[AMUNIX : Custom Unix Shell Guide](https://github.com/Cryogenicboom/Amunix/blob/main/docs/Part0.md)**
