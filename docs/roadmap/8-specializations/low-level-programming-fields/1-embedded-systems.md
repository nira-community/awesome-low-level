#### 1. Embedded Systems

Embedded software runs on devices built for a particular job, from robots and automotive controllers to [IoT](https://en.wikipedia.org/wiki/Internet_of_things) devices. A microcontroller might read a sensor, decide how far to move a motor and send a signal to the motor controller. The board running that code may have a fraction of the memory and processing power of your development machine. If it runs on a battery, you'll also need to consider how much power it uses between readings.

You'll often work in C or C++, and sometimes Rust, on chips from families such as STM32, ESP32 and AVR. To read a sensor at regular intervals, you might configure a timer through hardware registers and use [interrupts](https://en.wikipedia.org/wiki/Interrupt) to tell your program when it's time to take a reading. A peripheral can also interrupt the processor when a transfer finishes, saving you from checking repeatedly. Interfaces such as [UART](https://en.wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter), [SPI](https://en.wikipedia.org/wiki/Serial_Peripheral_Interface) and [I²C](https://en.wikipedia.org/wiki/I%C2%B2C) let the processor exchange data with external components.

> Assembly is useful for understanding processor-specific startup code, interrupt handling, and debugging generated machine instructions.

**Resources**

- **[Awesome Embedded](https://github.com/nhivp/Awesome-Embedded)**
- **[Awesome Embedded Linux](https://github.com/fkromer/awesome-embedded-linux)**

**Communities**

- **[r/embedded](https://www.reddit.com/r/embedded/)**
- **[Embedded Engineering (Discord)](https://discord.com/servers/embedded-engineering-amulius-694859291680702495)**
- **[Zephyr Project Community](https://docs.zephyrproject.org/latest/project/communication.html)**
