#### 2. Operating Systems Development

When your application opens a file, it asks the [operating system](https://en.wikipedia.org/wiki/Operating_system) for it through an interface. The operating system has to find the data, communicate with the storage device, and handle other programs using that device at the same time. Developing a small OS gives you a chance to see how programs get *access to the machine's resources*.

OS development often involves C, Rust, and assembly. You'll run into memory management, [process scheduling](<https://en.wikipedia.org/wiki/Scheduling_(computing)>), interrupts, system calls, [file systems](https://en.wikipedia.org/wiki/File_system), and [device drivers](https://en.wikipedia.org/wiki/Device_driver). These subjects meet whenever a process waits for a file read and the scheduler lets another process run in the meantime. QEMU and GDB can help you inspect what's happening while the OS itself has few debugging facilities.

> Processor-specific code often uses small amounts of assembly, such as a [bootloader's](https://en.wikipedia.org/wiki/Bootloader) entry routine or the [kernel](<https://en.wikipedia.org/wiki/Kernel_(operating_system)>) code that performs a [context switch](https://en.wikipedia.org/wiki/Context_switch). Larger parts can be written in C or Rust.

**Resources**

- **[OSDev Wiki](https://osdev.wiki/wiki/)**
- **[Rust OSDev](https://rust-osdev.com/)**
- **[Awesome OS Dev](https://github.com/devse-org/awesome-osdev)**

**Communities**

- **[r/osdev](https://www.reddit.com/r/osdev/)**
- **[OSDev Forum](https://forum.osdev.org/)**
- **[OSDev (Discord)](https://discord.gg/osdev)**
