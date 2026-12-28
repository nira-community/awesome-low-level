#### Where They Overlap

Suppose you are working on a game and find that it spends a considerable amount of time waiting for data from memory in its rendering loop. You might change the way the data is arranged so that more of it can be accessed through the CPU cache. What you are doing in this particular part of the game is low-level programming, even though we would not usually classify the game itself as systems software.

Consider a database server or a [container runtime](https://en.wikipedia.org/wiki/OS-level_virtualization). Both provide services which other software can use. Large parts of these programs need not deal directly with the CPU instructions or hardware registers, but those parts are still being developed as part of a system.

A kernel, device driver, or firmware that controls a device is a good example of where the two meet. Such software may manage resources on behalf of other programs while also interacting directly with the hardware.

It is quite possible, then, to write a few low-level routines in an otherwise high-level program. You don't need to choose one label for the entire project.
