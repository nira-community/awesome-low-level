#### Think Beyond Objects

If you have mostly written programs using [object-oriented programming](https://en.wikipedia.org/wiki/Object-oriented_programming), you may be accustomed to thinking about a problem in terms of objects. In low-level programming there are other aspects of the implementation which you will often need to consider. How is the data arranged in memory? How long does the data need to live? What happens to it as you go through the program's [control flow](https://en.wikipedia.org/wiki/Control_flow)? Depending on the problem, there may be other ways of structuring the program that make these things easier to deal with, as well as making the cost of an abstraction easier to understand.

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

By passing a pointer to the function, we are able to modify the structure that exists in `main` rather than a separate copy of it. There is also something useful about having the operation separate from the data in this example. The arguments of the function show what data it operates on, and whether we need to give it a copy of that data or access to the original object. With larger amounts of data, such decisions can be important both for the behavior and the performance of the program.

> OOP isn't necessarily bad or something to avoid. It's used a lot in C++, especially in game development, graphics, simulations, and large software projects. Just don't think it's the answer to every problem.

You don't have to start from scratch. Just focus on the computer concepts and fundamentals you haven't seen yet. Once you're comfortable with memory, data representation, and program flow, you can check out other programming styles and see where each one makes sense.
