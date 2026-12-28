## 6. சிறிய projects உருவாக்குங்கள்

C மற்றும் அடிப்படை DSA கற்ற பிறகு சில programs சொந்தமாக உருவாக்குங்கள். File படிப்பது, memory allocate செய்வது, data-வை அமைப்பது, error ஏற்பட்டால் அதைக் கையாள்வது எனத் தனித்தனியாகக் கற்றவற்றை ஒன்றாகப் பயன்படுத்த இந்த projects உதவும்.

Dynamic array எடுத்துக்கொள்வோம். Allocate செய்யப்பட்ட memory-இல் குறிப்பிட்ட எண்ணிக்கை elements மட்டுமே வைக்க முடியும். இடம் தீர்ந்தால் மேலும் memory தேவைப்படும். அடுத்த element-க்கு மட்டும் இடம் கொடுக்கலாமா, அல்லது எதிர்காலத்தில் சேர்க்கப்படும் சில elements-க்கும் சேர்த்து அதிக இடம் ஒதுக்கலாமா? Allocation தோல்வியடைந்தால் என்ன செய்ய வேண்டும்? Data structure-ஐ நீங்களே எழுதும்போது இதுபோன்ற கேள்விகளுக்குப் பதில் தேட வேண்டியிருக்கும்.

C-இல் செய்யக்கூடிய சில ஆரம்ப projects கீழே உள்ளன. முதல் முயற்சியிலேயே முழுமையான application உருவாக்க வேண்டியதில்லை. Hex viewer எழுதினால் முதலில் file படித்து bytes-ஐக் காட்ட முடிந்தாலே போதும். GUI, file editing போன்ற வசதிகளைப் பின்னர் சேர்க்கலாம்.

- **Hex viewer:** ஒரு file-இல் உள்ள bytes-ஐ hexadecimal வடிவில் print செய்யுங்கள். File I/O, byte representation, output formatting ஆகியவற்றைப் பயிற்சி செய்யலாம்.
- **Dynamic array:** இடம் தீர்ந்தவுடன் வளரக்கூடிய array உருவாக்குங்கள். Memory allocate, resize, copy, free செய்வதைப் பயிற்சி செய்யலாம்.
- **Word counter:** Text file-இல் ஒவ்வொரு சொல்லும் எத்தனை முறை வருகிறது என்பதைக் கணக்கிடுங்கள். Strings, hash tables மற்றும் empty அல்லது எதிர்பாராத input-ஐக் கையாளப் பழகலாம்.

**Resources**

- **[Project Based Tutorials in C](https://github.com/nCally/Project-Based-Tutorials-in-C)**
- **[Build Your Own X](https://github.com/codecrafters-io/build-your-own-x)**
- **[AMUNIX : Custom Unix Shell Guide](https://github.com/Cryogenicboom/Amunix/blob/main/docs/Part0.md)**
