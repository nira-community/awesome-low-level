### C உங்களிடம் என்ன எதிர்பார்க்கிறது?

High-level languages பலவற்றில் memory எப்போது allocate செய்யப்படுகிறது, எப்போது release செய்யப்படுகிறது என்பவற்றை நீங்கள் கவனிக்காமல் program எழுத முடியும். C-இல் ஒரு pointer இன்னும் செல்லுபடியாகும் memory-ஐக் குறிக்கிறதா என்பதையும் நீங்களே உறுதிப்படுத்த வேண்டும். இதில் தவறு ஏற்பட்டால் [invalid memory access](https://en.wikipedia.org/wiki/Segmentation_fault), [buffer overflows](https://en.wikipedia.org/wiki/Buffer_overflow), [memory leaks](https://en.wikipedia.org/wiki/Memory_leak), [undefined behavior](https://en.wikipedia.org/wiki/Undefined_behavior), [pointer-related bugs](https://en.wikipedia.org/wiki/Stale_pointer_bug) போன்ற பிரச்சினைகள் வரலாம்.

Array-இல் உள்ள elements-ஐ அதன் எல்லைக்கு வெளியே சென்று அணுகும்போது என்ன நடக்கிறது என்பதை இந்தச் சிறிய உதாரணத்தில் பார்க்கலாம்:

```c
int numbers[3] = {10, 20, 30};

for (int i = 0; i <= 3; i++) {   // bug: should be i < 3
    printf("%d\n", numbers[i]);  // numbers[3] is outside the array
}
```

> **தவறு எங்கு ஏற்படுகிறது?** இந்த array-இல் மூன்று elements உள்ளன. அவற்றின் indexes 0, 1, 2. ஆனால் loop கடைசியாக இயங்கும்போது `i`-இன் மதிப்பு 3; `numbers[3]` என்பது நாம் உருவாக்கிய array-க்கு வெளியே உள்ளது. இந்தத் தவறை C கண்டுபிடித்து error கொடுக்கும் என்ற உத்தரவாதம் இல்லை.
>
> இது undefined behavior என்பதால் program எப்படி நடந்துகொள்ளும் என்று உறுதியாகக் கூற முடியாது. தவறான மதிப்பு கிடைக்கலாம், crash ஆகலாம், அல்லது சரியாக வேலை செய்வது போலத் தோன்றலாம். High-level languages பொதுவாக array bounds-ஐச் சரிபார்த்து [exception](https://en.wikipedia.org/wiki/Exception_handling) throw செய்யும். C-இல் சரியான index பயன்படுத்துவதை உறுதிப்படுத்துவது programmer-இன் பொறுப்பு.

C-இல் பாதுகாப்பாக code எழுதுவதற்கான SEI CERT C Coding Standard guidelines-இல் இந்தத் தவறும் விளக்கப்பட்டுள்ளது. Array bounds-ஐ மீறி memory அணுகுவது எப்படி ஏற்படுகிறது, அதைத் தடுப்பது எப்படி என்பதைக் கீழே உள்ள கட்டுரையில் படிக்கலாம்:

- **[SEI CERT C: ARR30-C. Do not form or use out-of-bounds pointers or array subscripts](https://cmu-sei.github.io/secure-coding-standards/sei-cert-c-coding-standard/rules/arrays-arr/arr30-c/#ARR30C.Donotformoruseoutofboundspointersorarraysubscripts-ImproperScaling)**
