### C-இல் பாதுகாப்பாக code எழுதுவது எப்படி?

ஒரு C program error இல்லாமல் compile ஆகி, எதிர்பார்த்த output கொடுத்தாலும் அதன் code சரியாக இருக்கிறது என்று முடிவு செய்ய முடியாது. Undefined behavior ஏற்படுத்தும் தவறுகள் வெளியே தெரியாமல் இருக்கலாம். அவற்றை ஆரம்பத்திலேயே தவிர்க்கவும் கண்டறியவும் சில பழக்கங்களும் tools-உம் உதவும்.

**1. Array-இன் எல்லைகளைப் புரிந்துகொள்ளுங்கள்.** Array-இல் எத்தனை elements உள்ளன என்பதை முடிந்தவரை அதிலிருந்தே கணக்கிடுங்கள். `n` elements இருந்தால் கடைசி செல்லுபடியான index `n - 1`. அதனால்தான் கீழே உள்ள loop-இல் `<=`-க்குப் பதிலாக `<` பயன்படுத்துகிறோம். Object size-ஐக் குறிப்பிடப் பயன்படும் standard unsigned type `size_t`, indexes-க்கும் பொருந்தும்.

```c
int numbers[3] = {10, 20, 30};
size_t count = sizeof(numbers) / sizeof(numbers[0]);   // 3, calculated, not typed by hand

for (size_t i = 0; i < count; i++) {
    printf("%d\n", numbers[i]);
}
```

> `sizeof(numbers) / sizeof(numbers[0])` என்பது `numbers` அந்த scope-இல் உண்மையான array-ஆக இருக்கும்போது மட்டுமே அதன் length-ஐக் கொடுக்கும். Function-க்கு சாதாரண array parameter-ஆக அனுப்பும்போது அது pointer-ஆக மாறுகிறது. அப்போது `sizeof` முழு array-இன் size-ஐக் கொடுக்காது. Length-ஐத் தனியாக அனுப்ப வேண்டும்.

**2. அணுகுவதற்கு முன் index-ஐச் சரிபாருங்கள்.** Index user input, file அல்லது network data-இலிருந்து வந்திருந்தால் அதன் மதிப்பு என்னவாக இருக்கும் என்று முன்கூட்டியே தெரியாது. Array-இன் எல்லைக்குள் இருந்தால் மட்டுமே element-ஐ அணுகுங்கள்.

```c
int get_item(const int *arr, size_t len, size_t index, int *out) {
    if (index >= len) {
        return -1;          // report the error instead of reading out of bounds
    }
    *out = arr[index];
    return 0;
}
```

**3. Compiler warnings மற்றும் runtime checks பயன்படுத்துங்கள்.** Warnings-ஐ enable செய்து tests இயக்குங்கள். Sanitizers என்பது program இயங்கும்போது memory தொடர்பான தவறுகளையும் undefined behavior ஏற்படும் பல சூழல்களையும் கண்டறிய உதவும் tools.

```bash
gcc -Wall -Wextra -g -fsanitize=address,undefined main.c -o main
```

> [`-fsanitize=address`](https://en.wikipedia.org/wiki/AddressSanitizer) மூலம் array எல்லைக்கு வெளியே read, write செய்வது, விடுவிக்கப்பட்ட memory-ஐ மீண்டும் பயன்படுத்துவது, memory leaks போன்றவற்றைக் கண்டுபிடிக்கலாம். `-fsanitize=undefined` மூலம் [signed integer overflow](https://en.wikipedia.org/wiki/Integer_overflow) மற்றும் தவறான bit shifts போன்றவற்றைக் கண்டறியலாம். Valgrind-உம் இதற்குப் பயனுள்ள tool.
>
> இவற்றைப் பயன்படுத்தும்போது program மெதுவாக இயங்கலாம். எனவே development மற்றும் testing நேரத்தில் பயன்படுத்துவது பொருத்தமானது; final build-இல் பொதுவாக தேவையில்லை.

**4. Undefined behavior ஏற்படுத்தும் மற்ற பொதுவான தவறுகள்:**

- **Uninitialized variables:** variable-ஐ read செய்வதற்கு முன் அதற்கு மதிப்பு கொடுங்கள் (`int x = 0;`).
- **Use after free:** memory-ஐ release செய்த பிறகு அதை அணுகாதீர்கள். `free(p); p = NULL;` என்று எழுதுவது அந்த pointer-ஐத் தவறுதலாகப் பயன்படுத்துவதைத் தடுக்க உதவும். ஆனால் அதே memory-ஐக் குறிக்கும் மற்ற pointers தொடர்ந்து செல்லுபடியாகாது; அவை தானாக `NULL` ஆகாது.
- **Unchecked allocation:** `malloc()` memory கொடுக்க முடியாமல் `NULL` return செய்துள்ளதா என்பதைச் சரிபாருங்கள்.
- **Signed integer overflow:** C-இல் இது undefined behavior. Operation செய்வதற்கு முன் மதிப்புகளைச் சரிபாருங்கள். Wraparound தேவையென்றால் unsigned types பயன்படுத்தலாம்.
- **Unbounded string copies:** `strcpy()`, `strcat()` ஆகியவற்றுக்குப் பதிலாக அளவைக் கட்டுப்படுத்தும் `snprintf()` போன்ற functions பயன்படுத்துங்கள். Destination buffer-இன் உண்மையான size-ஐக் கொடுத்து, output முழுமையாக எழுதப்பட்டதா என்பதையும் சரிபாருங்கள்.

C கற்றுக்கொள்ளும்போது இவற்றில் பலவற்றை நீங்கள் சந்திக்கலாம். Code வேலை செய்யும் வரை மாற்றிக்கொண்டிருப்பதைவிட எந்தச் சூழலில் தவறு ஏற்பட்டது, ஏன் ஏற்பட்டது என்பதை கண்டறியுங்கள். Program memory-ஐப் பயன்படுத்தும் முறையைப் புரிந்துகொள்ள இந்த அனுபவம் உதவும்.
