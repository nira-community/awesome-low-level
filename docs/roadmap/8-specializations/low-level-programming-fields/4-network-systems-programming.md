#### 4. Network Systems Programming

A server might have hundreds of clients connected at the same time. One may be waiting for a response, another may be sending a request, and a third may have stopped sending data altogether. Keeping up with all of them is one of the problems that comes up in network systems programming, whether you're building a web server, cloud infrastructure, or a multiplayer game server.

C, C++, Rust, and Go are common in this field. Start with [sockets](https://en.wikipedia.org/wiki/Network_socket) and the [TCP/IP](https://en.wikipedia.org/wiki/Internet_protocol_suite) suite, including [UDP](https://en.wikipedia.org/wiki/User_Datagram_Protocol). Depending on the program, you'll also want to understand [HTTP](https://en.wikipedia.org/wiki/HTTP), [DNS](https://en.wikipedia.org/wiki/Domain_Name_System), and [TLS](https://en.wikipedia.org/wiki/Transport_Layer_Security). [Event loops](https://en.wikipedia.org/wiki/Event_loop) can help a server handle *many connections*, and tools such as Wireshark let you inspect the traffic while debugging. On Linux, you can also study how the program's use of the operating system affects its performance.

**Resources**

- **[Awesome Networking](https://github.com/facyber/awesome-networking)**
- **[Awesome Computer Networking](https://github.com/nyquist/awesome-networking)**
- **[Awesome Network Programmability](https://github.com/cisco-ie/awesome-network-programmability)**
- **[Awesome Game Networking](https://github.com/rumaniel/Awesome-Game-Networking)**

**Communities**

- **[Network Programming (Stack Overflow)](https://stackoverflow.com/tags/network-programming/info)**
- **[Wireshark Q&A](https://ask.wireshark.org/)**
- **[IETF Discussion Lists](https://www.ietf.org/participate/lists/discussion/)**
