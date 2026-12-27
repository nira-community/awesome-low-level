### C vs C++ in Low-Level Programming

Stroustrup explains that modern C and modern C++ are better seen as [sibling languages](https://www.stroustrup.com/siblings_short.pdf#:~:text=C%2B%2B%20is%20a%20descendant%20of%20K%26R%20C.,%2B%20%2B%209%208%20C%208%209) than as one being the newer version of the other. They share a common ancestor in [K&R C](https://en.wikipedia.org/wiki/The_C_Programming_Language), but they've grown in different directions since. C++ never simply adopted modern C versions like C99 or C11, which is why the two can behave quite differently even when the code looks almost identical.

A classic example is `int *p = malloc(n);`, which is perfectly fine in C but an error in C++. `void *` doesn't convert to other pointer types implicitly, and you need an [explicit cast](https://en.wikipedia.org/wiki/Type_conversion):

```c
// Valid C, but a compile error in C++
int *p = malloc(10 * sizeof(int));
```

```cpp
// What C++ requires (though in real C++ you'd normally use std::vector or new)
int *p = static_cast<int *>(malloc(10 * sizeof(int)));
```

So why do people in low-level programming often recommend learning C before C++? It's less about the relationship between the two languages and more about which parts of the machine you're exposed to while learning.

- **C** offers direct access to memory through pointers and requires explicit management of dynamically allocated memory. Its relatively small set of language features helps make data representation, object lifetimes, and memory layout easier to study. Working through these details yourself gives you a better idea of what a higher-level abstraction might be doing for you.

- **C++** builds on many of the low-level capabilities of C and provides [classes](https://en.wikipedia.org/wiki/Class_(computer_programming)), [templates](https://en.wikipedia.org/wiki/Template_(C++)), and [RAII](https://en.wikipedia.org/wiki/Resource_acquisition_is_initialization) for managing resource lifetimes. It also offers a richer [standard library](https://en.wikipedia.org/wiki/Standard_library).

  These abstractions can reduce the amount of code you need to write, but they don't automatically make C++ a high-level language. You can still control memory layout and resource management directly when a program requires it. You can start with either approach, but it's useful to understand the cost of an abstraction before choosing it for a particular problem.

That still leaves the question of which language you should start with. There is no requirement to learn C before C++, and neither language is a universally better choice for low-level work.

If what interests you is a game engine or another project that already uses C++, it may be more useful to spend your time learning C++ itself. Just don't skip the parts about memory, pointers, data layout, and how programs interact with the system on the assumption that the language will take care of everything.

Starting with C is a reasonable alternative, especially if you'd like to understand those ideas in a language with relatively few features before looking at the facilities C++ provides. In either case, it's the underlying concepts that matter, not the order in which you've learned the languages.
