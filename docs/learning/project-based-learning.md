### Project-Based Learning

It's easy to follow a tutorial on linked lists and understand every line of code. Try closing the tutorial and writing the same list yourself. You may find that you're unsure where to begin.

The author has already decided how to represent each node, which operations the list supports and in what order to implement them. When you build your own version, you get to make those decisions.

Start with a list in C that lets you insert and remove nodes. What information does each node need to store? If you remove the first node, how will the caller find the new head of the list? What should happen when the list is empty?

If you're more interested in how programs obtain memory, try writing a simple [memory allocator](https://en.wikipedia.org/wiki/Memory_management). Even with a fixed block of memory, you'll need to decide how to keep track of which parts are free and how to choose a block for the next request.

Sketch out your approach before reading someone else's implementation. Look up unfamiliar functions as you go. Once your version works, compare it with another one. Where did the other author make a different choice, and what does that choice make easier or harder?

You can start a project while you're still working through a course. A lesson on memory allocation often makes more sense when you've just run out of room in an array and need to decide how to grow it.

Keep the first version small enough that you have time to experiment. You can always come back to it as you learn more.

For a dynamic array, start by inserting a few elements and reading them back. Then try an empty array and enough insertions to force several resizes. Do the original elements survive each resize? A short exercise like this can reveal a bug that never showed up in your first test.

**Resources**

- **[Exercism C Track](https://exercism.org/tracks/c/)**
- **[Build Small Projects](../roadmap/6-build-small-projects.md)**
