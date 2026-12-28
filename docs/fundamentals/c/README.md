### Why Learn C?

More than 50 years after its introduction, [C](https://en.wikipedia.org/wiki/C_(programming_language)) is still widely used in low-level programming. If you're curious about how software works at the machine level, C gives you a practical way to explore that connection.

Here are a few reasons why C is still important:

- **C runs almost everywhere.** You'll find it in tiny [microcontrollers](https://en.wikipedia.org/wiki/Microcontroller), embedded devices, desktop apps, servers, and operating systems.

- **C has low runtime overhead.** C doesn't require a [garbage collector](https://en.wikipedia.org/wiki/Garbage_collection_(computer_science)). When you allocate memory dynamically, you generally decide when to request it and when to release it. On a device with little memory, this makes it easier to see which allocations need to coexist and how much space they'll take up at once.

- **C has a widely supported [ABI](https://en.wikipedia.org/wiki/Application_binary_interface).** An application binary interface (ABI) specifies how compiled code interacts on a particular platform, including calling conventions, argument passing, return values, and data layout.

  Many other languages can call functions from a C library by following the platform's C ABI. This is why you will often see a C interface even when the application which uses it is written in another language. Operating systems, for example, commonly expose C library wrappers for [system calls](https://en.wikipedia.org/wiki/System_call), allowing programs to access those services through a familiar interface.

- **C is flexible.** It doesn't enforce a particular programming style, so you can structure your code to suit the problem.

- **A lot of software is built on C.** Many programming languages, operating systems, databases, compilers, and developer tools are written in C or heavily influenced by it. Even Python, Ruby, PHP, and Perl run on implementations that are mostly written in C or C++.

  Many modern languages also borrow ideas and syntax from C. Learning it can help you see where those ideas came from and what's happening behind the scenes in Python, JavaScript, or Java.
