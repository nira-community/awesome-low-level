### C-இல் பாதுகாப்பாக code எழுதுவது எப்படி?

ஒரு C program error இல்லாமல் compile ஆகி, எதிர்பார்த்த output கொடுத்தாலும் code முழுமையாகச் சரியாக இருக்கிறது என்று சொல்ல முடியாது. Undefined behavior ஏற்படுத்தும் தவறுகள் வெளியே தெரியாமலேயே மறைந்திருக்கலாம். அவற்றை ஆரம்பத்திலேயே தவிர்க்கவும் கண்டுபிடிக்கவும் சில பழக்கங்களும் tools-உம் கைகொடுக்கும்.

**1. Array-இன் எல்லைகளைப் புரிந்துகொள்ளுங்கள்.** Array-இல் எத்தனை elements இருக்கின்றன என்பதை முடிந்தவரை அதிலிருந்தே கணக்கிடுங்கள். `n` elements இருந்தால் கடைசிச் செல்லுபடியான index `n - 1`. அதனால்தான் கீழே உள்ள loop-இல் `<=`-க்குப் பதிலாக `<` பயன்படுத்துகிறோம். Object size-ஐக் குறிக்கப் பயன்படும் standard unsigned type `size_t`, indexes-க்கும் சரியாகப் பொருந்தும்.

```c
int numbers[3] = {10, 20, 30};
size_t count = sizeof(numbers) / sizeof(numbers[0]);   // 3, calculated, not typed by hand

for (size_t i = 0; i < count; i++) {
    printf("%d\n", numbers[i]);
}
```

> `numbers` அந்த scope-இல் உண்மையான array-ஆக இருந்தால் மட்டுமே `sizeof(numbers) / sizeof(numbers[0])` அதன் length-ஐக் கொடுக்கும். ஒரு function-க்கு சாதாரண array parameter-ஆக அனுப்பும்போது அது pointer-ஆக மாறிவிடும். அப்போது `sizeof` முழு array-இன் size-ஐத் தராது — length-ஐத் தனியாகத்தான் அனுப்ப வேண்டும்.

**2. அணுகுவதற்கு முன் index-ஐச் சரிபாருங்கள்.** ஒரு index user input, file அல்லது network data-இலிருந்து வந்தால், அதன் மதிப்பு என்னவாக இருக்கும் என்று முன்கூட்டியே தெரியாது. Array-இன் எல்லைக்குள் இருந்தால் மட்டுமே element-ஐ அணுகுங்கள்.

```c
int get_item(const int *arr, size_t len, size_t index, int *out) {
    if (index >= len) {
        return -1;          // report the error instead of reading out of bounds
    }
    *out = arr[index];
    return 0;
}
```

**3. Compiler warnings-உம் runtime checks-உம் பயன்படுத்துங்கள்.** Compiler warnings-ஐ enable செய்து tests இயக்குங்கள். Program இயங்கும்போதே memory தவறுகளையும் undefined behavior வரும் பல இடங்களையும் கண்டுபிடிக்க உதவும் tools தான் sanitizers.

```bash
gcc -Wall -Wextra -g -fsanitize=address,undefined main.c -o main
```

> [`-fsanitize=address`](https://en.wikipedia.org/wiki/AddressSanitizer) மூலம் array எல்லைக்கு வெளியே read, write செய்வது, release செய்த memory-ஐ மீண்டும் பயன்படுத்துவது, memory leaks போன்றவற்றைக் கண்டுபிடிக்கலாம். `-fsanitize=undefined` மூலம் [signed integer overflow](https://en.wikipedia.org/wiki/Integer_overflow) மற்றும் தவறான bit shifts போன்றவற்றைப் பிடிக்கலாம். Valgrind-உம் இதற்குப் பயனுள்ள tool.
>
> இவற்றைப் பயன்படுத்தினால் program கொஞ்சம் மெதுவாக இயங்கலாம். அதனால் development மற்றும் testing நேரத்தில் இவற்றை இயக்குவது நல்லது — final build-இல் பொதுவாகத் தேவையில்லை.

**4. Undefined behavior ஏற்படுத்தும் மற்ற பொதுவான தவறுகள்:**

- **Uninitialized variables:** ஒரு variable-ஐ read செய்வதற்கு முன் அதற்கு மதிப்பு கொடுங்கள் (`int x = 0;`).
- **Use after free:** Memory-ஐ release செய்த பிறகு அதைத் தொடாதீர்கள். `free(p); p = NULL;` என்று எழுதினால், அந்த pointer-ஐத் தவறுதலாக மீண்டும் பயன்படுத்துவதைத் தவிர்க்கலாம். ஆனால் அதே memory-ஐக் காட்டும் மற்ற pointers தானாக `NULL` ஆகிவிடாது — அவையும் இனி செல்லுபடியாகாது.
- **Unchecked allocation:** `malloc()` memory கொடுக்க முடியாமல் `NULL` return செய்திருக்கிறதா என்று எப்போதும் சரிபாருங்கள்.
- **Signed integer overflow:** C-இல் இது undefined behavior. Operation செய்வதற்கு முன்பே மதிப்புகளைச் சரிபாருங்கள். Wraparound வேண்டுமென்றால் unsigned types பயன்படுத்தலாம்.
- **Unbounded string copies:** `strcpy()`, `strcat()` போன்றவற்றுக்குப் பதிலாக அளவைக் கட்டுப்படுத்தும் `snprintf()` போன்ற functions-ஐப் பயன்படுத்துங்கள். Destination buffer-இன் உண்மையான size-ஐக் கொடுத்து, output முழுமையாக எழுதப்பட்டதா என்பதையும் சரிபாருங்கள்.

C கற்றுக்கொள்ளும்போது இவற்றில் பலவற்றை நீங்களே நேரில் பார்ப்பீர்கள். Code வேலை செய்யும் வரை மாற்றிக்கொண்டே இருப்பதைவிட, எந்தச் சூழலில் தவறு வந்தது, ஏன் வந்தது என்று தேடிப் பாருங்கள். ஒரு program memory-ஐ எப்படிப் பயன்படுத்துகிறது என்பதைப் புரிந்துகொள்ள அந்த அனுபவம்தான் பெரிதும் கைகொடுக்கும்.
