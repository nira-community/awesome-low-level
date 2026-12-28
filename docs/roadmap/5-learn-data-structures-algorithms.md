## 5. Learn Data Structures & Algorithms

Once you're comfortable writing small C programs, start exploring [data structures](https://en.wikipedia.org/wiki/Data_structure) and [algorithms](https://en.wikipedia.org/wiki/Algorithm) (DSA). How you organize your data affects the work it takes to find, insert or remove an item. A choice that makes little difference for ten items can matter a great deal for a million.

Compare [arrays](https://en.wikipedia.org/wiki/Array_(data_structure)) and [linked lists](https://en.wikipedia.org/wiki/Linked_list) by walking through the same set of values in each. An array stores its elements next to one another, so fetching one cache line often brings in several elements you'll need on later iterations. In a linked list, you follow a pointer to find the next node, which may be far away in memory. Both loops visit every element once, yet one can spend considerably more time waiting for memory.

Alongside them, learn the simple forms of [searching](https://en.wikipedia.org/wiki/Search_algorithm) and [sorting](https://en.wikipedia.org/wiki/Sorting_algorithm), like [linear search](https://en.wikipedia.org/wiki/Linear_search), [binary search](https://en.wikipedia.org/wiki/Binary_search_algorithm), and [bubble sort](https://en.wikipedia.org/wiki/Bubble_sort). Get comfortable with [recursion](https://en.wikipedia.org/wiki/Recursion_(computer_science)), too, since a lot of the later topics build on it.

After practicing these basic data structures and algorithms, move on to [stacks](https://en.wikipedia.org/wiki/Stack_(abstract_data_type)), [queues](https://en.wikipedia.org/wiki/Queue_(abstract_data_type)), and [hash tables](https://en.wikipedia.org/wiki/Hash_table). After that, learn [trees](https://en.wikipedia.org/wiki/Binary_tree) and [traversal techniques](https://en.wikipedia.org/wiki/Tree_traversal), then [heaps](https://en.wikipedia.org/wiki/Heap_(data_structure)) and [graphs](https://en.wikipedia.org/wiki/Graph_(abstract_data_type)). Save the more involved topics for later.

Try solving a small problem with each new data structure. For example, if you use a queue to keep track of pending work, what changes if you replace it with a stack? Explain which item gets processed next and why.

Now consider how the work grows as you add more elements. A linear search may have to examine every element. If the array is sorted, a binary search can rule out half the remaining range with each comparison. [Big O notation](https://en.wikipedia.org/wiki/Big_O_notation) gives us a way to describe how the time or space an algorithm requires grows with the input size.

That growth rate alone won't tell you which implementation runs faster on your machine. Walking through an array and walking through a linked list both take linear time, but the array may make better use of the CPU cache. If the difference matters for your program, measure both implementations with the same input.

> DSA doesn't depend on any language, so you can learn the main ideas in any language you like. Since this roadmap is about low-level programming, though, resources that teach it in C will usually be more helpful.

**Resources**

- **[MIT 6.006: Introduction to Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)**
- **[CS3 Data Structures & Algorithms](https://opendsa-server.cs.vt.edu/ODSA/Books/CS3/html/index.html)**
- **[Analysis of Algorithms Lectures](https://www3.cs.stonybrook.edu/~skiena/373/videos/)**
- **[Notes on Data Structures and Programming Techniques](https://cs.yale.edu/homes/aspnes/classes/223/notes.html)**
- **[Algorithms for Competitive Programming](https://cp-algorithms.com/)**
- **[Algorithms Design in C](https://www.ime.usp.br/~pf/algorithms/)**
- **[C DSA interactive Suite](https://github.com/darshan2456/C_DSA_interactive_suite)**
- **[Algorithms (Sedgewick & Wayne)](https://algs4.cs.princeton.edu/home/)**
- **[Algorithm Books](https://github.com/0bprashanthc/algorithm-books/tree/master)**
