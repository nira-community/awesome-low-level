#### 2. Operating Systems Development

When your application reads a file, it usually calls a library function. Somewhere along the way, the [operating system](https://en.wikipedia.org/wiki/Operating_system) has to work out where the data is, whether it's already in memory and, if necessary, how to request it from the storage device. Other programs may be using that device at the same time. Writing a small OS gives you a chance to see how the system shares resources while keeping those details out of application code.

Follow a read request through the system and you'll see why memory management, [process scheduling](<https://en.wikipedia.org/wiki/Scheduling_(computing)>), interrupts, system calls, [file systems](https://en.wikipedia.org/wiki/File_system) and [device drivers](https://en.wikipedia.org/wiki/Device_driver) tend to come up together. A system call brings the request into the kernel. If the file system needs data from disk, a driver can start the transfer and the scheduler can run another task while the caller waits. When the device signals completion with an interrupt, the kernel can make the waiting task runnable again.

> Most of your [kernel](<https://en.wikipedia.org/wiki/Kernel_(operating_system)>) can be written in C or Rust. You'll usually need some architecture-specific assembly for tasks such as handling the handoff from the [bootloader](https://en.wikipedia.org/wiki/Bootloader) and saving or restoring registers during [context switching](https://en.wikipedia.org/wiki/Context_switch). Early on, you can run the kernel in QEMU and inspect it with GDB, even before you have a working console.

**Resources**

- **[OSDev Wiki](https://osdev.wiki/wiki/)**
- **[Rust OSDev](https://rust-osdev.com/)**
- **[Awesome OS Dev](https://github.com/devse-org/awesome-osdev)**

**Communities**

- **[r/osdev](https://www.reddit.com/r/osdev/)**
- **[OSDev Forum](https://forum.osdev.org/)**
- **[OSDev (Discord)](https://discord.gg/osdev)**
