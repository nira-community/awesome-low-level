#### 2. Operating Systems Development

Application-ல file திறக்கும்போது library function அல்லது system interface பயன்படுத்துவீங்க. File disk-ல எந்த இடத்துல இருக்கு, disk controller-கூட எப்படி பேசணும், அதே நேரம் மத்த programs disk-ஐ எப்படி பயன்படுத்துது என்பதெல்லாம் உங்களுக்குத் தெரிய வேண்டியதில்லை. [operating system](https://en.wikipedia.org/wiki/Operating_system) இந்த வேலையைப் பார்த்துக்கும்; machine resources manage பண்ணி programs-க்கு interfaces வழியா கிடைக்க வைக்கும். சொந்தமா ஒரு சின்ன OS எழுதுறதால அந்த facilities பின்னாடி எப்படிச் செயல்படுதுன்னு கத்துக்கலாம்.

OS development-ல C, Rust, assembly பயன்படுத்துவாங்க. Memory management, [process scheduling](<https://en.wikipedia.org/wiki/Scheduling_(computing)>), interrupts, system calls, [file systems](https://en.wikipedia.org/wiki/File_system), [device drivers](https://en.wikipedia.org/wiki/Device_driver) போன்ற concepts ஒருத்தோடொன்று சம்பந்தப்பட்டவை. Process file-ல இருந்து read பண்ண request கொடுத்தா data உடனே கிடைக்காம இருக்கலாம். அது wait பண்ணும்போது scheduler இன்னொரு process-ஐ run பண்ணலாம். OS develop பண்ணும்போது வழக்கமா பயன்படுத்துற debugging facilities இன்னும் implement ஆகாம இருக்கும்; QEMU, GDB போன்ற tools உதவும்.

> Low-level [kernel](<https://en.wikipedia.org/wiki/Kernel_(operating_system)>) routines, [bootloader](https://en.wikipedia.org/wiki/Bootloader) entry code, [context switching](https://en.wikipedia.org/wiki/Context_switch)-க்கு பொதுவா கொஞ்சம் architecture-specific assembly தேவைப்படும். பெரிய components C அல்லது Rust-ல எழுதலாம்.

**Resources**

- **[OSDev Wiki](https://osdev.wiki/wiki/)**
- **[Rust OSDev](https://rust-osdev.com/)**
- **[Awesome OS Dev](https://github.com/devse-org/awesome-osdev)**

**Communities**

- **[r/osdev](https://www.reddit.com/r/osdev/)**
- **[OSDev Forum](https://forum.osdev.org/)**
- **[OSDev (Discord)](https://discord.gg/osdev)**
