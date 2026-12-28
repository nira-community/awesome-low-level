#### 1. Embedded Systems

Embedded programming என்றால் ஒரு குறிப்பிட்ட வேலையைச் செய்ய உருவாக்கப்பட்ட சாதனத்திற்கு software எழுதுவது. Microcontroller devices, robots, car systems, [IoT](https://en.wikipedia.org/wiki/Internet_of_things) devices — இவை எல்லாம் இதற்கு நல்ல உதாரணங்கள். இங்கே code-க்கும் physical components-க்கும் நேரடித் தொடர்பு இருக்கும். உதாரணமாக, ஒரு microcontroller sensor-இல் இருந்து ஒரு மதிப்பைப் படித்து, அதைப் பொறுத்து actuator-ஐ இயக்கலாம். Code எழுத நாம் பயன்படுத்தும் computer-ஐப் போல அந்தச் சாதனத்தில் அதிக memory, processing power அல்லது electrical power இருக்காது. அதனால் கிடைக்கும் resources-ஐ ரொம்பக் கவனமாகப் பயன்படுத்த வேண்டும்.

C, C++ தான் இங்கே அதிகம் பயன்படும் மொழிகள்; Rust-உம் இப்போது பயன்பாட்டில் இருக்கிறது. STM32, ESP32, AVR மாதிரியான chips-ஐ இங்கே பார்ப்பீர்கள். Hardware registers, timers, [interrupts](https://en.wikipedia.org/wiki/Interrupt) மற்றும் [UART](https://en.wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter), [SPI](https://en.wikipedia.org/wiki/Serial_Peripheral_Interface), [I²C](https://en.wikipedia.org/wiki/I%C2%B2C) போன்ற communication protocols-ஐப் படியுங்கள். ஒரு peripheral வேலையை முடித்துவிட்டதா என்று தொடர்ந்து check செய்துகொண்டே இருப்பதற்குப் பதிலாக, வேலை முடிந்ததும் interrupt மூலம் CPU-க்கும் program-க்கும் தகவல் வரும். Processor-க்கு வெளியே உள்ள components-உடன் data பரிமாறத்தான் communication protocols உதவுகின்றன.

> Processor-க்குரிய startup code, interrupt handling மற்றும் compiler உருவாக்கிய machine instructions-ஐ debug செய்ய assembly அறிவு நன்றாகக் கைகொடுக்கும்.

**Resources**

- **[Awesome Embedded](https://github.com/nhivp/Awesome-Embedded)**
- **[Awesome Embedded Linux](https://github.com/fkromer/awesome-embedded-linux)**

**Communities**

- **[r/embedded](https://www.reddit.com/r/embedded/)**
- **[Embedded Engineering (Discord)](https://discord.com/servers/embedded-engineering-amulius-694859291680702495)**
- **[Zephyr Project Community](https://docs.zephyrproject.org/latest/project/communication.html)**
