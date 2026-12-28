#### 4. Network Systems Programming

Computers ஒருத்தரோடொருத்தர் communicate பண்ண உதவுற software எழுதுறது network systems programming. Web servers, cloud infrastructure, multiplayer game servers இதுல வரும். Server-ஐ எடுத்துக்கோங்க; நூற்றுக்கணக்கான clients connected-ஆ இருக்கலாம். சில clients data வர்றதுக்காக wait பண்ணும், சில requests அனுப்பும். ஒவ்வொரு client communication முடிஞ்ச பிறகு தான் அடுத்ததை handle பண்ணும்னா server பயனுள்ளதா இருக்காது. இந்த மாதிரி problems-ஐ solve பண்ணுறது இந்த field-ல பெரிய பகுதி.

C, C++, Rust, Go பொதுவா பயன்படும். [sockets](https://en.wikipedia.org/wiki/Network_socket), machines data exchange பண்ண [TCP/IP](https://en.wikipedia.org/wiki/Internet_protocol_suite) suite-ல இருக்கிற protocols (உதாரணத்துக்கு [UDP](https://en.wikipedia.org/wiki/User_Datagram_Protocol)) படிங்க. என்ன software எழுதுறீங்கன்னு பொறுத்து [HTTP](https://en.wikipedia.org/wiki/HTTP), [DNS](https://en.wikipedia.org/wiki/Domain_Name_System), [TLS](https://en.wikipedia.org/wiki/Transport_Layer_Security)-வோட role புரியணும். முன்னாடி சொன்ன server-ல பல connections-ஐ concurrently manage பண்ண [event loops](https://en.wikipedia.org/wiki/Event_loop), Linux performance tuning போன்ற topics வரும். Debug பண்ணும்போது உண்மையில என்ன data போகுது, வருதுன்னு inspect பண்ண Wireshark உதவும்.

**Resources**

- **[Awesome Networking](https://github.com/facyber/awesome-networking)**
- **[Awesome Computer Networking](https://github.com/nyquist/awesome-networking)**
- **[Awesome Network Programmability](https://github.com/cisco-ie/awesome-network-programmability)**
- **[Awesome Game Networking](https://github.com/rumaniel/Awesome-Game-Networking)**

**Communities**

- **[Network Programming (Stack Overflow)](https://stackoverflow.com/tags/network-programming/info)**
- **[Wireshark Q&A](https://ask.wireshark.org/)**
- **[IETF Discussion Lists](https://www.ietf.org/participate/lists/discussion/)**
