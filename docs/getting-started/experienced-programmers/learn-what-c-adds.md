#### Learn What C Adds

Most of the languages you have programmed in probably have some notion of variables, loops, functions, conditional statements and basic data structures. If you have not seen C before, you can probably still make sense of the following example:

```c
int age = 20;

if (age >= 18) {
    printf("Adult\n");
}

for (int i = 0; i < 5; i++) {
    printf("%d\n", i);
}
```

There is however another aspect to programming in C that you may not have had much experience with, namely [pointers](https://en.wikipedia.org/wiki/Pointer_(computer_programming)), [memory addresses](https://en.wikipedia.org/wiki/Memory_address) and [manual memory management](https://en.wikipedia.org/wiki/Manual_memory_management). Have a look at the following example where the values are stored in memory allocated by the program:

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

> **How the code works:** In this example we need enough memory to store five integers, hence `5 * sizeof(int)`. The call to `malloc()` requests that number of bytes from the [heap](https://en.wikipedia.org/wiki/C_dynamic_memory_allocation), and assuming it succeeds, `ages` holds a pointer to the beginning of the allocation. The allocated memory does not contain initialized integer values yet, which is why we fill it in the first `for` loop before reading and testing the values in the second.
>
> `free(ages)` releases the allocated memory once it is no longer needed. As explained in [How to Stay Safe in C](../../fundamentals/c/safety.md), a real program must check whether `malloc()` succeeded before using the allocation and avoid accessing the freed memory afterward.
