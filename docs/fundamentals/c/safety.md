### How to Stay Safe in C

A C program can compile cleanly and pass your tests even when it reads past the end of an array. Because that read has undefined behavior, the bug may only show up with a different input or compiler setting. You can catch many of these mistakes by checking bounds in your code and enabling a few development tools.

**1. Keep track of array bounds.** An array of `n` elements has indices from `0` to `n - 1`, so the loop should stop as soon as `i` reaches `n`. If you calculate the element count from the array itself, the loop will still work if you change the array's size. Here we use `size_t`, the unsigned type that `sizeof` returns, for both the count and the index.

```c
int numbers[3] = {10, 20, 30};
size_t count = sizeof(numbers) / sizeof(numbers[0]);   // 3, calculated, not typed by hand

for (size_t i = 0; i < count; i++) {
    printf("%d\n", numbers[i]);
}
```

> `sizeof(numbers) / sizeof(numbers[0])` works when `numbers` is an array whose size is known in that scope. When you pass an array to a function as an ordinary array parameter, the parameter is adjusted to a pointer, and `sizeof` no longer gives the array size. Pass the length separately.

**2. Check before you access.** When an index comes from a user, a file or a network packet, check it against the array length before reading the element. In this example, `index` is unsigned, so checking the upper bound is enough.

```c
int get_item(const int *arr, size_t len, size_t index, int *out) {
    if (index >= len) {
        return -1;          // report the error instead of reading out of bounds
    }
    *out = arr[index];
    return 0;
}
```

**3. Use compiler warnings and runtime checks.** Enable warnings and run tests with sanitizers, which instrument the program to detect many memory errors and forms of undefined behavior during execution.

```bash
gcc -Wall -Wextra -g -fsanitize=address,undefined main.c -o main
```

> [`-fsanitize=address`](https://en.wikipedia.org/wiki/AddressSanitizer) catches problems with out-of-bounds reads and writes, use-after-free errors, and memory leaks. `-fsanitize=undefined` catches issues like [signed integer overflow](https://en.wikipedia.org/wiki/Integer_overflow) and bad shifts. Valgrind is another good option.
>
> Keep in mind that these tools can slow down your program, so it's best to use them during development and testing, not in the final build.

**4. Avoid the other common sources of undefined behavior.**

- **Uninitialized variables:** always give variables a value before reading them (`int x = 0;`).
- **Use after free:** don't access an allocation after releasing it. Assigning `NULL` to the pointer (`free(p); p = NULL;`) can prevent accidental reuse of that variable, but does not invalidate other pointers to the same allocation.
- **Unchecked allocation:** always check the result of `malloc()` for `NULL`.
- **Signed integer overflow:** it's undefined behavior in C. Check the values before the operation, or use unsigned types when wraparound is what you want.
- **Unbounded string copies:** prefer bounded operations such as `snprintf()` over `strcpy()` and `strcat()`, supply the actual destination buffer size, and check for truncation.

When a tool reports an error, trace the value back to its source. For instance, if a loop reads past the end of an array, check both the loop condition and the calculation that supplied the length. Either one could explain how the index got too large.
