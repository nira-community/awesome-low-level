#### C-ல கூடுதலா என்ன கிடைக்குது?

ஏற்கனவே ஏதாவது language-ல program எழுதுறீங்கன்னா variables, loops, functions, conditions, basic data structures தெரிஞ்சிருக்கும். முதல்முறையா C-ஐ பார்த்தாலும் கீழே இருக்கிற code என்ன பண்ணுதுன்னு ஓரளவு புரியும்:

```c
int age = 20;

if (age >= 18) {
    printf("Adult\n");
}

for (int i = 0; i < 5; i++) {
    printf("%d\n", i);
}
```

ஆனா C-ல இதைத் தாண்டி [pointers](https://en.wikipedia.org/wiki/Pointer_(computer_programming)), [memory addresses](https://en.wikipedia.org/wiki/Memory_address), [manual memory management](https://en.wikipedia.org/wiki/Manual_memory_management) போன்றவற்றையும் நேரடியா கையாளுவீங்க. Program தானே memory allocate பண்ணி values store பண்ணுற இந்த example-ஐ பாருங்க:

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

> **இந்த code-ல என்ன நடக்குது?** ஐந்து integers வைக்க இடம் தேவை. அதனால `5 * sizeof(int)` பயன்படுத்தி எத்தனை bytes வேணும்னு கணக்கிடுறோம். அந்த அளவு memory-ஐ `malloc()` [heap](https://en.wikipedia.org/wiki/C_dynamic_memory_allocation)-ல இருந்து request பண்ணும். Allocation success ஆனா அதோட ஆரம்ப address `ages` pointer-ல இருக்கும். Memory கிடைச்ச உடனே அதுல values initialize ஆயிருக்காது; முதல் `for` loop அதனால தான் values எழுதுது. அடுத்த loop அதை read பண்ணி condition check பண்ணுது.
>
> வேலை முடிஞ்சதும் `free(ages)` அந்த memory-ஐ release பண்ணும். Actual program-ல `malloc()` success ஆச்சான்னு check பண்ணணும்; free பண்ணிட்ட பிறகு அந்த memory-ஐ access பண்ணக்கூடாது. [How to Stay Safe in C](../../fundamentals/c/safety.md)-ல இதைப் பற்றி detail-ஆ இருக்கு.
