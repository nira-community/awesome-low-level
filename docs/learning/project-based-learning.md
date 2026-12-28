### Project-Based Learning

You might be able to follow a tutorial on how to implement a particular data structure and understand most of the code being shown. But if you were to close the tutorial and attempt to implement it yourself, you may find that there are quite a few things you are unsure about.

When following a tutorial, many of the decisions regarding the implementation have already been made for you. You know what the next step is because the person writing the tutorial has worked it out beforehand. When writing your own program, you have to figure out these steps yourself.

If you have been learning about linked lists, try implementing one in C that allows you to insert and remove nodes. How are you going to represent each node? What happens when you remove the first node in the list? What if the list is empty? These are some of the things you will have to consider when coming up with your own implementation.

Similarly, if you want to understand how memory allocation works, you could attempt to write a simple [memory allocator](https://en.wikipedia.org/wiki/Memory_management). The idea is to choose a task for which you can make some of the decisions yourself.

Try to work out how to implement these things before looking at how other people have done them. There will naturally be functions and concepts which you are unfamiliar with, so it is perfectly fine to refer to documentation along the way. Once you have something working, you can look at other implementations and try to understand why they do certain things differently from yours.

Also, don't feel that you need to complete an entire course before you can start working on a project. You will often find yourself going back to certain parts of a course or reading documentation because of something you encountered while working on your program. A discussion of memory allocation can make a lot more sense when you have a particular reason to allocate memory in your own code.

Keep your initial projects relatively small so that you have time to understand and experiment with the implementation. It is perfectly reasonable to revisit an earlier implementation and improve it once you've learned a bit more about the subject.

For example, if you are implementing a dynamic array, you could first get it working with a few elements and then see what happens when you keep adding elements to it. Does it still work when there are no elements or when it needs to resize several times? You may find problems with your implementation that weren't apparent when you initially tested it. Small exercises can be useful too if you just want to practice a particular concept without writing an entire project.

**Resources**

- **[Exercism C Track](https://exercism.org/tracks/c/)**
- **[Build Small Projects](../roadmap/6-build-small-projects.md)**
