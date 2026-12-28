## 6. Build Small Projects

A small C project gives you a chance to use several skills together. Even a program that reads a file has to decide how to store the data, when to allocate memory and what to do if a read fails.

Suppose you store the input in a dynamic array. What happens when the next item won't fit? Growing the array by one element at a time leaves little unused space, but you may have to move the entire array on every insertion. Reserving extra space lets you insert several more items before you need to grow it again. In either case, what should happen to the data you've already read if the allocation fails?

Pick one of the projects below and start with the smallest useful version. For a hex viewer, that might mean reading a file and displaying its bytes in hexadecimal. Once you can check the output against a file you know, you can think about adding a graphical interface or editing support.

- **Hex viewer:** Read a file and print its bytes in hexadecimal. You'll practice working with files, understanding how bytes are represented, and formatting output.
- **Dynamic array:** Build an array that grows when it runs out of space. You'll practice allocating memory, resizing the array, copying data, and freeing memory.
- **Word counter:** Read a text file and count how often each word appears. You'll practice working with strings, hash tables, and handling empty or unusual inputs.

**Resources**

- **[Project Based Tutorials in C](https://github.com/nCally/Project-Based-Tutorials-in-C)**
- **[Build Your Own X](https://github.com/codecrafters-io/build-your-own-x)**
- **[AMUNIX : Custom Unix Shell Guide](https://github.com/Cryogenicboom/Amunix/blob/main/docs/Part0.md)**
