### How to Stay Safe in C

A clean build and the output you expected are useful checks. A memory error can still go unnoticed, especially if you haven't exercised the code path where it occurs. These habits and tools can help you find errors while you're working on the program.

**1. Keep track of array bounds.** When the array is in scope, calculate its length from its size and the size of an element. The loop uses `size_t` for the index and stops before `count`, since the last valid index is `count - 1`.

```c
int numbers[3] = {10, 20, 30};
size_t count = sizeof(numbers) / sizeof(numbers[0]);   // 3, calculated, not typed by hand

for (size_t i = 0; i < count; i++) {
    printf("%d\n", numbers[i]);
}
```

> This `sizeof` expression works when `numbers` is an array whose size is known in that scope. An ordinary array parameter is adjusted to a pointer, so `sizeof` on that parameter gives the pointer's size. **Pass the array length alongside it.**

**2. Check the index before using it.** An index from input, a file, or the network may fall outside the array. This function reports an error as soon as the index reaches or exceeds the length.

```c
int get_item(const int *arr, size_t len, size_t index, int *out) {
    if (index >= len) {
        return -1;          // report the error instead of reading out of bounds
    }
    *out = arr[index];
    return 0;
}
```

**3. Turn on warnings and run tests with sanitizers.** Sanitizers add checks to the executable so it can report problems when the affected code runs.

```bash
gcc -Wall -Wextra -g -fsanitize=address,undefined main.c -o main
```

> [`-fsanitize=address`](https://en.wikipedia.org/wiki/AddressSanitizer) can find out-of-bounds accesses and use-after-free errors. On supported platforms it can also report leaks. `-fsanitize=undefined` checks for issues such as [signed integer overflow](https://en.wikipedia.org/wiki/Integer_overflow) and invalid shifts. Valgrind is another option for investigating memory errors.
>
> These checks add overhead. They're especially useful in development and test builds, where you can run the program with a range of inputs.

**4. Watch for other common mistakes.**

- Give a variable a value before reading it, as in `int x = 0;`.
- Stop using memory once you've freed it. Setting a pointer to `NULL` after `free(p);` can prevent reuse through that variable. Any other pointers to the allocation are still invalid.
- Check the result of `malloc()` for `NULL` before using it.
- Check the operands before an operation that could overflow a signed integer. Use an unsigned type when you intend arithmetic to wrap.
- For string copies or formatting into a buffer, use a bounded operation such as `snprintf()`. Supply the actual buffer size and check for truncation.

When you find one of these mistakes, trace it back to where the bad value or invalid pointer came from. That will tell you more about how your program uses memory and may help you catch the same mistake elsewhere.