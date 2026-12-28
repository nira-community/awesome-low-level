### எந்த Architecture-ஐத் தேர்வு செய்வது?

Assembly கற்றுக்கொள்ளும்போது எந்த ISA-இல் தொடங்க வேண்டும் என்று முடிவு செய்ய வேண்டியிருக்கும். ஒரு ISA-க்கு எழுதிய assembly மற்றொன்றில் பொதுவாக வேலை செய்யாது, registers, instructions வேறு. ஒரே ISA-ஆக இருந்தாலும் OS பொறுத்து calling convention மாறலாம் (Linux-இல் System V, Windows-இல் Microsoft x64). முதலில் ஒரு architecture நன்றாகப் புரிந்துகொள்ளுங்கள்; பெரும்பாலான கருத்துகள் பின்னர் மற்றொன்றுக்கும் பயன்படும்.

எது தேர்வு செய்வது என்று தெரியாவிட்டால் இதைப் பாருங்கள்:

- **Intel, AMD processor இருக்கும் PC அல்லது laptop:** [x86-64](x86-64.md) தேர்வு செய்யலாம்.
- **Apple Silicon Mac, Raspberry Pi அல்லது embedded systems மீது ஆர்வம்:** [ARM](arm.md) பாருங்கள்.
- **ISA எப்படி design ஆகிறது என்று பார்க்க வேண்டும் அல்லது simulator பிடிக்கும்:** [RISC-V](risc-v.md) நல்ல தேர்வு.

> உங்களிடம் ஏற்கனவே இருக்கும் machine-இன் architecture தான் பொதுவாக எளிதான தேர்வு. Extra setup இல்லாமல் assemble, run, debug செய்யலாம்.
