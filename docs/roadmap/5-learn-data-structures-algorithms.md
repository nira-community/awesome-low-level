## 5. Learn Data Structures & Algorithms

Once you've written some C, spend time with [data structures](https://en.wikipedia.org/wiki/Data_structure) and [algorithms](https://en.wikipedia.org/wiki/Algorithm) (DSA). The way a program stores its data affects how it can operate on it. Those choices become easier to see as the amount of data grows.

Take [arrays](https://en.wikipedia.org/wiki/Array_(data_structure)) and [linked lists](https://en.wikipedia.org/wiki/Linked_list). If you walk through an array, its elements are next to each other in memory, so a cache line fetched for one element can contain several of the next ones. When you walk through a linked list, you follow pointers to nodes that might be spread across memory. Both examples can visit the same number of elements and take different amounts of time.

Practice [searching](https://en.wikipedia.org/wiki/Search_algorithm) and [sorting](https://en.wikipedia.org/wiki/Sorting_algorithm) while you're getting used to these structures. [Linear search](https://en.wikipedia.org/wiki/Linear_search), [binary search](https://en.wikipedia.org/wiki/Binary_search_algorithm), and [bubble sort](https://en.wikipedia.org/wiki/Bubble_sort) are good places to start. Try writing a few small functions that use [recursion](https://en.wikipedia.org/wiki/Recursion_(computer_science)), since you'll see it again in later topics.

Once you're comfortable with the basics, try [stacks](https://en.wikipedia.org/wiki/Stack_(abstract_data_type)), [queues](https://en.wikipedia.org/wiki/Queue_(abstract_data_type)), and [hash tables](https://en.wikipedia.org/wiki/Hash_table). From there, look at [trees](https://en.wikipedia.org/wiki/Binary_tree) and ways to [traverse](https://en.wikipedia.org/wiki/Tree_traversal) them, followed by [heaps](https://en.wikipedia.org/wiki/Heap_(data_structure)) and [graphs](https://en.wikipedia.org/wiki/Graph_(abstract_data_type)).

Before moving on from a topic, solve a small problem with what you've learned. Try explaining why your solution works and what happens with unusual inputs.

If you search for a value in a list, linear search can end up checking every element. On sorted data, binary search eliminates half the remaining range at each step. [Big O notation](https://en.wikipedia.org/wiki/Big_O_notation) describes *how the time or space an algorithm uses grows* as the input gets larger.

Actual running time also depends on how the implementation uses the machine. Two algorithms with the same time complexity can make very different use of the CPU cache, as the array and linked list example shows. If performance matters for your program, **measure both implementations on the same input**.

> You can learn the ideas in any language. Working through some examples in C gives you a chance to see how allocation and memory layout affect the data structures you build.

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
