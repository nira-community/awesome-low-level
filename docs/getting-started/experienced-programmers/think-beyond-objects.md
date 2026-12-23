#### Think Beyond Objects

Low-level programming asks you to think differently about how a program is structured. In particular, don't rely too much on [object-oriented thinking](https://en.wikipedia.org/wiki/Object-oriented_programming). Pay attention to how data is stored, how memory is managed, how [control flow](https://en.wikipedia.org/wiki/Control_flow) works, and how your program talks to the hardware underneath. Along the way, you'll encounter styles that are more [procedural](https://en.wikipedia.org/wiki/Procedural_programming), [function-based](https://en.wikipedia.org/wiki/Functional_programming), or [data-oriented](https://en.wikipedia.org/wiki/Data-driven_programming) than what you're used to.

Here is the same task written in an object-oriented style in Java and a procedural style in C.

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

> **Why is C written this way ?** C doesn't have any classes or methods. A [`struct`](https://en.wikipedia.org/wiki/Struct_(C_programming_language)) groups data, and behavior lives in plain functions that are kept separate from that data. Notice that `take_damage` receives `&player`, the address of the struct. C passes arguments [by value](https://en.wikipedia.org/wiki/Evaluation_strategy#Call_by_value), so without the pointer, the function would only get a copy, and the original `health` would stay untouched.

This gives you more control over how data is stored, accessed, and changed. Instead of having many layers of abstraction, you can see exactly what gets passed around, where it lives in memory, and how the different parts of your program interact with it.

> OOP is not necessarily bad or something to avoid. It's used a lot in C++, especially in game development, graphics, simulations, and large software projects. Just don't think it's the answer to every problem.

You don't have to start from the beginning. Focus on the computer concepts and computer fundamentals you haven't seen yet. Once you're comfortable with memory, data representation, and program flow, you can look into other programming styles and see where each one makes sense.
