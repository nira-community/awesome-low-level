#### 2. Operating Systems Development

Application-இல் file திறக்கும்போது library function அல்லது system interface பயன்படுத்துவீர்கள். File disk-இல் எந்த இடத்தில் இருக்கிறது, disk controller-உடன் எப்படி தொடர்புகொள்ள வேண்டும், அதே நேரம் மற்ற programs disk-ஐ எப்படி பயன்படுத்துகிறது என்பதெல்லாம் உங்களுக்குத் தெரிய வேண்டியதில்லை. [operating system](https://en.wikipedia.org/wiki/Operating_system) இந்த வேலையைப் பார்த்துக்கொள்ளும்; machine resources manage செய்து programs-க்கு interfaces வழியாக கிடைக்க வைக்கும். சொந்தமாக ஒரு சிறிய OS எழுதுவதால் அந்த facilities பின்னர் எப்படிச் செயல்படுகிறது என்று கற்றுக்கொள்ளலாம்.

OS development-இல் C, Rust, assembly பயன்படுத்துவார்கள். Memory management, [process scheduling](<https://en.wikipedia.org/wiki/Scheduling_(computing)>), interrupts, system calls, [file systems](https://en.wikipedia.org/wiki/File_system), [device drivers](https://en.wikipedia.org/wiki/Device_driver) போன்ற கருத்துகள் ஒருத்தோடொன்று சம்பந்தப்பட்டவை. Process file-இல் இருந்து read செய்ய request கொடுத்தால் data உடனே கிடைக்காமல் இருக்கலாம். அது wait செய்யும்போது scheduler இன்னொரு process-ஐ run செய்யலாம். OS develop செய்யும்போது வழக்கமாக பயன்படுத்தும் debugging facilities இன்னும் implement ஆகாமல் இருக்கும்; QEMU, GDB போன்ற tools உதவும்.

> Low-level [kernel](<https://en.wikipedia.org/wiki/Kernel_(operating_system)>) routines, [bootloader](https://en.wikipedia.org/wiki/Bootloader) entry code, [context switching](https://en.wikipedia.org/wiki/Context_switch)-க்கு பொதுவாக சிறிது architecture-specific assembly தேவைப்படும். பெரிய components C அல்லது Rust-இல் எழுதலாம்.

**Resources**

- **[OSDev Wiki](https://osdev.wiki/wiki/)**
- **[Rust OSDev](https://rust-osdev.com/)**
- **[Awesome OS Dev](https://github.com/devse-org/awesome-osdev)**

**Communities**

- **[r/osdev](https://www.reddit.com/r/osdev/)**
- **[OSDev Forum](https://forum.osdev.org/)**
- **[OSDev (Discord)](https://discord.gg/osdev)**
