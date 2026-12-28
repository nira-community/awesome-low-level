### What Does C Expect From You?

When working with C, you'll have to be fairly careful about how you manage your program's resources. The language lets you access memory directly, so it's also up to you to keep track of it. Mistakes in this area can result in [invalid memory access](https://en.wikipedia.org/wiki/Segmentation_fault), [buffer overflows](https://en.wikipedia.org/wiki/Buffer_overflow), [memory leaks](https://en.wikipedia.org/wiki/Memory_leak), [undefined behavior](https://en.wikipedia.org/wiki/Undefined_behavior), and [pointer-related bugs](https://en.wikipedia.org/wiki/Stale_pointer_bug).

An out-of-bounds array access is a simple example of how these bugs can easily arise:

```c
int numbers[3] = {10, 20, 30};

for (int i = 0; i <= 3; i++) {   // bug: should be i < 3
    printf("%d\n", numbers[i]);  // numbers[3] is outside the array
}
```

> **What goes wrong:** The array has three valid indexes: 0, 1, and 2, so `numbers[3]` accesses memory that doesn't belong to the array. C doesn't guarantee an error message when this happens.
>
> Because the access results in undefined behavior, the program might print garbage, crash, or appear to work fine one day and malfunction the next. Higher-level languages usually catch this and throw an [exception](https://en.wikipedia.org/wiki/Exception_handling), while C trusts you to get it right.

This particular mistake is covered by the SEI CERT C Coding Standard, which contains a set of guidelines for writing safer C code. The following article explains how out-of-bounds access can occur and how to avoid it:

- **[SEI CERT C: ARR30-C. Do not form or use out-of-bounds pointers or array subscripts](https://cmu-sei.github.io/secure-coding-standards/sei-cert-c-coding-standard/rules/arrays-arr/arr30-c/#ARR30C.Donotformoruseoutofboundspointersorarraysubscripts-ImproperScaling)**
