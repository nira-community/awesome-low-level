#### Think Beyond Objects

Low-level programming involves decisions about data layout, memory management, [control flow](https://en.wikipedia.org/wiki/Control_flow), and the cost of abstractions. [Object-oriented programming](https://en.wikipedia.org/wiki/Object-oriented_programming) is one way to structure programs, but other approaches may provide more direct control over those details.

Depending on the problem, you may use [procedural](https://en.wikipedia.org/wiki/Procedural_programming), [functional](https://en.wikipedia.org/wiki/Functional_programming), or [data-oriented](https://en.wikipedia.org/wiki/Data-driven_programming) programming techniques instead.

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

Explicitly passing a pointer allows a function to modify the original structure without copying it. Separating data and operations is also useful when reasoning about memory layout and data access. You can see what data the function receives and whether it modifies the original object or works on a separate copy. When you're writing larger programs, that distinction can become important to both correctness and performance.

> OOP isn't necessarily bad or something to avoid. It's used a lot in C++, especially in game development, graphics, simulations, and large software projects. Just don't think it's the answer to every problem.

You don't have to start from scratch. Just focus on the computer concepts and fundamentals you haven't seen yet. Once you're comfortable with memory, data representation, and program flow, you can check out other programming styles and see where each one makes sense.
