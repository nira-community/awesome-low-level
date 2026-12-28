#### C-இல் கூடுதலாக என்ன கிடைக்கிறது?

ஏற்கனவே வேறொரு மொழியில் program எழுதியிருந்தால் variables, loops, functions, conditions, basic data structures போன்றவை உங்களுக்குப் பழக்கமாக இருக்கும். C-ஐ இதுவரை பார்த்ததில்லை என்றாலும், இந்த உதாரணம் என்ன செய்கிறது என்பது ஓரளவு புரிந்துவிடும்:

```c
int age = 20;

if (age >= 18) {
    printf("Adult\n");
}

for (int i = 0; i < 5; i++) {
    printf("%d\n", i);
}
```

C-இல் புதிதாக நீங்கள் கற்றுக்கொள்ள வேண்டியவை: [pointers](https://en.wikipedia.org/wiki/Pointer_(computer_programming)), [memory addresses](https://en.wikipedia.org/wiki/Memory_address), [manual memory management](https://en.wikipedia.org/wiki/Manual_memory_management). அதாவது data-வை எந்த memory இடத்தில் வைக்க வேண்டும், அதை எப்படிப் பயன்படுத்த வேண்டும், எப்போது விடுவிக்க வேண்டும் என்பதையும் நீங்களே program-இல் சொல்ல வேண்டும். கீழே memory allocate செய்து அதில் values சேமிக்கும் உதாரணத்தைப் பாருங்கள்:

```c
int *ages = malloc(5 * sizeof(int));

for (int i = 0; i < 5; i++) {
    ages[i] = 18 + i;
}

for (int i = 0; i < 5; i++) {
    if (ages[i] >= 18) {
        printf("Adult\n");
    }
}

free(ages);
```

> **Code எப்படி வேலை செய்கிறது?** ஐந்து integers சேமிக்கத் தேவையான அளவு `5 * sizeof(int)` bytes. `malloc()` மூலம் [heap](https://en.wikipedia.org/wiki/C_dynamic_memory_allocation)-இலிருந்து அந்த அளவு memory கேட்கிறோம். Allocation வெற்றிகரமாக நடந்தால், அதன் தொடக்க address `ages` pointer-இல் இருக்கும். Memory கிடைத்தவுடன் அதில் சரியான integers தானாக இருக்காது — அதனால் முதல் `for` loop மூலம் values எழுதுகிறோம். இரண்டாவது loop அவற்றைப் படித்து condition-ஐச் சரிபார்க்கிறது.
>
> `free(ages)` பயன்படுத்திய memory-ஐ விடுவிக்கிறது. உண்மையான program-இல் `malloc()` வெற்றியடைந்ததா என்று சரிபார்த்த பிறகே அந்த memory-ஐப் பயன்படுத்த வேண்டும். அதை விடுவித்த பிறகு மீண்டும் அணுகக்கூடாது. [C-இல் பாதுகாப்பாக code எழுதுவது எப்படி?](../../fundamentals/c/safety.md) பகுதியில் இதைப் பற்றி இன்னும் விரிவாகப் படிக்கலாம்.
