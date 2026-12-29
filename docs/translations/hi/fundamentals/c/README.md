### C क्यों सीखें?

50 साल से भी अधिक पुरानी भाषा होने के बावजूद, [C](https://en.wikipedia.org/wiki/C_(programming_language)) आज भी low-level programming में काफी उपयोग की जाने वाली भाषाओं में से एक है। यह सीखने के लिए भी एक अच्छी भाषा है कि software मशीन-स्तर पर कैसे काम करता है।

C आज भी महत्वपूर्ण क्यों है, इसके कुछ कारण हैं:

- **C लगभग हर जगह काम करती है।** आप इसे छोटे [microcontrollers](https://en.wikipedia.org/wiki/Microcontroller), embedded devices, desktop applications, servers और operating systems में पाएँगे।

- **C का runtime overhead कम होता है।** C में [garbage collector](https://en.wikipedia.org/wiki/Garbage_collection_(computer_science)) की आवश्यकता नहीं होती। इसके बजाय, dynamic memory allocation के मामले में आप आमतौर पर खुद तय करते हैं कि कब memory allocate करनी है और कब उसे release करना है। यदि आप ऐसे hardware पर काम कर रहे हैं जहाँ memory सीमित होती है, तो यह समझना सही होगा कि आपके program में memory कहाँ allocate हो रही है और कितने समय तक उपयोग में रहती है।

- **C को व्यापक रूप से supported [ABI](https://en.wikipedia.org/wiki/Application_binary_interface) प्राप्त है।** Application Binary Interface (ABI) यह बताता है कि किसी विशेष platform पर compiled code एक-दूसरे के साथ कैसे interact करेगा। इसमें calling conventions, arguments पास करने का तरीका, return values और data layout जैसी चीज़ें शामिल होती हैं।

  कई अन्य programming languages, C library के functions को call कर सकती हैं, अगर वे उस platform के C ABI का पालन करें। यही कारण है कि आपको अक्सर ऐसे software में भी C interface देखने को मिलता है जो किसी दूसरी भाषा में लिखा गया हो। उदाहरण के लिए जैसे operating systems, आमतौर पर [system calls](https://en.wikipedia.org/wiki/System_call) के लिए C library wrappers उपलब्ध कराते हैं, जिससे programs एक जहाने-पहचाने interface के माध्यम से operating system की services का उपयोग करते है।

- **C flexible है।** यह किसी एक विशेष programming style को अनिवार्य नहीं बनाती। इसलिए आप problem की आवश्यकता के अनुसार अपने code की structure और organization तय कर सकते हैं।

- **बहुत सारा software C पर आधारित है।** कई programming languages, operating systems, databases, compilers और developer tools पूरी तरह C में या काफी हद तक C और C++ में लिखे गए हैं। यहाँ तक कि Python, Ruby, PHP और Perl की कई प्रमुख implementations भी मुख्य रूप से C या C++ में लिखे गए है।

  कई modern programming languages ने C से syntax और programming concepts भी अपनाए हैं। C सीखने से आपको यह समझने में मदद मिल सकती है कि ये concepts कहाँ से आए हैं और Python, JavaScript या Java जैसी languages कैसे काम करती है।