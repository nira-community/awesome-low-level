#### 9. Audio Systems Programming

Audio systems programming involves recording, processing and playing sound in real time, as is done in music applications and games. An audio engine, for example, takes the data representing sounds, mixes the signals, applies any required effects and produces a buffer of samples for playback. The audio device needs the next buffer at a particular time. If your program hasn't produced the buffer by then, you may hear an interruption in the audio. Both the way the program performs these calculations and when it finishes them matter in audio programming.

C, C++ and Rust are commonly used in this field. Two things which are rather important in understanding how an audio engine works are the [sample rate](https://en.wikipedia.org/wiki/Sampling_(signal_processing)) and the size of its [buffers](https://en.wikipedia.org/wiki/Data_buffer). The sample rate gives you the number of samples per second, and the buffer size in frames tells you how many frames of audio the engine processes at once. Having a larger buffer may give the engine more time to perform the calculations for the next buffer, but it can also mean the audio takes longer to reach the output, which contributes to [latency](https://en.wikipedia.org/wiki/Latency_(engineering)). You will also need to look into [digital signal processing (DSP)](https://en.wikipedia.org/wiki/Digital_signal_processing) to understand the actual operations involved in filtering, mixing and otherwise changing the sound.

On the system side, you'll use audio APIs like [ALSA](https://en.wikipedia.org/wiki/Advanced_Linux_Sound_Architecture), JACK, and PipeWire on Linux, WASAPI on Windows, and Core Audio on macOS, along with libraries like miniaudio, PortAudio, and JUCE.

**Resources**

- **[Awesome Audio DSP](https://github.com/BillyDM/Awesome-Audio-DSP)**

**Communities**

- **[JUCE Forum](https://forum.juce.com/)**
- **[KVR DSP and Plugin Development Forum](https://www.kvraudio.com/forum/viewforum.php?f=33)**
- **[Signal Processing Stack Exchange](https://dsp.stackexchange.com/)**
