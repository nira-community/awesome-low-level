### Compiler generate செய்யும் code-ஐப் படிப்பது

சில C programs எழுதி compile செய்து பழகியதும் [assembly example from earlier](README.md)-க்கு திரும்பி வாருங்கள். C function-இல் என்ன நடக்கிறது என்று ஏற்கனவே தெரிந்திருந்தால் அதே operation assembly-இல் எப்படி இருக்கிறது என்று பார்ப்பது எளிது. Example-இல் இருந்த `add` function-ஐ `add.c`-இல் save செய்து இதை முயற்சி செய்யுங்கள்:

```bash
gcc -S -O1 -masm=intel add.c -o add.s   # writes the assembly to add.s
```

> `-S` GCC-ஐ assembly generate செய்துவிட்டு நிறுத்த சொல்கிறது. `-O1` optimization enable செய்யும்; `-O0`-வை விட output சிறியதாகவும் படிக்க எளிதாகவும் இருக்கலாம். `-masm=intel` x86 assembly-க்கு Intel syntax கொடுக்கும். கடைசி flag x86-க்கு மட்டும்; ARM, RISC-V-இல் அதை நீக்கிவிட்டு அந்த architecture output பாருங்கள்.

Browser-இல் Compiler Explorer மூலமாகவும் இதைப் பரிசோதிக்கலாம். ஒரு பக்கம் C source, இன்னொரு பக்கம் assembly தெரியும். Optimization level மாற்றிப் பாருங்கள், function-இல் ஒரு பகுதியை மாற்றுங்கள். சில C changes assembly-இல் பெரிதாக வித்தியாசம் காட்டாது; அதே C source optimization போட்டால் மிகவும் வேறு விதமாக assembly கொடுக்கலாம்.

- **[Compiler Explorer](https://godbolt.org/)**
