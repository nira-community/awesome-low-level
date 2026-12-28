#### 2. Operating Systems Development

ஒரு கோப்பைத் திறக்கும் ஒரு பயன்பாட்டை நீங்க எழுதும்போது, அப்படி செய்ய நீங்க பொதுவா ஒரு library function அல்லது சிஸ்டம் இடைமுகத்தைப் பயன்படுத்துகிறீர்கள். வட்டில் கோப்பு உள்ளடக்கிய பகுதி எது, வட்டு கட்டுப்படுத்தியுடன் எப்படி தொடர்புகொள்வது, அல்லது மற்ற programs ஒரே நேரத்தில் வட்டை எப்படி பயன்படுத்தக்கூடும் என்பதைப் பற்றி நீங்க தெரிந்து கொள்ள வேண்டாம். இவை [operating system](https://en.wikipedia.org/wiki/Operating_system) கையாளும் சில விஷயங்கள் ஆகும். இது இயந்திரத்தில் கிடைக்கும் resources-ஐ நிர்வகித்து, பல்வேறு இடைமுகங்கள் மூலம் programs-க்கு அவற்றை அணுகக்கூடியதாக ஆக்குகிறது. இந்த வசதிகள் உண்மையில் எப்படி செயல்படுத்தப்பட்டுள்ளன என்பதைக் கண்டறிய, உங்கள் சொந்த சிறிய OS-ஐ உருவாக்குவது ஒரு வழியாகும்.

OS மேம்பாட்டில் நீங்க பொதுவா எதிர்கொள்ளும் மொழிகள் C, Rust மற்றும் assembly ஆகும். நீங்க ஆராய வேண்டிய சில தலைப்புகளில் memory management, [process scheduling](<https://en.wikipedia.org/wiki/Scheduling_(computing)>), இடையூறுகள், system calls, [file systems](https://en.wikipedia.org/wiki/File_system) மற்றும் [device drivers](https://en.wikipedia.org/wiki/Device_driver) ஆகியவை அடங்கும். இந்த விஷயங்கள் மிகவும் நெருக்கமாக தொடர்புடையவை. example-ஆ, ஒரு process ஒரு கோப்பைப் படிக்கக் கோரிக்கை விடுத்தால், அந்த data இன்னும் கிடைக்கவில்லை என்றால், process காத்திருக்க வேண்டியிருக்கும், மேலும் இந்த இடைப்பட்ட நேரத்தில் திட்டமிடுபவர் மற்றொரு process-ஐ இயக்க அனுமதிக்கலாம். QEMU மற்றும் GDB போன்ற கருவிகள் ஒரு OS-ஐ உருவாக்கும்போது பயனுள்ளதாக இருக்கும், குறிப்பா நீங்க வழக்கமாக debugging software-க்காகச் சார்ந்திருக்கும் பல வசதிகள் இன்னும் செயல்படுத்தப்படாமல் இருக்கலாம் என்பதால்.

> குறைந்த-நிலை [kernel](<https://en.wikipedia.org/wiki/Kernel_(operating_system)>) வழக்கங்கள், [bootloader](https://en.wikipedia.org/wiki/Bootloader) உள்ளீடு code, மற்றும் [context switching](https://en.wikipedia.org/wiki/Context_switch) ஆகியவை பொதுவா சிறிய அளவுகளில் architecture-குறிப்பிட்ட assembly-ஐப் பயன்படுத்துகின்றன. இருப்பினும், பெரிய கூறுகளை C அல்லது Rust-ல் எழுதலாம்.

**Resources / படிக்க வேண்டியவை**

- **[OSDev Wiki](https://osdev.wiki/wiki/)**
- **[Rust OSDev](https://rust-osdev.com/)**
- **[Awesome OS Dev](https://github.com/devse-org/awesome-osdev)**

**Communities / சேர்ந்து கத்துக்குற இடங்கள்**

- **[r/osdev](https://www.reddit.com/r/osdev/)**
- **[OSDev Forum](https://forum.osdev.org/)**
- **[OSDev (Discord)](https://discord.gg/osdev)**
