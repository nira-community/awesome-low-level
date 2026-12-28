#### 1. Embedded Systems

ஒரு particular வேலைக்காக உருவாக்கிய device-க்கு software எழுதுறது தான் embedded programming. Microcontroller-based devices, robots, car systems, [IoT](https://en.wikipedia.org/wiki/Internet_of_things) devices சில examples. இங்க software physical components-கூட நேரடியா வேலை செய்யும். Microcontroller-ல ஓடுற program sensor value படிச்சு அதை வைத்து actuator-ஐ control பண்ணலாம். Code எழுதுற personal computer அளவுக்கு memory, processing power, electrical power அந்த device-ல இருக்காது; கிடைக்கிற resources-ஐ கவனமா பயன்படுத்தணும்.

C, C++ பொதுவா பயன்படுத்துவாங்க; Rust-உம் இங்க பயன்படுது. STM32, ESP32, AVR மாதிரி chips அடிக்கடி பார்க்கலாம். Hardware registers, timers, [interrupts](https://en.wikipedia.org/wiki/Interrupt), [UART](https://en.wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter), [SPI](https://en.wikipedia.org/wiki/Serial_Peripheral_Interface), [I²C](https://en.wikipedia.org/wiki/I%C2%B2C) மாதிரி common communication protocols தெரிஞ்சுக்கோங்க. ஒரு peripheral operation முடிஞ்சதான்னு program தொடர்ந்து check பண்ணிக்கிட்டே இருக்க வேண்டாம; interrupt மூலமா event நடந்ததும் notification வரலாம். Processor-க்கு வெளியே இருக்கிற components-கூட data exchange பண்ண communication protocols உதவும்.

> Processor-specific startup code, interrupt handling, compiler generate பண்ணுற instructions debug பண்ண assembly தெரிஞ்சிருக்கிறது உதவும்.

**Resources**

- **[Awesome Embedded](https://github.com/nhivp/Awesome-Embedded)**
- **[Awesome Embedded Linux](https://github.com/fkromer/awesome-embedded-linux)**

**Communities**

- **[r/embedded](https://www.reddit.com/r/embedded/)**
- **[Embedded Engineering (Discord)](https://discord.com/servers/embedded-engineering-amulius-694859291680702495)**
- **[Zephyr Project Community](https://docs.zephyrproject.org/latest/project/communication.html)**
