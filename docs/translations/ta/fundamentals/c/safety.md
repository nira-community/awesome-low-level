### C-இல் பாதுகாப்பாக code எழுதுவது எப்படி?

C program error இல்லாமல் compile ஆகி இயங்குகிறது என்பதால் code சரி என்று முடிவு செய்ய முடியாது. Undefined behavior போன்ற serious bugs இருந்தாலும் வெளியில் எதுவும் தெரியாமல் இருக்கலாம். சில நல்ல பழக்கங்களும் tools-உம் இந்தத் தவறுகளைக் கண்டுபிடிக்க உதவும்.

**1. Array bounds-ஐ கவனியுங்கள்.** முடிந்த வரை length-ஐ கையால் எழுதாமல் array-இல் இருந்தே elements எண்ணிக்கையைக் கணக்கிடுங்கள். `n` elements இருந்தால் கடைசி index `n - 1` தான். அதனால் கீழே `<=` இல்லாமல் `<` பயன்படுத்துகிறோம். Object size-ஐ represent செய்யும் standard unsigned type `size_t` array indexes-க்கும் அடிக்கடி பயன்படும்.

```c
int numbers[3] = {10, 20, 30};
size_t count = sizeof(numbers) / sizeof(numbers[0]);   // 3, calculated, not typed by hand

for (size_t i = 0; i < count; i++) {
    printf("%d\n", numbers[i]);
}
```

> `sizeof(numbers) / sizeof(numbers[0])` அந்த scope-இல் `numbers` ஒரு array-ஆக இருக்கும்போது தான் size கொடுக்கும். சாதாரண array parameter-ஆக function-க்கு அனுப்பினால் parameter pointer-ஆக adjust ஆகிவிடும்; `sizeof` இனி array size கொடுக்காது. Length-ஐ தனியாக அனுப்புங்கள்.

**2. Access செய்வதற்கு முன்பே சரிபாருங்கள்.** User input, file அல்லது network மூலம் index வந்தால் அது array-க்கு உள்ள இருக்கும் என்று உறுதியாக சொல்ல முடியாது. முதலில் bounds சரிபார்த்துட்டு தான் access செய்ய வேண்டும்.

```c
int get_item(const int *arr, size_t len, size_t index, int *out) {
    if (index >= len) {
        return -1;          // report the error instead of reading out of bounds
    }
    *out = arr[index];
    return 0;
}
```

**3. Compiler warnings, runtime checks பயன்படுத்துங்கள்.** Warnings enable செய்து, sanitizers-உடன் tests run செய்து பாருங்கள். Program execute ஆகும்போது memory errors, பல வகையான undefined behavior-ஐ கண்டுபிடிக்க instrumentation சேர்க்கும் tools இவை.

```bash
gcc -Wall -Wextra -g -fsanitize=address,undefined main.c -o main
```

> [`-fsanitize=address`](https://en.wikipedia.org/wiki/AddressSanitizer) out-of-bounds reads/writes, use-after-free, memory leaks போன்றவைகளைக் கண்டுபிடிக்க உதவும். `-fsanitize=undefined` மூலம் [signed integer overflow](https://en.wikipedia.org/wiki/Integer_overflow), தவறான shifts போன்ற சிக்கல்கள் தெரிய வரும். Valgrind-உம் ஒரு நல்ல option.
>
> இந்த tools பயன்படுத்தும்போது program மெதுவாக இயங்கலாம். அதனால் development, testing நேரத்தில் பயன்படுத்துவது நல்லது; final build-இல் இல்லை.

**4. Undefined behavior ஏற்படும் மற்ற பொதுவான தவறுகளையும் தவிர்க்க வேண்டும்.**

- **Uninitialized variables:** variable-இல் இருந்து read செய்வதற்கு முன்பு value கொடுங்கள் (`int x = 0;`).
- **Use after free:** memory release செய்துவிட்டால் அதை மீண்டும் access செய்யாதீர்கள். `free(p); p = NULL;` அந்த pointer தவறுதலாக மீண்டும் use ஆவதைத் தடுக்க உதவும்; அதே memory-ஐ சுட்டிக்காட்டும் மற்ற pointers இதனால் invalidated ஆகாது.
- **Allocation check:** `malloc()` return செய்வது `NULL`-என்று எப்போதும் சரிபாருங்கள்.
- **Signed integer overflow:** C-இல் இது undefined behavior. Operation-க்கு முன்பு values சரிபாருங்கள். Wraparound வேண்டுமென்றால் unsigned types பயன்படுத்தலாம்.
- **String copies:** `strcpy()`, `strcat()` பதிலாக `snprintf()` போன்ற bound கொடுக்கக்கூடிய operations பயன்படுத்துங்கள். Destination buffer-இன் சரியான size கொடுத்து, output truncate ஆனதா என்று சரிபாருங்கள்.

C கற்றுக்கொள்ளும்போது இந்தப் பிரச்சினைகளில் சிலவற்றை நீங்களே சந்திப்பீர்கள். Code வேலை செய்யும் வரை மாற்றிக்கொண்டே இல்லாமல், தவறு முதலில் ஏன் வந்தது என்று பாருங்கள். Program memory-ஐ எப்படி பயன்படுத்துகிறது என்று புரிந்துகொள்ள இது நல்ல வழி.
