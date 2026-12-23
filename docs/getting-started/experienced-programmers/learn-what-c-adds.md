#### Learn What C Adds

You may already be familiar with variables, loops, functions, conditions, and basic data structures from another language, so this code should look familiar:

```c
int age = 20;

if (age >= 18) {
    printf("Adult\n");
}

for (int i = 0; i < 5; i++) {
    printf("%d\n", i);
}
```

There's more to C than meets the eye, especially when it comes to low-level programming. You'll need to get comfortable with [pointers](https://en.wikipedia.org/wiki/Pointer_(computer_programming)), [memory addresses](https://en.wikipedia.org/wiki/Memory_address), and [manual memory management](https://en.wikipedia.org/wiki/Manual_memory_management).

```c
int *ages = malloc(5 * sizeof(int));

for (int i = 0; i < 5; i++) {
    ages[i] = 18 + i;
}

for (int i = 0; i < 5; i++) {
    if (ages[i] >= 18) {
        printf("Adult\n");
    }
}

free(ages);
```

> **How the code works:** `malloc()` requests `5 * sizeof(int)` bytes from the [heap](https://en.wikipedia.org/wiki/C_dynamic_memory_allocation) and returns a pointer to the start of that block, which `ages` stores. The allocated memory is uninitialized, so the first `for` loop fills it and the second one reads the values and checks the condition. `free(ages)` returns the block to the allocator. A real program also has to check what `malloc()` returned and never touch `ages` after the `free()`, which is covered in [How to Stay Safe in C](../../fundamentals/c/safety.md).
