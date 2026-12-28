#### C-இல் கூடுதலாக என்ன கிடைக்கிறது?

ஏற்கனவே ஏதாவது language-இல் program எழுதினால் variables, loops, functions, conditions, basic data structures தெரிந்திருக்கும். முதன்முறையாக C-ஐ பார்த்தாலும் கீழே இருக்கும் code என்ன செய்கிறது என்று ஓரளவு புரியும்:

```c
int age = 20;

if (age >= 18) {
    printf("Adult\n");
}

for (int i = 0; i < 5; i++) {
    printf("%d\n", i);
}
```

ஆனால் C-இல் இதைத் தாண்டி [pointers](https://en.wikipedia.org/wiki/Pointer_(computer_programming)), [memory addresses](https://en.wikipedia.org/wiki/Memory_address), [manual memory management](https://en.wikipedia.org/wiki/Manual_memory_management) போன்றவற்றையும் நேரடியாகக் கையாளுவீர்கள். Program தானே memory allocate செய்து values store செய்யும் இந்த example-ஐ பாருங்கள்:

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

> **இந்த code-இல் என்ன நடக்கிறது?** ஐந்து integers வைக்க இடம் தேவை. அதனால் `5 * sizeof(int)` பயன்படுத்தி எத்தனை bytes வேண்டும் என்று கணக்கிடுகிறோம். அந்த அளவு memory-ஐ `malloc()` [heap](https://en.wikipedia.org/wiki/C_dynamic_memory_allocation)-இல் இருந்து request செய்யும். Allocation success ஆனால் அதன் தொடக்க address `ages` pointer-இல் இருக்கும். Memory கிடைத்த உடனே அதில் values initialize ஆகியிருக்காது; முதல் `for` loop அதனால் தான் values எழுதுகிறது. அடுத்த loop அதை read செய்து condition check செய்கிறது.
>
> வேலை முடிந்ததும் `free(ages)` அந்த memory-ஐ release செய்யும். Actual program-இல் `malloc()` success ஆனதா என்று சரிபார்க்க வேண்டும்; free செய்த பிறகு அந்த memory-ஐ access செய்யக்கூடாது. [How to Stay Safe in C](../../fundamentals/c/safety.md)-இல் இதைப் பற்றி விவரமாக இருக்கிறது.
