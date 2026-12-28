### C vs C++ in Low-Level Programming

As Stroustrup puts it, modern C and C++ are [sibling languages](https://www.stroustrup.com/siblings_short.pdf#:~:text=C%2B%2B%20is%20a%20descendant%20of%20K%26R%20C.,%2B%20%2B%209%208%20C%208%209). Both trace their roots to [K&R C](https://en.wikipedia.org/wiki/The_C_Programming_Language), but each has evolved independently. For example, C++ adopted only some of the features introduced in C99 and C11. As a result, code that compiles in one language may fail to compile in the other.

Consider what happens when you assign the result of `malloc` to an `int *`. In C, the compiler implicitly converts the `void *` that `malloc` returns to the appropriate object pointer type. In C++, the same assignment requires an [explicit cast](https://en.wikipedia.org/wiki/Type_conversion).

```c
// Valid C, but a compile error in C++
int *p = malloc(10 * sizeof(int));
```

```cpp
// What C++ requires (though in real C++ you'd normally use std::vector or new)
int *p = static_cast<int *>(malloc(10 * sizeof(int)));
```

So why do so many people recommend learning C first? The answer has more to do with the decisions you make as you write a program than with the history of the two languages.

- **C** gives you direct access to memory through pointers. When you allocate memory dynamically, you generally have to decide when to release it. With relatively few language features to learn, you can concentrate on how objects are laid out in memory, how long they remain valid and how they represent data.

- **C++** builds on many of the low-level capabilities of C and provides [classes](https://en.wikipedia.org/wiki/Class_(computer_programming)), [templates](https://en.wikipedia.org/wiki/Template_(C++)), and [RAII](https://en.wikipedia.org/wiki/Resource_acquisition_is_initialization) for managing resource lifetimes. It also offers a richer [standard library](https://en.wikipedia.org/wiki/Standard_library).

  You can use a standard container in one part of a C++ program and work directly with memory in another. To decide whether a container suits your needs, look at how it stores its elements and when it allocates or releases memory.

You can start with either language. The best choice depends on what you want to build.

If you want to work on a game engine written in C++, it makes sense to learn C++ directly. As you learn to use its containers and other abstractions, take the time to understand how they store data, manage memory and interact with the system.

If you'd like to concentrate on pointers, memory and data layout first, C gives you fewer language features to learn along the way. That experience will also help you understand what the equivalent C++ facilities do for you.
