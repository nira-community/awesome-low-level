#### 1. Embedded Systems

Embedded programming என்பது ஒரு குறிப்பிட்ட வேலையைச் செய்ய உருவாக்கப்பட்ட சாதனத்திற்கு software எழுதுவது. Microcontroller devices, robots, car systems, [IoT](https://en.wikipedia.org/wiki/Internet_of_things) devices இதற்கான உதாரணங்கள். இங்கு code-க்கும் physical components-க்கும் நேரடித் தொடர்பு இருக்கும். உதாரணமாக ஒரு microcontroller sensor-இல் இருந்து ஒரு மதிப்பைப் படித்து, அதைப் பொறுத்து actuator-ஐ இயக்கலாம். Code எழுதப் பயன்படுத்தும் computer-ஐப் போல அந்தச் சாதனத்தில் அதிக memory, processing power அல்லது electrical power கிடைக்காது. கிடைக்கும் resources-ஐப் பொறுப்புடன் பயன்படுத்த வேண்டும்.

C, C++ பொதுவான மொழிகள்; Rust-உம் பயன்படுத்தப்படுகிறது. STM32, ESP32, AVR போன்ற chips-ஐக் காணலாம். Hardware registers, timers, [interrupts](https://en.wikipedia.org/wiki/Interrupt) மற்றும் [UART](https://en.wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter), [SPI](https://en.wikipedia.org/wiki/Serial_Peripheral_Interface), [I²C](https://en.wikipedia.org/wiki/I%C2%B2C) போன்ற communication protocols-ஐப் படியுங்கள். Peripheral ஒரு வேலை முடித்துவிட்டதா என்று தொடர்ந்து check செய்வதற்குப் பதிலாக, அது முடிந்ததும் interrupt மூலம் CPU-க்கும் program-க்கும் தகவல் கிடைக்கலாம். Processor-க்கு வெளியே உள்ள components-உடன் data பரிமாற communication protocols பயன்படுகின்றன.

> Processor-க்குரிய startup code, interrupt handling மற்றும் compiler உருவாக்கிய machine instructions-ஐ debug செய்வதற்கு assembly அறிவு உதவும்.

**Resources**

- **[Awesome Embedded](https://github.com/nhivp/Awesome-Embedded)**
- **[Awesome Embedded Linux](https://github.com/fkromer/awesome-embedded-linux)**

**Communities**

- **[r/embedded](https://www.reddit.com/r/embedded/)**
- **[Embedded Engineering (Discord)](https://discord.com/servers/embedded-engineering-amulius-694859291680702495)**
- **[Zephyr Project Community](https://docs.zephyrproject.org/latest/project/communication.html)**
