#### 2. Operating Systems Development

When you write an application that opens a file, you normally use a library function or system interface to do so. You do not have to know which part of the disk contains the file, how to communicate with the disk controller, or how other programs might be using the disk at the same time. These are some of the things handled by the [operating system](https://en.wikipedia.org/wiki/Operating_system). It manages the resources available on the machine and makes them accessible to programs through various interfaces. Developing your own small OS is a way to find out how these facilities are actually implemented.

The languages you will commonly come across in OS development are C, Rust and assembly. Some of the subjects you will need to look into include memory management, [process scheduling](<https://en.wikipedia.org/wiki/Scheduling_(computing)>), interrupts, system calls, [file systems](https://en.wikipedia.org/wiki/File_system) and [device drivers](https://en.wikipedia.org/wiki/Device_driver). These things are quite closely related. If a process makes a request to read a file and the data is not yet available, for instance, the process may need to wait and the scheduler can allow another process to run in the meantime. Tools such as QEMU and GDB are useful when developing an OS, especially since many of the facilities you would normally rely on for debugging software may not have been implemented yet.

> Low-level [kernel](<https://en.wikipedia.org/wiki/Kernel_(operating_system)>) routines, [bootloader](https://en.wikipedia.org/wiki/Bootloader) entry code, and [context switching](https://en.wikipedia.org/wiki/Context_switch) typically employ small amounts of architecture-specific assembly. Larger components, however, can be written in C or Rust.

**Resources**

- **[OSDev Wiki](https://osdev.wiki/wiki/)**
- **[Rust OSDev](https://rust-osdev.com/)**
- **[Awesome OS Dev](https://github.com/devse-org/awesome-osdev)**

**Communities**

- **[r/osdev](https://www.reddit.com/r/osdev/)**
- **[OSDev Forum](https://forum.osdev.org/)**
- **[OSDev (Discord)](https://discord.gg/osdev)**
