### எந்த Architecture-ஐத் தேர்வு செய்வது?

Assembly எந்த processor-க்காக எழுதப்படுகிறது என்பதைப் பொறுத்து மாறும். ஒரு ISA-க்கு உள்ள registers மற்றும் instructions மற்றொரு ISA-இல் இருக்க வேண்டியதில்லை. அதனால் எந்த architecture-இல் கற்கத் தொடங்குவது என்பதைத் தேர்வு செய்ய வேண்டும். ஒரே ISA-வாக இருந்தாலும் OS-ஐப் பொறுத்து function calls-க்கான rules மாறலாம் (Linux-இல் System V, Windows-இல் Microsoft x64). முதலில் ஒன்றை நன்றாகக் கற்றுக்கொள்ளுங்கள்; பல அடிப்படைக் கருத்துகள் மற்ற architecture-களுக்கும் பொருந்தும்.

எதைத் தேர்வு செய்வது என்று தெரியாவிட்டால்:

- **Intel அல்லது AMD processor உள்ள PC, laptop:** [x86-64](x86-64.md).
- **Apple Silicon Mac, Raspberry Pi அல்லது embedded systems மீது ஆர்வம்:** [ARM](arm.md).
- **ISA எவ்வாறு வடிவமைக்கப்படுகிறது என்பதை அறிய அல்லது simulator பயன்படுத்த:** [RISC-V](risc-v.md).

> உங்களிடம் ஏற்கனவே உள்ள machine-இன் architecture-ஐத் தேர்வு செய்வது பொதுவாக எளிதானது. கூடுதல் setup இல்லாமல் programs assemble செய்து இயக்கவும் debug செய்யவும் முடியும்.
