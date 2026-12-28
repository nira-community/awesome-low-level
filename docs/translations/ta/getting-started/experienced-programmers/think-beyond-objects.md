#### Objects-ஐ தாண்டி யோசிங்க

[object-oriented programming](https://en.wikipedia.org/wiki/Object-oriented_programming) பண்ணிப் பழகியிருந்தா ஒரு problem-ஐ objects-ஆ பார்க்குறது இயல்பா இருக்கும். Low-level programming-ல data எங்க இருக்கு, memory-ல எப்படி arrange ஆயிருக்கு, எவ்வளவு நேரம் valid-ஆ இருக்கணும், program [control flow](https://en.wikipedia.org/wiki/Control_flow) வழியா போகும்போது அதுக்கு என்ன ஆகுது என்பதையும் யோசிக்கணும். சில problems-க்கு வேற மாதிரி code-ஐ organize பண்ணினா இதைப் புரிஞ்சுக்கவும் abstraction cost தெரியவும் சுலபமா இருக்கும்.

Problem-க்கு தகுந்த மாதிரி [procedural](https://en.wikipedia.org/wiki/Procedural_programming), [functional](https://en.wikipedia.org/wiki/Functional_programming) அல்லது [data-oriented](https://en.wikipedia.org/wiki/Data-driven_programming) programming techniques பயன்படுத்தலாம்.

ஒரே வேலையை Java-ல object-oriented style-லும் C-ல procedural style-லும் எழுதிப் பார்ப்போம்.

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

> **C example ஏன் இப்படி இருக்கு?** C-ல classes, methods கிடையாது. [`struct`](https://en.wikipedia.org/wiki/Struct_(C_programming_language)) data-வை ஒண்ணா group பண்ணும்; அந்த data மேல வேலை செய்யற behavior தனி functions-ல இருக்கும்.
>
> `take_damage`-க்கு `&player` கொடுத்திருப்பதை கவனிங்க. அது struct-வோட address. C arguments-ஐ [by value](https://en.wikipedia.org/wiki/Evaluation_strategy#Call_by_value) pass பண்ணுறதால pointer கொடுக்கலனா function-க்கு copy தான் கிடைக்கும்; original `health` மாறாது.

Pointer அனுப்பும்போது `main`-ல இருக்கிற original struct-ஐ மாற்ற முடியும். Operation-ஐ தனியா function-ல வச்சிருக்கிறதால எந்த data மேல வேலை செய்கிறது, copy போதுமா இல்ல original-க்கு access வேணுமா என்பது arguments பார்த்தாலே தெரியும். Data பெரிய அளவுல இருந்தா இந்த முடிவுகள் behavior-க்கும் performance-க்கும் முக்கியம்.

> OOP மோசம்னு இதுக்கு அர்த்தமில்லை. Game development, graphics, simulations, பெரிய software projects-ல C++-கூட OOP நிறைய பயன்படுது. எல்லா problem-க்கும் அது மட்டும் தான் solution-னு நினைக்க வேண்டாம்.

Programming-ஐ முதல்ல இருந்து படிக்கத் தேவையில்லை. இதுவரைக்கும் பார்க்காத computer fundamentals-ஐ படிங்க. Memory, data representation, program flow புரிஞ்சதும் மற்ற programming styles எங்க பொருந்துதுன்னு ஆராயலாம்.
