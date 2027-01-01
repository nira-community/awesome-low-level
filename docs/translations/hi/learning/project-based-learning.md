### Project-Based Learning

Tutorial follow करते समय linked list बनाना काफी आसान लगता है । अब tutorial को एक तरफ रखकर खुद से linked list लिखने की कोशिश करो जिसमें तुम nodes insert और remove कर सकते हो । अब आपको तय करना होगा कि एक node में कौन-सी information होगी और first element को remove करने या खली list से शुरुआत करने जैसे समस्या को कैसे संभाले।

अपने projects पर काम करते समय आपकी सबसे बड़ी सीख इन्हीं decisions की practice होती है । Tutorial में author तौ पहले से ही तय कर चुका होता है कि data को कैसे represent करना है और चीज़ों को किस प्रकार build करना है। अपना version खुद लिखने से आपको ये decisions लेने का अभ्यास होता हे और यह देखने का मौका मिलता है कि उनका बाकी program पर क्या असर पड़ता है।

ऐसा project चुनें जिसमें आपने  जो पढ़ा है , उसका इस्तेमाल करने का मौका मिले । उदाहरण के लिए, अगर आप memory allocation को समझने की कोशिश कर रहे हैं, तो एक छोटा [memory allocator](https://en.wikipedia.org/wiki/Memory_management) बनाए । जब project का purpose आपको समझ आता है, तो यह जानना आसान हो जाता है कि आपको अभी किन चीज़ों के बारे में और सीखने की ज़रूरत है।

खुद design तैयार करने की कोशिश करें और ज़रूरत पड़ने पर functions या concepts के बारे में बार-बार पड़ते रहे । जब आपका design कुछ काम करने लगे, तो किसी दूसरे implementation को पढ़ें और देखें कि उसने अलग choices क्यों की हैं। खुद का design बनाने से मेरा मतलब हे की खुद से पुरा function लिखना, खुद से memory allocation steps लिखना और अपने project से जुड़े libraries सुरुवात मे खुद से लिखना।

आप course पूरा होने का इंतज़ार किए बिना भी project शुरू कर सकते हैं। Allocation के बारे में कोई explanation तब ज़्यादा समझ आते है, जब हम अपने code में उस जगह तक पहुँच चुके हों जहाँ आपको memory allocate करने की ज़रूरत है।

पहला version इतना छोटा रखें कि आपके पास उसके साथ experiment करने का समय हो। जब आपको और जानकारी हो जाए, तब आप दोबारा उसके implementation पर काम कर सकते हैं और देख सकते हैं कि अब आप उसमें क्या बदलाव करेंगे। तोह बस इंतजार मत करते रहे की पहले कोर्स खत्म करेंगे फिर project करेंगे, यह गलत सोच है। 

अगर आप dynamic array बना रहे हैं, तो पहले उसे कुछ elements के साथ काम करने लायक बनाएं। फिर उसमें इतने elements जोड़ने की कोशिश करें कि उसे कई बार resize करना पड़े, या उसको एक empty array के साथ test करें। इस तरह की छोटी exercises किसी एक concept की अलग से practice करने का भी अच्छा तरीका हैं।

**Resources**

- **[Exercism C Track](https://exercism.org/tracks/c/)**
- **[Build Small Projects](../roadmap/6-build-small-projects.md)**
