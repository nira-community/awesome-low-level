#### Learn What C Adds

If you've programmed in another language before, you're probably familiar with variables, loops, functions, conditions and some basic data structures. The following bit of C should therefore look fairly familiar:

```c
int age = 20;

if (age >= 18) {
    printf("Adult\n");
}

for (int i = 0; i < 5; i++) {
    printf("%d\n", i);
}
```

Where things might differ from what you're used to is the way C deals with [pointers](https://en.wikipedia.org/wiki/Pointer_(computer_programming)), [memory addresses](https://en.wikipedia.org/wiki/Memory_address) and [manual memory management](https://en.wikipedia.org/wiki/Manual_memory_management).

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

> **How the code works:** `malloc()` requests `5 * sizeof(int)` bytes from the [heap](https://en.wikipedia.org/wiki/C_dynamic_memory_allocation) and returns a pointer to the start of that block, which `ages` stores. The allocated memory is uninitialized, so the first `for` loop fills it and the second one reads the values and checks the condition.
>
> `free(ages)` releases the allocated memory once it is no longer needed. As explained in [How to Stay Safe in C](../../fundamentals/c/safety.md), a real program must check whether `malloc()` succeeded before using the allocation and avoid accessing the freed memory afterward.
