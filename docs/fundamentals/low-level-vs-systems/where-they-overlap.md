#### Where They Overlap

Consider a game with a rendering loop that spends too much time waiting on memory. If you rearrange its data to make better use of the CPU cache, you're doing low-level work even though the game isn't itself a piece of systems software.

Now consider a database server or a [container runtime](https://en.wikipedia.org/wiki/OS-level_virtualization). Both provide services that other software uses, but much of their code can be written without directly dealing with machine instructions or hardware registers. That is systems programming even when an individual part of the program is written at a higher level of abstraction.

A kernel, device driver, or firmware that controls a device is a good example of where the two meet. Such software may manage resources on behalf of other programs while also interacting directly with the hardware.

It is quite possible, then, to write a few low-level routines in an otherwise high-level program. You don't need to choose one label for the entire project.
