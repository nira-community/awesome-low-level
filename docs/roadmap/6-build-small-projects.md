## 6. Build Small Projects

Once you're comfortable writing C and have explored some data structures and algorithms, start building small projects of your own. This is where many of the concepts you've learned begin to come together, whether it's reading and writing files, allocating memory, deciding how to store data, or handling errors.

Imagine writing the dynamic array mentioned below. Do you allocate twice as much space when it fills up, or just enough to fit the next element? What should the program do if it can't allocate more memory? Those decisions are not difficult to overlook when you are reading about arrays, but they become very real when you're responsible for implementing one. You can learn a surprising amount from trying two approaches and looking at where their behavior differs.

The following are a few ideas suitable for small C projects. Get the simplest version working first, then add features as you need them. For a hex viewer, for example, you can begin by displaying the contents of a single file before worrying about a graphical interface or editing the data.

- **Hex viewer:** Read a file and print its bytes in hexadecimal. You'll practice working with files, understanding how bytes are represented, and formatting output.
- **Dynamic array:** Build an array that grows when it runs out of space. You'll practice allocating memory, resizing the array, copying data, and freeing memory.
- **Word counter:** Read a text file and count how often each word appears. You'll practice working with strings, hash tables, and handling empty or unusual inputs.

**Resources**

- **[Project Based Tutorials in C](https://github.com/nCally/Project-Based-Tutorials-in-C)**
- **[Build Your Own X](https://github.com/codecrafters-io/build-your-own-x)**
- **[AMUNIX : Custom Unix Shell Guide](https://github.com/Cryogenicboom/Amunix/blob/main/docs/Part0.md)**
