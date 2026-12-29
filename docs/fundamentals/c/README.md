### Why Learn C?

[C](https://en.wikipedia.org/wiki/C_(programming_language)) has been around for more than 50 years, and you'll still see it wherever software needs to work closely with the machine. Its relatively small set of language features gives you room to pay attention to how data is represented, where it lives, and how the program uses it.

Here are a few reasons you'll encounter C throughout the guide.

- **It runs on many kinds of hardware.** You'll find C on tiny [microcontrollers](https://en.wikipedia.org/wiki/Microcontroller), in embedded devices, and on the desktops and servers running larger applications.

- **It gives you control over memory.** C doesn't require a [garbage collector](https://en.wikipedia.org/wiki/Garbage_collection_(computer_science)). When your code allocates memory dynamically, it decides when to release it. On a device with limited memory, you can see where that space goes and how long the program needs it.

- **It has a widely supported [ABI](https://en.wikipedia.org/wiki/Application_binary_interface).** The application binary interface specifies how compiled code on a platform passes arguments, returns results, and lays out data.

  Code written in another language can use a C library by following those same rules. Operating systems often provide C library wrappers for [system calls](https://en.wikipedia.org/wiki/System_call), giving programs a familiar way to use system services.

- **It gives you room to organize code around the problem.** You can choose how to group your data and how to arrange the functions that operate on it.

- **It shows up in software you already use.** Compilers, operating systems, databases, and developer tools are often written in C or influenced by it. Common implementations of Python, Ruby, PHP, and Perl are written largely in C or C++.

  You'll also recognize some of C's ideas and syntax in languages such as JavaScript and Java. Seeing where they came from can help you understand what those languages handle for you.