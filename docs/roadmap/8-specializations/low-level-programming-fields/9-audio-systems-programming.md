#### 9. Audio Systems Programming

When a game plays several sounds at once, the audio engine mixes the signals, applies effects and fills a buffer with samples for playback. The device needs the next buffer as soon as it finishes playing the current one. If the engine misses that deadline, you may hear a click or a gap. Meeting these deadlines is a central problem in software that records, processes or plays sound in real time.

To work out how often the engine needs to supply data, look at the [sample rate](https://en.wikipedia.org/wiki/Sampling_(signal_processing)) and the size of its [buffers](https://en.wikipedia.org/wiki/Data_buffer). A frame contains one sample per channel. At 48,000 frames per second, a buffer of 480 frames holds 10 milliseconds of audio. A larger buffer gives the engine more time between requests, but it can also increase the delay you hear, known as [latency](https://en.wikipedia.org/wiki/Latency_(engineering)). To understand how the engine filters and mixes those samples, study [digital signal processing (DSP)](https://en.wikipedia.org/wiki/Digital_signal_processing). C, C++ and Rust are common choices for implementing these operations.

On the system side, you'll use audio APIs like [ALSA](https://en.wikipedia.org/wiki/Advanced_Linux_Sound_Architecture), JACK, and PipeWire on Linux, WASAPI on Windows, and Core Audio on macOS, along with libraries like miniaudio, PortAudio, and JUCE.

**Resources**

- **[Awesome Audio DSP](https://github.com/BillyDM/Awesome-Audio-DSP)**

**Communities**

- **[JUCE Forum](https://forum.juce.com/)**
- **[KVR DSP and Plugin Development Forum](https://www.kvraudio.com/forum/viewforum.php?f=33)**
- **[Signal Processing Stack Exchange](https://dsp.stackexchange.com/)**
