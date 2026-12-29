### C vs C++ in Low-Level Programming

Modern C and C++ both grew out of [K&R C](https://en.wikipedia.org/wiki/The_C_Programming_Language). Bjarne Stroustrup describes them as [sibling languages](https://www.stroustrup.com/siblings_short.pdf#:~:text=C%2B%2B%20is%20a%20descendant%20of%20K%26R%20C.,%2B%20%2B%209%208%20C%208%209). Each evolved along its own path. C99 and C11, for instance, included changes that C++ didn't adopt wholesale.

Take `malloc()`, which returns a `void *`. C can convert that result to an `int *` implicitly. C++ requires an [explicit cast](https://en.wikipedia.org/wiki/Type_conversion), as shown in the second declaration below.

```c
// Valid C, but a compile error in C++
int *p = malloc(10 * sizeof(int));
```

```cpp
// What C++ requires (though in real C++ you'd normally use std::vector or new)
int *p = static_cast<int *>(malloc(10 * sizeof(int)));
```

Both languages give you access to the machine. One reason we start with C is that it brings decisions about memory and data layout into view early.

- **C** gives you direct access to memory through pointers. If you allocate space dynamically, you usually decide when to release it. The smaller set of language features lets you concentrate on what data looks like in memory and how long it's valid.

- **C++** offers [classes](https://en.wikipedia.org/wiki/Class_(computer_programming)), [templates](https://en.wikipedia.org/wiki/Template_(C++)), [RAII](https://en.wikipedia.org/wiki/Resource_acquisition_is_initialization), and a richer [standard library](https://en.wikipedia.org/wiki/Standard_library). With RAII, for example, you can arrange for a resource to be released when the object that owns it is destroyed.

  You can use those features where they help and work directly with memory where you need to. It helps to understand what an abstraction does and how much it costs before you rely on it.

You can begin with either language. Think about which one lets you work on the things you're interested in.

If you'd like to work on a game engine or another project that already uses C++, learning C++ first gives you somewhere to apply it right away.

Whichever language you use, pay attention to *pointers, object lifetimes, memory layout*, and the interfaces your program uses to talk to the system. Those ideas carry over from one language to the other.