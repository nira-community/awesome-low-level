### எந்த Architecture-ஐ தேர்வு பண்ணுறது?

Assembly கத்துக்கும்போது எந்த ISA-ல ஆரம்பிக்கணும்னு முடிவு பண்ண வேண்டியிருக்கும். ஒரு ISA-க்கு எழுதின assembly இன்னொண்ணுல பொதுவா வேலை செய்யாது, registers, instructions வேற. ஒரே ISA-வா இருந்தாலும் OS பொறுத்து calling convention மாறலாம் (Linux-ல System V, Windows-ல Microsoft x64). முதல்ல ஒரு architecture நல்லா புரிஞ்சுக்கோங்க; பெரும்பாலான concepts பின்னாடி இன்னொண்ணுக்கும் பயன்படும்.

எது தேர்வு பண்ணுறதுன்னு தெரியலனா இதைப் பாருங்க:

- **Intel, AMD processor இருக்கிற PC அல்லது laptop:** [x86-64](x86-64.md) தேர்வு பண்ணலாம்.
- **Apple Silicon Mac, Raspberry Pi அல்லது embedded systems மேல ஆர்வம்:** [ARM](arm.md) பாருங்க.
- **ISA எப்படி design ஆகுதுன்னு பார்க்கணும் அல்லது simulator பிடிக்கும்:** [RISC-V](risc-v.md) நல்ல choice.

> உங்ககிட்ட ஏற்கனவே இருக்கிற machine-வோட architecture தான் பொதுவா சுலபமான choice. Extra setup இல்லாம assemble, run, debug பண்ணலாம்.
