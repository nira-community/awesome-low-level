#### 2. Operating Systems Development

When an application opens a file, it generally doesn't have to know where the data is stored on the disk, how to communicate with the disk controller or what other programs are doing at the time. These are some of the things handled by an [operating system](https://en.wikipedia.org/wiki/Operating_system), which manages the resources of the machine and exposes interfaces for programs to make use of them. Writing a small OS will give you some idea of what goes on behind these interfaces.

OS development commonly involves C, Rust and a bit of assembly. You'll come across subjects like memory management, [process scheduling](<https://en.wikipedia.org/wiki/Scheduling_(computing)>), interrupts, system calls, [file systems](https://en.wikipedia.org/wiki/File_system) and [device drivers](https://en.wikipedia.org/wiki/Device_driver). These subjects are often related. A process reading from a file, for instance, may need to wait until the data is ready, and in the meantime the scheduler can let another process run. QEMU and GDB are particularly useful for testing and inspecting the state of the OS while you're still implementing the facilities you'd normally use for debugging.

> Low-level [kernel](<https://en.wikipedia.org/wiki/Kernel_(operating_system)>) routines, [bootloader](https://en.wikipedia.org/wiki/Bootloader) entry code, and [context switching](https://en.wikipedia.org/wiki/Context_switch) typically employ small amounts of architecture-specific assembly. Larger components, however, can be written in C or Rust.

**Resources**

- **[OSDev Wiki](https://osdev.wiki/wiki/)**
- **[Rust OSDev](https://rust-osdev.com/)**
- **[Awesome OS Dev](https://github.com/devse-org/awesome-osdev)**

**Communities**

- **[r/osdev](https://www.reddit.com/r/osdev/)**
- **[OSDev Forum](https://forum.osdev.org/)**
- **[OSDev (Discord)](https://discord.gg/osdev)**
