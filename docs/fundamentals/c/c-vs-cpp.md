## C vs C++ in Low-Level Programming

Stroustrup explains that modern C and modern C++ are better seen as [sibling languages](https://www.stroustrup.com/siblings_short.pdf#:~:text=C%2B%2B%20is%20a%20descendant%20of%20K%26R%20C.,%2B%20%2B%209%208%20C%208%209) than as one being the newer version of the other. They share a common ancestor in [K&R C](https://en.wikipedia.org/wiki/The_C_Programming_Language), but they've grown in different directions since. C++ never simply adopted modern C versions like C99 or C11, which is why the two can behave quite differently even when the code looks almost identical. A classic example is `int *p = malloc(n);`, which is perfectly fine in C but an error in C++, where `void *` doesn't convert to other pointer types implicitly and you need an [explicit cast](https://en.wikipedia.org/wiki/Type_conversion):

```c
// Valid C, but a compile error in C++
int *p = malloc(10 * sizeof(int));
```

```cpp
// What C++ requires (though in real C++ you'd normally use std::vector or new)
int *p = static_cast<int *>(malloc(10 * sizeof(int)));
```

Seeing them as siblings also helps when you're deciding which one to learn. You'll often hear "learn C before C++," especially for low-level work, and the reasoning is that C shows you much more of what's happening under the hood.

- **C** has relatively few abstractions, so you're pushed to understand memory, pointers, strings, and data representation instead of letting language features handle them for you. That makes it a good way to learn how programs really work.
- **C++** gives you many more abstractions and tools, like [classes](https://en.wikipedia.org/wiki/Class_(computer_programming)), [templates](https://en.wikipedia.org/wiki/Template_(C++)), [RAII](https://en.wikipedia.org/wiki/Resource_acquisition_is_initialization), and the [standard library](https://en.wikipedia.org/wiki/Standard_library), which let you build bigger and more complex software without writing everything yourself. The catch is that you can use all of it without fully understanding what's going on underneath. That doesn't make C++ automatically high-level, though. You choose how much abstraction to use, and you can write code that's very close to C when you need direct control.

Both C and C++ are powerful and widely used for low-level work, and neither is better in every situation. So, do you have to learn C before C++ ?

**Not at all**.

If C++ interests you more, it's perfectly fine to start there. You don't need to master C first. Just make sure you understand what C++ is built on, like memory, pointers, data layout, and how programs interact with the system.

Starting with C and moving to C++ later works too. Learning C first can make it easier to see what C++ abstractions are doing behind the scenes, but there's no rule about it, especially if C++ is what you really want to learn.

---
