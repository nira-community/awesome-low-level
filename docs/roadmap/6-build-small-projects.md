## 6. Build Small Projects

Once you're fairly comfortable writing C and have looked at some data structures and algorithms, try writing a few small programs of your own. A project gives you a reason to put things like file I/O, memory allocation, data layout and error handling together in the same program.

Take a dynamic array for instance. When it fills up, you have to decide whether to allocate twice as much space or just enough room for another element. You also have to handle cases where allocating more memory fails. These are things you may not have considered when reading about dynamic arrays, but by implementing one yourself you'll get to see how those decisions affect the program.

Here are a few ideas for programs you can write in C. Try to get a basic version working first. A hex viewer that prints the bytes in a file is enough to start with, for example, and you can worry about things like a GUI or editing files later on.

- **Hex viewer:** Read a file and print its bytes in hexadecimal. You'll practice working with files, understanding how bytes are represented, and formatting output.
- **Dynamic array:** Build an array that grows when it runs out of space. You'll practice allocating memory, resizing the array, copying data, and freeing memory.
- **Word counter:** Read a text file and count how often each word appears. You'll practice working with strings, hash tables, and handling empty or unusual inputs.

**Resources**

- **[Project Based Tutorials in C](https://github.com/nCally/Project-Based-Tutorials-in-C)**
- **[Build Your Own X](https://github.com/codecrafters-io/build-your-own-x)**
- **[AMUNIX : Custom Unix Shell Guide](https://github.com/Cryogenicboom/Amunix/blob/main/docs/Part0.md)**
