#### 9. Audio Systems Programming

Music applications, games-இல் real time-இல் sound record, process, play செய்யும் software தான் audio systems programming. Audio engine sound data பெற்று signals mix செய்து, effects apply செய்து, play செய்ய samples கொண்ட buffer உருவாக்கும். Audio device-க்கு அடுத்த buffer குறிப்பிட்ட நேரத்தில் தேவை. அந்த நேரத்திற்குள் program தயாராக்கவில்லை என்றால் sound-இல் interruption கேட்கலாம். அதனால் calculation எப்படி செய்வது மட்டுமல்லாமல் எப்போது முடிப்பது என்பதும் முக்கியம்.

C, C++, Rust பொதுவாகப் பயன்படுத்துவார்கள். Audio engine புரிந்துகொள்ள [sample rate](https://en.wikipedia.org/wiki/Sampling_(signal_processing)), [buffers](https://en.wikipedia.org/wiki/Data_buffer) size இரண்டும் முக்கியம். Sample rate ஒரு second-க்கு எத்தனை samples என்று சொல்லும்; buffer size in frames எத்தனை audio frames ஒன்றாக handle ஆகிறது என்று சொல்லும். Buffer பெரிதாக இருந்தால் அடுத்த buffer calculations முடிக்க அதிக நேரம் கிடைக்கலாம்; ஆனால் audio output வருவதற்கும் நேரம் அதிகமாகி [latency](https://en.wikipedia.org/wiki/Latency_(engineering)) அதிகரிக்கலாம். Filtering, mixing, sound processing operations புரிந்துகொள்ள [digital signal processing (DSP)](https://en.wikipedia.org/wiki/Digital_signal_processing) படிக்கலாம்.

System side-இல் Linux-க்கு [ALSA](https://en.wikipedia.org/wiki/Advanced_Linux_Sound_Architecture), JACK, PipeWire; Windows-க்கு WASAPI; macOS-க்கு Core Audio இருக்கிறது. miniaudio, PortAudio, JUCE போன்ற libraries-உம் பயன்படும்.

**Resources**

- **[Awesome Audio DSP](https://github.com/BillyDM/Awesome-Audio-DSP)**

**Communities**

- **[JUCE Forum](https://forum.juce.com/)**
- **[KVR DSP and Plugin Development Forum](https://www.kvraudio.com/forum/viewforum.php?f=33)**
- **[Signal Processing Stack Exchange](https://dsp.stackexchange.com/)**
