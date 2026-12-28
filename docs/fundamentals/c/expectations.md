### What Does C Expect From You?

In many higher-level languages, the runtime keeps track of how long an object needs to stay in memory. In C, you often have to decide when to release an allocation and make sure no one uses it afterward. Getting this wrong can lead to [invalid memory access](https://en.wikipedia.org/wiki/Segmentation_fault), [buffer overflows](https://en.wikipedia.org/wiki/Buffer_overflow), [memory leaks](https://en.wikipedia.org/wiki/Memory_leak), [undefined behavior](https://en.wikipedia.org/wiki/Undefined_behavior) and [pointer-related bugs](https://en.wikipedia.org/wiki/Stale_pointer_bug).

Even a loop that looks familiar can read past the end of an array. Can you spot the problem here?

```c
int numbers[3] = {10, 20, 30};

for (int i = 0; i <= 3; i++) {   // bug: should be i < 3
    printf("%d\n", numbers[i]);  // numbers[3] is outside the array
}
```

> **What goes wrong:** The array has three elements, so its valid indices are 0, 1 and 2. The condition `i <= 3` lets the loop run a fourth time. On that last iteration, the program tries to read `numbers[3]`, just past the end of the array.
>
> A language with bounds checking might raise an [exception](https://en.wikipedia.org/wiki/Exception_handling) here. In C, the read has undefined behavior. The program might print a meaningless value, crash or appear to work, so you can't rely on a visible error to catch the mistake.

The SEI CERT C Coding Standard explains how to recognize and prevent out-of-bounds accesses like this one.

- **[SEI CERT C: ARR30-C. Do not form or use out-of-bounds pointers or array subscripts](https://cmu-sei.github.io/secure-coding-standards/sei-cert-c-coding-standard/rules/arrays-arr/arr30-c/#ARR30C.Donotformoruseoutofboundspointersorarraysubscripts-ImproperScaling)**
