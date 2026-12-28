#### 9. Audio Systems Programming

Audio systems programming deals with recording, processing and playing back audio in real time, as you'll see in music software and games. An audio engine typically has to mix signals, apply effects and prepare a buffer of samples before that buffer is needed for playback. If it doesn't finish in time, you may hear an interruption in the audio. This is one of the reasons why timing and efficient data processing are particularly important here.

C, C++ and Rust are fairly common in audio programming. To get an idea of the timing requirements of an audio engine, look at its [sample rate](https://en.wikipedia.org/wiki/Sampling_(signal_processing)) and the size of the [buffers](https://en.wikipedia.org/wiki/Data_buffer) it works with. Increasing the buffer size gives the engine more time to process the samples, but can also increase [latency](https://en.wikipedia.org/wiki/Latency_(engineering)). You'll also come across [digital signal processing (DSP)](https://en.wikipedia.org/wiki/Digital_signal_processing), which deals with the actual calculations used to filter, mix and otherwise transform the sound.

On the system side, you'll use audio APIs like [ALSA](https://en.wikipedia.org/wiki/Advanced_Linux_Sound_Architecture), JACK, and PipeWire on Linux, WASAPI on Windows, and Core Audio on macOS, along with libraries like miniaudio, PortAudio, and JUCE.

**Resources**

- **[Awesome Audio DSP](https://github.com/BillyDM/Awesome-Audio-DSP)**

**Communities**

- **[JUCE Forum](https://forum.juce.com/)**
- **[KVR DSP and Plugin Development Forum](https://www.kvraudio.com/forum/viewforum.php?f=33)**
- **[Signal Processing Stack Exchange](https://dsp.stackexchange.com/)**
