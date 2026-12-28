### C உங்ககிட்ட என்ன எதிர்பார்க்குது?

பல high-level மொழிகளில், ஒரு குறிப்பிட்ட ஒதுக்கீட்டின் ஆயுட்காலம் அல்லது ஒரு pointer இன்னும் செல்லுபடியாகும் memory-ஐக் குறிக்கிறதா என்பது போன்ற விஷயங்களில் நீங்க கவலைப்பட வேண்டியிருந்திருக்காது. ஆனால் C-இல் programming ஆகும்போது, இவற்றில் பெரும்பாலானவை உங்கள் பொறுப்பாகிவிடுகின்றன. நீங்க கவனமாக இல்லாவிட்டால், [invalid memory access](https://en.wikipedia.org/wiki/Segmentation_fault), [buffer overflows](https://en.wikipedia.org/wiki/Buffer_overflow), [memory leaks](https://en.wikipedia.org/wiki/Memory_leak), [undefined behavior](https://en.wikipedia.org/wiki/Undefined_behavior), மற்றும் [pointer-related bugs](https://en.wikipedia.org/wiki/Stale_pointer_bug) போன்ற problemகளை நீங்க எதிர்கொள்ள நேரிடும்.

இந்தப் பிழைகள் எப்படி எளிதாக எழக்கூடும் என்பதற்கு, எல்லை மீறிய array அணுகல் ஒரு எளிய example-ஆும்:

```c
int numbers[3] = {10, 20, 30};

for (int i = 0; i <= 3; i++) {   // bug: should be i < 3
    printf("%d\n", numbers[i]);  // numbers[3] is outside the array
}
```

> **என்ன தவறு நடக்கிறது:** நாம மூன்று கூறுகளைக் கொண்ட ஒரு array-ஐ அறிவித்துள்ளோம், அதாவது செல்லுபடியாகும் குறியீடுகள் 0, 1 மற்றும் 2 ஆகும். loop-இன் கடைசி மறுஆவலில், `i` என்பது 3, எனவே நாம `numbers[3]`-ஐ அணுக முயற்சிக்கிறோம், இது array-க்கு வெளியே உள்ளது. C நடக்கும்போது உங்களுக்கு ஒரு பிழை கிடைக்கும் என்பதை இது உத்தரவாதம் செய்யாது.
>
> அணுகல் undefined behaviorயில் விளைவதால், program குப்பையை அச்சிடலாம், processorழக்கலாம், அல்லது ஒரு நாள் நன்றாக வேலை பண்ணுறது போல் தோன்றி அடுத்த நாள் பழுதாகிவிடலாம். high-level மொழிகள் பொதுவா இதைக் கண்டறிந்து ஒரு [exception](https://en.wikipedia.org/wiki/Exception_handling)-ஐ வீசுகின்றன, அதேசமயம் C நீங்க அதைச் சரியாச் செய்வீர்கள் என்று நம்புகிறது.

இந்த குறிப்பிட்ட பிழை SEI CERT C குறியீட்டுத் தரநிலையின் கீழ் வருகிறது, இது பாதுகாப்பான C code-ஐ எழுதுவதற்கான வழிகாட்டுதல்களைக் கொண்டுள்ளது. பின்வரும் கட்டுரை, எல்லை மீறிய அணுகல் எப்படி ஏற்படலாம் மற்றும் அதைத் தவிர்ப்பது எப்படி என்பதை விளக்குகிறது:

- **[SEI CERT C: ARR30-C. Do not form or use out-of-bounds pointers or array subscripts](https://cmu-sei.github.io/secure-coding-standards/sei-cert-c-coding-standard/rules/arrays-arr/arr30-c/#ARR30C.Donotformoruseoutofboundspointersorarraysubscripts-ImproperScaling)**
