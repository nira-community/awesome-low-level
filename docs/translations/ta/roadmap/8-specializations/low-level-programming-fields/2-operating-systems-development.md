#### 2. Operating Systems Development

ஒரு application-இல் file திறக்கும்போது, நாம் சாதாரணமாக ஒரு library function அல்லது system interface-ஐத்தான் பயன்படுத்துகிறோம். Disk-இல் அந்த file எங்கே இருக்கிறது, disk controller-க்கு என்ன instructions கொடுக்க வேண்டும், அதே நேரத்தில் வேறு programs disk-ஐப் பயன்படுத்துகிறதா — இதையெல்லாம் application-இல் எழுதுவதில்லை. இந்த வேலைகளை எல்லாம் [operating system](https://en.wikipedia.org/wiki/Operating_system) பார்த்துக்கொள்கிறது. Computer-இன் resources-ஐ நிர்வகித்து, programs அவற்றைப் பயன்படுத்தத் தேவையான interfaces-ஐத் தருகிறது. சொந்தமாக ஒரு சின்ன OS எழுதிப் பார்த்தால், இந்த வசதிகள் உண்மையிலேயே உள்ளே எப்படி உருவாகின்றன என்று தெளிவாகப் புரியும்.

OS development-இல் C, Rust, assembly பயன்படுகின்றன. Memory management, [process scheduling](<https://en.wikipedia.org/wiki/Scheduling_(computing)>), interrupts, system calls, [file systems](https://en.wikipedia.org/wiki/File_system), [device drivers](https://en.wikipedia.org/wiki/Device_driver) — இவையெல்லாம் ஒன்றோடு ஒன்று தொடர்புடையவை. ஒரு process file data-வைக் கேட்டால் அது உடனே கிடைக்காமல் போகலாம். அந்த process காத்திருக்கும் நேரத்தில், scheduler இன்னொரு process-ஐ இயக்கும். சொந்தமாக OS உருவாக்கும்போது, வழக்கமான debugging வசதிகளே இன்னும் தயாராகாமல் இருக்கலாம் — அப்போது QEMU, GDB மாதிரியான tools கைகொடுக்கும்.

> Low-level [kernel](<https://en.wikipedia.org/wiki/Kernel_(operating_system)>) routines, [bootloader](https://en.wikipedia.org/wiki/Bootloader) entry code, [context switching](https://en.wikipedia.org/wiki/Context_switch) போன்ற இடங்களில் கொஞ்சம் architecture-specific assembly தேவைப்படும். பெரிய components-ஐ C அல்லது Rust-இல் எழுதலாம்.

**Resources**

- **[OSDev Wiki](https://osdev.wiki/wiki/)**
- **[Rust OSDev](https://rust-osdev.com/)**
- **[Awesome OS Dev](https://github.com/devse-org/awesome-osdev)**

**Communities**

- **[r/osdev](https://www.reddit.com/r/osdev/)**
- **[OSDev Forum](https://forum.osdev.org/)**
- **[OSDev (Discord)](https://discord.gg/osdev)**
