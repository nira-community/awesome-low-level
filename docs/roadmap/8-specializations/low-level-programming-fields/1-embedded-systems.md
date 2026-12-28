#### 1. Embedded Systems

Embedded programming deals with software written for dedicated devices, such as microcontroller-based systems, robots, car systems and [IoT](https://en.wikipedia.org/wiki/Internet_of_things) gadgets. A lot of this work involves interacting with physical components, such as reading data from a sensor or controlling an actuator. Depending on the device you're working with, you'll only have so much memory, processing power or electrical power available, which makes the way you use these resources important.

C and C++ are commonly used here, and you'll also come across Rust. Some chips you'll see quite often include STM32, ESP32 and AVR. Get familiar with hardware registers, [interrupts](https://en.wikipedia.org/wiki/Interrupt), timers and common communication protocols such as [UART](https://en.wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter), [SPI](https://en.wikipedia.org/wiki/Serial_Peripheral_Interface) and [I²C](https://en.wikipedia.org/wiki/I%C2%B2C). These are involved in communicating with peripherals and responding to events without having to continually check whether something has happened.

> Assembly is useful for understanding processor-specific startup code, interrupt handling, and debugging generated machine instructions.

**Resources**

- **[Awesome Embedded](https://github.com/nhivp/Awesome-Embedded)**
- **[Awesome Embedded Linux](https://github.com/fkromer/awesome-embedded-linux)**

**Communities**

- **[r/embedded](https://www.reddit.com/r/embedded/)**
- **[Embedded Engineering (Discord)](https://discord.com/servers/embedded-engineering-amulius-694859291680702495)**
- **[Zephyr Project Community](https://docs.zephyrproject.org/latest/project/communication.html)**
