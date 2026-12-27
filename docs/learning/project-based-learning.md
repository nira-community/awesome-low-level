### Project-Based Learning

Have you ever followed a programming tutorial, had everything working at the end, and then found yourself unable to start a similar program without it? This is an important distinction between learning what the code does and learning how to decide what code to write. The latter takes practice of a different kind, for which small projects are particularly useful.

Take a subject you've just studied and give yourself a small problem involving it. If you've been reading about linked lists, for instance, write a list in C that can add and remove elements. If you've been studying memory allocation, a simple [memory allocator](https://en.wikipedia.org/wiki/Memory_management) might be more interesting. The subject of the project is less important than being able to make decisions about how it works.

Start by working out what the program needs to do, and try an implementation before searching for a finished solution. This doesn't mean you should avoid looking things up; refer to documentation for an unfamiliar function or a part of the language you don't remember. Once the program works, look at another implementation and see which decisions differ from yours and why.

It's tempting to put off writing a project until you've found the right course or read a few more articles. Instead, let the problems you encounter in a project decide which articles to read. You'll get much more out of an explanation of allocation when you have a program that actually needs it.

Keep the scope small enough that you can get something working and change it as you learn. An imperfect program that you understand and can improve is a much better learning exercise than a large program whose implementation you don't understand.

Once you've finished the first version, try using it in circumstances you didn't consider when you wrote it. A dynamic array might behave correctly with a few elements, but what about an empty array or one that needs to grow several times? Make a habit of testing those cases and revisiting your implementation. Smaller exercises are also useful when you want to practise a particular concept without the overhead of an entire project.

**Resources**

- **[Exercism C Track](https://exercism.org/tracks/c/)**: short programming exercises with tests that let you practise individual concepts.
- **[Build Small Projects](../roadmap/6-build-small-projects.md)**: project ideas and further resources for putting the roadmap into practice.
