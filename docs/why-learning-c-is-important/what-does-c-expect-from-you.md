### What Does C Expect From You ?

C also teaches you to be careful. It gives you a lot of power and freedom, and with that comes responsibility, because small mistakes can turn into serious problems if you're not paying attention. You'll run into things like [invalid memory access](https://en.wikipedia.org/wiki/Segmentation_fault), [buffer overflows](https://en.wikipedia.org/wiki/Buffer_overflow), [memory leaks](https://en.wikipedia.org/wiki/Memory_leak), [undefined behavior](https://en.wikipedia.org/wiki/Undefined_behavior), and [pointer related bugs](https://en.wikipedia.org/wiki/Stale_pointer_bug).

Here's a classic example of how easy it is to get this wrong:

```c
int numbers[3] = {10, 20, 30};

for (int i = 0; i <= 3; i++) {   // bug: should be i < 3
    printf("%d\n", numbers[i]);  // numbers[3] is outside the array
}
```

> **What goes wrong:** The array only has indexes 0, 1, and 2, so `numbers[3]` reads memory that doesn't belong to the array. C won't stop you or print an error. That's undefined behavior: the program might print garbage, crash, or seem to work fine today and break tomorrow. Higher-level languages usually catch this and throw an [exception](https://en.wikipedia.org/wiki/Exception_handling), while C trusts you to get it right.

This exact mistake has its own entry in the SEI CERT C Coding Standard, a widely used set of rules for writing safer C. It explains why out-of-bounds access happens and shows compliant fixes:

- **[SEI CERT C: ARR30-C. Do not form or use out-of-bounds pointers or array subscripts](https://cmu-sei.github.io/secure-coding-standards/sei-cert-c-coding-standard/rules/arrays-arr/arr30-c/#ARR30C.Donotformoruseoutofboundspointersorarraysubscripts-ImproperScaling)**
