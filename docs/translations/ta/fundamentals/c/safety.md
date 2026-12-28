### C-ல எப்படி safe-ஆ code எழுதுறது?

C program error இல்லாம compile ஆச்சு, run ஆகுது என்பதால code சரின்னு முடிவு பண்ணிட முடியாது. Undefined behavior மாதிரியான serious bugs இருந்தாலும் வெளியில எதுவும் தெரியாம இருக்கலாம். சில நல்ல பழக்கங்களும் tools-உம் இந்தத் தவறுகளைக் கண்டுபிடிக்க உதவும்.

**1. Array bounds-ஐ கவனிங்க.** முடிஞ்ச வரைக்கும் length-ஐ கையால எழுதாம array-ல இருந்தே elements எண்ணிக்கையைக் கணக்கிடுங்க. `n` elements இருந்தா கடைசி index `n - 1` தான். அதனால கீழே `<=` இல்லாம `<` பயன்படுத்துறோம். Object size-ஐ represent பண்ணுற standard unsigned type `size_t` array indexes-க்கும் அடிக்கடி பயன்படும்.

```c
int numbers[3] = {10, 20, 30};
size_t count = sizeof(numbers) / sizeof(numbers[0]);   // 3, calculated, not typed by hand

for (size_t i = 0; i < count; i++) {
    printf("%d\n", numbers[i]);
}
```

> `sizeof(numbers) / sizeof(numbers[0])` அந்த scope-ல `numbers` ஒரு array-ஆ இருக்கும்போது தான் size கொடுக்கும். சாதாரண array parameter-ஆ function-க்கு அனுப்பினா parameter pointer-ஆ adjust ஆகிடும்; `sizeof` இனி array size கொடுக்காது. Length-ஐ தனியா அனுப்புங்க.

**2. Access பண்ணுறதுக்கு முன்னாடியே check பண்ணுங்க.** User input, file அல்லது network மூலமா index வந்தா அது array-க்கு உள்ள இருக்கும்னு உறுதியா சொல்ல முடியாது. முதல்ல bounds check பண்ணிட்டு தான் access பண்ணணும்.

```c
int get_item(const int *arr, size_t len, size_t index, int *out) {
    if (index >= len) {
        return -1;          // report the error instead of reading out of bounds
    }
    *out = arr[index];
    return 0;
}
```

**3. Compiler warnings, runtime checks பயன்படுத்துங்க.** Warnings enable பண்ணி, sanitizers-கூட tests run பண்ணிப் பாருங்க. Program execute ஆகும்போது memory errors, பல வகையான undefined behavior-ஐ கண்டுபிடிக்க instrumentation சேர்க்கும் tools இவை.

```bash
gcc -Wall -Wextra -g -fsanitize=address,undefined main.c -o main
```

> [`-fsanitize=address`](https://en.wikipedia.org/wiki/AddressSanitizer) out-of-bounds reads/writes, use-after-free, memory leaks போன்றவைகளைக் கண்டுபிடிக்க உதவும். `-fsanitize=undefined` மூலம் [signed integer overflow](https://en.wikipedia.org/wiki/Integer_overflow), தவறான shifts மாதிரி problems தெரிய வரும். Valgrind-உம் ஒரு நல்ல option.
>
> இந்த tools பயன்படுத்தும்போது program மெதுவா ஓடலாம். அதனால development, testing நேரத்துல பயன்படுத்துறது நல்லது; final build-ல இல்ல.

**4. Undefined behavior ஏற்படுற மற்ற பொதுவான தவறுகளையும் தவிர்க்கணும்.**

- **Uninitialized variables:** variable-ல இருந்து read பண்ணுறதுக்கு முன்னாடி value கொடுங்க (`int x = 0;`).
- **Use after free:** memory release பண்ணிட்டா அதை மறுபடியும் access பண்ணாதீங்க. `free(p); p = NULL;` அந்த pointer தவறுதலா மறுபடியும் use ஆகுறதைத் தடுக்க உதவும்; அதே memory-ஐ சுட்டுற மற்ற pointers இதனால invalidated ஆகாது.
- **Allocation check:** `malloc()` return பண்ணுறது `NULL`-ஆன்னு எப்பவும் check பண்ணுங்க.
- **Signed integer overflow:** C-ல இது undefined behavior. Operation-க்கு முன்னாடி values check பண்ணுங்க. Wraparound வேணும்னா unsigned types பயன்படுத்தலாம்.
- **String copies:** `strcpy()`, `strcat()` பதிலா `snprintf()` மாதிரி bound கொடுக்கக்கூடிய operations பயன்படுத்துங்க. Destination buffer-வோட சரியான size கொடுத்து, output truncate ஆச்சான்னு check பண்ணுங்க.

C கத்துக்கும்போது இந்தப் பிரச்சனைகள்ல சிலவற்றை நீங்களே சந்திப்பீங்க. Code வேலை செய்யுற வரைக்கும் மாற்றிக்கிட்டே இருக்காம, தவறு முதல்ல ஏன் வந்துச்சுன்னு பாருங்க. Program memory-ஐ எப்படி பயன்படுத்துதுன்னு புரிஞ்சுக்க இது நல்ல வழி.
