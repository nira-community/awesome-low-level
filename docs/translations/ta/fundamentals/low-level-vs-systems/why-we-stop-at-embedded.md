#### Embedded Systems வரைக்கும் ஏன் நிறுத்துறோம்?

Video codec, database, game, web server கூட optimize பண்ணும்போது low-level programming தேவைப்படலாம். எல்லா software fields-ஐயும் wiki-ல cover பண்ண ஆரம்பிச்சா இது ரொம்ப பெருசா போயிடும். அதனால systems programming-கூட overlap ஆகுற பகுதி, குறிப்பா மற்ற programs சார்ந்திருக்கிற software, infrastructure மேல தான் இங்க focus பண்றோம். Guide-ல low-level programming என்று சொல்லும்போது பொதுவா இதைக் குறிக்கிறோம்.

Hardware-க்கு நேரடியா வேலை செய்யுற திசையில இந்த wiki [Embedded systems](https://en.wikipedia.org/wiki/Embedded_system) வரைக்கும் போகுது. [Firmware](https://en.wikipedia.org/wiki/Firmware) device-ஐ control பண்ணும்; மத்த software-க்கு அதுவே foundation-ஆ இருக்கலாம்.

Firmware எழுதும்போது device registers configure பண்ணுறது, interrupts handle பண்ணுறது, timers பயன்படுத்துறது போன்ற வேலைகள் வரும். குறிப்பிட்ட நேரத்துக்குள்ள tasks execute ஆகணும்னா [real-time operating system (RTOS)](https://en.wikipedia.org/wiki/Real-time_operating_system) பயன்படுத்தலாம். Embedded development எப்படித் systems programming, low-level programming ரெண்டுக்கும் பொருந்துதுன்னு இதுல பார்க்கலாம்.

ஆனா **hardware design** வரைக்கும் நாம போகப்போறதில்லை. Digital logic design, Verilog, VHDL மாதிரி [hardware description languages](https://en.wikipedia.org/wiki/Hardware_description_language), [FPGA](https://en.wikipedia.org/wiki/Field-programmable_gate_array), chip design, CPU microarchitecture design போன்றவை தனி topics. ஏன் நிறுத்துறோம்னு பாருங்க:

- **அது தனியான discipline.** Electrical and computer engineering-க்கு சம்பந்தப்பட்டது. ஏற்கனவே இருக்கிற processor-க்கு instructions எழுதுறதுக்கு பதிலா circuits எப்படி இருக்கணும்னு describe பண்ணுவீங்க. Signals, ஒரே நேரத்துல நடக்குற operations புரிஞ்சுக்க simulators, synthesis tools, waveform viewers மாதிரி tools பயன்படும்.
- **அதுவே பெரிய field.** ஒவ்வொரு topic-க்கும் தனி roadmap எழுதலாம். ரெண்டு paragraph-ல முழுசா சொல்ல முடியாது.
- **ஆரம்பிக்க அது கட்டாயம் இல்ல.** Hardware எப்படி வேலை செய்யுதுன்னு தெரிஞ்சுக்குறது low-level software எழுத உதவும். ஆனா அந்த hardware-ஐ நீங்களே design பண்ணத் தெரியணும்னு இல்லை. Electronics section அதனால தான் சின்னதா இருக்கு.

> Hardware design மேல ஆர்வம் இருந்தா electronics, computer fundamentals sections-ல ஆரம்பிக்கலாம். Embedded development மற்ற fields-க்கு எப்படி relate ஆகுதுன்னு [Working Directly with Hardware](../../roadmap/8-specializations/which-field-to-pick/following-how-close-you-want-to-be-to-hardware.md)-ல பாருங்க.
