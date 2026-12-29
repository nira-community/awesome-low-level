## 6. Build Small Projects

Once you can write small programs in C and use a few data structures, try a project that brings those ideas together. Reading a file, deciding how to store its contents, and handling errors all give you practice using them in the same program.

Consider a dynamic array. When its allocation fills up, you could grow it just enough for the next item or reserve extra room for later insertions. What happens if the allocation fails? Working through that question yourself gives you a reason to think about what the array should do when it can't grow.

**Start with a version that does one useful thing.** A hex viewer can begin as a program that reads a file and prints its bytes. You can think about editing or a graphical interface once the basic version works.

- **Hex viewer.** Read a file and print its bytes in hexadecimal. This gives you practice with file I/O, byte representation, and output formatting.
- **Dynamic array.** Make an array grow when it runs out of space. Work through how to allocate, resize, preserve the existing elements, and release the storage.
- **Word counter.** Count how often each word occurs in a text file. Use the project to practice string handling and hash tables, and see what happens with empty or unusual inputs.

**Resources**

- **[Project Based Tutorials in C](https://github.com/nCally/Project-Based-Tutorials-in-C)**
- **[Build Your Own X](https://github.com/codecrafters-io/build-your-own-x)**
- **[AMUNIX : Custom Unix Shell Guide](https://github.com/Cryogenicboom/Amunix/blob/main/docs/Part0.md)**
