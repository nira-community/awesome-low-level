#### 9. Audio Systems Programming

Audio systems programming deals with recording, processing, and playing sound in real time. The audio engine in a music app or game has to mix sounds, apply effects, and keep producing samples without interruptions.

C, C++, and Rust are common here. The fundamentals include [sample rate](https://en.wikipedia.org/wiki/Sampling_(signal_processing)), [buffers](https://en.wikipedia.org/wiki/Data_buffer), [latency](https://en.wikipedia.org/wiki/Latency_(engineering)), and [digital signal processing (DSP)](https://en.wikipedia.org/wiki/Digital_signal_processing).

On the system side, you'll use audio APIs like [ALSA](https://en.wikipedia.org/wiki/Advanced_Linux_Sound_Architecture), JACK, and PipeWire on Linux, WASAPI on Windows, and Core Audio on macOS, along with libraries like miniaudio, PortAudio, and JUCE.

**Resources**

- **[Awesome Audio DSP](https://github.com/BillyDM/Awesome-Audio-DSP)**
