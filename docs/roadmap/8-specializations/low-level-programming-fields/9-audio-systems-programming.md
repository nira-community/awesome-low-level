#### 9. Audio Systems Programming

Audio systems programming is about capturing, processing, and playing audio in real time. It's what goes on underneath music applications, games, and other software that works with sound. An audio engine mixes signals, applies digital effects, and produces sample buffers before their playback deadlines. If the next buffer isn't ready in time, playback can be interrupted, so timing and efficient data processing are important parts of this field.

C, C++, and Rust are common here. To understand the timing of an audio engine, look at the [sample rate](https://en.wikipedia.org/wiki/Sampling_(signal_processing)) and the size of the [buffers](https://en.wikipedia.org/wiki/Data_buffer) it processes. A larger buffer can give the program more time to finish its calculations, but may also increase [latency](https://en.wikipedia.org/wiki/Latency_(engineering)). Alongside those implementation concerns, [digital signal processing (DSP)](https://en.wikipedia.org/wiki/Digital_signal_processing) deals with the calculations used to filter, mix, and transform the sound.

On the system side, you'll use audio APIs like [ALSA](https://en.wikipedia.org/wiki/Advanced_Linux_Sound_Architecture), JACK, and PipeWire on Linux, WASAPI on Windows, and Core Audio on macOS, along with libraries like miniaudio, PortAudio, and JUCE.

**Resources**

- **[Awesome Audio DSP](https://github.com/BillyDM/Awesome-Audio-DSP)**

**Communities**

- **[JUCE Forum](https://forum.juce.com/)**
- **[KVR DSP and Plugin Development Forum](https://www.kvraudio.com/forum/viewforum.php?f=33)**
- **[Signal Processing Stack Exchange](https://dsp.stackexchange.com/)**
