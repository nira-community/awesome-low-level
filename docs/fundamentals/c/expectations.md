### What Does C Expect From You?

In many higher-level languages you may not have had to concern yourself with the lifetime of a particular allocation or whether a pointer still refers to valid memory. When programming in C, much of this becomes your responsibility. If you are not careful, you can encounter problems such as [invalid memory access](https://en.wikipedia.org/wiki/Segmentation_fault), [buffer overflows](https://en.wikipedia.org/wiki/Buffer_overflow), [memory leaks](https://en.wikipedia.org/wiki/Memory_leak), [undefined behavior](https://en.wikipedia.org/wiki/Undefined_behavior), and [pointer-related bugs](https://en.wikipedia.org/wiki/Stale_pointer_bug).

An out-of-bounds array access is a simple example of how these bugs can easily arise:

```c
int numbers[3] = {10, 20, 30};

for (int i = 0; i <= 3; i++) {   // bug: should be i < 3
    printf("%d\n", numbers[i]);  // numbers[3] is outside the array
}
```

> **What goes wrong:** We have declared an array of three elements, which means the valid indexes are 0, 1 and 2. In the last iteration of the loop, `i` is 3, so we attempt to access `numbers[3]`, which is outside the array. C does not guarantee that you will get an error when this happens.
>
> Because the access results in undefined behavior, the program might print garbage, crash, or appear to work fine one day and malfunction the next. Higher-level languages usually catch this and throw an [exception](https://en.wikipedia.org/wiki/Exception_handling), while C trusts you to get it right.

This particular mistake is covered by the SEI CERT C Coding Standard, which contains a set of guidelines for writing safer C code. The following article explains how out-of-bounds access can occur and how to avoid it:

- **[SEI CERT C: ARR30-C. Do not form or use out-of-bounds pointers or array subscripts](https://cmu-sei.github.io/secure-coding-standards/sei-cert-c-coding-standard/rules/arrays-arr/arr30-c/#ARR30C.Donotformoruseoutofboundspointersorarraysubscripts-ImproperScaling)**
