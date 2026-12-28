#### 4. Network Systems Programming

Network systems programming என்றால் machines ஒன்றுடன் ஒன்று data பரிமாற உதவும் software-ஐ உருவாக்குவது. Web servers, cloud infrastructure, multiplayer game servers — இவையெல்லாம் இதில் அடங்கும். ஒரு server-இல் நூற்றுக்கணக்கான clients இணைந்திருக்கலாம். சிலர் data வருவதற்காகக் காத்திருப்பார்கள்; வேறு சிலர் requests அனுப்பிக்கொண்டிருப்பார்கள். ஒரு client முழு வேலையையும் முடிக்கும் வரை மற்றவர்களைக் காக்க வைத்தால் server சரியாக வேலை செய்யாது. இப்படிப் பல connections-ஐ ஒரே நேரத்தில் கையாளும் சவால்கள்தான் இந்தத் துறையின் மையம்.

C, C++, Rust, Go இங்கே பொதுவாகப் பயன்படும் மொழிகள். [sockets](https://en.wikipedia.org/wiki/Network_socket) மற்றும் data பரிமாற machines பயன்படுத்தும் [TCP/IP](https://en.wikipedia.org/wiki/Internet_protocol_suite) suite (உதாரணமாக [UDP](https://en.wikipedia.org/wiki/User_Datagram_Protocol)) பற்றிப் படியுங்கள். நீங்கள் எழுதும் software-க்கு ஏற்ப [HTTP](https://en.wikipedia.org/wiki/HTTP), [DNS](https://en.wikipedia.org/wiki/Domain_Name_System), [TLS](https://en.wikipedia.org/wiki/Transport_Layer_Security) ஆகியவை என்ன வேலை செய்கின்றன என்பதையும் தெரிந்துகொள்ள வேண்டும். மேலே சொன்ன மாதிரி ஒரு server பல connections-ஐ ஒரே நேரத்தில் கையாள [event loops](https://en.wikipedia.org/wiki/Event_loop), Linux performance tuning போன்றவை தேவைப்படலாம். Debugging-இன் போது network-இல் உண்மையில் என்ன data போகிறது, வருகிறது என்று பார்க்க Wireshark கைகொடுக்கும்.

**Resources**

- **[Awesome Networking](https://github.com/facyber/awesome-networking)**
- **[Awesome Computer Networking](https://github.com/nyquist/awesome-networking)**
- **[Awesome Network Programmability](https://github.com/cisco-ie/awesome-network-programmability)**
- **[Awesome Game Networking](https://github.com/rumaniel/Awesome-Game-Networking)**

**Communities**

- **[Network Programming (Stack Overflow)](https://stackoverflow.com/tags/network-programming/info)**
- **[Wireshark Q&A](https://ask.wireshark.org/)**
- **[IETF Discussion Lists](https://www.ietf.org/participate/lists/discussion/)**
