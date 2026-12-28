## 6. Build Small Projects

Once you have learned some C and become familiar with the basic data structures and algorithms, try writing a few programs yourself. This gives you a reason to use the different things you have been learning together, from reading a file and allocating memory to deciding how to store the data and what to do when something goes wrong.

Take a dynamic array as an example. A dynamic array can hold a certain number of elements in its current allocation, and when there is no more room, you have to allocate more memory. Do you allocate just enough space for the next element, or do you allocate a larger amount so that the next few insertions do not require another allocation? What happens if allocating the memory fails? When implementing the data structure yourself you will come across questions like these which may not have been apparent when you first read about it.

The following are a few ideas for projects in C. Do not be too concerned with making a complete application at first. If you're writing a hex viewer, for example, get it to read a file and display the bytes before worrying about the graphical interface or the ability to edit the file.

- **Hex viewer:** Read a file and print its bytes in hexadecimal. You'll practice working with files, understanding how bytes are represented, and formatting output.
- **Dynamic array:** Build an array that grows when it runs out of space. You'll practice allocating memory, resizing the array, copying data, and freeing memory.
- **Word counter:** Read a text file and count how often each word appears. You'll practice working with strings, hash tables, and handling empty or unusual inputs.

**Resources**

- **[Project Based Tutorials in C](https://github.com/nCally/Project-Based-Tutorials-in-C)**
- **[Build Your Own X](https://github.com/codecrafters-io/build-your-own-x)**
- **[AMUNIX : Custom Unix Shell Guide](https://github.com/Cryogenicboom/Amunix/blob/main/docs/Part0.md)**
