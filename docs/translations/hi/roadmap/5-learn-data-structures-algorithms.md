## 5. Learn Data Structures & Algorithms

Once you have some experience writing programs in C, start learning about [data structures](https://en.wikipedia.org/wiki/Data_structure) and [algorithms](https://en.wikipedia.org/wiki/Algorithm) (DSA). There are many ways to represent the data used in a program and many ways to perform a given operation on that data. As the amount of data your program needs to work with increases, the choices you make here can become quite important.

Start with [arrays](https://en.wikipedia.org/wiki/Array_(data_structure)) and [linked lists](https://en.wikipedia.org/wiki/Linked_list). Suppose we have the same number of elements in an array and a linked list and we want to iterate through all of them. The elements of the array are contiguous in memory, so when the CPU fetches some data into the cache it is likely to get data for subsequent iterations as well. With a linked list we have to follow a pointer from each node to the next, and there is no guarantee that the nodes are located near one another in memory. Although we are going through the same number of elements in both cases, the actual time spent accessing those elements may differ considerably.

Alongside them, learn the simple forms of [searching](https://en.wikipedia.org/wiki/Search_algorithm) and [sorting](https://en.wikipedia.org/wiki/Sorting_algorithm), like [linear search](https://en.wikipedia.org/wiki/Linear_search), [binary search](https://en.wikipedia.org/wiki/Binary_search_algorithm), and [bubble sort](https://en.wikipedia.org/wiki/Bubble_sort). Get comfortable with [recursion](https://en.wikipedia.org/wiki/Recursion_(computer_science)), too, since a lot of the later topics build on it.

After practicing these basic data structures and algorithms, move on to [stacks](https://en.wikipedia.org/wiki/Stack_(abstract_data_type)), [queues](https://en.wikipedia.org/wiki/Queue_(abstract_data_type)), and [hash tables](https://en.wikipedia.org/wiki/Hash_table). After that, learn [trees](https://en.wikipedia.org/wiki/Binary_tree) and [traversal techniques](https://en.wikipedia.org/wiki/Tree_traversal), then [heaps](https://en.wikipedia.org/wiki/Heap_(data_structure)) and [graphs](https://en.wikipedia.org/wiki/Graph_(abstract_data_type)). Save the more involved topics for later.

As you work through these topics, solve a few small problems before moving on. Focus on understanding why your solution works rather than just memorizing it. You'll improve your problem-solving skills through practice.

When studying algorithms, it is useful to consider what happens as you increase the size of the input. If you are searching through a list of values using linear search, you might end up checking every element in the list. With binary search, assuming the data is sorted, you repeatedly eliminate half of the remaining range. [Big O notation](https://en.wikipedia.org/wiki/Big_O_notation) allows us to describe how the amount of time or space required grows with the input size without specifying the actual time the program takes to run on a particular computer.

This does not necessarily tell us which implementation will be faster on a particular computer. Two algorithms may have the same time complexity, i.e., their running times grow at the same asymptotic rate, but one may make much better use of the CPU cache due to how its data is laid out and accessed. As with the array and linked list example above, the cost of accessing the data itself can matter. If the performance of an implementation is important, try measuring both approaches with the same input.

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
