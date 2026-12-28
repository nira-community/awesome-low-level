#### 1. Embedded Systems

ஒரு குறிப்பிட்ட வேலைக்காக உருவாக்கிய device-க்கு software எழுதுவது தான் embedded programming. Microcontroller-based devices, robots, car systems, [IoT](https://en.wikipedia.org/wiki/Internet_of_things) devices சில examples. இங்கு software physical components-உடன் நேரடியாக வேலை செய்யும். Microcontroller-இல் இயங்கும் program sensor value படித்து அதை வைத்து actuator-ஐ control செய்யலாம். Code எழுதும் personal computer அளவுக்கு memory, processing power, electrical power அந்த device-இல் இருக்காது; கிடைக்கும் resources-ஐ கவனமாக பயன்படுத்த வேண்டும்.

C, C++ பொதுவாகப் பயன்படுத்துவார்கள்; Rust-உம் இங்கு பயன்படுகிறது. STM32, ESP32, AVR போன்ற chips அடிக்கடி பார்க்கலாம். Hardware registers, timers, [interrupts](https://en.wikipedia.org/wiki/Interrupt), [UART](https://en.wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter), [SPI](https://en.wikipedia.org/wiki/Serial_Peripheral_Interface), [I²C](https://en.wikipedia.org/wiki/I%C2%B2C) போன்ற common communication protocols தெரிந்துகொள்ளுங்கள். ஒரு peripheral operation முடிந்ததா என்று program தொடர்ந்து சரிபார்த்து இருக்க வேண்டியதில்லை; interrupt மூலம் event நடந்ததும் notification வரலாம். Processor-க்கு வெளியே இருக்கும் components-உடன் data exchange செய்ய communication protocols உதவும்.

> Processor-specific startup code, interrupt handling, compiler generate செய்யும் instructions debug செய்ய assembly தெரிந்திருப்பது உதவும்.

**Resources**

- **[Awesome Embedded](https://github.com/nhivp/Awesome-Embedded)**
- **[Awesome Embedded Linux](https://github.com/fkromer/awesome-embedded-linux)**

**Communities**

- **[r/embedded](https://www.reddit.com/r/embedded/)**
- **[Embedded Engineering (Discord)](https://discord.com/servers/embedded-engineering-amulius-694859291680702495)**
- **[Zephyr Project Community](https://docs.zephyrproject.org/latest/project/communication.html)**
