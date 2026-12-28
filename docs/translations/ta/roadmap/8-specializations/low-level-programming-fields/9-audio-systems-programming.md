#### 9. Audio Systems Programming

Music applications மற்றும் games-இல் sound-ஐ record, process செய்து real time-இல் இயக்கும் software-ஐ எழுதுவது audio systems programming. Audio engine பல sound signals-ஐ mix செய்து தேவையான effects பயன்படுத்தி, audio device-க்காக samples அடங்கிய buffer உருவாக்குகிறது. Device-க்கு அடுத்த buffer ஒரு குறிப்பிட்ட நேரத்தில் தேவைப்படும். அந்த நேரத்திற்குள் buffer தயாராகவில்லை என்றால் ஒலியில் இடையூறு கேட்கலாம். இதனால் கணக்கீடுகளை எப்படி செய்வது மட்டுமல்லாமல் எவ்வளவு நேரத்திற்குள் முடிப்பது என்பதும் முக்கியம்.

C, C++, Rust பயன்படுகின்றன. Audio engine-ஐப் புரிந்துகொள்ள [sample rate](https://en.wikipedia.org/wiki/Sampling_(signal_processing)) மற்றும் [buffers](https://en.wikipedia.org/wiki/Data_buffer)-இன் அளவு ஆகிய இரண்டும் முக்கியம். Sample rate ஒரு second-க்கு எத்தனை samples என்பதைக் குறிக்கிறது. Buffer size என்பது ஒரே நேரத்தில் எத்தனை audio frames-ஐக் கையாளுகிறோம் என்பதைக் குறிக்கிறது. பெரிய buffer இருந்தால் அடுத்த buffer தயாரிக்க அதிக நேரம் கிடைக்கலாம். ஆனால் ஒலி output அடைவதற்கும் அதிக நேரம் ஆகலாம்; இதுவே [latency](https://en.wikipedia.org/wiki/Latency_(engineering)) அதிகரிப்பதற்கான ஒரு காரணம். Filtering, mixing, sound-ஐ மாற்றுவது எப்படி என்று புரிந்துகொள்ள [digital signal processing (DSP)](https://en.wikipedia.org/wiki/Digital_signal_processing) பற்றிப் படிக்க வேண்டும்.

Operating system-ஐப் பொறுத்து Linux-இல் [ALSA](https://en.wikipedia.org/wiki/Advanced_Linux_Sound_Architecture), JACK, PipeWire; Windows-இல் WASAPI; macOS-இல் Core Audio போன்ற APIs பயன்படுகின்றன. miniaudio, PortAudio, JUCE போன்ற libraries-உம் பயன்படும்.

**Resources**

- **[Awesome Audio DSP](https://github.com/BillyDM/Awesome-Audio-DSP)**

**Communities**

- **[JUCE Forum](https://forum.juce.com/)**
- **[KVR DSP and Plugin Development Forum](https://www.kvraudio.com/forum/viewforum.php?f=33)**
- **[Signal Processing Stack Exchange](https://dsp.stackexchange.com/)**
