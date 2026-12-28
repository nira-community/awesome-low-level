#### 1. Embedded Systems

எம்பெட் செய்யப்பட்ட programming என்பது ஒரு குறிப்பிட்ட பணியைச் செய்ய வடிவமைக்கப்பட்ட சாதனங்களுக்காக software-ஐ உருவாக்குவதை உள்ளடக்கியது. microcontroller அடிப்படையிலான சாதனங்கள், ரோபோக்கள், கார் அமைப்புகள் மற்றும் [IoT](https://en.wikipedia.org/wiki/Internet_of_things) சாதனங்கள் சில examples ஆகும். இந்த வேலையின் ஒரு பெரிய பகுதி, software-ஐ இயற்பியல் கூறுகளுடன் தொடர்பு கொள்ளச் செய்வதை உள்ளடக்கியிருக்கலாம். example-ஆ, ஒரு மைக்ரோகண்ட்ரோலரில் இயங்கும் ஒரு program, ஒரு சென்சாரிலிருந்து ஒரு மதிப்பைப் படித்து, அந்த மதிப்பை ஒரு ஆக்சுவேட்டரைக் கட்டுப்படுத்தப் பயன்படுத்த வேண்டியிருக்கலாம். நீங்க program-ஐ உருவாக்கும் தனிநபர் computerயைப் போலல்லாமல், அந்தச் சாதனத்தில் மிகக் குறைந்த memory, செயலாக்க சக்தி அல்லது மின்சார சக்தி மட்டுமே இருக்கலாம், எனவே அந்த resources-ஐ நீங்க எப்படி பயன்படுத்துகிறீர்கள் என்பதில் நீங்க கவனமாக இருக்க வேணும்.

C மற்றும் C++ பொதுவாப் பயன்படுத்தப்படுகின்றன, இருப்பினும் இந்தத் துறையில் Rust பயன்படுத்தப்படுவதையும் நீங்க காண்பீர்கள். நீங்க சந்திக்க வாய்ப்புள்ள சில சிப்கள் STM32, ESP32 மற்றும் AVR ஆகும். hardware registers, டைமர்கள், [interrupts](https://en.wikipedia.org/wiki/Interrupt) மற்றும் [UART](https://en.wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter), [SPI](https://en.wikipedia.org/wiki/Serial_Peripheral_Interface), [I²C](https://en.wikipedia.org/wiki/I%C2%B2C) போன்ற பொதுவான தகவல் தொடர்பு நெறிமுறைகளைப் பற்றி நன்கு அறிந்து கொள்ளுங்கள். example-ஆ, ஒரு புற சாதனம் ஒரு செயல்பாட்டை முடித்துவிட்டதா என்பதைத் தொடர்ந்து சரிபார்ப்பதற்குப் பதிலாக, அந்த நிகழ்வு நிகழும்போது program-க்கு அறிவிக்க இன்டரப்டு (interrupt) அனுமதிக்கலாம். processor-க்கு வெளியே உள்ள கூறுகளுடன் data-ஐப் பரிமாறிக்கொள்வதில் தொடர்பு நெறிமுறைகள் ஈடுபட்டுள்ளன.

> Assembly ஆனது, processor-க்கான தொடக்க code, குறுக்கீடு கையாளுதல், மற்றும் debugging-ஆல் உருவாக்கப்பட்ட machine instructions ஆகியவற்றைப் புரிஞ்சுக்கப் பயன்படுகிறது.

**Resources / படிக்க வேண்டியவை**

- **[Awesome Embedded](https://github.com/nhivp/Awesome-Embedded)**
- **[Awesome Embedded Linux](https://github.com/fkromer/awesome-embedded-linux)**

**Communities / சேர்ந்து கத்துக்குற இடங்கள்**

- **[r/embedded](https://www.reddit.com/r/embedded/)**
- **[Embedded Engineering (Discord)](https://discord.com/servers/embedded-engineering-amulius-694859291680702495)**
- **[Zephyr Project Community](https://docs.zephyrproject.org/latest/project/communication.html)**
