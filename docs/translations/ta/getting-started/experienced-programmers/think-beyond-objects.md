#### Objects-ஐத் தாண்டி யோசிப்பது

[object-oriented programming](https://en.wikipedia.org/wiki/Object-oriented_programming) செய்து பழகியிருந்தால் ஒரு சிக்கலை objects-ஆக பார்ப்பது இயல்பாக இருக்கும். Low-level programming-இல் data எங்கு இருக்கிறது, memory-இல் எப்படி arrange ஆகியுள்ளது, எவ்வளவு நேரம் valid-ஆக இருக்க வேண்டும், program [control flow](https://en.wikipedia.org/wiki/Control_flow) வழியாக போகும்போது அதற்கு என்ன ஆகிறது என்பதையும் யோசிக்க வேண்டும். சில சிக்கல்களுக்கு வேறு விதமாக code-ஐ organize செய்தால் இதைப் புரிந்துகொள்ளவும் abstraction cost தெரியவும் எளிதாக இருக்கும்.

Problem-க்கு தகுந்த போன்ற [procedural](https://en.wikipedia.org/wiki/Procedural_programming), [functional](https://en.wikipedia.org/wiki/Functional_programming) அல்லது [data-oriented](https://en.wikipedia.org/wiki/Data-driven_programming) programming techniques பயன்படுத்தலாம்.

ஒரே வேலையை Java-இல் object-oriented style-இலும் C-இல் procedural style-இலும் எழுதிப் பார்ப்போம்.

**Java:**

```java
class Player {
    int health;

    void takeDamage(int damage) {
        health -= damage;
    }
}

Player player = new Player();
player.health = 100;

player.takeDamage(20);
```

**C:**

```c
struct Player {
    int health;
};

void take_damage(struct Player *player, int damage) {
    player->health -= damage;
}

int main(void) {
    struct Player player = {100};
    take_damage(&player, 20);
    printf("%d\n", player.health);

    return 0;
}
```

> **C example ஏன் இப்படி இருக்கிறது?** C-இல் classes, methods கிடையாது. [`struct`](https://en.wikipedia.org/wiki/Struct_(C_programming_language)) data-வை ஒன்றாக group செய்யும்; அந்த data மீது வேலை செய்யும் behavior தனி functions-இல் இருக்கும்.
>
> `take_damage`-க்கு `&player` கொடுத்திருப்பதை கவனியுங்கள். அது struct-இன் address. C arguments-ஐ [by value](https://en.wikipedia.org/wiki/Evaluation_strategy#Call_by_value) pass செய்வதால் pointer கொடுக்காவிட்டால் function-க்கு copy தான் கிடைக்கும்; original `health` மாறாது.

Pointer அனுப்பும்போது `main`-இல் இருக்கும் original struct-ஐ மாற்ற முடியும். Operation-ஐ தனியாக function-இல் வைத்திருப்பதால் எந்த data மீது வேலை செய்கிறது, copy போதுமா இல்லை original-க்கு access வேண்டுமா என்பது arguments பார்த்தாலே தெரியும். Data பெரிய அளவில் இருந்தால் இந்த முடிவுகள் behavior-க்கும் performance-க்கும் முக்கியம்.

> OOP மோசமானது என்று இதற்கு அர்த்தமில்லை. Game development, graphics, simulations, பெரிய software projects-இல் C++-உடன் OOP நிறைய பயன்படுகிறது. அனைத்து சிக்கலுக்கும் அது மட்டும் தான் தீர்வு என்று நினைக்க வேண்டாம்.

Programming-ஐ முதலில் இருந்து படிக்கத் தேவையில்லை. இதுவரை பார்க்காத computer fundamentals-ஐ படியுங்கள். Memory, data representation, program flow புரிந்ததும் மற்ற programming styles எங்கு பொருந்துகிறது என்று ஆராயலாம்.
