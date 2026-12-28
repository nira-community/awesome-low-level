### Compiler generate பண்ணுற code-ஐ படிங்க

சில C programs எழுதி compile பண்ணிப் பழகியதும் [assembly example from earlier](README.md)-க்கு திரும்பி வாங்க. C function-ல என்ன நடக்குதுன்னு ஏற்கனவே தெரிஞ்சிருந்தா அதே operation assembly-ல எப்படி இருக்குன்னு பார்ப்பது சுலபம். Example-ல இருந்த `add` function-ஐ `add.c`-ல save பண்ணி இதை முயற்சி பண்ணுங்க:

```bash
gcc -S -O1 -masm=intel add.c -o add.s   # writes the assembly to add.s
```

> `-S` GCC-ஐ assembly generate பண்ணிட்டு நிறுத்த சொல்லுது. `-O1` optimization enable பண்ணும்; `-O0`-வை விட output சின்னதாவும் படிக்க சுலபமாவும் இருக்கலாம். `-masm=intel` x86 assembly-க்கு Intel syntax கொடுக்கும். கடைசி flag x86-க்கு மட்டும்; ARM, RISC-V-ல அதை நீக்கிட்டு அந்த architecture output பாருங்க.

Browser-ல Compiler Explorer மூலமாவும் இதைப் பரிசோதிக்கலாம். ஒரு பக்கம் C source, இன்னொரு பக்கம் assembly தெரியும். Optimization level மாற்றிப் பாருங்க, function-ல ஒரு பகுதியை மாற்றுங்க. சில C changes assembly-ல பெருசா வித்தியாசம் காட்டாது; அதே C source optimization போட்டா ரொம்ப வேற மாதிரி assembly கொடுக்கலாம்.

- **[Compiler Explorer](https://godbolt.org/)**
