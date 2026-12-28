### C உங்ககிட்ட என்ன எதிர்பார்க்குது?

High-level languages-ல ஒரு memory allocation எப்ப valid-ஆ இருக்கு, pointer இன்னும் சரியான memory-ஐ தான் சுட்டிக் காட்டுதான்னு பெருசா யோசிக்க வேண்டியிருக்காது. C-ல அந்தப் பொறுப்பு உங்ககிட்ட வரும். கவனிக்கலனா [invalid memory access](https://en.wikipedia.org/wiki/Segmentation_fault), [buffer overflows](https://en.wikipedia.org/wiki/Buffer_overflow), [memory leaks](https://en.wikipedia.org/wiki/Memory_leak), [undefined behavior](https://en.wikipedia.org/wiki/Undefined_behavior), [pointer-related bugs](https://en.wikipedia.org/wiki/Stale_pointer_bug) மாதிரி பிரச்சனைகள் வரலாம்.

ஒரு array-ல இல்லாத index-ஐ access பண்ணுற இந்தச் சின்ன example-ஐ பாருங்க:

```c
int numbers[3] = {10, 20, 30};

for (int i = 0; i <= 3; i++) {   // bug: should be i < 3
    printf("%d\n", numbers[i]);  // numbers[3] is outside the array
}
```

> **எங்க தவறு நடக்குது?** Array-ல மூணு elements தான் இருக்கு. அதனால 0, 1, 2 ஆகிய indexes மட்டும் valid. Loop கடைசியா ஓடும்போது `i` 3 ஆகும்; `numbers[3]` array-க்கு வெளியே போயிடுது. C இதுக்கு கட்டாயமா error கொடுக்கும்னு நினைக்காதீங்க.
>
> இது undefined behavior. Program தவறான value print பண்ணலாம், crash ஆகலாம், இன்னைக்கு வேலை செய்த மாதிரி தெரிஞ்சு நாளைக்கு தவறா நடக்கலாம். High-level languages பொதுவா இப்படிப்பட்ட access-ஐ கண்டுபிடிச்சு [exception](https://en.wikipedia.org/wiki/Exception_handling) throw பண்ணும். C-ல சரியா access பண்ணுற பொறுப்பு உங்களுடையது.

இந்த மாதிரி தவறுகளைத் தவிர்க்க SEI CERT C Coding Standard guidelines கொடுக்குது. Array bounds-ஐ மீறி access எப்படி நடக்குது, அதை எப்படி தடுக்கலாம்னு கீழே இருக்கிற article-ல படிக்கலாம்:

- **[SEI CERT C: ARR30-C. Do not form or use out-of-bounds pointers or array subscripts](https://cmu-sei.github.io/secure-coding-standards/sei-cert-c-coding-standard/rules/arrays-arr/arr30-c/#ARR30C.Donotformoruseoutofboundspointersorarraysubscripts-ImproperScaling)**
