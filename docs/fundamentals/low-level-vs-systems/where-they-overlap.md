#### Where They Overlap

Suppose a game spends much of its rendering time waiting for data from memory. Changing the layout so the CPU finds more of that data in the cache is an example of low-level programming inside a game.

A database server or a [container runtime](https://en.wikipedia.org/wiki/OS-level_virtualization) provides services that other programs depend on. Much of the code in either project can use existing libraries and operating system interfaces.

The two kinds of work often meet in **kernels, device drivers, and firmware**. A kernel, for instance, can manage resources on behalf of applications while dealing directly with the hardware.

Within a single project, you can choose how close to the machine each part needs to work. A handful of low-level routines may be all the project needs.