#### 9. Audio Systems Programming

Music applications, games-ல real time-ல sound record, process, play பண்ணுற software தான் audio systems programming. Audio engine sound data வாங்கி signals mix பண்ணி, effects apply பண்ணி, play பண்ண samples கொண்ட buffer உருவாக்கும். Audio device-க்கு அடுத்த buffer particular நேரத்துல தேவை. அந்த நேரத்துக்குள்ள program தயாராக்கலைன்னா sound-ல interruption கேட்கலாம். அதனால calculation எப்படி பண்ணுறது மட்டுமில்லாம எப்ப முடிக்கிறது என்பதும் முக்கியம்.

C, C++, Rust பொதுவா பயன்படுத்துவாங்க. Audio engine புரிஞ்சுக்க [sample rate](https://en.wikipedia.org/wiki/Sampling_(signal_processing)), [buffers](https://en.wikipedia.org/wiki/Data_buffer) size ரெண்டும் முக்கியம். Sample rate ஒரு second-க்கு எத்தனை samples என்று சொல்லும்; buffer size in frames எத்தனை audio frames ஒண்ணா handle ஆகுதுன்னு சொல்லும். Buffer பெருசா இருந்தா அடுத்த buffer calculations முடிக்க அதிக நேரம் கிடைக்கலாம்; ஆனா audio output வர்றதுக்கும் நேரம் அதிகமாகி [latency](https://en.wikipedia.org/wiki/Latency_(engineering)) அதிகரிக்கலாம். Filtering, mixing, sound processing operations புரிஞ்சுக்க [digital signal processing (DSP)](https://en.wikipedia.org/wiki/Digital_signal_processing) படிக்கலாம்.

System side-ல Linux-க்கு [ALSA](https://en.wikipedia.org/wiki/Advanced_Linux_Sound_Architecture), JACK, PipeWire; Windows-க்கு WASAPI; macOS-க்கு Core Audio இருக்குது. miniaudio, PortAudio, JUCE மாதிரி libraries-உம் பயன்படும்.

**Resources**

- **[Awesome Audio DSP](https://github.com/BillyDM/Awesome-Audio-DSP)**

**Communities**

- **[JUCE Forum](https://forum.juce.com/)**
- **[KVR DSP and Plugin Development Forum](https://www.kvraudio.com/forum/viewforum.php?f=33)**
- **[Signal Processing Stack Exchange](https://dsp.stackexchange.com/)**
