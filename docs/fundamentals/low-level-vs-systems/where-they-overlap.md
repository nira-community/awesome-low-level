#### Where They Overlap

Suppose you're working on a game and find that its rendering loop spends a lot of time waiting for data from memory. Rearranging the data to make better use of the CPU cache would be low-level work, even though the game itself isn't really systems software.

A database server or a [container runtime](https://en.wikipedia.org/wiki/OS-level_virtualization), on the other hand, provides services that other programs use. A good portion of either can be written without dealing directly with machine instructions or hardware registers. It's still systems programming even if certain parts of the program are written at a higher level of abstraction.

A kernel, device driver, or firmware that controls a device is a good example of where the two meet. Such software may manage resources on behalf of other programs while also interacting directly with the hardware.

It is quite possible, then, to write a few low-level routines in an otherwise high-level program. You don't need to choose one label for the entire project.
