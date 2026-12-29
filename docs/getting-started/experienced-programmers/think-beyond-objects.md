#### Think Beyond Objects

If you mostly use [object-oriented programming](https://en.wikipedia.org/wiki/Object-oriented_programming), you're probably used to asking which object should own a piece of behavior. In low-level programming, you'll also spend time asking how the data is laid out, how long it needs to live, and what happens to it as the program runs through its [control flow](https://en.wikipedia.org/wiki/Control_flow).

Depending on the problem, organizing your code around [procedural](https://en.wikipedia.org/wiki/Procedural_programming), [functional](https://en.wikipedia.org/wiki/Functional_programming), or [data-oriented](https://en.wikipedia.org/wiki/Data-driven_programming) techniques can make those details easier to see.

Both examples below take 20 points off a player's health. The Java example uses a method, and the C example uses a function that takes the player's address.

**Java**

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

**C**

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

> C groups the player's data in a [`struct`](https://en.wikipedia.org/wiki/Struct_(C_programming_language)) and puts the operation in a plain function. When `main` passes `&player`, it gives `take_damage` the address of that struct.
>
> C passes arguments [by value](https://en.wikipedia.org/wiki/Evaluation_strategy#Call_by_value). The function receives *a copy of the address*, which still points to the original player.

The function signature shows what kind of data the operation works on and whether the caller supplies a value or an address. When a program moves or modifies larger amounts of data, that choice can affect both its behavior and how much work it has to do.

> Object-oriented code is common in C++ projects, including games, graphics applications, and simulations. Choose the style that makes the data and the operation easiest to work with.

As you get comfortable with memory, data representation, and program flow, try expressing a familiar problem in another style. It's easier to see what each approach gives you when you already understand the task.