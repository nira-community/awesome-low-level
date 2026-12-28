### Why Learn C?

[C](https://en.wikipedia.org/wiki/C_(programming_language)) is usually a good language to start with if you're interested in low-level programming. Despite being over 50 years old, it's still widely used in many of the areas covered by this wiki.

Here are a few reasons why C is still important:

- **C runs almost everywhere.** You'll find it in tiny [microcontrollers](https://en.wikipedia.org/wiki/Microcontroller), embedded devices, desktop apps, servers, and operating systems.

- **C has low runtime overhead.** There is no required [garbage collector](https://en.wikipedia.org/wiki/Garbage_collection_(computer_science)), and you generally allocate and free dynamic memory yourself. This gives you a fairly good idea of when allocations happen and what resources your program uses, which is quite useful on machines with limited memory or when performance is important.

- **C has a widely supported [ABI](https://en.wikipedia.org/wiki/Application_binary_interface).** An application binary interface (ABI) specifies how compiled code interacts on a particular platform, including calling conventions, argument passing, return values, and data layout.

  Many languages can call C libraries through the platform's C ABI. This is also why operating systems commonly provide C library wrappers for [system calls](https://en.wikipedia.org/wiki/System_call): software written in different languages can access system services through a familiar interface.

- **C is flexible.** It doesn't enforce a particular programming style, so you can structure your code to suit the problem.

- **A lot of software is built on C.** Many programming languages, operating systems, databases, compilers, and developer tools are written in C or heavily influenced by it. Even Python, Ruby, PHP, and Perl run on implementations that are mostly written in C or C++.

  Many modern languages also borrow ideas and syntax from C. Learning it can help you see where those ideas came from and what's happening behind the scenes in Python, JavaScript, or Java.
