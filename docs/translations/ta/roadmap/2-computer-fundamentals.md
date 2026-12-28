## 2. Computer Fundamentals

Bits மேல operations பண்ணுற circuit-ஐ முன்னாடி பார்த்தோம். ஆனா அந்த bits எதைக் குறிக்குதுன்னு circuit மட்டும் சொல்லாது. ஒரே bit pattern ஒரு context-ல positive integer, இன்னொரு context-ல negative integer-ஆ இருக்கலாம்; program எப்படி interpret பண்ணுதுன்னு பொறுத்தது. Integers [binary](https://en.wikipedia.org/wiki/Binary_number)-ல எப்படி represent ஆகுது, signed integers-க்கு பொதுவா பயன்படுத்துற [two's complement](https://en.wikipedia.org/wiki/Two%27s_complement) என்னனு படிங்க. [floating-point values](https://en.wikipedia.org/wiki/Floating-point_arithmetic)-க்கு representation வரையறுக்கிற [IEEE 754](https://en.wikipedia.org/wiki/IEEE_754) மாதிரி formats-உம் இருக்கு. C-ல data கையாளும்போது bytes memory-ல எந்த இடத்துல, என்ன order-ல இருக்குன்னு முக்கியம்; அதுக்கு [endianness](https://en.wikipedia.org/wiki/Endianness), [alignment](https://en.wikipedia.org/wiki/Data_structure_alignment)-ஐ பாருங்க.

Processor பற்றி படிக்கும்போது [instruction set architecture (ISA)](https://en.wikipedia.org/wiki/Instruction_set_architecture), [microarchitecture](https://en.wikipedia.org/wiki/Microarchitecture) என்று ரெண்டு concepts வரும். Software-க்கு தெரிஞ்ச instructions, [registers](https://en.wikipedia.org/wiki/Processor_register) மாதிரியான facilities-ஐ ISA define பண்ணுது. particular processor உள்ளுக்குள்ள அதை எப்படி implement பண்ணுதுன்னு சொல்றது microarchitecture. CPU [fetches, decodes, and executes instructions](https://en.wikipedia.org/wiki/Instruction_cycle) எப்படி நடக்குது, அந்த operations-க்கு தேவைப்படும் data registers-ல எப்படி வைக்கிறாங்குன்னு கொஞ்சம் புரிஞ்சுக்கோங்க.

Register-ல ரொம்ப கொஞ்சம் data தான் வைக்க முடியும். CPU மத்த data, instructions-ஐ memory-ல இருந்து fetch பண்ணணும். ஏன் ஒரே பெரிய register set இல்லாம registers, [caches](<https://en.wikipedia.org/wiki/Cache_(computing)>), [RAM](https://en.wikipedia.org/wiki/Random-access_memory), persistent storage என்று பல layers இருக்கு? ஒவ்வொண்ணுக்கும் capacity, access time, purpose வெவ்வேறுதான்.

[virtual memory](https://en.wikipedia.org/wiki/Virtual_memory)-உம் முக்கியமான concept. பெரும்பாலான applications அவற்றோட தனி virtual address space-ல addresses-ஐ பயன்படுத்தும்; அந்த addresses physical memory-க்கு map ஆகலாம். Pointers, OS memory management படிக்கும்போது இதுக்கு மறுபடியும் வர வேண்டியிருக்கும்.

இவை புரிஞ்சிருந்தா assembly-ல software CPU, memory-கூட எப்படி வேலை செய்யுதுன்னு பார்க்க தயாரா இருப்பீங்க.

**Resources**

- **[Exploring How Computers Work](https://www.youtube.com/watch?v=QZwneRb-zqA)**
- **[Computer Systems: A Programmer's Perspective](https://www.amazon.com/dp/9332573905/)**
- **[The Hidden Language of Computer Hardware and Software](https://charlespetzold.com/code/)**
- **[Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/)**
- **[2015 Fall: 15-213 Introduction to Computer Systems](https://scs.hosted.panopto.com/Panopto/Pages/Sessions/List.aspx#folderID=%22b96d90ae-9871-4fae-91e2-b1627b43e25e%22)**
- **[Low-Level Programming](https://evalandaply.neocities.org/books/lowlevelprogramming.pdf)**
