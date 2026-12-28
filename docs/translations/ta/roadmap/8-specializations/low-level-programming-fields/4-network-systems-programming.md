#### 4. Network Systems Programming

programming நெட்வொர்க் அமைப்புகளில் software எழுதுவது அடங்கும், இதன் மூலம் இயந்திரங்கள் ஒன்றுக்கொன்று தொடர்பு கொள்ள முடியும். exampleகளில் வலை சேவையகங்கள், கிளவுட் உள்கட்டமைப்பு மற்றும் பலர் விளையாடும் விளையாட்டுகளுக்கான சேவையகங்கள் ஆகியவை அடங்கும். ஒரு சேவையகத்தை example-ஆ எடுத்துக் கொள்ளுங்கள். ஒரு சேவையகம் வாடிக்கையாளர்களிடமிருந்து data-ஐப் பெறுகிறது, ஆனால் அதில் நூற்றுக்கணக்கான வாடிக்கையாளர்கள் இணைந்திருக்கலாம், அவர்களில் சிலர் data-ஐப் பெறக் காத்திருக்கும்போது மற்றவர்கள் கோரிக்கைகளை அனுப்பிக் கொண்டிருப்பார்கள். மற்றவர்களுக்காக எதையும் பண்ணுறதுக்கு முன், ஒரு குறிப்பிட்ட வாடிக்கையாளர் தனது தகவல்தொடர்பை முடிக்கும் வரை சேவையகம் காத்திருக்க வேண்டியிருந்தால், அது குறிப்பாப் பயனுள்ளதாக இருக்காது. இந்தத் துறையில் பெரும்பாலான பணிகள் இந்த வகையான problemகளைக் கையாள்வதை உள்ளடக்கியுள்ளது.

C, C++, Rust மற்றும் Go ஆகியவை இந்தத் துறையில் பொதுவாப் பயன்படுத்தப்படுகின்றன. [sockets](https://en.wikipedia.org/wiki/Network_socket) மற்றும் data-ஐ இயந்திரங்கள் பரிமாறிக்கொள்ள அனுமதிக்கும் நெறிமுறைகளைப் பற்றி அறிந்துகொள்வதன் மூலம் ஆரம்பிங்க, [TCP/IP](https://en.wikipedia.org/wiki/Internet_protocol_suite) தொகுப்பில் உள்ள [UDP](https://en.wikipedia.org/wiki/User_Datagram_Protocol) போன்றவை இதில் அடங்கும். நீங்க எழுத விரும்பும் software-ஐப் பொறுத்து, [HTTP](https://en.wikipedia.org/wiki/HTTP), [DNS](https://en.wikipedia.org/wiki/Domain_Name_System) மற்றும் [TLS](https://en.wikipedia.org/wiki/Transport_Layer_Security)-இன் பங்கையும் நீங்க புரிஞ்சுக்க வேண்டியிருக்கலாம். மேலே குறிப்பிடப்பட்ட சர்வரின் விஷயத்தில், இணைப்புகளை ஒரே நேரத்தில் நிர்வகிக்க உங்களுக்கு ஒரு வழி தேவைப்படும், இது Linux-இல் [event loops](https://en.wikipedia.org/wiki/Event_loop) மற்றும் performance ட்யூனிங் போன்ற தலைப்புகளுக்கு உங்களைக் கொண்டுவருகிறது. debugging நிகழ்வின் போது உண்மையில் அனுப்பப்படும் மற்றும் பெறப்படும் data-ஐ நீங்க ஆய்வு செய்ய விரும்பும்போது வயர்ஷார்க் பயனுள்ளதாக இருக்கும்.

**Resources / படிக்க வேண்டியவை**

- **[Awesome Networking](https://github.com/facyber/awesome-networking)**
- **[Awesome Computer Networking](https://github.com/nyquist/awesome-networking)**
- **[Awesome Network Programmability](https://github.com/cisco-ie/awesome-network-programmability)**
- **[Awesome Game Networking](https://github.com/rumaniel/Awesome-Game-Networking)**

**Communities / சேர்ந்து கத்துக்குற இடங்கள்**

- **[Network Programming (Stack Overflow)](https://stackoverflow.com/tags/network-programming/info)**
- **[Wireshark Q&A](https://ask.wireshark.org/)**
- **[IETF Discussion Lists](https://www.ietf.org/participate/lists/discussion/)**
