#### Think Beyond Objects

If you're used to [object-oriented programming](https://en.wikipedia.org/wiki/Object-oriented_programming), you might start by asking which object owns a piece of data and which methods can change it. When you work closer to the hardware, a few more questions become important. How is the data laid out in memory? How long must it remain available? Which parts of the program read or modify it as you follow the [control flow](https://en.wikipedia.org/wiki/Control_flow)?

Depending on the answers, it may be useful to combine familiar object-oriented techniques with ideas from [procedural](https://en.wikipedia.org/wiki/Procedural_programming), [functional](https://en.wikipedia.org/wiki/Functional_programming) or [data-oriented](https://en.wikipedia.org/wiki/Data-driven_programming) programming.

Here's the same task written in an object-oriented style in Java and a procedural style in C.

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

> **Why is C written this way?** C doesn't have any classes or methods. A [`struct`](https://en.wikipedia.org/wiki/Struct_(C_programming_language)) groups data, and behavior lives in plain functions that are kept separate from that data.
>
> Notice that `take_damage` receives `&player`, the address of the struct. C passes arguments [by value](https://en.wikipedia.org/wiki/Evaluation_strategy#Call_by_value), so without the pointer, the function would only get a copy, and the original `health` would stay untouched.

Compare the two calls. In Java, `player.takeDamage(20)` identifies the player before the method name. In C, `take_damage(&player, 20)` makes the player an explicit argument. That choice becomes especially important with large structures, where passing a copy can be expensive and modifying the original may have consequences elsewhere in the program.

> OOP isn't necessarily bad or something to avoid. It's used a lot in C++, especially in game development, graphics, simulations, and large software projects. Just don't think it's the answer to every problem.

You don't have to start from scratch. Just focus on the computer concepts and fundamentals you haven't seen yet. Once you're comfortable with memory, data representation, and program flow, you can check out other programming styles and see where each one makes sense.
