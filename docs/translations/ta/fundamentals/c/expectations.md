### C உங்களிடம் என்ன எதிர்பார்க்கிறது?

High-level languages-இல் ஒரு memory allocation எப்போது valid-ஆக இருக்கிறது, pointer இன்னும் சரியான memory-ஐ தான் சுட்டிக் காட்டுகிறதா என்று பெரிதாக யோசிக்க வேண்டியிருக்காது. C-இல் அந்தப் பொறுப்பு உங்களிடம் வரும். கவனிக்காவிட்டால் [invalid memory access](https://en.wikipedia.org/wiki/Segmentation_fault), [buffer overflows](https://en.wikipedia.org/wiki/Buffer_overflow), [memory leaks](https://en.wikipedia.org/wiki/Memory_leak), [undefined behavior](https://en.wikipedia.org/wiki/Undefined_behavior), [pointer-related bugs](https://en.wikipedia.org/wiki/Stale_pointer_bug) போன்ற பிரச்சினைகள் வரலாம்.

ஒரு array-இல் இல்லாத index-ஐ access செய்யும் இந்தச் சிறிய example-ஐ பாருங்கள்:

```c
int numbers[3] = {10, 20, 30};

for (int i = 0; i <= 3; i++) {   // bug: should be i < 3
    printf("%d\n", numbers[i]);  // numbers[3] is outside the array
}
```

> **எங்கு தவறு நடக்கிறது?** Array-இல் மூன்று elements தான் இருக்கிறது. அதனால் 0, 1, 2 ஆகிய indexes மட்டும் valid. Loop கடைசியாக இயங்கும்போது `i` 3 ஆகும்; `numbers[3]` array-க்கு வெளியே போய்விடுகிறது. C இதற்கு கட்டாயமாக error கொடுக்கும் என்று நினைக்காதீர்கள்.
>
> இது undefined behavior. Program தவறான value print செய்யலாம், crash ஆகலாம், இன்று வேலை செய்தது போலத் தோன்றி நாளை தவறாகச் செயல்படலாம். High-level languages பொதுவாக இப்படிப்பட்ட access-ஐ கண்டுபிடித்து [exception](https://en.wikipedia.org/wiki/Exception_handling) throw செய்யும். C-இல் சரியாக access செய்யும் பொறுப்பு உங்களுடையது.

இது போன்ற தவறுகளைத் தவிர்க்க SEI CERT C Coding Standard guidelines கொடுக்கிறது. Array bounds-ஐ மீறி access எப்படி நடக்கிறது, அதை எப்படி தடுக்கலாம் என்று கீழே இருக்கும் article-இல் படிக்கலாம்:

- **[SEI CERT C: ARR30-C. Do not form or use out-of-bounds pointers or array subscripts](https://cmu-sei.github.io/secure-coding-standards/sei-cert-c-coding-standard/rules/arrays-arr/arr30-c/#ARR30C.Donotformoruseoutofboundspointersorarraysubscripts-ImproperScaling)**
