#### Objects-ஐத் தாண்டி யோசிப்பது

[object-oriented programming](https://en.wikipedia.org/wiki/Object-oriented_programming) முறையில் code எழுதிப் பழகியிருந்தால், ஒரு பிரச்சினையை objects வழியாக அணுகுவது இயல்பாக இருக்கும். ஆனால் low-level programming-இல் இன்னும் சில விஷயங்களையும் கவனிக்க வேண்டும் — data எங்கே சேமிக்கப்படுகிறது, எவ்வளவு காலம் தேவைப்படுகிறது, program-இன் [control flow](https://en.wikipedia.org/wiki/Control_flow) வழியாகச் செல்லும்போது அது எப்படி மாறுகிறது. சில நேரங்களில் objects-ஐ மையமாக வைத்த அமைப்பைவிட, வேறொரு code அமைப்பு இந்த விவரங்களைப் புரிந்துகொள்ளவும், abstraction-இன் செலவை அறியவும் நன்றாகக் கைகொடுக்கும்.

அதனால் பிரச்சினைக்கு ஏற்றவாறு [procedural](https://en.wikipedia.org/wiki/Procedural_programming), [functional](https://en.wikipedia.org/wiki/Functional_programming), [data-oriented](https://en.wikipedia.org/wiki/Data-driven_programming) போன்ற programming முறைகளையும் பயன்படுத்தலாம்.

ஒரே operation-ஐ Java-இல் object-oriented முறையிலும், C-இல் procedural முறையிலும் எழுதிப் பார்ப்போம்.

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

> **C உதாரணம் ஏன் வேறுபடுகிறது?** C-இல் class அல்லது method கிடையாது. [`struct`](https://en.wikipedia.org/wiki/Struct_(C_programming_language)) மூலம் தொடர்புடைய data-வை ஒன்றாக வைக்கலாம். அந்த data-வை மாற்றும் வேலைகளைத் தனி functions மூலம் செய்கிறோம்.
>
> `take_damage` function-க்கு `&player` கொடுக்கிறோம் — அது struct-இன் memory address. C arguments-ஐ [by value](https://en.wikipedia.org/wiki/Evaluation_strategy#Call_by_value) அனுப்புவதால், pointer இல்லாமல் கொடுத்தால் struct-இன் ஒரு copy மட்டுமே function-க்குக் கிடைக்கும்; அசல் `health` மதிப்பு மாறாது.

Pointer கொடுப்பதால் `main`-இல் இருக்கும் அசல் struct-ஐ மாற்ற முடிகிறது. Data-வையும் operation-ஐயும் தனித்தனியாக வைத்திருப்பதால், function என்ன தகவலைப் பயன்படுத்துகிறது, copy போதுமா அல்லது அசல் data-வை அணுக வேண்டுமா என்பதெல்லாம் arguments-இலேயே தெளிவாகத் தெரிகிறது. பெரிய அளவு data-வைக் கையாளும்போது, இந்த மாதிரியான முடிவுகள் program-இன் செயல்பாட்டையும் வேகத்தையும் பாதிக்கலாம்.

> இதனால் OOP தவறான முறை என்று அர்த்தமில்லை. Game development, graphics, simulations, பெரிய software projects போன்ற இடங்களில் C++-உடன் OOP பரவலாகப் பயன்படுகிறது. எல்லாத் தேவைகளுக்கும் ஒரே programming முறைதான் சரி என்று நினைத்துவிட வேண்டாம்.

Programming-ஐ மறுபடியும் முதலில் இருந்து படிக்கத் தேவையில்லை. Memory, data representation, program flow போன்ற உங்களுக்குப் புதிய computer fundamentals-ஐ முதலில் புரிந்துகொள்ளுங்கள். அதன் பிறகு, வெவ்வேறு programming முறைகள் எந்தச் சூழலுக்குப் பொருந்தும் என்று ஆராயலாம்.
