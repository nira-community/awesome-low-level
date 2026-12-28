#### C-ல கூடுதலா என்ன கிடைக்குது?

நீங்க programming செய்த பெரும்பாலான மொழிகளில், variables, loops, functions போன்ற நிபந்தனைக் கூற்றுகள் மற்றும் அடிப்படை data structures பற்றிய சில கருத்துக்கள் இருந்திருக்கும். நீங்க இதற்கு முன்பு C-ஐப் பார்த்ததில்லை என்றாலும், பின்வரும் உதாரணத்தை உங்களால புரிஞ்சுக்க முடியும்:

```c
int age = 20;

if (age >= 18) {
    printf("Adult\n");
}

for (int i = 0; i < 5; i++) {
    printf("%d\n", i);
}
```

இருப்பினும், C-இல் உள்ள programming-இன் மற்றொரு அம்சம் உள்ளது, அதில் உங்களுக்கு அதிக அனுபவம் இல்லாமல் இருக்கலாம், அவை [pointers](https://en.wikipedia.org/wiki/Pointer_(computer_programming)), [memory addresses](https://en.wikipedia.org/wiki/Memory_address) மற்றும் [manual memory management](https://en.wikipedia.org/wiki/Manual_memory_management) ஆகும். program ஒதுக்கிய memory-இல் மதிப்புகள் சேமிக்கப்பட்டுள்ள பின்வரும் எடுத்துக்காட்டைப் பாருங்க:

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

> **code எப்படி செயல்படுகிறது:** இந்த எடுத்துக்காட்டில் ஐந்து integers-களைச் சேமிக்க போதுமான memory தேவை, எனவே `5 * sizeof(int)`. `malloc()`-க்கான அழைப்பு [heap](https://en.wikipedia.org/wiki/C_dynamic_memory_allocation)-இலிருந்து அந்த எண்ணிக்கையிலான bytes-களைக் கோருகிறது, மேலும் அது வெற்றி பெறும் என்று கருதி, `ages` ஒதுக்கீட்டின் தொடக்கத்தில் ஒரு pointer-ஐ வைத்திருக்கிறது. ஒதுக்கப்பட்ட memory-ல் இன்னும் முன்கூட்டியே அமைக்கப்பட்ட integer மதிப்புகள் இல்லை, அதனால்தான் இரண்டாவது `for`-ல் உள்ள மதிப்புகளைப் படித்துச் சோதிப்பதற்கு முன்பு, முதல் `for`-ல் உள்ள loop-ஐக் கொண்டு அதை நிரப்புகிறோம்.
>
> `free(ages)`-க்கு இனி தேவைப்படாதபோது, ஒதுக்கப்பட்ட memory-ஐ அது விடுவிக்கிறது. [How to Stay Safe in C](../../fundamentals/c/safety.md)-இல் விளக்கியது போல, ஒரு உண்மையான program, ஒதுக்கீட்டைப் பயன்படுத்துவதற்கு முன்பு `malloc()` வெற்றிகரமாக முடிந்ததா என்பதைச் சரிபார்க்க வேண்டும், மேலும் பின்னர் விடுவிக்கப்பட்ட memory-ஐ அணுகுவதைத் தவிர்க்க வேணும்.
