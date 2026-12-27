#### 2. Operating Systems Development

Think about what happens when a program opens a file. The application doesn't normally need to know which disk sector contains the data, how to communicate with the disk controller, or what another program is doing at the same moment. Those are among the jobs of an [operating system](https://en.wikipedia.org/wiki/Operating_system), which manages the machine's resources and provides interfaces that applications can use to request services. Writing a small operating system lets you investigate those services from the other side of the interface.

C, Rust, and some assembly are common choices for this kind of work. The subjects include memory management, [process scheduling](<https://en.wikipedia.org/wiki/Scheduling_(computing)>), interrupts, system calls, [file systems](https://en.wikipedia.org/wiki/File_system), and [device drivers](https://en.wikipedia.org/wiki/Device_driver). These are not independent topics: a process might have to wait for the filesystem to finish a read, at which point the scheduler may let another process run. QEMU and GDB are particularly useful when testing and debugging a small system because you can inspect its state without relying entirely on the facilities you're still implementing.

> Low-level [kernel](<https://en.wikipedia.org/wiki/Kernel_(operating_system)>) routines, [bootloader](https://en.wikipedia.org/wiki/Bootloader) entry code, and [context switching](https://en.wikipedia.org/wiki/Context_switch) typically employ small amounts of architecture-specific assembly. Larger components, however, can be written in C or Rust.

**Resources**

- **[OSDev Wiki](https://osdev.wiki/wiki/)**
- **[Rust OSDev](https://rust-osdev.com/)**
- **[Awesome OS Dev](https://github.com/devse-org/awesome-osdev)**

**Communities**

- **[r/osdev](https://www.reddit.com/r/osdev/)**
- **[OSDev Forum](https://forum.osdev.org/)**
- **[OSDev (Discord)](https://discord.gg/osdev)**
