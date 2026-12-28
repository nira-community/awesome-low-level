#### 4. Network Systems Programming

Network systems programming deals with the software that enables computers to communicate with one another. Web servers, cloud infrastructure and multiplayer game backends are a few examples. In these applications you often have more to think about than just sending and receiving data. A server might have to deal with hundreds of connections, for instance, some of which send data slowly while others send frequent requests.

C, C++, Rust and Go are often used for this sort of work. To begin with, learn how to work with [sockets](https://en.wikipedia.org/wiki/Network_socket) and the protocols involved in communication, such as those in [TCP/IP](https://en.wikipedia.org/wiki/Internet_protocol_suite), including [UDP](https://en.wikipedia.org/wiki/User_Datagram_Protocol). You'll also come across [HTTP](https://en.wikipedia.org/wiki/HTTP), [DNS](https://en.wikipedia.org/wiki/Domain_Name_System) and [TLS](https://en.wikipedia.org/wiki/Transport_Layer_Security) depending on what you're building. When handling multiple connections, you'll have to consider what the program should do while one connection is waiting for data, which brings in topics like concurrency, [event loops](https://en.wikipedia.org/wiki/Event_loop) and performance tuning on Linux. Wireshark is useful for inspecting network traffic when debugging these programs.

**Resources**

- **[Awesome Networking](https://github.com/facyber/awesome-networking)**
- **[Awesome Computer Networking](https://github.com/nyquist/awesome-networking)**
- **[Awesome Network Programmability](https://github.com/cisco-ie/awesome-network-programmability)**
- **[Awesome Game Networking](https://github.com/rumaniel/Awesome-Game-Networking)**

**Communities**

- **[Network Programming (Stack Overflow)](https://stackoverflow.com/tags/network-programming/info)**
- **[Wireshark Q&A](https://ask.wireshark.org/)**
- **[IETF Discussion Lists](https://www.ietf.org/participate/lists/discussion/)**
