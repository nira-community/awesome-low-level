### Compiler generate செய்யும் code-ஐப் படிப்பது

சில C programs எழுதிப் compile செய்த பிறகு [முந்தைய assembly உதாரணம்](README.md)-க்குத் திரும்பிப் பாருங்கள். நமக்கு ஏற்கனவே புரிந்த C operation assembly-இல் எப்படி எழுதப்படுகிறது என்பதைக் காண்பது பயனுள்ளதாக இருக்கும். அந்த உதாரணத்திலுள்ள `add` function-ஐ `add.c` என்ற file-இல் சேமித்து இந்த commands-ஐ முயற்சியுங்கள்:

```bash
gcc -S -O1 -masm=intel add.c -o add.s   # writes the assembly to add.s
```

> `-S` flag மூலம் GCC assembly உருவாக்கியவுடன் நிறுத்தப்படுகிறது. `-O1` optimization-ஐ enable செய்வதால் `-O0`-வைவிட output சுருக்கமாகவும் படிக்க எளிதாகவும் இருக்கலாம். `-masm=intel` x86-க்கு Intel syntax பயன்படுத்தச் சொல்கிறது. ARM அல்லது RISC-V machine-இல் அந்தக் கடைசி flag-ஐக் கொடுக்காமல் அதற்குரிய assembly-ஐப் பாருங்கள்.

Browser-இல் Compiler Explorer மூலமும் இதைச் சோதிக்கலாம். ஒரு பக்கத்தில் C code, மற்றொரு பக்கத்தில் assembly output தெரியும். Optimization level அல்லது function-இன் ஒரு பகுதியை மாற்றிப் பாருங்கள். C code மாறினாலும் machine instructions பெரிதாக மாறாமல் இருக்கலாம்; சில நேரம் ஒரே C code optimization enable செய்தால் முற்றிலும் வேறுபட்ட assembly உருவாக்கலாம்.

- **[Compiler Explorer](https://godbolt.org/)**
