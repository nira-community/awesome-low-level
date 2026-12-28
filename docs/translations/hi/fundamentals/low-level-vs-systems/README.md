### Low-Level Programming vs Systems Programming

आपने अक्सर देखा होगा कि लोग Low-Level Programming और Systems Programming शब्दों का इस्तेमाल एक-दूसरे की जगह करते हैं। ऐसा इसलिए है क्योंकि ज़्यादातर system software low-level languages में लिखा जाता है। हालांकि, इन दोनों का मतलब एक जैसा नहीं है।

जब हम **Low-Level Programming** की बात करते हैं, तो हमारा ध्यान इस बात पर होता है कि कोई प्रोग्राम machine level पर कैसे काम करता है। उदाहरण के लिए, अगर आप data के किसी array के साथ काम कर रहे हैं, तो आप यह समझना चाह सकते हैं कि उसके elements memory में कैसे रखे जाते हैं, वे कितनी memory लेते हैं और CPU उन्हें कैसे access करता है। आप सीधे registers, instructions और pointers के साथ भी काम कर सकते हैं। High-level languages आमतौर पर इन चीज़ों को समझने और इस्तेमाल करने के लिए abstraction की एक layer देती हैं।

**[Systems Programming](https://en.wikipedia.org/wiki/Systems_programming)** का मतलब ऐसे software को develop करना है जिस पर दूसरे software निर्भर करते हैं। Operating systems, compilers, device drivers, databases, [runtimes](https://en.wikipedia.org/wiki/Runtime_system), networking software और servers इसके कुछ उदाहरण हैं।

लेकिन इसका मतलब यह नहीं है कि system software का हर हिस्सा low-level language में ही लिखा जाना चाहिए। उदाहरण के लिए, आप Go में एक server बना सकते हैं, जिसमें आपको manually memory manage करने की ज़रूरत नहीं होती। फिर भी यह Systems Programming ही कहलाएगा। इसी तरह, किसी सामान्य application के कुछ हिस्सों को optimize करने के लिए आप Low-Level Programming कर सकते हैं, भले ही वह application system software न हो।

**Resources**

- **[What Is Systems Programming, Really?](https://willcrichton.net/notes/systems-programming/)**
