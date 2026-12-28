### C vs C++ in Low-Level Programming

As Stroustrup explains, modern C and C++ are better thought of as [sibling languages](https://www.stroustrup.com/siblings_short.pdf#:~:text=C%2B%2B%20is%20a%20descendant%20of%20K%26R%20C.,%2B%20%2B%209%208%20C%208%209). Both descend from [K&R C](https://en.wikipedia.org/wiki/The_C_Programming_Language), but over time the languages have developed in different directions. C++ didn't simply incorporate later versions of C such as C99 or C11, so there are cases where almost identical code behaves differently in the two languages.

A classic example is `int *p = malloc(n);`, which is perfectly fine in C but an error in C++. `void *` doesn't convert to other pointer types implicitly, and you need an [explicit cast](https://en.wikipedia.org/wiki/Type_conversion):

```c
// Valid C, but a compile error in C++
int *p = malloc(10 * sizeof(int));
```

```cpp
// What C++ requires (though in real C++ you'd normally use std::vector or new)
int *p = static_cast<int *>(malloc(10 * sizeof(int)));
```

The reason C is often recommended before C++ in low-level programming has more to do with what you'll be exposed to while learning than with the historical relationship between the two languages.

- **C** offers direct access to memory through pointers and requires explicit management of dynamically allocated memory. Its relatively small set of language features helps make data representation, object lifetimes, and memory layout easier to study. Working through these details yourself gives you a better idea of what a higher-level abstraction might be doing for you.

- **C++** builds on many of the low-level capabilities of C and provides [classes](https://en.wikipedia.org/wiki/Class_(computer_programming)), [templates](https://en.wikipedia.org/wiki/Template_(C++)), and [RAII](https://en.wikipedia.org/wiki/Resource_acquisition_is_initialization) for managing resource lifetimes. It also offers a richer [standard library](https://en.wikipedia.org/wiki/Standard_library).

  These abstractions can reduce the amount of code you need to write, but they don't automatically make C++ a high-level language. You can still control memory layout and resource management directly when a program requires it. You can start with either approach, but it's useful to understand the cost of an abstraction before choosing it for a particular problem.

In practice, you can start with either language. Learning C first isn't a requirement, and which one is a better choice depends largely on what you intend to do with it.

If what interests you is a game engine or another project that already uses C++, it may be more useful to spend your time learning C++ itself. Just don't skip the parts about memory, pointers, data layout, and how programs interact with the system on the assumption that the language will take care of everything.

You might prefer to start with C because there are relatively few language features to deal with while you're getting familiar with those concepts. Most of what you learn there will still be useful when you move on to the facilities provided by C++. The concepts themselves are more important than which language you learn first.
