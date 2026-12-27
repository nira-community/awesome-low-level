#### Think Beyond Objects

Low-level programming often requires a different way of structuring programs. Don't rely solely on [object-oriented thinking](https://en.wikipedia.org/wiki/Object-oriented_programming). Pay attention to how data is stored, how memory is managed, how [control flow](https://en.wikipedia.org/wiki/Control_flow) works, and how your program talks to the hardware underneath.

As you pay more attention to these details, you'll encounter styles that are more [procedural](https://en.wikipedia.org/wiki/Procedural_programming), [function-based](https://en.wikipedia.org/wiki/Functional_programming), or [data-oriented](https://en.wikipedia.org/wiki/Data-driven_programming) than what you're used to.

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

Explicitly passing the address provides a clearer view of how data is accessed and changed. With fewer layers of abstraction, you can see what's being passed around, where it lives in memory, and how different parts of your program use it.

> OOP isn't necessarily bad or something to avoid. It's used a lot in C++, especially in game development, graphics, simulations, and large software projects. Just don't think it's the answer to every problem.

You don't have to start from scratch. Just focus on the computer concepts and fundamentals you haven't seen yet. Once you're comfortable with memory, data representation, and program flow, you can check out other programming styles and see where each one makes sense.
