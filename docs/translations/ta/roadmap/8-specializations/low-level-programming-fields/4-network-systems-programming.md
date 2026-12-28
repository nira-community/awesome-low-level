#### 4. Network Systems Programming

Network systems programming என்பது machines ஒன்றுடன் ஒன்று data பரிமாற உதவும் software-ஐ உருவாக்குவது. Web servers, cloud infrastructure, multiplayer game servers இதில் அடங்கும். ஒரு server-க்கு நூற்றுக்கணக்கான clients இணைந்திருக்கலாம். சிலர் data வருவதற்காகக் காத்திருப்பார்கள்; மற்றவர்கள் requests அனுப்புவார்கள். ஒரு client முழுமையாக முடிக்கும் வரை மற்றவர்களைக் காத்திருக்க வைத்தால் server பயனுள்ளதாக இருக்காது. இத்தகைய பல connections-ஐக் கையாளும் சிக்கல்கள்தான் இந்தத் துறையில் முக்கியமானவை.

C, C++, Rust, Go பொதுவாகப் பயன்படுகின்றன. [sockets](https://en.wikipedia.org/wiki/Network_socket) மற்றும் data பரிமாற machines பயன்படுத்தும் [TCP/IP](https://en.wikipedia.org/wiki/Internet_protocol_suite) suite (உதாரணமாக [UDP](https://en.wikipedia.org/wiki/User_Datagram_Protocol)) பற்றிப் படியுங்கள். உங்கள் software-க்கு ஏற்ப [HTTP](https://en.wikipedia.org/wiki/HTTP), [DNS](https://en.wikipedia.org/wiki/Domain_Name_System), [TLS](https://en.wikipedia.org/wiki/Transport_Layer_Security) ஆகியவற்றின் பணிகளையும் அறிய வேண்டும். மேலே சொன்ன server பல connections-ஐ ஒரே நேரத்தில் கையாள [event loops](https://en.wikipedia.org/wiki/Event_loop), Linux performance tuning போன்றவை தேவைப்படலாம். Debugging நேரத்தில் network-இல் உண்மையில் என்ன data அனுப்பப்படுகிறது, பெறப்படுகிறது என்று பார்க்க Wireshark உதவும்.

**Resources**

- **[Awesome Networking](https://github.com/facyber/awesome-networking)**
- **[Awesome Computer Networking](https://github.com/nyquist/awesome-networking)**
- **[Awesome Network Programmability](https://github.com/cisco-ie/awesome-network-programmability)**
- **[Awesome Game Networking](https://github.com/rumaniel/Awesome-Game-Networking)**

**Communities**

- **[Network Programming (Stack Overflow)](https://stackoverflow.com/tags/network-programming/info)**
- **[Wireshark Q&A](https://ask.wireshark.org/)**
- **[IETF Discussion Lists](https://www.ietf.org/participate/lists/discussion/)**
