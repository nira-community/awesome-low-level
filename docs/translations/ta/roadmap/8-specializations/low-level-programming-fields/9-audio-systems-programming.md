#### 9. Audio Systems Programming

Music applications மற்றும் games-இல் ஒலியை record செய்து, process செய்து, real time-இல் இயக்கும் software எழுதுவதுதான் audio systems programming. Audio engine பல sound signals-ஐ mix செய்து, தேவையான effects சேர்த்து, audio device-க்காக samples கொண்ட buffer-ஐ உருவாக்குகிறது. Audio device-க்கு அடுத்த buffer ஒரு குறிப்பிட்ட நேரத்திற்குள் தேவைப்படும். அந்த நேரத்தில் buffer தயாராகவில்லை என்றால், ஒலியில் தடங்கலோ இடையூறோ கேட்கலாம். அதனால் கணக்கீடுகளை எப்படிச் செய்கிறோம் என்பது மட்டுமல்ல — எவ்வளவு நேரத்திற்குள் முடிக்கிறோம் என்பதும் இங்கே முக்கியம்.

C, C++, Rust பயன்படுகின்றன. Audio engine-ஐப் புரிந்துகொள்ள [sample rate](https://en.wikipedia.org/wiki/Sampling_(signal_processing)) மற்றும் [buffers](https://en.wikipedia.org/wiki/Data_buffer)-இன் அளவு — இரண்டும் ரொம்ப முக்கியம். Sample rate ஒரு second-க்கு எத்தனை samples என்று சொல்லும். Buffer size ஒரே நேரத்தில் எத்தனை audio frames-ஐக் கையாளுகிறோம் என்று சொல்லும். பெரிய buffer இருந்தால் அடுத்த buffer தயாரிக்கக் கொஞ்சம் கூடுதல் நேரம் கிடைக்கும். ஆனால் ஒலி output-க்கு வரவும் அதிக நேரம் ஆகும் — [latency](https://en.wikipedia.org/wiki/Latency_(engineering)) அதிகரிப்பதற்கு இதுவும் ஒரு காரணம். Filtering, mixing, ஒலியை மாற்றுவது எப்படி என்று புரிந்துகொள்ள [digital signal processing (DSP)](https://en.wikipedia.org/wiki/Digital_signal_processing) பற்றிப் படிக்க வேண்டும்.

Operating system-ஐப் பொறுத்து APIs மாறும் — Linux-இல் [ALSA](https://en.wikipedia.org/wiki/Advanced_Linux_Sound_Architecture), JACK, PipeWire; Windows-இல் WASAPI; macOS-இல் Core Audio போன்றவை பயன்படுகின்றன. miniaudio, PortAudio, JUCE மாதிரியான libraries-உம் கைகொடுக்கும்.

**Resources**

- **[Awesome Audio DSP](https://github.com/BillyDM/Awesome-Audio-DSP)**

**Communities**

- **[JUCE Forum](https://forum.juce.com/)**
- **[KVR DSP and Plugin Development Forum](https://www.kvraudio.com/forum/viewforum.php?f=33)**
- **[Signal Processing Stack Exchange](https://dsp.stackexchange.com/)**
