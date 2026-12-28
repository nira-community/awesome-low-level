#### Where They Overlap

Suppose you profile a game's rendering loop and find that the CPU spends much of its time waiting for data from memory. You rearrange the data so that the values the loop uses together fit in fewer cache lines. That's low-level programming, even though the game itself is an application.

Now consider a database server or a [container runtime](https://en.wikipedia.org/wiki/OS-level_virtualization). Both provide services to other programs, so developing either one is systems programming. Much of that work involves no direct contact with CPU instructions or hardware registers.

A kernel, device driver, or firmware that controls a device is a good example of where the two meet. Such software may manage resources on behalf of other programs while also interacting directly with the hardware.

It is quite possible, then, to write a few low-level routines in an otherwise high-level program. You don't need to choose one label for the entire project.
