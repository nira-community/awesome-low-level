#### Embedded Systems வரை மட்டும் ஏன் கற்றுக்கொள்கிறோம்?

Video codec, database, game, web server கூட optimize செய்யும்போது low-level programming தேவைப்படலாம். அனைத்து software துறைகளையும் wiki-இல் cover செய்ய தொடங்கினால் இது மிகவும் பெரியதாகிவிடும். அதனால் systems programming-உடன் overlap ஆகும் பகுதி, குறிப்பாக மற்ற programs சார்ந்திருக்கும் software, infrastructure மீது தான் இங்கு கவனம் செலுத்துகிறோம். Guide-இல் low-level programming என்று சொல்லும்போது பொதுவாக இதைக் குறிக்கிறோம்.

Hardware-க்கு நேரடியாக வேலை செய்யும் திசையில் இந்த wiki [Embedded systems](https://en.wikipedia.org/wiki/Embedded_system) வரை செல்கிறது. [Firmware](https://en.wikipedia.org/wiki/Firmware) device-ஐ control செய்யும்; மற்ற software-க்கு அதுவே foundation-ஆக இருக்கலாம்.

Firmware எழுதும்போது device registers configure செய்வது, interrupts handle செய்வது, timers பயன்படுத்துவது போன்ற வேலைகள் வரும். குறிப்பிட்ட நேரத்திற்குள் tasks execute ஆக வேண்டுமென்றால் [real-time operating system (RTOS)](https://en.wikipedia.org/wiki/Real-time_operating_system) பயன்படுத்தலாம். Embedded development எப்படி systems programming, low-level programming இரண்டிற்கும் பொருந்துகிறது என்று இதில் பார்க்கலாம்.

ஆனால் **hardware design** வரை நாம் செல்வதில்லை. Digital logic design, Verilog, VHDL போன்ற [hardware description languages](https://en.wikipedia.org/wiki/Hardware_description_language), [FPGA](https://en.wikipedia.org/wiki/Field-programmable_gate_array), chip design, CPU microarchitecture design போன்றவை தனி தலைப்புகள். ஏன் நிறுத்துகிறோம் என்று பாருங்கள்:

- **அது தனியான discipline.** Electrical and computer engineering-க்கு சம்பந்தப்பட்டது. ஏற்கனவே இருக்கும் processor-க்கு instructions எழுதுவதற்கு பதிலாக circuits எப்படி இருக்க வேண்டும் என்று describe செய்வீர்கள். Signals, ஒரே நேரத்தில் நடக்கும் operations புரிந்துகொள்ள simulators, synthesis tools, waveform viewers போன்ற tools பயன்படும்.
- **அதுவே பெரிய துறை.** ஒவ்வொரு தலைப்பிற்கும் தனி roadmap எழுதலாம். இரண்டு paragraph-இல் முழுமையாக சொல்ல முடியாது.
- **ஆரம்பிக்க அது கட்டாயம் இல்லை.** Hardware எப்படி வேலை செய்கிறது என்று தெரிந்துகொள்வது low-level software எழுத உதவும். ஆனால் அந்த hardware-ஐ நீங்களே design செய்யத் தெரிய வேண்டியதில்லை. Electronics பகுதி அதனால் தான் சிறியதாக இருக்கிறது.

> Hardware design மீது ஆர்வம் இருந்தால் electronics, computer fundamentals பகுதிகளில் ஆரம்பிக்கலாம். Embedded development மற்ற துறைகளுக்கு எப்படி relate ஆகிறது என்று [Working Directly with Hardware](../../roadmap/8-specializations/which-field-to-pick/following-how-close-you-want-to-be-to-hardware.md)-இல் பாருங்கள்.
