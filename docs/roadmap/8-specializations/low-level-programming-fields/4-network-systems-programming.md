#### 4. Network Systems Programming

A web server may have hundreds of clients connected at once. Some are sending requests, others are waiting for replies and a few may be halfway through a slow transfer. How do you keep one slow client from holding up everyone else? You'll run into much the same problem when writing network software for cloud infrastructure or multiplayer games.

Start with [sockets](https://en.wikipedia.org/wiki/Network_socket) and the protocols in the [TCP/IP](https://en.wikipedia.org/wiki/Internet_protocol_suite) suite, including [UDP](https://en.wikipedia.org/wiki/User_Datagram_Protocol). Depending on your application, you'll also encounter [HTTP](https://en.wikipedia.org/wiki/HTTP), [DNS](https://en.wikipedia.org/wiki/Domain_Name_System) and [TLS](https://en.wikipedia.org/wiki/Transport_Layer_Security). To see how a server can manage many connections at once, look at how [event loops](https://en.wikipedia.org/wiki/Event_loop) let it respond as connections become ready. You can experiment with these ideas in C, C++, Rust or Go. When debugging or tuning a server on Linux, Wireshark can help you compare the traffic on the network with what you expected the program to send.

**Resources**

- **[Awesome Networking](https://github.com/facyber/awesome-networking)**
- **[Awesome Computer Networking](https://github.com/nyquist/awesome-networking)**
- **[Awesome Network Programmability](https://github.com/cisco-ie/awesome-network-programmability)**
- **[Awesome Game Networking](https://github.com/rumaniel/Awesome-Game-Networking)**

**Communities**

- **[Network Programming (Stack Overflow)](https://stackoverflow.com/tags/network-programming/info)**
- **[Wireshark Q&A](https://ask.wireshark.org/)**
- **[IETF Discussion Lists](https://www.ietf.org/participate/lists/discussion/)**
