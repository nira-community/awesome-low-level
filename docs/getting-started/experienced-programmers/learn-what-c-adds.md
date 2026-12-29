#### Learn What C Adds

If you've worked with variables, loops, functions, and conditionals, you can already read a fair amount of C. In the example below, the condition tests an age and the loop prints the numbers from zero to four.

```c
int age = 20;

if (age >= 18) {
    printf("Adult\n");
}

for (int i = 0; i < 5; i++) {
    printf("%d\n", i);
}
```

The next example uses the same kinds of loops and conditions, but this time the program allocates memory for the values it uses. This is where [pointers](https://en.wikipedia.org/wiki/Pointer_(computer_programming)), [memory addresses](https://en.wikipedia.org/wiki/Memory_address), and [manual memory management](https://en.wikipedia.org/wiki/Manual_memory_management) come in.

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

> `malloc()` requests enough space for five integers from the [heap](https://en.wikipedia.org/wiki/C_dynamic_memory_allocation). If the allocation succeeds, `ages` points to its beginning. The first loop writes values into the new memory so the second loop has initialized integers to read.
>
> When the loops are done, `free(ages)` releases the allocation. In a real program, **check whether `malloc()` succeeded** before using the pointer, and stop using the memory once it's been freed. [How to Stay Safe in C](../../fundamentals/c/safety.md) covers these habits.