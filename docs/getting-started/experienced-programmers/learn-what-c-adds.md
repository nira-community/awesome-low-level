#### Learn What C Adds

Even if you've never written C, you'll probably recognize the variables, conditional statement and loop in this example. Try predicting what it prints.

```c
int age = 20;

if (age >= 18) {
    printf("Adult\n");
}

for (int i = 0; i < 5; i++) {
    printf("%d\n", i);
}
```

Now suppose we want to check five ages and decide at runtime where to store them. The loop and the comparison should still look familiar. The new part is how we use [pointers](https://en.wikipedia.org/wiki/Pointer_(computer_programming)), [memory addresses](https://en.wikipedia.org/wiki/Memory_address) and [manual memory management](https://en.wikipedia.org/wiki/Manual_memory_management) to set aside space for the ages and release it when we're done.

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
