#### 4. Network Systems Programming

Computers ஒருவரோடொருவர் communicate செய்ய உதவும் software எழுதுவது network systems programming. Web servers, cloud infrastructure, multiplayer game servers இதில் வரும். Server-ஐ எடுத்துக்கொள்ளுங்கள்; நூற்றுக்கணக்கான clients connected-ஆக இருக்கலாம். சில clients data வருவதற்காக wait செய்யும், சில requests அனுப்பும். ஒவ்வொரு client communication முடிந்த பிறகு தான் அடுத்ததை handle செய்யும் என்றால் server பயனுள்ளதாக இருக்காது. இது போன்ற சிக்கல்களை solve செய்வது இந்தத் துறையில் பெரிய பகுதி.

C, C++, Rust, Go பொதுவாக பயன்படும். [sockets](https://en.wikipedia.org/wiki/Network_socket), machines data exchange செய்ய [TCP/IP](https://en.wikipedia.org/wiki/Internet_protocol_suite) suite-இல் இருக்கும் protocols (உதாரணத்திற்கு [UDP](https://en.wikipedia.org/wiki/User_Datagram_Protocol)) படியுங்கள். என்ன software எழுதுகிறீர்கள் என்று பொறுத்து [HTTP](https://en.wikipedia.org/wiki/HTTP), [DNS](https://en.wikipedia.org/wiki/Domain_Name_System), [TLS](https://en.wikipedia.org/wiki/Transport_Layer_Security)-இன் role புரிய வேண்டும். முன்பு சொன்ன server-இல் பல connections-ஐ concurrently manage செய்ய [event loops](https://en.wikipedia.org/wiki/Event_loop), Linux performance tuning போன்ற தலைப்புகள் வரும். Debug செய்யும்போது உண்மையில் என்ன data செல்கிறது, வருகிறது என்று inspect செய்ய Wireshark உதவும்.

**Resources**

- **[Awesome Networking](https://github.com/facyber/awesome-networking)**
- **[Awesome Computer Networking](https://github.com/nyquist/awesome-networking)**
- **[Awesome Network Programmability](https://github.com/cisco-ie/awesome-network-programmability)**
- **[Awesome Game Networking](https://github.com/rumaniel/Awesome-Game-Networking)**

**Communities**

- **[Network Programming (Stack Overflow)](https://stackoverflow.com/tags/network-programming/info)**
- **[Wireshark Q&A](https://ask.wireshark.org/)**
- **[IETF Discussion Lists](https://www.ietf.org/participate/lists/discussion/)**
