## 5. Learn Data Structures & Algorithms

Once you've written a few programs in C, start looking at [data structures](https://en.wikipedia.org/wiki/Data_structure) and [algorithms](https://en.wikipedia.org/wiki/Algorithm) (DSA). As your programs get more involved, you'll start seeing why the way you organize your data and the approach you take to solving a problem matter. Work through a few of these concepts at a time.

Start with [arrays](https://en.wikipedia.org/wiki/Array_(data_structure)) and [linked lists](https://en.wikipedia.org/wiki/Linked_list). Try, for instance, iterating through the elements of both. In an array the elements are contiguous in memory, so the CPU can often make good use of data that's already in the cache. The nodes of a linked list can be scattered throughout memory, and you may have to fetch each node from a different location. This is one of the reasons why the choice of data structure can make quite a difference even if both algorithms go through the same number of elements.

Alongside them, learn the simple forms of [searching](https://en.wikipedia.org/wiki/Search_algorithm) and [sorting](https://en.wikipedia.org/wiki/Sorting_algorithm), like [linear search](https://en.wikipedia.org/wiki/Linear_search), [binary search](https://en.wikipedia.org/wiki/Binary_search_algorithm), and [bubble sort](https://en.wikipedia.org/wiki/Bubble_sort). Get comfortable with [recursion](https://en.wikipedia.org/wiki/Recursion_(computer_science)), too, since a lot of the later topics build on it.

After practicing these basic data structures and algorithms, move on to [stacks](https://en.wikipedia.org/wiki/Stack_(abstract_data_type)), [queues](https://en.wikipedia.org/wiki/Queue_(abstract_data_type)), and [hash tables](https://en.wikipedia.org/wiki/Hash_table). After that, learn [trees](https://en.wikipedia.org/wiki/Binary_tree) and [traversal techniques](https://en.wikipedia.org/wiki/Tree_traversal), then [heaps](https://en.wikipedia.org/wiki/Heap_(data_structure)) and [graphs](https://en.wikipedia.org/wiki/Graph_(abstract_data_type)). Save the more involved topics for later.

As you work through these topics, solve a few small problems before moving on. Focus on understanding why your solution works rather than just memorizing it. You'll improve your problem-solving skills through practice.

You'll also want to understand how algorithms behave when the amount of data they're working with increases. A linear search may end up looking at every element, whereas a binary search halves the range of a sorted sequence each time. [Big O notation](https://en.wikipedia.org/wiki/Big_O_notation) is a way to describe how time or space requirements grow without having to specify the speed of the machine you're using.

Keep in mind that this doesn't necessarily tell you how fast an actual implementation will be on a particular machine. Two algorithms can have the same time complexity, in the sense that their running times increase at the same asymptotic rate, but behave quite differently because of things like data layout, memory access patterns and cache locality. If performance matters for your program, try both implementations with the same input and measure them.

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
