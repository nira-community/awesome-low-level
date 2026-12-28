### C உங்களிடம் என்ன எதிர்பார்க்கிறது?

High-level languages பலவற்றில் memory எப்போது allocate ஆகிறது, எப்போது release ஆகிறது என்பதைக் கவனிக்காமலேயே program எழுதலாம். ஆனால் C-இல், ஒரு pointer இன்னும் செல்லுபடியாகும் memory-ஐத் தான் காட்டுகிறதா என்பதை நீங்களே உறுதிப்படுத்த வேண்டும். இதில் தவறு நடந்தால் [invalid memory access](https://en.wikipedia.org/wiki/Segmentation_fault), [buffer overflows](https://en.wikipedia.org/wiki/Buffer_overflow), [memory leaks](https://en.wikipedia.org/wiki/Memory_leak), [undefined behavior](https://en.wikipedia.org/wiki/Undefined_behavior), [pointer-related bugs](https://en.wikipedia.org/wiki/Stale_pointer_bug) போன்ற பிரச்சினைகள் வரலாம்.

ஒரு array-இன் எல்லையைத் தாண்டி elements-ஐ அணுகும்போது என்ன நடக்கும் என்பதை இந்தச் சின்ன உதாரணத்தில் பார்க்கலாம்:

```c
int numbers[3] = {10, 20, 30};

for (int i = 0; i <= 3; i++) {   // bug: should be i < 3
    printf("%d\n", numbers[i]);  // numbers[3] is outside the array
}
```

> **தவறு எங்கே நடக்கிறது?** இந்த array-இல் மூன்று elements இருக்கின்றன; அவற்றின் indexes 0, 1, 2. ஆனால் loop கடைசியாக இயங்கும்போது `i`-இன் மதிப்பு 3 — `numbers[3]` என்பது நாம் உருவாக்கிய array-க்கு வெளியே இருக்கிறது. இந்தத் தவறை C கண்டுபிடித்து error காட்டும் என்ற உத்தரவாதம் இல்லை.
>
> இது undefined behavior என்பதால், program எப்படி நடந்துகொள்ளும் என்று உறுதியாகச் சொல்ல முடியாது. தவறான மதிப்பு வரலாம், crash ஆகலாம், அல்லது வெளியே எல்லாம் சரியாக வேலை செய்வது போலவும் தோன்றலாம். High-level languages பொதுவாக array bounds-ஐச் சரிபார்த்து [exception](https://en.wikipedia.org/wiki/Exception_handling) throw செய்யும். C-இல் சரியான index-ஐப் பயன்படுத்துவதை உறுதி செய்வது programmer-இன் பொறுப்பு.

C-இல் பாதுகாப்பாக code எழுதுவதற்கான SEI CERT C Coding Standard guidelines-இலும் இந்தத் தவறு விளக்கப்பட்டுள்ளது. Array bounds-ஐ மீறி memory அணுகுவது எப்படி நடக்கிறது, அதைத் தவிர்ப்பது எப்படி என்பதைக் கீழே உள்ள கட்டுரையில் படிக்கலாம்:

- **[SEI CERT C: ARR30-C. Do not form or use out-of-bounds pointers or array subscripts](https://cmu-sei.github.io/secure-coding-standards/sei-cert-c-coding-standard/rules/arrays-arr/arr30-c/#ARR30C.Donotformoruseoutofboundspointersorarraysubscripts-ImproperScaling)**
