## 2. Computer Fundamentals

Bits மேல operations செய்யும் circuit-ஐ முன்பு பார்த்தோம். ஆனால் அந்த bits எதைக் குறிக்கிறது என்று circuit மட்டும் சொல்லாது. ஒரே bit pattern ஒரு சூழலில் positive integer, இன்னொரு சூழலில் negative integer-ஆக இருக்கலாம்; program எப்படி interpret செய்கிறது என்பதைப் பொறுத்தது. Integers [binary](https://en.wikipedia.org/wiki/Binary_number)-இல் எப்படி represent ஆகிறது, signed integers-க்கு பொதுவாகப் பயன்படுத்தும் [two's complement](https://en.wikipedia.org/wiki/Two%27s_complement) என்ன என்று படியுங்கள். [floating-point values](https://en.wikipedia.org/wiki/Floating-point_arithmetic)-க்கு representation வரையறுக்கும் [IEEE 754](https://en.wikipedia.org/wiki/IEEE_754) போன்ற formats-உம் இருக்கிறது. C-இல் data கையாளும்போது bytes memory-இல் எந்த இடத்தில், என்ன order-இல் இருக்கிறது என்று முக்கியம்; அதற்கு [endianness](https://en.wikipedia.org/wiki/Endianness), [alignment](https://en.wikipedia.org/wiki/Data_structure_alignment)-ஐ பாருங்கள்.

Processor பற்றி படிக்கும்போது [instruction set architecture (ISA)](https://en.wikipedia.org/wiki/Instruction_set_architecture), [microarchitecture](https://en.wikipedia.org/wiki/Microarchitecture) என்று இரண்டு கருத்துகள் வரும். Software-க்கு தெரிந்த instructions, [registers](https://en.wikipedia.org/wiki/Processor_register) போன்ற facilities-ஐ ISA define செய்கிறது. குறிப்பிட்ட processor உள்ளே அதை எப்படி implement செய்கிறது என்று சொல்வது microarchitecture. CPU [fetches, decodes, and executes instructions](https://en.wikipedia.org/wiki/Instruction_cycle) எப்படி நடக்கிறது, அந்த operations-க்கு தேவைப்படும் data registers-இல் எப்படி வைக்கிறார்கள் என்று சிறிது புரிந்துகொள்ளுங்கள்.

Register-இல் மிகவும் சிறிது data தான் வைக்க முடியும். CPU மற்ற data, instructions-ஐ memory-இல் இருந்து fetch செய்ய வேண்டும். ஏன் ஒரே பெரிய register set இல்லாமல் registers, [caches](<https://en.wikipedia.org/wiki/Cache_(computing)>), [RAM](https://en.wikipedia.org/wiki/Random-access_memory), persistent storage என்று பல layers இருக்கிறது? ஒவ்வொன்றிற்கும் capacity, access time, purpose வெவ்வேறானவை.

[virtual memory](https://en.wikipedia.org/wiki/Virtual_memory)-உம் முக்கியமான கருத்து. பெரும்பாலான applications அவற்றின் தனி virtual address space-இல் addresses-ஐ பயன்படுத்தும்; அந்த addresses physical memory-க்கு map ஆகலாம். Pointers, OS memory management படிக்கும்போது இதற்கு மீண்டும் வர வேண்டியிருக்கும்.

இவை புரிந்திருந்தால் assembly-இல் software CPU, memory-உடன் எப்படி வேலை செய்கிறது என்று பார்க்க தயாராக இருப்பீர்கள்.

**Resources**

- **[Exploring How Computers Work](https://www.youtube.com/watch?v=QZwneRb-zqA)**
- **[Computer Systems: A Programmer's Perspective](https://www.amazon.com/dp/9332573905/)**
- **[The Hidden Language of Computer Hardware and Software](https://charlespetzold.com/code/)**
- **[Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/)**
- **[2015 Fall: 15-213 Introduction to Computer Systems](https://scs.hosted.panopto.com/Panopto/Pages/Sessions/List.aspx#folderID=%22b96d90ae-9871-4fae-91e2-b1627b43e25e%22)**
- **[Low-Level Programming](https://evalandaply.neocities.org/books/lowlevelprogramming.pdf)**
