#### 1. Embedded Systems

Embedded programming involves developing software for devices intended to perform a particular task. Some examples are microcontroller-based devices, robots, car systems and [IoT](https://en.wikipedia.org/wiki/Internet_of_things) devices. A large part of this work can involve getting software to interact with physical components. For example, a program running on a microcontroller might need to read a value from a sensor and use that value to control an actuator. Unlike the personal computer on which you develop the program, the device may have very little memory, processing power or electrical power available to it, so you have to be mindful of how you use those resources.

C and C++ are commonly used, although you will also see Rust being used in this area. Some of the chips you are likely to encounter include STM32, ESP32 and AVR. Get familiar with hardware registers, timers, [interrupts](https://en.wikipedia.org/wiki/Interrupt) and common communication protocols such as [UART](https://en.wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter), [SPI](https://en.wikipedia.org/wiki/Serial_Peripheral_Interface) and [I²C](https://en.wikipedia.org/wiki/I%C2%B2C). For instance, rather than continuously checking whether a peripheral has finished an operation, an interrupt may allow the program to be notified when that event occurs. The communication protocols are involved in exchanging data with components outside the processor.

> Assembly is useful for understanding processor-specific startup code, interrupt handling, and debugging generated machine instructions.

**Resources**

- **[Awesome Embedded](https://github.com/nhivp/Awesome-Embedded)**
- **[Awesome Embedded Linux](https://github.com/fkromer/awesome-embedded-linux)**

**Communities**

- **[r/embedded](https://www.reddit.com/r/embedded/)**
- **[Embedded Engineering (Discord)](https://discord.com/servers/embedded-engineering-amulius-694859291680702495)**
- **[Zephyr Project Community](https://docs.zephyrproject.org/latest/project/communication.html)**
