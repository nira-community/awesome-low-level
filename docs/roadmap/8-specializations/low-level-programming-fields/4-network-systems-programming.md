#### 4. Network Systems Programming

Network systems programming involves writing software through which machines can communicate with one another. Examples include web servers, cloud infrastructure and servers for multiplayer games. Take a server as an example. A server receives data from clients, but it might have hundreds of clients connected to it, some of which are waiting to receive data while others are sending requests. If the server had to wait for one particular client to finish communicating before doing anything for the others, it would not be particularly useful. Much of the work in this field involves dealing with problems of this sort.

C, C++, Rust and Go are commonly used in this area. Start by learning about [sockets](https://en.wikipedia.org/wiki/Network_socket) and the protocols which allow machines to exchange data, such as those in the [TCP/IP](https://en.wikipedia.org/wiki/Internet_protocol_suite) suite, including [UDP](https://en.wikipedia.org/wiki/User_Datagram_Protocol). Depending on the software you intend to write, you may also have to understand the role of [HTTP](https://en.wikipedia.org/wiki/HTTP), [DNS](https://en.wikipedia.org/wiki/Domain_Name_System) and [TLS](https://en.wikipedia.org/wiki/Transport_Layer_Security). In the case of the server mentioned above, you will need some way of managing the connections concurrently, which brings you to subjects such as [event loops](https://en.wikipedia.org/wiki/Event_loop) and performance tuning on Linux. Wireshark is useful when you want to inspect the data actually being sent and received during debugging.

**Resources**

- **[Awesome Networking](https://github.com/facyber/awesome-networking)**
- **[Awesome Computer Networking](https://github.com/nyquist/awesome-networking)**
- **[Awesome Network Programmability](https://github.com/cisco-ie/awesome-network-programmability)**
- **[Awesome Game Networking](https://github.com/rumaniel/Awesome-Game-Networking)**

**Communities**

- **[Network Programming (Stack Overflow)](https://stackoverflow.com/tags/network-programming/info)**
- **[Wireshark Q&A](https://ask.wireshark.org/)**
- **[IETF Discussion Lists](https://www.ietf.org/participate/lists/discussion/)**
