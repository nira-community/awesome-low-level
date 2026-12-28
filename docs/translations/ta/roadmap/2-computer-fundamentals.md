## 2. Computer Fundamentals

Bits-ஐ வைத்து கணக்கிடும் circuits பற்றிப் பார்த்தோம். ஆனால் அந்த bits எதைக் குறிக்கின்றன என்பதை program தான் தீர்மானிக்கிறது. ஒரே bit pattern ஒரு சூழலில் positive integer-ஆகவும் மற்றொரு சூழலில் negative integer-ஆகவும் இருக்கலாம். Integers [binary](https://en.wikipedia.org/wiki/Binary_number)-இல் எப்படி எழுதப்படுகின்றன, signed integers-க்கு பொதுவாகப் பயன்படுத்தும் [two's complement](https://en.wikipedia.org/wiki/Two%27s_complement) எப்படி வேலை செய்கிறது என்பதைப் படியுங்கள். [floating-point values](https://en.wikipedia.org/wiki/Floating-point_arithmetic)-ஐக் குறிப்பிடும் முறைகளில் [IEEE 754](https://en.wikipedia.org/wiki/IEEE_754) ஒரு standard. C-இல் data கையாளும்போது bytes memory-இல் எங்கு எந்த வரிசையில் இருக்கின்றன என்பது முக்கியம். அதைப் புரிந்துகொள்ள [endianness](https://en.wikipedia.org/wiki/Endianness), [alignment](https://en.wikipedia.org/wiki/Data_structure_alignment) ஆகியவற்றையும் கற்றுக்கொள்ளுங்கள்.

Processor பற்றி படிக்கும்போது [instruction set architecture (ISA)](https://en.wikipedia.org/wiki/Instruction_set_architecture) மற்றும் [microarchitecture](https://en.wikipedia.org/wiki/Microarchitecture) என்ற இரண்டு கருத்துகளைப் பிரித்துப் புரிந்துகொள்ள வேண்டும். ISA என்பது programmer-க்கு CPU வழங்கும் instructions, [registers](https://en.wikipedia.org/wiki/Processor_register) போன்ற வசதிகளை வரையறுக்கிறது. Microarchitecture என்பது அந்த வசதிகள் ஒரு குறிப்பிட்ட processor-இன் உள்ளே எவ்வாறு உருவாக்கப்பட்டுள்ளன என்பதைக் குறிக்கும். CPU எப்படி [fetches, decodes, and executes instructions](https://en.wikipedia.org/wiki/Instruction_cycle) செய்கிறது, அந்த நேரத்தில் தேவைப்படும் data registers-இல் எவ்வாறு வைக்கப்படுகிறது என்று தெரிந்துகொள்ளுங்கள்.

Registers-இல் சிறிய அளவு data மட்டுமே வைத்திருக்க முடியும். மற்ற data மற்றும் instructions-ஐ memory-இலிருந்து CPU எடுத்துக்கொள்ள வேண்டும். அனைத்து data-வையும் ஒரே வகை storage-இல் வைக்காமல் registers, [caches](<https://en.wikipedia.org/wiki/Cache_(computing)>), [RAM](https://en.wikipedia.org/wiki/Random-access_memory), persistent storage எனப் பல வகைகள் இருப்பதற்குக் காரணம், அவற்றின் capacity, அணுகுவதற்கான வேகம், பயன்பாடு ஆகியவை வேறுபடுவதுதான்.

[virtual memory](https://en.wikipedia.org/wiki/Virtual_memory) என்பதும் முக்கியமான கருத்து. ஒரு application பார்க்கும் memory addresses பெரும்பாலும் அதன் சொந்த virtual address space-இல் இருக்கும். அவை physical memory-க்கு map செய்யப்படலாம். Pointers மற்றும் operating system memory management படிக்கும்போது இந்தக் கருத்து மீண்டும் தேவைப்படும்.

இந்த அடிப்படைகளின் மூலம் assembly பகுதியில் software CPU மற்றும் memory-உடன் எப்படி வேலை செய்கிறது என்பதை எளிதாகப் புரிந்துகொள்ள முடியும்.

**Resources**

- **[Exploring How Computers Work](https://www.youtube.com/watch?v=QZwneRb-zqA)**
- **[Computer Systems: A Programmer's Perspective](https://www.amazon.com/dp/9332573905/)**
- **[The Hidden Language of Computer Hardware and Software](https://charlespetzold.com/code/)**
- **[Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/)**
- **[2015 Fall: 15-213 Introduction to Computer Systems](https://scs.hosted.panopto.com/Panopto/Pages/Sessions/List.aspx#folderID=%22b96d90ae-9871-4fae-91e2-b1627b43e25e%22)**
- **[Low-Level Programming](https://evalandaply.neocities.org/books/lowlevelprogramming.pdf)**
