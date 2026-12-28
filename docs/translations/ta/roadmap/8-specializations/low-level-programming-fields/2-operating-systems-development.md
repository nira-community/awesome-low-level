#### 2. Operating Systems Development

Application-இல் ஒரு file திறக்கும்போது, library function அல்லது system interface பயன்படுத்துகிறோம். Disk-இல் அந்த file எங்கு இருக்கிறது, disk controller-க்கு என்ன instructions கொடுக்க வேண்டும், அதே நேரத்தில் மற்ற programs disk-ஐப் பயன்படுத்துகிறதா என்பவற்றை application-இல் எழுதுவதில்லை. இந்த வேலைகளை [operating system](https://en.wikipedia.org/wiki/Operating_system) கையாளுகிறது. Computer-இன் resources-ஐ நிர்வகித்து, programs அவற்றைப் பயன்படுத்த interfaces வழங்குகிறது. சொந்தமாகச் சிறிய OS எழுதுவதன் மூலம் இந்த வசதிகள் உண்மையில் எவ்வாறு உருவாக்கப்படுகின்றன என்பதை அறியலாம்.

OS development-இல் C, Rust, assembly பயன்படுகின்றன. Memory management, [process scheduling](<https://en.wikipedia.org/wiki/Scheduling_(computing)>), interrupts, system calls, [file systems](https://en.wikipedia.org/wiki/File_system), [device drivers](https://en.wikipedia.org/wiki/Device_driver) ஆகியவை ஒன்றுடன் ஒன்று தொடர்புடையவை. ஒரு process file data கேட்டால் அது உடனே கிடைக்காமல் இருக்கலாம். அந்த process காத்திருக்கும் நேரத்தில் scheduler மற்றொரு process-ஐ இயக்கலாம். OS உருவாக்கும்போது வழக்கமான debugging வசதிகளே இன்னும் உருவாக்கப்படாமல் இருக்கலாம்; QEMU, GDB போன்ற tools அப்போது உதவுகின்றன.

> Low-level [kernel](<https://en.wikipedia.org/wiki/Kernel_(operating_system)>) routines, [bootloader](https://en.wikipedia.org/wiki/Bootloader) entry code, [context switching](https://en.wikipedia.org/wiki/Context_switch) போன்றவற்றில் சிறிதளவு architecture-specific assembly தேவைப்படும். பெரிய components-ஐ C அல்லது Rust-இல் எழுதலாம்.

**Resources**

- **[OSDev Wiki](https://osdev.wiki/wiki/)**
- **[Rust OSDev](https://rust-osdev.com/)**
- **[Awesome OS Dev](https://github.com/devse-org/awesome-osdev)**

**Communities**

- **[r/osdev](https://www.reddit.com/r/osdev/)**
- **[OSDev Forum](https://forum.osdev.org/)**
- **[OSDev (Discord)](https://discord.gg/osdev)**
