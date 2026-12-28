## 2. Computer Fundamentals

முந்தைய section-ல bits மேல operations பண்ணுற circuits-ஐ பார்த்தோம். ஆனா ஒரு bit pattern எதைக் குறிக்குதுன்றது வேற விஷயம். Program அதை எப்படி interpret பண்ணுதோ அதைப் பொறுத்து ஒரே bit pattern ஒரு இடத்துல positive integer-ஆகவும் இன்னொரு இடத்துல negative integer-ஆகவும் இருக்கலாம். Integers-ஐ [binary](https://en.wikipedia.org/wiki/Binary_number)-ல எப்படி represent பண்ணுறாங்கனு கத்துக்கோங்க; குறிப்பா signed integers-க்கு அதிகமா பயன்படுத்துற [two's complement](https://en.wikipedia.org/wiki/Two%27s_complement) representation-ஐ பாருங்க. [floating-point values](https://en.wikipedia.org/wiki/Floating-point_arithmetic)-ஐ எப்படி represent பண்ணணும்னு வரையறுக்கிற [IEEE 754](https://en.wikipedia.org/wiki/IEEE_754) மாதிரியான formats-உம் இருக்கு. [endianness](https://en.wikipedia.org/wiki/Endianness) மற்றும் [alignment](https://en.wikipedia.org/wiki/Data_structure_alignment)-ஐயும் பாருங்க. C-ல data-வோட வேலை பண்ணும்போது bytes memory-ல எங்கே, என்ன order-ல store ஆகுதுன்றது முக்கியம்.

processors பற்றிப் படிக்கும்போது, நீங்க அடிக்கடி இரண்டு கருத்துக்களைக் காண்பீர்கள்: [instruction set architecture (ISA)](https://en.wikipedia.org/wiki/Instruction_set_architecture) மற்றும் [microarchitecture](https://en.wikipedia.org/wiki/Microarchitecture). ISA என்பது software-க்குத் தெரியும் அம்சங்களை விவரிக்கிறது, அதாவது நீங்க பயன்படுத்தக்கூடிய instructions மற்றும் கிடைக்கும் [registers](https://en.wikipedia.org/wiki/Processor_register). நுண்செயலமைப்பு என்பது ஒரு குறிப்பிட்ட processor இந்த விஷயங்களை உண்மையில் எப்படி செயல்படுத்துகிறது என்பதைக் கையாள்கிறது. அந்த செயல்பாடுகளில் ஈடுபட்டுள்ள data-ஐப் பிடித்துக் கொண்டிருக்க CPU [fetches, decodes, and executes instructions](https://en.wikipedia.org/wiki/Instruction_cycle) மற்றும் registers எப்படி பயன்படுத்தப்படுகின்றன என்பது பற்றிய ஒரு சில யோசனையைப் பெறுங்கள்.

ஒரு processor-இல் உள்ள registers, ஒப்பீட்டளவில் சிறிய அளவு data-ஐ மட்டுமே வைத்திருக்க முடியும், எனவே CPU ஆனது memory-இன் மற்ற பகுதிகளிலிருந்து data மற்றும் instructions-ஐயும் பெற வேண்டியுள்ளது. ஒரே ஒரு பெரிய registers தொகுப்பைக் கொண்டிருப்பதற்குப் பதிலாக, நாம ஏன் பல வகையான சேமிப்பு வசதிகளைக் கொண்டுள்ளோம் என்பதைப் புரிந்துகொள்வது பயனுள்ளது. Registers, [caches](<https://en.wikipedia.org/wiki/Cache_(computing)>), [RAM](https://en.wikipedia.org/wiki/Random-access_memory) மற்றும் நிரந்தர சேமிப்பு ஆகியவை வெவ்வேறு கொள்ளளவுகள், அணுகல் நேரங்கள் மற்றும் நோக்கங்களைக் கொண்டுள்ளன.

நீங்க சந்திக்கும் மற்றொரு கருத்து [virtual memory](https://en.wikipedia.org/wiki/Virtual_memory) ஆகும். பெரும்பாலான பயன்பாடுகள் தங்களின் சொந்த மெய்நிகர் address space-இல் முகவரிகளைக் கையாளுகின்றன, அவற்றை இயற்பியல் memory-உடன் வரைபடமாக்கலாம். pointers உடன் பணிபுரியும்போது அல்லது ஒரு operating system எப்படி memory-ஐ நிர்வகிக்கிறது என்பதைப் படிக்கும்போது, இந்த விஷயங்களை நீங்க மீண்டும் பார்க்க வேண்டியிருக்கும்.

இந்த தலைப்புகள் assembly பிரிவிற்கு உங்களைத் தயார்படுத்தும், அங்கு software, CPU மற்றும் memory ஆகியவற்றுடன் எப்படி தொடர்பு கொள்கிறது என்பதை நீங்க அறிந்து கொள்வீர்கள்.

**Resources / படிக்க வேண்டியவை**

- **[Exploring How Computers Work](https://www.youtube.com/watch?v=QZwneRb-zqA)**
- **[Computer Systems: A Programmer's Perspective](https://www.amazon.com/dp/9332573905/)**
- **[The Hidden Language of Computer Hardware and Software](https://charlespetzold.com/code/)**
- **[Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/)**
- **[2015 Fall: 15-213 Introduction to Computer Systems](https://scs.hosted.panopto.com/Panopto/Pages/Sessions/List.aspx#folderID=%22b96d90ae-9871-4fae-91e2-b1627b43e25e%22)**
- **[Low-Level Programming](https://evalandaply.neocities.org/books/lowlevelprogramming.pdf)**
