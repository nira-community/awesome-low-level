#### 4. Network Systems Programming

Network systems programming covers software that lets computers communicate, including web servers, cloud infrastructure, and backends for multiplayer games. Sending and receiving data is only part of the challenge in these applications. A server, for example, needs to handle many connections at the same time and remain responsive even when clients communicate at different speeds or send requests at different times.

C, C++, Rust, and Go are common languages in this field. Start with [sockets](https://en.wikipedia.org/wiki/Network_socket) and the protocols that let your program exchange data, such as [TCP/IP](https://en.wikipedia.org/wiki/Internet_protocol_suite) and [UDP](https://en.wikipedia.org/wiki/User_Datagram_Protocol). Depending on the applications you're working on, you'll also come across [HTTP](https://en.wikipedia.org/wiki/HTTP), [DNS](https://en.wikipedia.org/wiki/Domain_Name_System), and [TLS](https://en.wikipedia.org/wiki/Transport_Layer_Security). A common design problem is deciding what to do while a connection is waiting for data; this brings you to concurrency, [event loops](https://en.wikipedia.org/wiki/Event_loop), and performance tuning on Linux. When the behavior of the network doesn't match your expectations, Wireshark can help you inspect the traffic and understand what's happening.

**Resources**

- **[Awesome Networking](https://github.com/facyber/awesome-networking)**
- **[Awesome Computer Networking](https://github.com/nyquist/awesome-networking)**
- **[Awesome Network Programmability](https://github.com/cisco-ie/awesome-network-programmability)**
- **[Awesome Game Networking](https://github.com/rumaniel/Awesome-Game-Networking)**

**Communities**

- **[Network Programming (Stack Overflow)](https://stackoverflow.com/tags/network-programming/info)**
- **[Wireshark Q&A](https://ask.wireshark.org/)**
- **[IETF Discussion Lists](https://www.ietf.org/participate/lists/discussion/)**
