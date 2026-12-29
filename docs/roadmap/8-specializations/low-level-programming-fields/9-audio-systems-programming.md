#### 9. Audio Systems Programming

An audio engine takes sounds, mixes them, applies effects where needed, and sends a buffer of samples to the audio device. The device needs a new buffer on time to keep playback going. If the program is late, you may hear a break in the sound. This is why audio software has to pay attention to when it finishes its work as well as how it produces the samples.

C, C++, and Rust are common in this field. Start with the [**sample rate**](https://en.wikipedia.org/wiki/Sampling_(signal_processing)) and the size of the audio [buffer](https://en.wikipedia.org/wiki/Data_buffer). The rate tells you how many samples are taken per second per channel, and the buffer size in frames tells you how much audio the engine processes at once. A larger buffer gives the engine more time to do its work, but it can also increase [**latency**](https://en.wikipedia.org/wiki/Latency_(engineering)). For the operations inside the buffer, [digital signal processing (DSP)](https://en.wikipedia.org/wiki/Digital_signal_processing) covers tasks like mixing and filtering.

For access to audio devices and streams, you'll encounter [ALSA](https://en.wikipedia.org/wiki/Advanced_Linux_Sound_Architecture), JACK, and PipeWire on Linux, WASAPI on Windows, and Core Audio on macOS. Libraries such as miniaudio, PortAudio, and JUCE give you other interfaces to work with.

**Resources**

- **[Awesome Audio DSP](https://github.com/BillyDM/Awesome-Audio-DSP)**

**Communities**

- **[JUCE Forum](https://forum.juce.com/)**
- **[KVR DSP and Plugin Development Forum](https://www.kvraudio.com/forum/viewforum.php?f=33)**
- **[Signal Processing Stack Exchange](https://dsp.stackexchange.com/)**
