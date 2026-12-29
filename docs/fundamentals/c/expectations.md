### What Does C Expect From You?

In C, you keep track of how long an allocation lives and whether a pointer still refers to valid memory. Mistakes can lead to [invalid memory accesses](https://en.wikipedia.org/wiki/Segmentation_fault), [buffer overflows](https://en.wikipedia.org/wiki/Buffer_overflow), [memory leaks](https://en.wikipedia.org/wiki/Memory_leak), and [stale pointers](https://en.wikipedia.org/wiki/Stale_pointer_bug). Some of these cause [**undefined behavior**](https://en.wikipedia.org/wiki/Undefined_behavior), which means the language places no requirements on what happens.

Look at the loop condition in this example and consider the value of `i` the last time through.

```c
int numbers[3] = {10, 20, 30};

for (int i = 0; i <= 3; i++) {   // bug: should be i < 3
    printf("%d\n", numbers[i]);  // numbers[3] is outside the array
}
```

> The array has three elements, at indexes 0, 1, and 2. The `<=` lets the loop run with `i` equal to 3, which makes the last read go outside the array.
>
> That read has undefined behavior. You might see an unexpected value, a crash, or output that looks fine until something else changes. Some higher-level languages check the index and raise an [exception](https://en.wikipedia.org/wiki/Exception_handling) when it's out of range.

The SEI CERT C Coding Standard explains how out-of-bounds access happens and how to avoid it.

- **[SEI CERT C: ARR30-C. Do not form or use out-of-bounds pointers or array subscripts](https://cmu-sei.github.io/secure-coding-standards/sei-cert-c-coding-standard/rules/arrays-arr/arr30-c/#ARR30C.Donotformoruseoutofboundspointersorarraysubscripts-ImproperScaling)**
