### C vs C++ in Low-Level Programming

As Stroustrup explains, it is more appropriate to consider modern C and C++ as [sibling languages](https://www.stroustrup.com/siblings_short.pdf#:~:text=C%2B%2B%20is%20a%20descendant%20of%20K%26R%20C.,%2B%20%2B%209%208%20C%208%209). Although they both originate from [K&R C](https://en.wikipedia.org/wiki/The_C_Programming_Language), they have developed independently in many respects. C++ did not simply adopt C99 or C11 as C evolved. This accounts for some of the differences you'll encounter when trying to compile the same piece of code in both languages.

A classic example is `int *p = malloc(n);`, which is perfectly fine in C but an error in C++. `void *` doesn't convert to other pointer types implicitly, and you need an [explicit cast](https://en.wikipedia.org/wiki/Type_conversion):

```c
// Valid C, but a compile error in C++
int *p = malloc(10 * sizeof(int));
```

```cpp
// What C++ requires (though in real C++ you'd normally use std::vector or new)
int *p = static_cast<int *>(malloc(10 * sizeof(int)));
```

So why is C often recommended as the first language to learn for low-level programming? This recommendation has more to do with the things you will have to do when writing your programs than with which language came first.

- **C** gives you direct access to memory through pointers, and in the case of dynamically allocated memory it is generally your responsibility to allocate and release it. The language itself has relatively few features. When you are learning about how objects are laid out in memory, how long they remain valid and how data is represented, you can concentrate on those things without also having to learn a large number of language features. This experience is useful later when trying to understand what an abstraction is doing on your behalf.

- **C++** builds on many of the low-level capabilities of C and provides [classes](https://en.wikipedia.org/wiki/Class_(computer_programming)), [templates](https://en.wikipedia.org/wiki/Template_(C++)), and [RAII](https://en.wikipedia.org/wiki/Resource_acquisition_is_initialization) for managing resource lifetimes. It also offers a richer [standard library](https://en.wikipedia.org/wiki/Standard_library).

  That does not mean that by using C++ you have to give up the control you would have had in C. You can use an abstraction for one part of the program and work directly with memory in another. It is worth understanding what a particular abstraction does and whether it has a cost before deciding if it suits the problem at hand.

In practice, you can start with either language. Learning C first isn't a requirement, and which one is a better choice depends largely on what you intend to do with it.

If what interests you is a game engine or another project that already uses C++, it may be more useful to spend your time learning C++ itself. Just don't skip the parts about memory, pointers, data layout, and how programs interact with the system on the assumption that the language will take care of everything.

You might prefer to start with C because there are relatively few language features to deal with while you're getting familiar with those concepts. Most of what you learn there will still be useful when you move on to the facilities provided by C++. The concepts themselves are more important than which language you learn first.
