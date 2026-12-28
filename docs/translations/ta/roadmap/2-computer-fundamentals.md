## 2. Computer Fundamentals

Bits-ஐ வைத்து கணக்கிடும் circuits பற்றிப் பார்த்தோம். ஆனால் அந்த bits எதைக் குறிக்கின்றன என்பதை program-தான் முடிவு செய்யும். ஒரே bit pattern ஒரு இடத்தில் positive integer-ஆகவும், இன்னொரு இடத்தில் negative integer-ஆகவும் இருக்கலாம். Integers [binary](https://en.wikipedia.org/wiki/Binary_number)-இல் எப்படி எழுதப்படுகின்றன, signed integers-க்குப் பொதுவாகப் பயன்படுத்தும் [two's complement](https://en.wikipedia.org/wiki/Two%27s_complement) எப்படி வேலை செய்கிறது என்பதைப் படியுங்கள். [floating-point values](https://en.wikipedia.org/wiki/Floating-point_arithmetic)-ஐ represent செய்யும் முறைகளில் [IEEE 754](https://en.wikipedia.org/wiki/IEEE_754) ஒரு முக்கியமான standard. C-இல் data கையாளும்போது, memory-இல் bytes எங்கே, எந்த வரிசையில் இருக்கின்றன என்பதும் முக்கியம் — அதைப் புரிந்துகொள்ள [endianness](https://en.wikipedia.org/wiki/Endianness), [alignment](https://en.wikipedia.org/wiki/Data_structure_alignment) பற்றியும் தெரிந்துகொள்ளுங்கள்.

Processor பற்றிப் படிக்கும்போது, [instruction set architecture (ISA)](https://en.wikipedia.org/wiki/Instruction_set_architecture) மற்றும் [microarchitecture](https://en.wikipedia.org/wiki/Microarchitecture) என்ற இரண்டையும் தனித்தனியாகப் புரிந்துகொள்ள வேண்டும். Programmer-க்கு CPU தரும் instructions, [registers](https://en.wikipedia.org/wiki/Processor_register) போன்ற வசதிகளைத்தான் ISA வரையறுக்கிறது. அந்த வசதிகள் ஒரு குறிப்பிட்ட processor உள்ளே எப்படி உருவாக்கப்பட்டிருக்கின்றன என்பதுதான் microarchitecture. CPU எப்படி [instructions-ஐ fetch, decode, execute செய்கிறது](https://en.wikipedia.org/wiki/Instruction_cycle), அந்த நேரத்தில் தேவைப்படும் data registers-இல் எப்படி வைக்கப்படுகிறது என்பதையும் தெரிந்துகொள்ளுங்கள்.

Registers-இல் கொஞ்சம் data மட்டுமே வைக்க முடியும்; மற்ற data-வையும் instructions-ஐயும் CPU memory-இலிருந்துதான் எடுத்துக்கொள்ள வேண்டும். எல்லா data-வையும் ஒரே வகை storage-இல் வைக்காமல் registers, [caches](<https://en.wikipedia.org/wiki/Cache_(computing)>), [RAM](https://en.wikipedia.org/wiki/Random-access_memory), persistent storage எனப் பல வகைகளாகப் பிரித்து வைத்திருக்கிறார்கள். ஏனென்றால், ஒவ்வொன்றின் capacity-யும் வேகமும் பயன்பாடும் வேறு வேறு.

[virtual memory](https://en.wikipedia.org/wiki/Virtual_memory) என்பதும் ரொம்ப முக்கியமான கருத்து. ஒரு application பார்க்கும் memory addresses பெரும்பாலும் அதன் சொந்த virtual address space-இல்தான் இருக்கும்; அவை physical memory-க்கு map செய்யப்பட்டிருக்கலாம். Pointers மற்றும் operating system memory management படிக்கும்போது இது மீண்டும் கைகொடுக்கும்.

இந்த அடிப்படைகள் தெளிவாக இருந்தால், assembly பகுதியில் software CPU-வையும் memory-யையும் எப்படிப் பயன்படுத்துகிறது என்பதைச் சுலபமாகப் புரிந்துகொள்ளலாம்.

**Resources**

- **[Exploring How Computers Work](https://www.youtube.com/watch?v=QZwneRb-zqA)**
- **[Computer Systems: A Programmer's Perspective](https://www.amazon.com/dp/9332573905/)**
- **[The Hidden Language of Computer Hardware and Software](https://charlespetzold.com/code/)**
- **[Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/)**
- **[2015 Fall: 15-213 Introduction to Computer Systems](https://scs.hosted.panopto.com/Panopto/Pages/Sessions/List.aspx#folderID=%22b96d90ae-9871-4fae-91e2-b1627b43e25e%22)**
- **[Low-Level Programming](https://evalandaply.neocities.org/books/lowlevelprogramming.pdf)**
