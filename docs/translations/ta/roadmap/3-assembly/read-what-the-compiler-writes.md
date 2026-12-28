### Compiler எழுதும் code-ஐப் படிப்பது

சில C programs எழுதிப் compile செய்து பார்த்த பிறகு, [முந்தைய assembly உதாரணத்திற்கு](README.md) மீண்டும் வந்து பாருங்கள். நமக்கு ஏற்கனவே தெரிந்த ஒரு C operation, assembly-இல் எப்படி மாறுகிறது என்று பார்ப்பது மிகவும் உதவும். அந்த உதாரணத்திலிருந்த `add` function-ஐ `add.c` என்ற file-இல் சேமித்து, இந்த command-ஐ முயற்சி செய்து பாருங்கள்:

```bash
gcc -S -O1 -masm=intel add.c -o add.s   # writes the assembly to add.s
```

> `-S` flag கொடுத்தால், GCC assembly உருவாக்கியவுடன் நின்றுவிடும். `-O1` optimization இயக்குவதால் `-O0`-வை விட output சுருக்கமாகவும் படிக்க எளிதாகவும் இருக்கலாம். `-masm=intel` x86-க்கு Intel syntax பயன்படுத்தச் சொல்லும் — ARM அல்லது RISC-V machine-இல் அந்தக் கடைசி flag இல்லாமலேயே அதற்கான assembly-ஐப் பார்க்கலாம்.

Browser-லேயே Compiler Explorer மூலமாகவும் இதைச் சோதித்துப் பார்க்கலாம். ஒரு பக்கத்தில் C code, இன்னொரு பக்கத்தில் assembly output தெரியும். Optimization level-ஐயோ அல்லது function-இன் ஒரு பகுதியையோ மாற்றிப் பாருங்கள். சில நேரம் C code-ஐ மாற்றினாலும் machine instructions பெரிதாக மாறாது; சில நேரம் ஒரே C code-க்கு optimization இயக்கினால் முற்றிலும் வேறுபட்ட assembly வரும்.

- **[Compiler Explorer](https://godbolt.org/)**
