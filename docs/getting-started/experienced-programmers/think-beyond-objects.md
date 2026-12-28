#### Think Beyond Objects

If you're coming from an [object-oriented programming](https://en.wikipedia.org/wiki/Object-oriented_programming) background, you might be used to organizing most things into objects. In low-level programming you often need to think about how your data is laid out, how memory is managed, the program's [control flow](https://en.wikipedia.org/wiki/Control_flow) and what the abstractions you're using cost. There are other ways of organizing a program that can make some of those details easier to work with.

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

By passing the pointer, we can modify the original structure without having to copy it. Keeping the data separate from the functions that operate on it can also be useful when thinking about how a program accesses memory. You can see what data a function needs and whether it works on the original object or a copy, which can matter for correctness and performance as the program gets larger.

> OOP isn't necessarily bad or something to avoid. It's used a lot in C++, especially in game development, graphics, simulations, and large software projects. Just don't think it's the answer to every problem.

You don't have to start from scratch. Just focus on the computer concepts and fundamentals you haven't seen yet. Once you're comfortable with memory, data representation, and program flow, you can check out other programming styles and see where each one makes sense.
